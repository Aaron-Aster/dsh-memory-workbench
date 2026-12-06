/**
 * Context tombstone — the preflight editor ported into the memory workbench.
 *
 * One-shot per-session overrides for the next turn:
 * sections / contexts / tool declarations / injected message kinds.
 */

import { mkdirSync, readFileSync, renameSync, unlinkSync, writeFileSync } from 'node:fs'
import { randomUUID } from 'node:crypto'
import { homedir } from 'node:os'
import { join } from 'node:path'

export function installContextEditor(ctx, withSummaryModel) {
  const toolGates = new Map()
  let revision = 0
  let policyLoadError = false
  const assembledPolicies = new WeakMap()
  let policyFileBytes

  const policyDir = join(process.env.DSH_HOME || join(homedir(), '.dsh'), 'memory-workbench')
  const policyFile = join(policyDir, 'context-policies.json')

  function readPolicyFile() {
    try { return readFileSync(policyFile, 'utf8') }
    catch (error) { if (error?.code !== 'ENOENT') throw error }
  }

  function validSavedPolicy(raw) {
    const record = (v) => v && typeof v === 'object' && !Array.isArray(v)
    return record(raw) &&
      (raw.frequency === undefined || ['once', 'session'].includes(raw.frequency)) &&
      (raw.consumed === undefined || typeof raw.consumed === 'boolean') &&
      ['disabledSections', 'disabledContexts', 'denyTools', 'disabledKinds'].every((key) =>
        raw[key] === undefined || Array.isArray(raw[key]) && raw[key].every((value) => typeof value === 'string')) &&
      ['sectionOverrides', 'contextOverrides'].every((key) =>
        raw[key] === undefined || record(raw[key]) && Object.values(raw[key]).every((value) => typeof value === 'string')) &&
      ['extraSections', 'extraContexts'].every((key) =>
        raw[key] === undefined || Array.isArray(raw[key]) && raw[key].every((value) =>
          record(value) && typeof value.name === 'string' && typeof value.text === 'string'))
  }

  // 「一直注入」要能扛住重启，否则只是「一直（到下次退出）」
  function loadPolicies() {
    const map = new Map()
    let parsed
    try {
      policyFileBytes = readPolicyFile()
      if (policyFileBytes === undefined) return map
      parsed = JSON.parse(policyFileBytes)
      if (!parsed || typeof parsed !== 'object' || Array.isArray(parsed) ||
          Object.values(parsed).some((entry) => !validSavedPolicy(entry))) {
        throw new Error('INVALID_POLICY_LAYOUT')
      }
    } catch (error) {
      policyLoadError = error?.code !== 'ENOENT'
      return map
    }
    for (const [sessionId, raw] of Object.entries(parsed ?? {})) {
      if (sessionId === '' || raw.consumed === true) continue
      map.set(sessionId, { sessionId, revision: ++revision, appliedTurn: null, ...normalizePolicy(raw) })
    }
    return map
  }

  function persistPolicies() {
    const tmp = policyFile + '.' + randomUUID() + '.tmp'
    try {
      mkdirSync(policyDir, { recursive: true })
      const out = Object.create(null)
      for (const [sessionId, policy] of policies) {
        out[sessionId] = {
          frequency: policy.frequency,
          ...(policy.frequency === 'once' && policy.appliedTurn !== null ? { consumed: true } : {}),
          disabledSections: policy.disabledSections,
          sectionOverrides: policy.sectionOverrides,
          extraSections: policy.extraSections,
          disabledContexts: policy.disabledContexts,
          contextOverrides: policy.contextOverrides,
          extraContexts: policy.extraContexts,
          denyTools: policy.denyTools,
          disabledKinds: policy.disabledKinds,
        }
      }
      if (readPolicyFile() !== policyFileBytes) throw new Error('CONTEXT_POLICY_FILE_CHANGED')
      const next = JSON.stringify(out, null, 2)
      writeFileSync(tmp, next, { flag: 'wx' })
      if (readPolicyFile() !== policyFileBytes) throw new Error('CONTEXT_POLICY_FILE_CHANGED')
      renameSync(tmp, policyFile)
      policyFileBytes = next
    } catch (error) {
      try { unlinkSync(tmp) } catch {}
      throw error
    }
  }

  const policies = loadPolicies()

  function estimateTokens(text) {
    let cjk = 0
    for (const ch of text) {
      const code = ch.codePointAt(0)
      if ((code >= 0x2e80 && code <= 0x9fff) || (code >= 0xf900 && code <= 0xfaff) || (code >= 0xff00 && code <= 0xffef)) cjk++
    }
    return cjk + Math.round((text.length - cjk) / 4)
  }

  function textOf(message) {
    const blocks = Array.isArray(message?.content) ? message.content : []
    const parts = []
    for (const block of blocks) {
      if (block && block.type === 'text' && typeof block.text === 'string') parts.push(block.text)
      else if (block && typeof block.type === 'string') parts.push('[' + block.type + ']')
    }
    return parts.join('\n')
  }

  function isString(value, max = 200) {
    return typeof value === 'string' && value.length > 0 && value.length <= max
  }

  function stringList(value, max = 200) {
    if (!Array.isArray(value)) return []
    const out = []
    for (const entry of value) {
      if (typeof entry === 'string' && entry.length > 0 && entry.length <= max && !out.includes(entry)) out.push(entry)
      if (out.length >= 200) break
    }
    return out
  }

  function textMap(value) {
    if (!value || typeof value !== 'object' || Array.isArray(value)) return {}
    const out = {}
    let count = 0
    for (const [key, text] of Object.entries(value)) {
      if (count >= 200) break
      if (typeof key !== 'string' || key.length === 0 || key.length > 200) continue
      if (typeof text !== 'string' || text.length > 20000) continue
      out[key] = text
      count++
    }
    return out
  }

  function extraList(value) {
    if (!Array.isArray(value)) return []
    const out = []
    for (const entry of value) {
      if (out.length >= 50) break
      if (!entry || typeof entry !== 'object') continue
      const name = typeof entry.name === 'string' && entry.name.length > 0 && entry.name.length <= 200 ? entry.name : undefined
      const text = typeof entry.text === 'string' && entry.text.length <= 20000 ? entry.text : undefined
      if (name === undefined || text === undefined) continue
      out.push({ name, text })
    }
    return out
  }

  function normalizePolicy(raw) {
    return {
      frequency: raw?.frequency === 'session' ? 'session' : 'once',
      disabledSections: stringList(raw?.disabledSections),
      sectionOverrides: textMap(raw?.sectionOverrides),
      extraSections: extraList(raw?.extraSections),
      disabledContexts: stringList(raw?.disabledContexts),
      contextOverrides: textMap(raw?.contextOverrides),
      extraContexts: extraList(raw?.extraContexts),
      denyTools: stringList(raw?.denyTools),
      disabledKinds: stringList(raw?.disabledKinds),
    }
  }

  function isEmptyPolicy(policy) {
    return policy.disabledSections.length === 0
      && Object.keys(policy.sectionOverrides).length === 0
      && policy.extraSections.length === 0
      && policy.disabledContexts.length === 0
      && Object.keys(policy.contextOverrides).length === 0
      && policy.extraContexts.length === 0
      && policy.denyTools.length === 0
      && policy.disabledKinds.length === 0
  }

  function applyPolicy(presentation, policy) {
    const disabledSections = new Set(policy.disabledSections)
    const sections = []
    for (const section of presentation.sections) {
      if (disabledSections.has(section.name)) continue
      const override = policy.sectionOverrides[section.name]
      if (typeof override === 'string') sections.push({ ...section, text: override, interpolate: false })
      else sections.push(section)
    }
    for (const extra of policy.extraSections) sections.push({ name: extra.name, text: extra.text, interpolate: false })

    const disabledContexts = new Set(policy.disabledContexts)
    const contexts = []
    for (const context of presentation.contexts) {
      if (disabledContexts.has(context.name)) continue
      const override = policy.contextOverrides[context.name]
      if (typeof override === 'string') contexts.push({ name: `preflight:${context.name}`, text: override, interpolate: false })
      else contexts.push(context)
    }
    for (const extra of policy.extraContexts) contexts.push({ name: extra.name, text: extra.text, interpolate: false })

    return { ...presentation, sections, contexts }
  }

  function liftToolGate(sessionId) {
    const dispose = toolGates.get(sessionId)
    if (dispose === undefined) return
    toolGates.delete(sessionId)
    try {
      dispose()
    } catch {
      /* agent scope may be gone */
    }
  }

  function syncToolGate(policy) {
    liftToolGate(policy.sessionId)
    if (policy.denyTools.length === 0) return
    const agent = ctx.agents.get(policy.sessionId)
    if (!agent) return
    let globalNames = new Set()
    try {
      globalNames = new Set(ctx.tools.definitions().map((definition) => definition.name))
    } catch {
      return
    }
    const deny = policy.denyTools.filter((toolName) => globalNames.has(toolName))
    if (deny.length === 0) return
    try {
      toolGates.set(policy.sessionId, agent.ctx.tools.restrict({ deny }))
    } catch {
      /* unknown/reserved names refuse */
    }
  }

  function forgetPolicy(sessionId) {
    policies.delete(sessionId)
    liftToolGate(sessionId)
  }

  function clearPolicy(sessionId, automatic = false) {
    const previous = policies.get(sessionId)
    if (!previous) return
    policies.delete(sessionId)
    try {
      persistPolicies()
    } catch (error) {
      if (!automatic) {
        policies.set(sessionId, previous)
        throw error
      }
      // Its persisted consumption marker prevents replay on reload.
    }
    liftToolGate(sessionId)
  }

  function savePolicy(sessionId, raw) {
    if (policyLoadError) throw new Error('CONTEXT_POLICY_READ_ONLY')
    const normalized = normalizePolicy(raw)
    // 「一直注入」本身也算一个有效设定：即使没有任何其它改动也保留策略
    if (isEmptyPolicy(normalized) && normalized.frequency !== 'session') {
      clearPolicy(sessionId)
      return null
    }
    const previous = policies.get(sessionId)
    const policy = { sessionId, revision: ++revision, appliedTurn: null, ...normalized }
    policies.set(sessionId, policy)
    try {
      persistPolicies()
    } catch (error) {
      if (previous) policies.set(sessionId, previous)
      else policies.delete(sessionId)
      throw error
    }
    syncToolGate(policy)
    return policy
  }

  function currentModel(session) {
    const requestContext = session?.requestContext?.()
    if (requestContext && isString(requestContext.provider) && isString(requestContext.model)) {
      const contextWindow = Number.isSafeInteger(requestContext.contextWindow) ? requestContext.contextWindow : undefined
      return {
        provider: requestContext.provider,
        model: requestContext.model,
        ...(contextWindow === undefined ? {} : { contextWindow }),
      }
    }
    const selection = ctx.get('agentDefaultModel')?.currentSelection?.()
    if (selection && isString(selection.provider) && isString(selection.model)) {
      return {
        provider: selection.provider,
        model: selection.model,
        ...(typeof selection.reasoningEffort === 'string' ? { reasoningEffort: selection.reasoningEffort } : {}),
      }
    }
    return { provider: 'unknown', model: 'unknown' }
  }

  function describeKinds(events) {
    const entries = new Map()
    for (const event of events) {
      if (event?.type !== 'user/message') continue
      const kind = event.data?.source?.kind
      const key = typeof kind === 'string' ? kind : 'user'
      if (key === 'user') continue
      const entry = entries.get(key) ?? { count: 0, sample: '' }
      entry.count++
      const text = textOf(event.data)
      if (text) entry.sample = text.slice(0, 2000)
      entries.set(key, entry)
    }
    for (const key of ['time-context', 'skill-catalog']) {
      if (!entries.has(key)) entries.set(key, { count: 0, sample: '' })
    }
    return [...entries.entries()].map(([kind, entry]) => ({ kind, count: entry.count, sample: entry.sample }))
  }

  async function buildDraft(sessionId, signal, canvasPreview = false) {
    const agent = ctx.agents.get(sessionId)
    if (!agent) throw new Error('SESSION_NOT_LIVE')
    const session = ctx.sessions.get(sessionId)
    if (!session) throw new Error('SESSION_NOT_LIVE')

    const model = currentModel(session)
    let toolSet
    let definitions = []
    try {
      toolSet = await ctx.tools.resolve({ agent, modelSelection: model, signal })
      definitions = [...toolSet.view(agent).values()]
    } catch {
      try {
        definitions = [...ctx.tools.definitions(agent)]
      } catch {
        definitions = []
      }
    }

    let assembly
    let requiredContexts = new Set()
    try {
      assembly = await ctx.systemPrompt.assemble({
        scope: agent,
        agent,
        modelSelection: model,
        toolSet,
        signal,
        preview: true,
      })
      for (const context of canvasPreview ? [] : assembly.contexts) {
        const probe = { ...assembly, contexts: assembly.contexts.filter((entry) => entry.name !== context.name) }
        try {
          const refreshed = ctx.systemPrompt.refreshContext(probe, { scope: agent, agent, modelSelection: model, toolSet })
          if (refreshed.contexts.some((entry) => entry.name === context.name)) requiredContexts.add(context.name)
        } catch {
          /* not required */
        }
      }
    } finally {
      try {
        toolSet?.dispose()
      } catch {
        /* ignore */
      }
    }

    let globalNames = new Set()
    try {
      globalNames = new Set(ctx.tools.definitions().map((definition) => definition.name))
    } catch {
      /* ignore */
    }

    let events = []
    try {
      events = session.snapshotEvents()
    } catch {
      events = []
    }

    let messages = []
    try {
      messages = session.deriveMessages()
    } catch {
      messages = []
    }

    if (canvasPreview) {
      const policy = policies.get(sessionId)
      const presentation = policy ? applyPolicy(assembly, policy) : assembly
      const describe = (entries) => entries.map(({ name, text }) => ({ name, text, tokens: estimateTokens(text) }))
      const disabledKinds = new Set(policy?.disabledKinds ?? [])
      const history = {}
      const supplemental = { 'skill-catalog': 0, 'time-context': 0 }
      for (const message of messages) {
        const kind = message.source?.kind ?? 'user'
        if (message.role === 'system' || disabledKinds.has(kind) || kind === 'runtime-context' || kind === 'context-snapshot') continue
        const tokens = estimateTokens(textOf(message))
        if (Object.hasOwn(supplemental, kind)) {
          supplemental[kind] += tokens
          continue
        }
        const key = message.role ?? 'other'
        history[key] = (history[key] ?? 0) + tokens
      }
      return {
        model,
        sections: describe(presentation.sections),
        contexts: describe(presentation.contexts),
        history,
        supplemental,
        tools: definitions.map((definition) => ({
          name: definition.name,
          tokens: estimateTokens(JSON.stringify(definition)),
        })),
      }
    }

    const toolChars = definitions.reduce((total, definition) => total + JSON.stringify(definition).length, 0)
    const systemChars = assembly.sections.reduce((total, section) => total + section.text.length, 0)
    const systemTokens = assembly.sections.reduce((total, section) => total + estimateTokens(section.text), 0)
    const runtimeChars = assembly.contexts.reduce((total, context) => total + context.text.length, 0)
    const runtimeTokens = assembly.contexts.reduce((total, context) => total + estimateTokens(context.text), 0)
    let skillChars = 0
    let skillTokens = 0
    let timeChars = 0
    let timeCount = 0
    let timeTokens = 0
    for (const message of messages) {
      const kind = message?.source?.kind
      if (kind !== 'skill-catalog' && kind !== 'time-context') continue
      const text = textOf(message)
      if (kind === 'skill-catalog') {
        skillChars += text.length
        skillTokens += estimateTokens(text)
      } else {
        timeCount++
        timeChars += text.length
        timeTokens += estimateTokens(text)
      }
    }

    const policy = policies.get(sessionId)
    return {
      sessionId,
      model,
      summary: {
        systemChars,
        systemTokens,
        runtimeCount: assembly.contexts.length,
        runtimeChars,
        runtimeTokens,
        skillChars,
        skillTokens,
        timeCount,
        timeTokens,
        toolsCount: definitions.length,
        toolsChars: toolChars,
        historyTotal: messages.length,
        totalChars: systemChars + runtimeChars + skillChars + timeChars + toolChars,
        totalTokens: systemTokens + runtimeTokens + skillTokens + timeTokens + Math.round(toolChars / 4),
      },
      sections: assembly.sections.map((section) => ({
        name: section.name,
        text: section.text,
        chars: section.text.length,
        tokens: estimateTokens(section.text),
      })),
      contexts: assembly.contexts.map((context) => ({
        name: context.name,
        text: context.text,
        chars: context.text.length,
        tokens: estimateTokens(context.text),
        required: requiredContexts.has(context.name),
      })),
      tools: definitions.map((definition) => ({
        name: definition.name,
        description: typeof definition.description === 'string' ? definition.description.slice(0, 4000) : '',
        parameters: definition.parameters,
        chars: JSON.stringify(definition).length,
        global: globalNames.has(definition.name),
      })),
      kinds: describeKinds(events),
      policy: policy
        ? {
            revision: policy.revision,
            frequency: policy.frequency,
            disabledSections: policy.disabledSections,
            sectionOverrides: policy.sectionOverrides,
            extraSections: policy.extraSections,
            disabledContexts: policy.disabledContexts,
            contextOverrides: policy.contextOverrides,
            extraContexts: policy.extraContexts,
            denyTools: policy.denyTools,
            disabledKinds: policy.disabledKinds,
          }
        : null,
    }
  }

  function reply(envelope, result) {
    return Response.json(
      { type: 'server-response', rpcId: envelope.rpcId, result },
      { headers: { 'cache-control': 'no-store' } },
    )
  }

  function makeRoute(method, handler) {
    return {
      path: '/api/' + method,
      methods: ['POST'],
      requestBody: 'buffered',
      async fetch(request) {
        if (request.method !== 'POST') return new Response('Method not allowed', { status: 405 })
        if (request.headers.get('content-type')?.split(';')[0].trim() !== 'application/json') {
          return new Response('Unsupported media type', { status: 415 })
        }
        let envelope
        try {
          envelope = await request.json()
        } catch {
          return new Response('Bad request', { status: 400 })
        }
        if (envelope?.type !== 'client-request' || typeof envelope.rpcId !== 'string' || !envelope.rpcId || envelope.method !== method) {
          return new Response('Bad request', { status: 400 })
        }
        const payload = envelope.payload
        if (!payload || typeof payload.sessionId !== 'string' || !payload.sessionId || payload.sessionId.length > 512) {
          return reply(envelope, { ok: false, error: { code: 'INVALID_ARGUMENT', message: 'Invalid session id.', details: {} } })
        }
        try {
          return reply(envelope, { ok: true, value: await handler(payload, request.signal) })
        } catch (error) {
          const message = error instanceof Error ? error.message : ''
          const detail = /^(?:SESSION_NOT_LIVE|CANCELLED|CONTEXT_POLICY_(?:READ_ONLY|FILE_CHANGED|CHANGED)|ONCE_CONSUMPTION_WRITE_FAILED|COMPACTION_(?:UNAVAILABLE|BUSY|NOTHING)|NO_MODEL|MODEL_COMPACTION_UNAVAILABLE|(?:SUMMARY_SELECTED )?MODEL_(?:LIMIT|CONTEXT|CONTENT|NETWORK|UNKNOWN|EMPTY))$/.test(message)
            ? message : 'CONTEXT_OPERATION_FAILED'
          return reply(envelope, { ok: false, error: { code: 'PREFLIGHT_FAILED', message: `Context editor failed: ${detail}`, details: { detail } } })
        }
      },
    }
  }

  function formatCompactResult(result) {
    const summary = Array.isArray(result?.summary)
      ? result.summary.filter((block) => block?.type === 'text').map((block) => block.text).join('')
      : ''
    return {
      compacted: true,
      replaced: Array.isArray(result?.shadowedSeqs) ? result.shadowedSeqs.length : 0,
      shadowedTokens: typeof result?.shadowedTokenCount === 'number' ? result.shadowedTokenCount : 0,
      summaryChars: summary.length,
    }
  }

  function computeCompactionBounds(nodes, bySeq, keepTurns) {
    let maxTurn = 0
    for (const seq of nodes) {
      const turn = bySeq.get(seq)?.data?.turn
      if (typeof turn === 'number' && turn > maxTurn) maxTurn = turn
    }
    const keepFrom = Math.max(1, maxTurn - keepTurns + 1)
    if (nodes.length <= 4) return { startIndex: -1, endIndex: -1, keepFrom, maxTurn }

    const before = []
    const after = []
    let pending = 0
    for (const seq of nodes) {
      before.push(pending)
      const event = bySeq.get(seq)
      if (event?.type === 'assistant/message') {
        const content = Array.isArray(event.data?.message?.content) ? event.data.message.content : []
        pending += content.filter((block) => block?.type === 'tool-call').length
      } else if (event?.type === 'tool/result') {
        pending = Math.max(0, pending - 1)
      }
      after.push(pending)
    }

    let startIndex = -1
    for (let index = 1; index < nodes.length; index++) {
      if (before[index] !== 0) continue
      const event = bySeq.get(nodes[index])
      if (event?.type === 'user/message' && event.data?.source?.kind === 'user') {
        startIndex = index
        break
      }
    }
    if (startIndex < 0) {
      for (let index = 1; index < nodes.length; index++) {
        if (before[index] !== 0) continue
        if (bySeq.get(nodes[index])?.type === 'user/message') {
          startIndex = index
          break
        }
      }
    }
    if (startIndex < 0) return { startIndex: -1, endIndex: -1, keepFrom, maxTurn }

    let endIndex = -1
    for (let index = nodes.length - 1; index > startIndex; index--) {
      const turn = bySeq.get(nodes[index])?.data?.turn
      if (typeof turn === 'number' && turn < keepFrom) {
        endIndex = index
        break
      }
    }
    if (endIndex < 0) return { startIndex, endIndex: -1, keepFrom, maxTurn }
    while (endIndex > startIndex && after[endIndex] !== 0) endIndex--
    if (endIndex <= startIndex) return { startIndex, endIndex: -1, keepFrom, maxTurn }
    return { startIndex, endIndex, keepFrom, maxTurn }
  }

  async function compactHistory(sessionId, keep, signal, useSessionModel) {
    const agent = ctx.agents.get(sessionId)
    if (!agent) throw new Error('SESSION_NOT_LIVE')
    const session = ctx.sessions.get(sessionId)
    if (!session) throw new Error('SESSION_NOT_LIVE')
    const compaction = ctx.get('compaction')
    if (!compaction || typeof compaction.compactRegion !== 'function') throw new Error('COMPACTION_UNAVAILABLE')
    // keep = 保留最近多少「轮」（1 轮 = 一次用户提问到最终回答）。
    // 之前按 surface 节点数算，工具密集的一轮就吃掉几十个节点，等于几乎不保留。
    const keepTurns = Number.isSafeInteger(keep) ? Math.min(Math.max(keep, 1), 20) : 2
    const nodes = [...session.surface.nodes]
    let events = []
    try {
      events = session.snapshotEvents()
    } catch {
      events = []
    }
    const bySeq = new Map(events.map((event) => [event.seq, event]))
    const { startIndex, endIndex } = computeCompactionBounds(nodes, bySeq, keepTurns)
    if (startIndex < 0 || endIndex <= startIndex) {
      return { compacted: false, reason: 'NOTHING_TO_COMPACT', nodes: nodes.length }
    }

    return withSummaryModel(sessionId, useSessionModel, signal, async (operationSignal, allowIdleFallback) => {
      try {
        const result = await compaction.compactRegion(nodes[startIndex], nodes[endIndex], agent, operationSignal)
        return formatCompactResult(result)
      } catch (error) {
        if (allowIdleFallback() && typeof compaction.compactNow === 'function' && typeof agent.runMaintenance === 'function') {
          try {
            const fallback = await compaction.compactNow(agent, operationSignal)
            if (fallback) return formatCompactResult(fallback)
          } catch (idleError) {
            if (!allowIdleFallback()) throw idleError
            /* keep the original region error */
          }
        }
        throw error
      }
    })
  }

  async function surfacePreview(sessionId, limit, keepTurns) {
    const session = ctx.sessions.get(sessionId)
    if (!session) throw new Error('SESSION_NOT_LIVE')
    const count = Number.isSafeInteger(limit) ? Math.min(Math.max(limit, 4), 80) : 20
    const keep = Number.isSafeInteger(keepTurns) ? Math.min(Math.max(keepTurns, 1), 20) : 2
    const nodes = [...session.surface.nodes]
    let events = []
    try {
      events = session.snapshotEvents()
    } catch {
      events = []
    }
    const bySeq = new Map(events.map((event) => [event.seq, event]))
    const { startIndex, endIndex, keepFrom, maxTurn } = computeCompactionBounds(nodes, bySeq, keep)
    const hasRegion = startIndex >= 0 && endIndex > startIndex
    const items = []
    for (let index = 0; index < nodes.length; index++) {
      const seq = nodes[index]
      const event = bySeq.get(seq)
      if (!event) continue
      const data = event.data ?? {}
      const turn = typeof data.turn === 'number' ? data.turn : null
      let role = 'other'
      let message = null
      if (event.type === 'user/message') {
        role = 'user'
        message = { role: 'user', content: data.content, source: data.source }
      } else if (event.type === 'assistant/message') {
        role = 'assistant'
        message = data.message
      } else if (event.type === 'tool/result') {
        role = 'tool'
        message = data.message
      } else if (event.type === 'system/message') {
        role = 'system'
        message = data.message
      }
      if (!message) continue
      const text = textOf(message)
      const truncated = text.length > 1200
      items.push({
        role,
        kind: typeof message?.source?.kind === 'string' ? message.source.kind : '',
        turn,
        chars: text.length,
        text: truncated ? text.slice(0, 1200) : text,
        truncated,
        // 与 compactHistory 保持完全一致的边界（含 startIndex 与未闭合工具调用回退）
        retained: !(hasRegion && index >= startIndex && index <= endIndex),
      })
    }
    return { items: items.slice(-count), total: items.length, keepTurns: keep, keepFrom, maxTurn }
  }

  async function buildForecast(sessionId, signal) {
    const session = ctx.sessions.get(sessionId)
    if (!session) return { turns: [], threshold: null, turnsUntilCompaction: null }
    let events = []
    try { events = session.snapshotEvents() } catch {
      return { turns: [], threshold: null, turnsUntilCompaction: null }
    }
    const surface = new Set(session.surface?.nodes ?? [])
    const turns = new Map()
    const shadowed = new Set(events.filter((event) => event.type === 'compaction/summary')
      .flatMap((event) => event.data?.shadowedSeqs ?? []))
    const completed = new Set()
    const inputKinds = new Set(['user/message', 'assistant/message', 'tool/result'])
    let measurement
    let pressure
    let currentTurn = 0
    let header
    let requestContext
    try {
      header = session.requestHeader?.()
      requestContext = session.requestContext?.()
      const meter = ctx.get('tokenMeter')
      measurement = meter?.measure(session)
      pressure = meter?.contextPressure(session)
    } catch {
      /* Projection can be unavailable before the first recorded request. */
    }
    const prices = new Map((measurement?.nodes ?? []).map(({ seq, tokens }) => [seq, tokens]))
    for (const event of events) {
      const turn = event.data?.turn
      if (!Number.isSafeInteger(turn) || turn < 1) continue
      currentTurn = Math.max(currentTurn, turn)
      if (event.type === 'turn/end') completed.add(turn)
      if (!inputKinds.has(event.type)) continue
      if (event.type === 'user/message' && event.data.source?.kind && event.data.source.kind !== 'user') continue
      const row = turns.get(turn) ?? { turn, tokens: 0, visibleTokens: 0, retained: false, shadowed: false }
      const text = textOf(event.data.message ?? event.data)
      const tokens = prices.get(event.seq) ?? estimateTokens(text)
      row.tokens += tokens
      if (surface.has(event.seq)) {
        row.retained = true
        row.visibleTokens += tokens
      }
      if (shadowed.has(event.seq)) row.shadowed = true
      turns.set(turn, row)
    }
    const rows = [...turns.values()].sort((a, b) => a.turn - b.turn)
    const samples = rows.filter((row) => completed.has(row.turn) && row.retained && !row.shadowed && row.visibleTokens > 0).slice(-3)
    const growth = samples.length ? samples.reduce((sum, row) => sum + row.visibleTokens, 0) / samples.length : null
    let contextWindow = pressure?.contextWindow ?? requestContext?.contextWindow
    let reservedOutput = header?.config?.maxTokens
    const provider = header?.config?.provider ?? requestContext?.provider
    const model = header?.config?.model ?? requestContext?.model
    if (measurement && (contextWindow == null || reservedOutput == null) && provider && model) {
      try {
        const info = await ctx.get('llm')?.resolveModelInfo(provider, model, signal)
        contextWindow ??= info?.context?.contextWindow
        if (info) reservedOutput ??= info.defaultMaxTokens ?? 0
      } catch {
        /* Availability is reported below. */
      }
    }
    const used = measurement?.totalTokens
    const limit = Number.isFinite(contextWindow) && Number.isFinite(reservedOutput) && Number.isFinite(used)
      ? Math.floor(Math.min(contextWindow * 0.8, contextWindow - reservedOutput - 65536)) : 0
    const threshold = limit > 0 ? limit : null
    const turnsUntilCompaction = threshold === null ? null : used >= threshold ? 0
      : growth > 0 ? Math.ceil((threshold - used) / growth) : null
    // Default basic retention is 16% of the routed message budget. Walk the
    // visible tail, including the hypothetical turns before the next threshold.
    const retention = threshold === null ? Infinity : (contextWindow - reservedOutput) * 0.16
    let newer = (growth ?? 0) * (turnsUntilCompaction ?? 0)
    const recent = rows.slice(-200).reverse().map((row) => {
      const compacted = row.shadowed && !row.retained
      const predicted = !compacted && row.retained && turnsUntilCompaction !== null && newer >= retention
      newer += row.visibleTokens
      return {
        turn: row.turn, tokens: row.tokens, status: compacted ? 'compacted' : predicted ? 'predicted' : 'safe',
        predictedTurn: predicted ? currentTurn + turnsUntilCompaction : null,
      }
    }).reverse()
    return { turns: recent, threshold, used: used ?? null, turnsUntilCompaction, currentTurn }
  }

  ctx.effect(() => ctx.connection.fetch.register(makeRoute('workbench.forecast', (payload, signal) => buildForecast(payload.sessionId, signal))))
  ctx.effect(() => ctx.connection.fetch.register(makeRoute('workbench.context', (payload, signal) => buildDraft(payload.sessionId, signal))))
  ctx.effect(() => ctx.connection.fetch.register(makeRoute('workbench.canvasPreview', (payload, signal) => buildDraft(payload.sessionId, signal, true))))
  ctx.effect(() => ctx.connection.fetch.register(makeRoute('workbench.contextPolicy', (payload) => {
    const policy = savePolicy(payload.sessionId, payload.policy)
    return { revision: policy?.revision ?? 0, armed: policy !== null }
  })))
  ctx.effect(() => ctx.connection.fetch.register(makeRoute('workbench.compact', (payload, signal) => compactHistory(payload.sessionId, payload.keep, signal, payload.useSessionModel))))
  ctx.effect(() => ctx.connection.fetch.register(makeRoute('workbench.surface', (payload) => surfacePreview(payload.sessionId, payload.limit, payload.keepTurns))))

  ctx.on('system-prompt/assemble', async (assembly, context, next) => {
    if (context && context.preview === true) return next()
    const agent = context && (context.agent ?? context.scope)
    if (!agent || typeof agent.id !== 'string') return next()
    const policy = policies.get(agent.id)
    if (context.signal && context.toolSet) assembledPolicies.set(context.signal, { sessionId: agent.id, policy })
    if (policy === undefined) return next()
    const accepted = await next()
    return applyPolicy(accepted, policy)
  })

  ctx.on('agent/pre-step', async (payload, next) => {
    const { id } = payload.agent
    const snapshot = payload.signal ? assembledPolicies.get(payload.signal) : null
    const policy = snapshot?.sessionId === id ? snapshot.policy : policies.get(id)
    const decision = await next()
    if (decision.kind !== 'enter') return decision
    if (policies.get(id) !== policy) throw new Error('CONTEXT_POLICY_CHANGED')
    if (policy === undefined) return decision
    if (policy.frequency === 'once' && policy.appliedTurn !== payload.turn) {
      const previous = policy.appliedTurn
      policy.appliedTurn = payload.turn
      try { persistPolicies() }
      catch {
        policy.appliedTurn = previous
        throw new Error('ONCE_CONSUMPTION_WRITE_FAILED')
      }
    }
    if (policy.disabledKinds.length === 0) return decision
    const disabled = new Set(policy.disabledKinds)
    const messages = decision.messages.filter((message) => {
      const kind = message?.source && typeof message.source.kind === 'string' ? message.source.kind : 'user'
      return !disabled.has(kind)
    })
    return { ...decision, messages }
  })

  ctx.on('session/event', (session, event) => {
    if (!event || event.type !== 'turn/end') return
    const policy = policies.get(session.id)
    if (policy !== undefined && policy.frequency !== 'session' && policy.appliedTurn === event.data.turn) clearPolicy(session.id, true)
  })

  ctx.effect(() => () => {
    // 卸载只是忘掉内存里的副本，不动持久化的「一直注入」设定
    for (const sessionId of [...policies.keys()]) forgetPolicy(sessionId)
  })
}
