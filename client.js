window.__ModuleLoader__.load({
  id: 'dsh-memory-workbench',
  factory(require) {
    const React = require('react')
    const h = React.createElement

    const STRINGS = {
      zh: {
        tab: '记忆',
        open: '打开记忆工作台',
        title: '记忆工作台',
        close: '关闭',
        loading: '正在读取…',
        failed: '读取失败',
        contextTotal: '上下文总量',
        autoCapture: '每轮自动捕获',
        newBlock: '新建块',
        filterRule: '规则',
        filterFact: '事实',
        filterTask: '任务',
        filterTurn: '轮次',
        filterNote: '笔记',
        modeMinimal: '极简',
        modeNormal: '普通',
        modeFull: '完全',
        freqOnce: '一次',
        freqSession: '本会话',
        preview: '预览',
        keepLabel: '保留',
        dropLabel: '去掉',
        groupSectionHint: '固定文本：改一次就生效，代价是常驻上下文，每轮都发。',
        groupContextHint: '按需可关：内容每轮重新解析，可能变；标 required 的关掉会被强制加回来。',
        groupToolsHint: '勾掉即不再发送这组工具声明；代价是模型看不到这些工具，需要时会来问你。',
        groupKindsHint: '按来源过滤历史注入的消息；只影响之后的注入，已经写进历史的还在。',
        noteIdentity: '身份与总规则',
        noteIdentityDrop: '不知道自己是 DSH 的 agent，工作方式会跑偏',
        notePersona: '人格与语气',
        notePersonaDrop: '语气回到平台默认',
        noteTool: '工具用法',
        noteToolDrop: '工具还能调用，但用法说明没了，容易用错参数',
        noteMemory: '跨会话记忆（MEMORY.md）',
        noteMemoryDrop: '忘掉长期偏好、环境约定和项目背景',
        noteFileRef: '文件引用与交付说明',
        noteFileRefDrop: '“@路径” 与交付文件的约定变弱',
        notePlan: '计划模式',
        notePlanDrop: '计划模式不可用',
        noteWorkbench: '记忆工作台注入',
        noteWorkbenchDrop: '装配好的记忆块不会出现',
        noteGeneric: '插件注入的段',
        noteGenericDrop: '模型看不到这段内容',
        noteContextRequired: '必填：每次重新解析并强制注入，关不掉',
        noteContextRuntime: '运行时快照（工作目录、权限、agent 关系）',
        noteContextRuntimeDrop: '模型不知道工作目录与权限，容易乱改文件',
        noteContextSkill: '技能目录',
        noteContextSkillDrop: '模型不知道有哪些技能，不会主动调用',
        noteContextTime: '时间上下文',
        noteContextTimeDrop: '模型不知道现在几点、今天是哪天',
        noteContextMemory: '记忆注入',
        noteContextMemoryDrop: '相关记忆不会出现',
        noteContextGeneric: '插件注册的上下文',
        noteContextGenericDrop: '该插件提供的信息不会出现',
        edit: '编辑',
        save: '保存',
        cancel: '取消',
        delete: '删除',
        titleLabel: '标题',
        bodyLabel: '正文',
        summaryLabel: '本档摘要',
        kindLabel: '类型',
        retainLabel: '保留',
        retainOriginal: '原文',
        retainFull: '摘要·完全',
        retainDetailed: '摘要·详细',
        retainBrief: '摘要·简略',
        retainSize: '正文注入量',
        tokens: 'token',
        chars: '字',
        blocks: '块',
        noSession: '没有可用的会话。',
        saving: '保存中…',
        emptyPreview: '（空）',
        statsLine: '系统',
        toolsLine: '工具',
        tabContext: '上下文注入',
        tabCanvas: '画布',
        canvasFolderDesc: '此处填写简介（点击可直接编辑）',
        canvasFiles: '个文件',
        canvasFolderEmpty: '文件夹是空的（块都摆出去了）',
        canvasResetView: '复位视图',
        canvasDuplicate: '复制',
        canvasBlocks: '块',
        canvasAlreadyInOther: '这块已在另一个端里；要两边都用请先点「复制」再连。',
        canvasZoom: '滚轮缩放 · 拖空白平移',
        ctxFreq: '频率',
        ctxFreqOnce: '一次性',
        ctxFreqSession: '一直注入',
        ctxOnceHint: '本轮结束自动清除',
        ctxSessionHint: '保留到手动改回一次性',
        ctxSystem: '系统提示词',
        ctxRuntime: '运行时上下文',
        ctxSkill: '技能目录',
        ctxTime: '时间上下文',
        ctxKinds: '消息类型',
        ctxTools: '工具声明',
        ctxHistory: '历史',
        ctxTotal: '总量',
        ctxRestore: '恢复原文',
        ctxRequired: 'required',
        ctxEmpty: '（无）',
        ctxSaved: '已保存，下一轮生效',
        ctxSaving: '保存中…',
        ctxSaveFailed: '保存失败',
        ctxIdle: '未修改',
        ctxKindsHint: '一类消息的样例，点开查看。',
        compactTitle: '历史压缩',
        compactHint: '把较早的 surface 消息压成一条摘要，保留最近 N 轮（1 轮 = 一次提问到最终回答，含中间的工具步骤）。需要会话空闲。',
        compactKeep: '保留最近（轮）',
        compactRun: '压缩',
        compacting: '压缩中…',
        compactNothing: '没有可压缩的范围。',
        compactFailed: '压缩失败',
        compactIdleHint: '压缩由模型生成摘要；正在运行的会话不能压缩，等这一轮结束再试。',
        turnsLabel: '轮',
        summaryModel: '模型摘要',
        summaryFallback: '兜底摘要',
        summaryNone: '无摘要',
        summaryFailed: '摘要失败',
        summaryTip: '摘要来源：模型=本会话模型生成；兜底=抽取式兜底（质量通常较差，建议重生成）',
        regenBusy: '生成中…',
        previewTitle: '最近 surface 消息',
        previewKeepTag: '保留',
        previewCompactTag: '将压缩',
        showing: '显示',
        previewLoading: '读取中…',
        previewEmpty: '（无）',
        previewFailed: '预览失败',
        pSystem: '系统',
        pUser: '用户',
        pAssistant: '助手',
        pTool: '工具结果',
      },
      en: {
        tab: 'Memory',
        open: 'Open memory workbench',
        title: 'Memory workbench',
        close: 'Close',
        loading: 'Loading…',
        failed: 'Load failed',
        contextTotal: 'Context total',
        autoCapture: 'Auto-capture each turn',
        newBlock: 'New block',
        filterRule: 'Rules',
        filterFact: 'Facts',
        filterTask: 'Tasks',
        filterTurn: 'Turns',
        filterNote: 'Notes',
        modeMinimal: 'Minimal',
        modeNormal: 'Normal',
        modeFull: 'Full',
        freqOnce: 'Once',
        freqSession: 'Session',
        preview: 'Preview',
        keepLabel: 'keep',
        dropLabel: 'drop',
        groupSectionHint: 'Fixed text: edits apply immediately, but it is resident context paid every turn.',
        groupContextHint: 'Optional: content is re-resolved every turn and may change; required ones come back when dropped.',
        groupToolsHint: 'Unchecking stops sending these declarations; the model loses visibility and will ask.',
        groupKindsHint: 'Filter injected messages by source; only affects future injections, not existing history.',
        noteIdentity: 'identity and ground rules',
        noteIdentityDrop: 'the model would not know it is a DSH agent',
        notePersona: 'persona and tone',
        notePersonaDrop: 'tone falls back to the platform default',
        noteTool: 'tool usage',
        noteToolDrop: 'the tool stays callable but its guidance disappears',
        noteMemory: 'cross-session memory (MEMORY.md)',
        noteMemoryDrop: 'long-term preferences and project context are forgotten',
        noteFileRef: 'file reference and deliverable rules',
        noteFileRefDrop: '"@path" and deliverable conventions get weaker',
        notePlan: 'plan mode',
        notePlanDrop: 'plan mode becomes unavailable',
        noteWorkbench: 'memory workbench injection',
        noteWorkbenchDrop: 'assembled blocks stop appearing',
        noteGeneric: 'plugin-provided section',
        noteGenericDrop: 'the model no longer sees this text',
        noteContextRequired: 'required: re-resolved and force-injected every turn, cannot be disabled',
        noteContextRuntime: 'runtime snapshot (cwd, policy, agent relations)',
        noteContextRuntimeDrop: 'the model loses cwd and policy awareness',
        noteContextSkill: 'skill catalog',
        noteContextSkillDrop: 'the model no longer knows which skills exist',
        noteContextTime: 'time context',
        noteContextTimeDrop: 'the model loses the current clock and date',
        noteContextMemory: 'memory injection',
        noteContextMemoryDrop: 'relevant memories stop appearing',
        noteContextGeneric: 'plugin-registered context',
        noteContextGenericDrop: 'that plugin\u2019s information stops appearing',
        edit: 'Edit',
        save: 'Save',
        cancel: 'Cancel',
        delete: 'Delete',
        titleLabel: 'Title',
        bodyLabel: 'Body',
        summaryLabel: 'Tier summary',
        kindLabel: 'Kind',
        retainLabel: 'Retain',
        retainOriginal: 'Original',
        retainFull: 'Summary · full',
        retainDetailed: 'Summary · detailed',
        retainBrief: 'Summary · brief',
        retainSize: 'Injected text',
        tokens: 'tokens',
        chars: 'chars',
        blocks: 'blocks',
        noSession: 'No live session.',
        saving: 'Saving…',
        emptyPreview: '(empty)',
        statsLine: 'system',
        toolsLine: 'tools',
        tabContext: 'Context injection',
        tabCanvas: 'Canvas',
        canvasFolderDesc: 'Description (click to edit)',
        canvasFiles: 'files',
        canvasFolderEmpty: 'The folder is empty (everything is on the canvas)',
        canvasResetView: 'Reset view',
        canvasDuplicate: 'Duplicate',
        canvasBlocks: 'blocks',
        canvasAlreadyInOther: 'This block already feeds the other sink; duplicate it first to use both.',
        canvasZoom: 'wheel = zoom · drag empty space = pan',
        ctxFreq: 'Frequency',
        ctxFreqOnce: 'Once',
        ctxFreqSession: 'Always',
        ctxOnceHint: 'cleared after this turn',
        ctxSessionHint: 'kept until switched back',
        ctxSystem: 'System prompt',
        ctxRuntime: 'Runtime contexts',
        ctxSkill: 'Skill catalog',
        ctxTime: 'Time context',
        ctxKinds: 'Message kinds',
        ctxTools: 'Tool declarations',
        ctxHistory: 'History',
        ctxTotal: 'Total',
        ctxRestore: 'Restore',
        ctxRequired: 'required',
        ctxEmpty: '(empty)',
        ctxSaved: 'Saved; applies to the next turn',
        ctxSaving: 'Saving…',
        ctxSaveFailed: 'Save failed',
        ctxIdle: 'No changes',
        ctxKindsHint: 'A sample of one message kind; expand to view.',
        compactTitle: 'History compaction',
        compactHint: 'Replace older surface messages with one summary, keeping the latest N turns (one turn = one prompt through its final answer, including tool steps). Requires an idle session.',
        compactKeep: 'Keep latest (turns)',
        compactRun: 'Compact',
        compacting: 'Compacting…',
        compactNothing: 'Nothing to compact.',
        compactFailed: 'Compaction failed',
        compactIdleHint: 'Compaction generates a summary with the model; a running session cannot be compacted. Try after the turn ends.',
        turnsLabel: 'turns',
        summaryModel: 'model summary',
        summaryFallback: 'fallback summary',
        summaryNone: 'no summary',
        summaryFailed: 'summary failed',
        summaryTip: 'Where this summary came from: model = generated by this session\u2019s model; fallback = extractive fallback (often poor; regenerate it)',
        regenBusy: 'Generating…',
        previewTitle: 'Latest surface messages',
        previewKeepTag: 'keep',
        previewCompactTag: 'will compact',
        showing: 'showing',
        previewLoading: 'Loading…',
        previewEmpty: '(empty)',
        previewFailed: 'Preview failed',
        pSystem: 'System',
        pUser: 'User',
        pAssistant: 'Assistant',
        pTool: 'Tool result',
      },
    }

    function localeOf(ctx) {
      try {
        return String(ctx.locale.getSnapshot().active || 'zh')
      } catch {
        return 'zh'
      }
    }

    function dictFor(ctx) {
      return localeOf(ctx).toLowerCase().startsWith('zh') ? STRINGS.zh : STRINGS.en
    }

    function fmt(n) {
      return typeof n === 'number' ? n.toLocaleString('en-US') : '—'
    }

    function estimateTokens(text) {
      const value = String(text ?? '')
      let cjk = 0
      for (const ch of value) {
        const code = ch.codePointAt(0)
        if ((code >= 0x2e80 && code <= 0x9fff) || (code >= 0xf900 && code <= 0xfaff) || (code >= 0xff00 && code <= 0xffef)) cjk++
      }
      return cjk + Math.round((value.length - cjk) / 4)
    }

    function clampNumber(value, min, max) {
      return Math.min(max, Math.max(min, value))
    }

    async function call(ctx, method, payload, signal) {
      const response = await ctx.connection.rpc.call('/api', method, payload, signal)
      if (!response || response.ok !== true) {
        throw new Error(response?.error?.message || 'request failed')
      }
      return response.value
    }

    function workbenchError(error, t) {
      const conflict = /\b(BLOCK_EDIT_CONFLICT|BLOCK_DISK_CHANGED|CANVAS_REVISION_CHANGED|CANVAS_REBUILD_SELECTION_CHANGED|ONCE_CONFIGURATION_CHANGED|STATE_FILE_CHANGED|CONTEXT_POLICY_FILE_CHANGED|ONCE_CONSUMPTION_WRITE_FAILED|CONTEXT_OPERATION_FAILED)\b/.exec(error?.message)?.[1]
      const conflicts = {
        BLOCK_EDIT_CONFLICT: ['块在编辑期间已变化。当前草稿仍保留，请核对最新版本。', 'This block changed while editing. Your draft is preserved. Review the latest version.'],
        BLOCK_DISK_CHANGED: ['磁盘文件已变化或尚未同步。请先重扫，再核对并重试。', 'The file changed or needs syncing. Rescan and review it before retrying.'],
        CANVAS_REVISION_CHANGED: ['画布已变化，请刷新后重试。', 'The canvas changed. Refresh and retry.'],
        CANVAS_REBUILD_SELECTION_CHANGED: ['待删除的块已变化，请重新核对确认。', 'The blocks to be removed changed. Review the new selection.'],
        STATE_FILE_CHANGED: ['工作台状态文件已被外部修改。已停止覆盖，请核对文件并重启。', 'The state file was changed externally. Review it and restart.'],
        CONTEXT_POLICY_FILE_CHANGED: ['策略文件已被外部修改。已停止覆盖，请核对文件并重启。', 'The policy file was changed externally. Review it and restart.'],
        ONCE_CONFIGURATION_CHANGED: ['一次性注入内容在请求组装后已改变。请检查后重新发送。', 'One-shot injection changed after request assembly. Review it and resend.'],
        ONCE_CONSUMPTION_WRITE_FAILED: ['无法写入一次性注入的消费记录，本次请求未继续。', 'The one-shot consumption could not be saved. The request was stopped.'],
        CONTEXT_OPERATION_FAILED: ['上下文操作失败，请检查宿主状态后重试。', 'The context operation failed. Check DSH and retry.'],
      }
      if (conflict) return conflicts[conflict][t.tabCanvas === '画布' ? 0 : 1]
      if (error.message.includes('CONTEXT_POLICY_READ_ONLY')) {
        return t.tabCanvas === '画布' ? '上下文策略文件无法读取。请退出 DSH，检查或恢复 context-policies.json，再重新启动。'
          : 'Could not read context-policies.json. Close DSH, check or restore the file, then restart.'
      }
      if (/\bSTATE_READ_ONLY\b/.test(error.message)) {
        return t.tabCanvas === '画布' ? '工作台状态无法读取，已停止写入。请退出 DSH，检查或恢复 state.json，再重新启动。'
          : 'Could not read state.json. Writes are disabled. Close DSH, check or restore the file, then restart.'
      }
      const selectedModelFailed = error.message.includes('SUMMARY_SELECTED')
      const model = /\bMODEL_(LIMIT|CONTEXT|NETWORK|CONTENT|UNKNOWN|EMPTY)(?:: (.*))?$/.exec(error.message)
      if (model) {
        const messages = {
          LIMIT: ['当前模型的额度或并发受限。可切换模型，或稍后重试。', 'Model quota or concurrency is limited. Switch models or try again later.'],
          CONTEXT: ['输入超出当前模型的上下文限制。可缩小范围或切换模型。', 'This exceeds the model context limit. Reduce the input or switch models.'],
          NETWORK: ['模型请求遇到网络错误或超时。可重试或切换模型。', 'Model request failed or timed out. Retry or switch models.'],
          CONTENT: ['模型供应商拒绝了这段内容。请检查输入。', 'The provider rejected this content. Review the input.'],
          EMPTY: ['模型没有返回正文，可能是推理占满了输出预算。可降低推理强度或换用支持摘要的模型。', 'The model returned no text; reasoning may have consumed the output budget. Lower the reasoning effort or switch models.'],
          UNKNOWN: ['模型调用失败。', 'Model request failed.'],
        }
        const message = messages[model[1]][t.tabCanvas === '画布' ? 0 : 1]
        const prefix = selectedModelFailed ? (t.tabCanvas === '画布' ? '指定摘要模型调用失败。' : 'The selected summary model failed. ') : ''
        const text = selectedModelFailed && model[1] === 'UNKNOWN' ? prefix.trim() : prefix + message
        return model[2] ? text + ' ' + model[2] : text
      }
      const catalogError = /\b(MODEL_CATALOG_UNAVAILABLE|MODEL_CATALOG_TIMEOUT|MODEL_PROVIDER_UNAVAILABLE|MODEL_SELECTION_UNAVAILABLE|MODEL_COMPACTION_UNAVAILABLE|NO_MODEL|LLM_UNAVAILABLE)\b/.exec(error.message)?.[1]
      if (catalogError) {
        const labels = {
          MODEL_CATALOG_TIMEOUT: ['读取模型目录超时，请稍后重试。', 'The model catalog timed out. Try again.'],
          MODEL_CATALOG_UNAVAILABLE: ['暂时无法读取 DSH 模型列表，请检查模型配置后刷新。', 'Could not load the DSH model catalog. Check its configuration and refresh.'],
          MODEL_PROVIDER_UNAVAILABLE: ['该供应商当前未启用。', 'This provider is inactive.'],
          MODEL_SELECTION_UNAVAILABLE: ['该模型不在当前 DSH 模型列表中。', 'This model is missing from the current DSH catalog.'],
          MODEL_COMPACTION_UNAVAILABLE: ['当前压缩引擎未接受指定模型。', 'The compaction engine could not apply the selected model.'],
          NO_MODEL: ['当前会话没有可用模型。', 'No model is available for this session.'],
          LLM_UNAVAILABLE: ['DSH 模型服务当前不可用。', 'The DSH model service is unavailable.']
        }
        return labels[catalogError][t.tabCanvas === '画布' ? 0 : 1]
      }
      if (error.message.includes('FOLDER_SELECTION_CHANGED')) {
        return t.tabCanvas === '画布' ? '所选块的归属或状态已变化，请重新打开工作台再选择。' : 'The selected blocks have changed. Reopen the workbench and select them again.'
      }
      if (error.message.includes('GROUP_CHANGED') || error.message.includes('MERGE_SOURCES_CHANGED')) {
        return t.tabCanvas === '画布' ? '成员或顺序已变化，请核对后重试。' : 'Members or order have changed. Check before retrying.'
      }
      if (error.message.endsWith('GROUP_NOT_FREE')) {
        return t.tabCanvas === '画布' ? '只有未加入任何注入链的活跃块才能入组。' : 'Only active blocks outside all injection chains can join a group.'
      }
      return error.message.includes('BLOCK_IN_OTHER_STACK') ? t.canvasAlreadyInOther : error.message
    }

    // ------------------------------------------------------------ window store
    let uiState = { open: false, sessionId: null }
    // Serialize workbench mutations so a state read never races an in-flight write.
    let pendingWrites = Promise.resolve()
    const uiListeners = new Set()
    function emitUi() {
      for (const listener of uiListeners) listener()
    }
    const ui = {
      get: () => uiState,
      subscribe(listener) {
        uiListeners.add(listener)
        return () => uiListeners.delete(listener)
      },
      open(sessionId) {
        uiState = { open: true, sessionId }
        emitUi()
      },
      follow(sessionId) {
        if (uiState.sessionId === sessionId) return
        uiState = { ...uiState, sessionId }
        emitUi()
      },
      close() {
        uiState = { ...uiState, open: false }
        emitUi()
      },
    }
    function useUi() {
      return React.useSyncExternalStore(ui.subscribe, ui.get, ui.get)
    }

    const MODES = ['minimal', 'normal', 'full']
    const KINDS = ['rule', 'fact', 'task', 'turn', 'note']

    const TOOL_GROUPS = [
      { id: 'fs', label: '文件与命令', keywords: ['bash', 'repository', 'file', 'discover', 'working_directory', 'read_image', 'ops_'], tools: ['ops_bash', 'ops_glob', 'ops_grep', 'ops_inspect_local_file', 'write', 'edit', 'working_directory', 'read_image', 'ops_discover_tools'] },
      { id: 'web', label: '网络', keywords: ['web'], tools: ['web_search', 'web_fetch'] },
      { id: 'memory', label: '记忆', keywords: ['memory'], tools: ['memory_core', 'memory_delete', 'memory_list', 'memory_read', 'memory_search', 'memory_write'] },
      { id: 'task', label: '任务与目标', keywords: ['todo', 'goal'], tools: ['todo_write', 'create_goal', 'get_goal', 'update_goal'] },
      { id: 'jobs', label: '后台任务', keywords: ['job'], tools: ['job_list', 'job_output', 'job_kill'] },
      { id: 'agents', label: '子代理与协作', keywords: ['agent', 'subagent'], tools: ['list_agents', 'send_message', 'wait_agent', 'subagent', 'subagent_fork', 'list_subagent_models'] },
      { id: 'schedule', label: '日程', keywords: ['schedule'], tools: ['schedule_list', 'schedule_create', 'schedule_view', 'schedule_edit'] },
      { id: 'video', label: '视频与图形', keywords: ['motion', 'audio', 'shotcraft', 'mg_style', 'diagram', 'drawio'], tools: ['motion_assets', 'motion_audio', 'motion_audio_verify', 'motion_export', 'motion_preview', 'motion_project', 'motion_qa', 'motion_render', 'motion_sfx', 'motion_spec', 'motion_sync', 'motion_task', 'motion_voice', 'audio_asset', 'mg_style', 'shotcraft_search', 'diagram_read', 'diagram_apply', 'diagram_export'] },
      { id: 'office', label: 'Office 与 PDF', keywords: ['pdf', 'office', 'present', 'dependencies'], tools: ['pdf_extract', 'pdf_ping', 'pdf_read', 'load_workspace_dependencies', 'present'] },
      { id: 'qq', label: 'QQ', keywords: ['qq'], tools: ['notify_qq', 'send_to_qq', 'qq_session_control'] },
      { id: 'skills', label: '技能', keywords: ['skill'], tools: ['skill'] },
      { id: 'dsh', label: '插件与 DSH', keywords: ['plugin', 'cordis', 'persona'], tools: ['plugin_manager', 'cordis_inspect_list', 'cordis_inspect_query', 'persona'] },
      { id: 'other', label: '其他', keywords: [], tools: ['ask_user_question', 'workflow'] },
    ]

    function sectionsForGroup(draft, group) {
      if (group.keywords.length === 0) return []
      return draft.sections
        .filter((section) => {
          const name = section.name.toLowerCase()
          if (name === 'memory-workbench' || name.includes('workbench')) return false
          return group.keywords.some((keyword) => name.includes(keyword))
        })
        .map((section) => section.name)
    }

    function kindLabel(t, kind) {
      return kind === 'rule' ? t.filterRule : kind === 'fact' ? t.filterFact : kind === 'task' ? t.filterTask : kind === 'turn' ? t.filterTurn : t.filterNote
    }

    function retainLabel(t, retain) {
      if (retain === 'original') return t.retainOriginal
      return { 'summary-full': t.retainFull, 'summary-brief': t.retainBrief }[retain] ?? t.retainDetailed
    }

    function retainPreview(block, tiers = {}) {
      const body = block.body ?? ''
      if (block.status === 'trashed') return { text: '', limit: null }
      if (block.retain === 'original') return { text: body, limit: null }
      const retain = Object.hasOwn(tiers, block.retain) ? block.retain : 'summary-detailed'
      const fallback = block.summary?.trim() || body
      // Match host.blockText: each summary tier resolves independently with its own char cap.
      const chars = tiers[retain]?.chars ?? null
      const text = block.summaries?.[retain]?.trim() || fallback
      const clipped = chars === null ? text : Array.from(text).slice(0, chars).join('')
      return { text: clipped, limit: chars }
    }

    function retainSize(block, t, tiers) {
      const { text } = retainPreview(block, tiers)
      return `${fmt(Array.from(text).length)} ${t.chars} · ~${fmt(estimateTokens(text))} ${t.tokens}`
    }

    // 每段/每条上下文「保留有什么用 / 去掉会丢什么」的注解。
    // 名字认不出来就退回通用说明，宁可保守也不要瞎编。
    function sectionNote(t, section) {
      const name = String(section.name ?? '').toLowerCase()
      const tokens = typeof section.tokens === 'number' ? section.tokens : Math.round((section.chars ?? 0) / 4)
      let what = t.noteGeneric
      let drop = t.noteGenericDrop
      if (name === 'harness:identity') {
        what = t.noteIdentity
        drop = t.noteIdentityDrop
      } else if (name.includes('persona')) {
        what = t.notePersona
        drop = t.notePersonaDrop
      } else if (name.startsWith('tool:')) {
        what = `${t.noteTool}：${section.name.slice(5)}`
        drop = t.noteToolDrop
      } else if (name.includes('workbench')) {
        what = t.noteWorkbench
        drop = t.noteWorkbenchDrop
      } else if (name.includes('memory')) {
        what = t.noteMemory
        drop = t.noteMemoryDrop
      } else if (name.includes('file-reference') || name.includes('deliverable')) {
        what = t.noteFileRef
        drop = t.noteFileRefDrop
      } else if (name.includes('plan')) {
        what = t.notePlan
        drop = t.notePlanDrop
      }
      return { what, drop, tokens }
    }

    function contextNote(t, context) {
      const name = String(context.name ?? '').toLowerCase()
      const tokens = typeof context.tokens === 'number' ? context.tokens : Math.round((context.chars ?? 0) / 4)
      if (context.required === true) return { what: t.noteContextRequired, drop: null, tokens }
      let what = t.noteContextGeneric
      let drop = t.noteContextGenericDrop
      if (name.includes('time')) {
        what = t.noteContextTime
        drop = t.noteContextTimeDrop
      } else if (name.includes('skill')) {
        what = t.noteContextSkill
        drop = t.noteContextSkillDrop
      } else if (name.includes('memory')) {
        what = t.noteContextMemory
        drop = t.noteContextMemoryDrop
      } else if (name.includes('runtime') || name.includes('environment') || name.includes('context')) {
        what = t.noteContextRuntime
        drop = t.noteContextRuntimeDrop
      }
      return { what, drop, tokens }
    }

    function notesLine(t, note) {
      return h(
        'span',
        { className: 'mw-ctx-note' },
        h('span', { className: 'mw-note-good' }, `${t.keepLabel}：${note.what}`),
        note.drop === null || note.drop === undefined
          ? null
          : h('span', { className: 'mw-note-bad' }, `${t.dropLabel}：${note.drop}（省 ~${fmt(note.tokens)} token）`),
      )
    }

    function surfaceRoleLabel(t, role) {
      if (role === 'system') return t.pSystem
      if (role === 'user') return t.pUser
      if (role === 'assistant') return t.pAssistant
      if (role === 'tool') return t.pTool
      return role
    }

    // ------------------------------------------------------------ components
    function workspaceSelection(ctx) {
      const selection = ctx.uiWorkspace?.selection
      return typeof selection?.getSnapshot === 'function' && typeof selection?.subscribe === 'function' ? selection : null
    }

    function followWorkspace(ctx) {
      const selection = workspaceSelection(ctx)
      if (!selection) return undefined
      const update = () => ui.follow(selection.getSnapshot()?.sessionId ?? null)
      const unsubscribe = selection.subscribe(update)
      update()
      return unsubscribe
    }

    function Entry({ ctx, sessionId }) {
      const t = dictFor(ctx)
      const selection = workspaceSelection(ctx)
      React.useLayoutEffect(() => { if (!selection) ui.follow(sessionId ?? null) }, [selection, sessionId])
      return h(
        'button',
        {
          type: 'button',
          className: 'mw-trigger',
          title: t.open,
          onClick: () => ui.open(selection ? selection.getSnapshot()?.sessionId ?? null : sessionId ?? null),
        },
        t.tab,
      )
    }

    function BlockDialog({ ctx, block, latestBlock, t, retainTiers = {}, onDone, onRegenerate, group, onEditGroup }) {
      const openedBlock = React.useRef(block).current
      const [baseVersion, setBaseVersion] = React.useState(block?.version ?? 1)
      const [conflict, setConflict] = React.useState(false)
      const [title, setTitle] = React.useState(block?.title ?? '')
      const [body, setBody] = React.useState(block?.body ?? '')
      const originalBody = openedBlock?.body ?? ''
      const bodyLimit = Math.max(20000, originalBody.length)
      const source = body.slice(0, bodyLimit)
      const [drafts, setDrafts] = React.useState(() => new Map([[originalBody, { ...block?.summaries }]]))
      const [clearedLegacy, setClearedLegacy] = React.useState(false)
      const [summaryOrigin, setSummaryOrigin] = React.useState(null)
      const [kind, setKind] = React.useState(block?.kind ?? 'note')
      const [retain, setRetain] = React.useState(Object.hasOwn(retainTiers, block?.retain) ? block.retain : 'summary-detailed')
      const [busy, setBusy] = React.useState(false)
      const [error, setError] = React.useState(null)
      const [request, setRequest] = React.useState(null)
      const abortSummary = React.useRef(null)
      const [regenError, setRegenError] = React.useState(null)
      const locale = (zh, en) => t.tabCanvas === '画布' ? zh : en
      const tier = retain === 'original' ? 'summary-detailed' : retain
      const variants = drafts.get(source) ?? {}
      const allVariantsEmpty = Object.values(variants).every((value) => !value?.trim())
      const legacySummary = (!clearedLegacy || !allVariantsEmpty) && source === originalBody ? openedBlock?.summary ?? '' : ''
      const summary = Object.hasOwn(variants, tier) ? variants[tier] : legacySummary
      const previewBlock = { body: source, summaries: variants, summary: legacySummary, retain, status: block?.status }
      const effectiveLimit = retainPreview(previewBlock, retainTiers).limit
      const summaryLength = Array.from(summary.trim()).length
      const cacheHit = Boolean(variants[tier]?.trim())
      const storeDraft = (bodyKey, tierKey, text, origin = 'manual') => {
        setDrafts((prev) => {
          const next = new Map(prev)
          next.set(bodyKey, { ...next.get(bodyKey), [tierKey]: text })
          return next
        })
        if (text === '' && bodyKey === originalBody) setClearedLegacy(true)
        if (origin) setSummaryOrigin(origin)
      }

      React.useEffect(() => {
        const onKey = (event) => {
          if (event.key === 'Escape' && !busy) onDone(null)
        }
        window.addEventListener('keydown', onKey)
        return () => window.removeEventListener('keydown', onKey)
      }, [busy, onDone])
      React.useEffect(() => () => abortSummary.current?.abort(), [])

      const save = async () => {
        if (title.trim() === '' || body.trim() === '') return
        setBusy(true)
        setError(null)
        setConflict(false)
        try {
          const patch = { title, body: source, summary: legacySummary, summaries: variants, kind, retain }
          if (block === null) await onDone({ action: 'createBlock', block: patch })
          else {
            const changed = {}
            for (const key of ['title', 'body', 'kind', 'retain']) {
              if (patch[key] !== openedBlock[key]) changed[key] = patch[key]
            }
            if (clearedLegacy && allVariantsEmpty && openedBlock.summary) changed.summary = ''
            if (JSON.stringify(variants) !== JSON.stringify(openedBlock.summaries ?? {})) changed.summaries = variants
            if ((Object.hasOwn(changed, 'summaries') || Object.hasOwn(changed, 'summary')) && summaryOrigin) {
              changed.summarySource = summaryOrigin
            }
            if (Object.keys(changed).length) {
              await onDone({ action: 'updateBlock', id: block.id, expectedVersion: baseVersion, patch: changed })
            } else await onDone(null)
          }
        } catch (err) {
          if (/\bBLOCK_EDIT_CONFLICT\b/.test(err?.message)) setConflict(true)
          setError(workbenchError(err, t))
        } finally {
          setBusy(false)
        }
      }

      // 只生成、不保存：把当前编辑框里的正文交给宿主模型，结果填进摘要框
      const regenerate = async (force = false, useSessionModel = false) => {
        if (!onRegenerate || abortSummary.current || retain === 'original' || (cacheHit && !force) || !source.trim()) return
        const controller = new AbortController()
        abortSummary.current = controller
        setRequest({ source, tier })
        setRegenError(null)
        try {
          const result = await onRegenerate(source, tier, controller.signal, useSessionModel)
          if (controller.signal.aborted) return
          if (result?.error) throw new Error(result.error)
          if (typeof result?.summary === 'string' && result.summary.trim()) storeDraft(source, tier, result.summary, 'model')
        } catch (err) {
          if (!controller.signal.aborted) setRegenError({ source, tier, message: err.message })
        } finally {
          abortSummary.current = null
          if (!controller.signal.aborted) setRequest(null)
        }
      }

      return h(
        'div',
        {
          className: 'mw-dialog-layer',
          onMouseDown: (event) => {
            if (event.target === event.currentTarget && !busy) onDone(null)
          },
        },
        h(
          'div',
          { className: 'mw-dialog' },
          h(
            'div',
            { className: 'mw-dialog-head' },
            h('strong', null, block === null ? t.newBlock : t.edit),
            h('button', { type: 'button', className: 'mw-close', onClick: () => onDone(null) }, '×'),
          ),
          h(
            'div',
            { className: 'mw-dialog-body' },
            h(
              'div',
              { className: 'mw-dialog-main' },
              h('label', { className: 'mw-field' }, t.titleLabel, h('input', { className: 'mw-input', 'data-autofocus': true, value: title, onChange: (e) => setTitle(e.target.value) })),
              h('label', { className: 'mw-field mw-grow' }, t.bodyLabel, h('textarea', {
                className: 'mw-textarea mw-body-input', value: body, maxLength: bodyLimit,
                onChange: (e) => setBody(e.target.value),
              })),
            ),
            h(
              'div',
              { className: 'mw-dialog-side' },
              h('label', { className: 'mw-field' }, t.kindLabel, h('select', { className: 'mw-select', value: kind, onChange: (e) => setKind(e.target.value) }, KINDS.map((value) => h('option', { value, key: value }, kindLabel(t, value))))),
              h('label', { className: 'mw-field' }, t.retainLabel, h('select', { className: 'mw-select', value: retain, onChange: (e) => setRetain(e.target.value) },
                Object.entries(retainTiers).map(([value, { chars }]) => h('option', { value, key: value },
                  chars === null ? retainLabel(t, value) : `${retainLabel(t, value)} · ≤${chars} ${t.chars}`,
                )),
              )),
              h('span', { className: 'mw-muted', 'aria-live': 'polite' }, t.retainSize + ' · ' + retainSize(previewBlock, t, retainTiers)),
              retain === 'summary-full' && !cacheHit && summaryLength > 0
                ? h('span', { className: 'mw-muted' }, locale(
                  `沿用已有摘要（${summaryLength} 字符）。可生成完全档。`,
                  `Using the existing summary (${summaryLength} characters). You can generate the full tier.`,
                ))
                : null,
              h(
                'div',
                { className: 'mw-field mw-grow' },
                h(
                  'div',
                  { className: 'mw-row' },
                  h('span', { className: 'mw-muted' }, t.summaryLabel),
                  h(
                    'button',
                    {
                      type: 'button',
                      className: 'mw-mini',
                      disabled: Boolean(request || cacheHit) || !source.trim() || retain === 'original',
                      onClick: () => regenerate(),
                    },
                    request?.source === source && request?.tier === tier ? t.regenBusy
                      : cacheHit ? locale('已缓存此档', 'Tier cached') : locale('生成此档', 'Generate tier'),
                  ),
                  cacheHit ? h('button', { type: 'button', className: 'mw-mini', disabled: Boolean(request) || retain === 'original', onClick: () => regenerate(true) }, locale('重新生成此档', 'Regenerate this tier')) : null,
                  cacheHit ? h('button', { type: 'button', className: 'mw-mini', disabled: Boolean(request), onClick: () => storeDraft(source, tier, '') }, locale('清除此档草稿', 'Clear tier draft')) : null,
                ),
                h('textarea', {
                  className: 'mw-textarea mw-summary-input', value: summary,
                  readOnly: retain === 'original' || (request?.source === source && request?.tier === tier),
                  onChange: (e) => storeDraft(source, tier, e.target.value),
                }),
                retain !== 'original' && effectiveLimit !== null && summaryLength > effectiveLimit ? h('p', { className: 'mw-muted' },
                  locale(`草稿 ${summaryLength} 字符，按当前上限预览注入量。`, `Draft has ${summaryLength} characters. The preview reflects the injection cap.`),
                ) : null,
                regenError?.source === source && regenError?.tier === tier ? h('div', { className: 'mw-row' },
                  h('p', { className: 'mw-error' }, workbenchError(new Error(regenError.message), t)),
                  regenError.message.includes('SUMMARY_SELECTED') ? h('button', { type: 'button', className: 'mw-mini', disabled: Boolean(request),
                    onClick: () => regenerate(true, true) }, locale('用会话模型重试', 'Retry with session model')) : null,
                ) : null,
              ),
              error ? h('div', { className: 'mw-row' },
                h('p', { className: 'mw-error', role: 'alert' }, error),
                conflict && latestBlock && latestBlock.version > baseVersion ? h('button', {
                  type: 'button', className: 'mw-mini', disabled: busy,
                  onClick: () => { setBaseVersion(latestBlock.version); setConflict(false); setError(null) },
                }, locale(`基于最新 v${latestBlock.version} 继续保存`, `Rebase onto v${latestBlock.version} to save`)) : null,
              ) : null,
            ),
          ),
          h(
            'div',
            { className: 'mw-dialog-foot' },
            group ? h('div', { className: 'mw-row mw-group-entry' },
              h('span', null, locale('合并记忆块组（' + group.blocks.length + ' 块）', 'Merge memory group (' + group.blocks.length + ')')),
              h('button', { type: 'button', className: 'mw-mini', disabled: busy || Boolean(request), onClick: onEditGroup },
                locale('编辑记忆块组', 'Edit memory group')),
            ) : null,
            h('button', { type: 'button', className: 'mw-button', disabled: busy || Boolean(request) || title.trim() === '' || body.trim() === '', onClick: save }, busy ? t.saving : t.save),
            h('button', { type: 'button', className: 'mw-mini', onClick: () => onDone(null) }, t.cancel),
          ),
        ),
      )
    }

    function GroupDialog({ ctx, data, group, t, mutate, onClose, onBack, onEditMember }) {
      const locale = (zh, en) => t.tabCanvas === '画布' ? zh : en
      const members = (group?.blocks ?? []).map((id) => data.blocks.find((block) => block.id === id)).filter(Boolean)
      const [title, setTitle] = React.useState(() => members.map(({ title }) => title).join(' + ').slice(0, 200))
      const [retain, setRetain] = React.useState('original')
      const [draft, setDraft] = React.useState(null)
      const [summary, setSummary] = React.useState(null)
      const [useModel, setUseModel] = React.useState(false)
      const [modelBusy, setModelBusy] = React.useState(false)
      const [selectedModelFailed, setSelectedModelFailed] = React.useState(false)
      const [busy, setBusy] = React.useState(false)
      const [error, setError] = React.useState(null)
      const [copyStatus, setCopyStatus] = React.useState('')
      const modelRequest = React.useRef(null)
      const groupId = group?.id
      const membersKey = JSON.stringify(members.map(({ id, version, updatedAt, summary, summarySource }) =>
        [id, version, updatedAt, summary, summarySource]))
      const draftKey = groupId + ':' + membersKey
      const preview = draft?.key === draftKey ? draft : null

      React.useEffect(() => {
        if (!groupId) return undefined
        const controller = new AbortController()
        modelRequest.current?.abort()
        modelRequest.current = null
        setUseModel(false)
        setSummary(null)
        setModelBusy(false)
        void call(ctx, 'memory-workbench.groupDraft', { sessionId: data.sessionId, groupId }, controller.signal)
          .then((value) => { if (!controller.signal.aborted) setDraft({ ...value, key: draftKey }) })
          .catch((failure) => { if (!controller.signal.aborted) setError(workbenchError(failure, t)) })
        return () => { controller.abort(); modelRequest.current?.abort() }
      }, [ctx, data.sessionId, draftKey])

      React.useEffect(() => {
        const onKey = (event) => { if (event.key === 'Escape' && !busy) onClose() }
        window.addEventListener('keydown', onKey)
        return () => window.removeEventListener('keydown', onKey)
      }, [busy, onClose])

      const generate = async (useSessionModel = false) => {
        if (!preview || modelRequest.current) return
        const controller = new AbortController()
        modelRequest.current = controller
        setModelBusy(true)
        setSelectedModelFailed(false)
        setError(null)
        setSummary(null)
        try {
          const result = await call(ctx, 'memory-workbench.mergeDraft', {
            sessionId: data.sessionId, groupId, ids: group.blocks, method: 'model', useSummaries: true, useSessionModel,
          }, controller.signal)
          if (controller.signal.aborted || result.cancelled) return
          if (result.snapshot !== preview.snapshot) throw new Error('MERGE_SOURCES_CHANGED')
          setSummary(result.body)
        } catch (failure) {
          if (!controller.signal.aborted) {
            setSelectedModelFailed(failure.message.includes('SUMMARY_SELECTED'))
            setError(workbenchError(failure, t))
          }
        } finally {
          if (modelRequest.current === controller) {
            modelRequest.current = null
            setModelBusy(false)
          }
        }
      }

      const useCombinedSummary = () => {
        modelRequest.current?.abort()
        modelRequest.current = null
        setModelBusy(false)
        setUseModel(false)
        setError(null)
      }

      const copyAll = async () => {
        setBusy(true)
        setError(null)
        setCopyStatus('')
        let copied = 0
        try {
          for (const { id } of members) {
            await mutate({ action: 'duplicateBlock', id, freeCopy: true, position: {
              x: group.x + GROUP_W + 32 + (copied % 2) * (CARD_W + 16),
              y: group.y + Math.floor(copied / 2) * (CARD_SPACING_H + 16),
            } })
            copied++
          }
        } catch (failure) {
          setError(workbenchError(failure, t))
        } finally {
          if (copied) setCopyStatus(locale('已复制 ' + copied + ' 块', 'Copied ' + copied + ' blocks'))
          setBusy(false)
        }
      }

      const merge = async () => {
        if (!preview || (useModel && !summary)) return
        setBusy(true)
        setError(null)
        try {
          await mutate({ action: 'mergeGroup', groupId, title, retain, snapshot: preview.snapshot,
            method: useModel ? 'model' : 'direct', ...(useModel ? { summary } : {}) })
          onClose()
        } catch (failure) {
          setError(workbenchError(failure, t))
        } finally {
          setBusy(false)
        }
      }

      const heading = locale('编辑·记忆块组', 'Edit memory group')
      return h('div', { className: 'mw-dialog-layer', onMouseDown: (event) => {
        if (event.target === event.currentTarget && !busy) onClose()
      } },
        h('div', { className: 'mw-dialog', role: 'dialog', 'aria-modal': true, 'aria-label': heading },
          h('header', { className: 'mw-dialog-head' },
            h('button', { type: 'button', className: 'mw-mini', disabled: busy, onClick: onBack },
              locale('← 返回编辑块', '← Return to block editor')),
            h('strong', null, heading),
            h('button', { type: 'button', className: 'mw-close', disabled: busy, onClick: onClose }, '×'),
          ),
          h('div', { className: 'mw-dialog-body' },
            h('div', { className: 'mw-dialog-main' },
              h('label', { className: 'mw-field' }, t.titleLabel,
                h('input', { className: 'mw-input', value: title, maxLength: 200, disabled: busy, onChange: (event) => setTitle(event.target.value) })),
              h('label', { className: 'mw-field' }, t.retainLabel,
                h('select', { className: 'mw-select', value: retain, disabled: busy, onChange: (event) => setRetain(event.target.value) },
                  Object.keys(data.retainTiers).map((id) => h('option', { key: id, value: id }, retainLabel(t, id))))),
              h('label', { className: 'mw-field mw-grow' }, locale('全文预览', 'Full text'),
                h('textarea', { className: 'mw-textarea mw-body-input', readOnly: true, value: preview?.body ?? '' })),
            ),
            h('div', { className: 'mw-dialog-side' },
              h('ol', { className: 'mw-group-members', 'aria-label': locale('成员顺序', 'Member order') }, members.map((block) =>
                h('li', { key: block.id },
                  h('button', { type: 'button', className: 'mw-mini', disabled: busy, onClick: () => onEditMember(block.id) }, block.title),
                  h('div', { className: 'mw-muted' }, [kindLabel(t, block.kind), retainLabel(t, block.retain),
                    summaryBadgeOf(block, t)?.text ?? (block.summarySource === 'manual' ? locale('拼接', 'Combined')
                      : block.summary?.trim() || Object.keys(block.summaries ?? {}).length
                        ? locale('来源未记录', 'Source unrecorded') : t.summaryNone)].join(' · ')),
                ))),
              h('label', { className: 'mw-check' }, h('input', {
                type: 'checkbox', checked: useModel, disabled: busy || !preview,
                onChange: (event) => {
                  if (event.target.checked) {
                    setUseModel(true)
                    void generate()
                  } else useCombinedSummary()
                },
              }), locale('调用模型生成合并摘要', 'Generate a merged summary with the model')),
              modelBusy ? h('span', { role: 'status' }, t.regenBusy) : null,
              useModel && preview?.modelTruncated ? h('span', { className: 'mw-muted', role: 'status' },
                locale('模型输入已截断，全文预览保持完整。', 'Model input was trimmed. The full-text preview is intact.')) : null,
              useModel ? h('div', { className: 'mw-row' },
                !modelBusy && !summary ? h('button', {
                  type: 'button', className: 'mw-mini', disabled: busy, onClick: () => void generate(),
                }, locale('重试', 'Retry')) : null,
                selectedModelFailed && !modelBusy ? h('button', { type: 'button', className: 'mw-mini', disabled: busy,
                  onClick: () => void generate(true) }, locale('用会话模型重试', 'Retry with session model')) : null,
                h('button', { type: 'button', className: 'mw-mini', disabled: busy, onClick: useCombinedSummary },
                  locale('改用拼接摘要', 'Use combined summary')),
              ) : null,
              h('label', { className: 'mw-field mw-grow' }, t.summaryLabel,
                h('textarea', { className: 'mw-textarea mw-summary-input', readOnly: true, value: useModel ? summary ?? '' : preview?.summary ?? '' })),
              preview?.externalSessions?.length ? h('p', { className: 'mw-error', role: 'alert' }, locale(
                `注意：以下其他会话的注入链仍引用了本组中的记忆块，合并后将一并移除这些引用：${preview.externalSessions.map(({ label }) => label).join('、')}`,
                `Note: Other sessions still reference blocks in this group. Merging will remove those references: ${preview.externalSessions.map(({ label }) => label).join(', ')}`,
              )) : null,
              !group ? h('p', { className: 'mw-error', role: 'alert' }, locale('记忆块组已变化。', 'The memory group has changed.')) : null,
              error ? h('p', { className: 'mw-error', role: 'alert' }, error) : null,
            ),
          ),
          h('footer', { className: 'mw-dialog-foot mw-group-foot' },
            h('span', { role: 'status', className: 'mw-muted' }, copyStatus),
            h('button', { type: 'button', className: 'mw-mini', disabled: busy || !preview, onClick: () => void copyAll() },
              locale('复制全部成员', 'Copy all members')),
            h('span', { className: 'mw-error' }, locale('合并后不可回退；需要保留原块请先复制', 'Merging is irreversible. Copy members first to keep them.')),
            h('button', { type: 'button', className: 'mw-button', disabled: busy || !preview || !title.trim() || modelBusy || (useModel && !summary), onClick: () => void merge() },
              busy ? t.saving : locale('合并记忆块组', 'Merge memory group')),
          ),
        ),
      )
    }

    function emptyContextState(policy) {
      return {
        frequency: policy?.frequency === 'session' ? 'session' : 'once',
        disabledSections: new Set(policy?.disabledSections ?? []),
        sectionOverrides: { ...(policy?.sectionOverrides ?? {}) },
        disabledContexts: new Set(policy?.disabledContexts ?? []),
        contextOverrides: { ...(policy?.contextOverrides ?? {}) },
        denyTools: new Set(policy?.denyTools ?? []),
        disabledKinds: new Set(policy?.disabledKinds ?? []),
      }
    }

    function buildContextPolicy(state) {
      return {
        frequency: state.frequency === 'session' ? 'session' : 'once',
        disabledSections: [...state.disabledSections],
        sectionOverrides: { ...state.sectionOverrides },
        extraSections: [],
        disabledContexts: [...state.disabledContexts],
        contextOverrides: { ...state.contextOverrides },
        extraContexts: [],
        denyTools: [...state.denyTools],
        disabledKinds: [...state.disabledKinds],
      }
    }

    function ContextPage({ ctx, sessionId, t }) {
      const [draft, setDraft] = React.useState(null)
      const [state, setState] = React.useState(null)
      const [phase, setPhase] = React.useState('loading')
      const [error, setError] = React.useState(null)
      const [savePhase, setSavePhase] = React.useState('idle')
      const [saveError, setSaveError] = React.useState(null)
      const [keep, setKeep] = React.useState(2)
      const [compacting, setCompacting] = React.useState(false)
      const [compactInfo, setCompactInfo] = React.useState(null)
      const [previewItems, setPreviewItems] = React.useState(null)
      const [previewMeta, setPreviewMeta] = React.useState(null)
      const previewListRef = React.useRef(null)
      const previewLayoutRef = React.useRef(null)
      const previewTimer = React.useRef(null)
      const [narrow, setNarrow] = React.useState(false)
      const [previewOverride, setPreviewOverride] = React.useState(null)
      const previewVisible = previewOverride ?? !narrow
      const latestKeep = React.useRef(keep)
      latestKeep.current = keep
      const [previewPhase, setPreviewPhase] = React.useState('idle')
      const [previewError, setPreviewError] = React.useState(null)
      const [area, setArea] = React.useState('sections')
      const [query, setQuery] = React.useState('')
      const [statusFilter, setStatusFilter] = React.useState('all')
      const detailList = React.useRef(null)
      const pendingPolicy = React.useRef(null)
      const policyRevision = React.useRef(0)
      const committedState = React.useRef(null)
      const compactAbort = React.useRef(null)
      const mountedRef = React.useRef(false)
      React.useLayoutEffect(() => {
        mountedRef.current = true
        return () => { mountedRef.current = false }
      }, [])
      const previewRequest = React.useRef(null)
      const timer = React.useRef(null)
      const locale = (zh, en) => t.tabCanvas === '画布' ? zh : en

      const load = React.useCallback(async (signal, keepPolicy = false) => {
        if (!keepPolicy) setPhase('loading')
        setError(null)
        try {
          await pendingWrites
          if (signal?.aborted) return
          const value = await call(ctx, 'workbench.context', { sessionId }, signal)
          if (signal?.aborted) return
          setDraft(value)
          if (!keepPolicy) {
            const initial = emptyContextState(value.policy)
            committedState.current = initial
            setState(initial)
          }
          setPhase('ready')
        } catch (err) {
          if (signal && signal.aborted) return
          if (keepPolicy) throw err
          setPhase('error')
          setError(err instanceof Error ? err.message : String(err))
        }
      }, [ctx, sessionId])

      React.useEffect(() => {
        const controller = new AbortController()
        void load(controller.signal)
        return () => controller.abort()
      }, [load])

      const flushSave = React.useCallback(() => {
        clearTimeout(timer.current)
        const next = pendingPolicy.current
        if (!next) return pendingWrites
        pendingPolicy.current = null
        const request = pendingWrites.then(() => call(ctx, 'workbench.contextPolicy', { sessionId, policy: next.policy }))
        pendingWrites = request.then(() => {}, () => {})
        void request.then(() => {
          committedState.current = next.state
          if (mountedRef.current && next.revision === policyRevision.current) setSavePhase('saved')
        }, (error) => {
          if (mountedRef.current && next.revision === policyRevision.current) {
            if (committedState.current) setState(committedState.current)
            setSavePhase('error')
            setSaveError(workbenchError(error, t))
          }
        })
        return request
      }, [ctx, sessionId, t])

      const save = React.useCallback((policy, nextState) => {
        setSavePhase('saving')
        setSaveError(null)
        clearTimeout(timer.current)
        pendingPolicy.current = { policy, state: nextState, revision: ++policyRevision.current }
        timer.current = setTimeout(flushSave, 300)
      }, [flushSave])

      React.useEffect(() => () => {
        void flushSave()
        previewRequest.current?.abort()
        compactAbort.current?.abort()
      }, [flushSave])

      const update = React.useCallback((next) => {
        setState(next)
        save(buildContextPolicy(next), next)
      }, [save])

      const compact = async (useSessionModel = false) => {
        compactAbort.current?.abort()
        const controller = new AbortController()
        compactAbort.current = controller
        setCompacting(true)
        setCompactInfo(null)
        try {
          await flushSave()
          if (controller.signal.aborted) return
          const value = await call(ctx, 'workbench.compact', { sessionId, keep: Number(keep) || 2, useSessionModel }, controller.signal)
          if (controller.signal.aborted || !mountedRef.current) return
          if (value?.compacted) {
            setCompactInfo({ ok: true, text: `已压缩 ${value.replaced} 条 → 1 条摘要（原约 ${value.shadowedTokens} token）` })
          } else {
            setCompactInfo({ ok: true, text: t.compactNothing })
          }
          await load(controller.signal, true)
          await loadPreview()
        } catch (err) {
          if (!controller.signal.aborted && mountedRef.current) {
            setCompactInfo({ ok: false, text: workbenchError(err, t), fallback: err.message.includes('SUMMARY_SELECTED') })
          }
        } finally {
          if (compactAbort.current === controller) compactAbort.current = null
          if (mountedRef.current) setCompacting(false)
        }
      }

      const loadPreview = React.useCallback(async () => {
        clearTimeout(previewTimer.current)
        previewRequest.current?.abort()
        const controller = new AbortController()
        previewRequest.current = controller
        setPreviewPhase('loading')
        setPreviewError(null)
        try {
          const keepTurns = Number(latestKeep.current) || 2
          const value = await call(ctx, 'workbench.surface', { sessionId, limit: 60, keepTurns }, controller.signal)
          if (controller.signal.aborted) return
          if (Array.isArray(value)) {
            setPreviewItems(value)
            setPreviewMeta({ total: value.length, keepTurns })
          } else {
            setPreviewItems(Array.isArray(value?.items) ? value.items : [])
            setPreviewMeta({ total: value?.total ?? 0, keepTurns: value?.keepTurns ?? keepTurns })
          }
          setPreviewPhase('ready')
        } catch (err) {
          if (controller.signal.aborted) return
          setPreviewPhase('error')
          setPreviewError(err instanceof Error ? err.message : String(err))
        }
      }, [ctx, sessionId])

      React.useEffect(() => {
        const node = previewListRef.current
        if (node) node.scrollTop = node.scrollHeight
      }, [previewItems, previewVisible, phase, area])

      React.useLayoutEffect(() => {
        const node = previewLayoutRef.current
        if (!node) return undefined
        const measure = () => setNarrow(node.clientWidth < 920)
        measure()
        const observer = new ResizeObserver(measure)
        observer.observe(node)
        return () => observer.disconnect()
      }, [phase])

      React.useEffect(() => {
        void loadPreview()
        return () => {
          previewRequest.current?.abort()
          clearTimeout(previewTimer.current)
        }
      }, [loadPreview])

      const previewKeepRef = React.useRef(keep)
      React.useEffect(() => {
        if (previewKeepRef.current === keep) return undefined
        previewKeepRef.current = keep
        previewRequest.current?.abort()
        previewTimer.current = setTimeout(() => void loadPreview(), 400)
        return () => clearTimeout(previewTimer.current)
      }, [keep, loadPreview])

      if (phase === 'loading') return h('p', { className: 'mw-muted mw-pad' }, t.loading)
      if (phase === 'error') return h('p', { className: 'mw-error mw-pad' }, `${t.failed}: ${error}`)
      if (!draft || !state) return null


      const search = query.trim().toLocaleLowerCase()
      const matches = (names, enabled) => (!search || names.some((name) => String(name ?? '').toLocaleLowerCase().includes(search)))
        && (statusFilter === 'all' || enabled === (statusFilter === 'enabled'))
      const sections = draft.sections.filter((entry) => matches([entry.name], !state.disabledSections.has(entry.name))).map((section) => {
        const enabled = !state.disabledSections.has(section.name)
        const override = state.sectionOverrides[section.name]
        const text = typeof override === 'string' ? override : section.text
        const note = sectionNote(t, section)
        return h(
          'details',
          { className: 'mw-ctx-entry', key: section.name },
          h(
            'summary',
            { className: 'mw-ctx-head mw-ctx-head-col' },
            h(
              'span',
              { className: 'mw-ctx-line' },
              h('input', {
                type: 'checkbox',
                checked: enabled,
                onClick: (event) => event.stopPropagation(),
                onChange: (event) => {
                  const next = new Set(state.disabledSections)
                  if (event.target.checked) next.delete(section.name)
                  else next.add(section.name)
                  update({ ...state, disabledSections: next })
                },
              }),
              h('span', { className: 'mw-ctx-name' }, section.name),
              h('span', { className: 'mw-muted' }, `${fmt(typeof override === 'string' ? text.length : section.chars)} ${t.chars}`),
              override !== undefined ? h('span', { className: 'mw-ctx2-count' }, locale('已覆盖', 'Overridden')) : null,
            ),
            notesLine(t, note),
          ),
          h('textarea', {
            className: 'mw-textarea',
            value: text,
            onChange: (event) => {
              const next = { ...state.sectionOverrides }
              if (event.target.value === section.text) delete next[section.name]
              else next[section.name] = event.target.value
              update({ ...state, sectionOverrides: next })
            },
          }),
          override !== undefined
            ? h(
                'button',
                {
                  type: 'button',
                  className: 'mw-mini',
                  onClick: () => {
                    const next = { ...state.sectionOverrides }
                    delete next[section.name]
                    update({ ...state, sectionOverrides: next })
                  },
                },
                t.ctxRestore,
              )
            : null,
        )
      })

      const contexts = draft.contexts.filter((entry) => matches([entry.name], entry.required || !state.disabledContexts.has(entry.name))).map((context) => {
        const enabled = context.required || !state.disabledContexts.has(context.name)
        const override = state.contextOverrides[context.name]
        const text = typeof override === 'string' ? override : context.text
        const note = contextNote(t, context)
        return h(
          'details',
          { className: 'mw-ctx-entry', key: context.name },
          h(
            'summary',
            { className: 'mw-ctx-head mw-ctx-head-col' },
            h(
              'span',
              { className: 'mw-ctx-line' },
              h('input', {
                type: 'checkbox',
                checked: enabled,
                disabled: context.required === true,
                onClick: (event) => event.stopPropagation(),
                onChange: (event) => {
                  const next = new Set(state.disabledContexts)
                  if (event.target.checked) next.delete(context.name)
                  else next.add(context.name)
                  update({ ...state, disabledContexts: next })
                },
              }),
              h('span', { className: 'mw-ctx-name' }, context.name),
              h('span', { className: 'mw-muted' }, `${fmt(typeof override === 'string' ? text.length : context.chars)} ${t.chars}`),
              override !== undefined ? h('span', { className: 'mw-ctx2-count' }, locale('已覆盖', 'Overridden')) : null,
              context.required === true ? h('span', { className: 'mw-required' }, t.ctxRequired) : null,
            ),
            notesLine(t, note),
          ),
          context.required === true
            ? h('pre', { className: 'mw-pre' }, text)
            : h('textarea', {
                className: 'mw-textarea',
                value: text,
                onChange: (event) => {
                  const next = { ...state.contextOverrides }
                  if (event.target.value === context.text) delete next[context.name]
                  else next[context.name] = event.target.value
                  update({ ...state, contextOverrides: next })
                },
              }),
          !context.required && override !== undefined
            ? h(
                'button',
                {
                  type: 'button',
                  className: 'mw-mini',
                  onClick: () => {
                    const next = { ...state.contextOverrides }
                    delete next[context.name]
                    update({ ...state, contextOverrides: next })
                  },
                },
                t.ctxRestore,
              )
            : null,
        )
      })

      const grouped = TOOL_GROUPS
        .map((group) => ({ group, items: draft.tools.filter((tool) => group.tools.includes(tool.name)) }))
        .filter((entry) => entry.items.length > 0)
      const knownTools = new Set(TOOL_GROUPS.flatMap((group) => group.tools))
      const ungrouped = draft.tools.filter((tool) => !knownTools.has(tool.name))
      if (ungrouped.length > 0) grouped.push({ group: { id: 'ungrouped', label: '未分组', keywords: [] }, items: ungrouped })

      const tools = grouped.flatMap(({ group, items }) => {
        const visibleTools = items.filter((tool) => matches([group.label, tool.name], !state.denyTools.has(tool.name)))
        if (!visibleTools.length) return []
        const globals = items.filter((tool) => tool.global)
        const denied = globals.filter((tool) => state.denyTools.has(tool.name))
        const allAllowed = denied.length === 0
        const someAllowed = denied.length > 0 && denied.length < globals.length
        const matchedSections = sectionsForGroup(draft, group)
        const toggleGroup = (allowed) => {
          const nextDeny = new Set(state.denyTools)
          for (const tool of globals) {
            if (allowed) nextDeny.delete(tool.name)
            else nextDeny.add(tool.name)
          }
          const nextSections = new Set(state.disabledSections)
          for (const name of matchedSections) {
            if (allowed) nextSections.delete(name)
            else nextSections.add(name)
          }
          update({ ...state, denyTools: nextDeny, disabledSections: nextSections })
        }
        return h(
          'details',
          { className: 'mw-ctx-entry', key: group.id },
          h(
            'summary',
            { className: 'mw-ctx-head' },
            h('input', {
              type: 'checkbox',
              checked: allAllowed,
              disabled: globals.length === 0,
              ref: (element) => {
                if (element) element.indeterminate = someAllowed
              },
              onClick: (event) => event.stopPropagation(),
              onChange: (event) => toggleGroup(event.target.checked),
            }),
            h('span', { className: 'mw-ctx-name' }, group.label),
            h('span', { className: 'mw-muted' }, `${items.length} 个 · 说明段 ${matchedSections.length}`),
          ),
          h(
            'div',
            { className: 'mw-ctx-tools' },
            visibleTools.map((tool) => {
              const lower = tool.name.toLowerCase()
              const matched = draft.sections
                .filter((section) => {
                  const s = section.name.toLowerCase()
                  return s === 'tool:' + lower || s === lower
                })
                .map((section) => section.name)
              return h(
                'details',
                { className: 'mw-ctx-entry mw-ctx-sub', key: tool.name },
                h(
                  'summary',
                  { className: 'mw-ctx-head' },
                  h('input', {
                    type: 'checkbox',
                    checked: !state.denyTools.has(tool.name),
                    disabled: !tool.global,
                    onClick: (event) => event.stopPropagation(),
                    onChange: (event) => {
                      const nextDeny = new Set(state.denyTools)
                      if (event.target.checked) nextDeny.delete(tool.name)
                      else nextDeny.add(tool.name)
                      const nextSections = new Set(state.disabledSections)
                      for (const name of matched) {
                        if (event.target.checked) nextSections.delete(name)
                        else nextSections.add(name)
                      }
                      update({ ...state, denyTools: nextDeny, disabledSections: nextSections })
                    },
                  }),
                  h('span', { className: 'mw-ctx-name' }, tool.name),
                  h('span', { className: 'mw-muted' }, `${fmt(tool.chars)} B${tool.global ? '' : ' · scoped'}`),
                ),
                h('p', { className: 'mw-muted' }, tool.description || t.ctxEmpty),
                h('pre', { className: 'mw-pre' }, JSON.stringify(tool.parameters ?? {}, null, 2)),
              )
            }),
            matchedSections.length > 0
              ? h('p', { className: 'mw-muted' }, `说明段：${matchedSections.join(', ')}`)
              : null,
          ),
        )
      })

      const kinds = draft.kinds.filter((entry) => matches([entry.kind], !state.disabledKinds.has(entry.kind))).map((entry) =>
        h(
          'details',
          { className: 'mw-ctx-entry', key: entry.kind },
          h(
            'summary',
            { className: 'mw-ctx-head' },
            h('input', {
              type: 'checkbox',
              checked: !state.disabledKinds.has(entry.kind),
              onClick: (event) => event.stopPropagation(),
              onChange: (event) => {
                const next = new Set(state.disabledKinds)
                if (event.target.checked) next.delete(entry.kind)
                else next.add(entry.kind)
                update({ ...state, disabledKinds: next })
              },
            }),
            h('span', { className: 'mw-ctx-name' }, entry.kind),
            h('span', { className: 'mw-muted' }, `${fmt(entry.count)} ${t.blocks}`),
          ),
          h('pre', { className: 'mw-pre' }, entry.sample || t.ctxKindsHint),
        ),
      )

      const areas = {
        sections: { title: t.ctxSystem, total: draft.sections.length, hint: t.groupSectionHint, rows: sections },
        contexts: { title: t.ctxRuntime, total: draft.contexts.length, hint: t.groupContextHint, rows: contexts },
        tools: { title: t.ctxTools, total: draft.tools.length, hint: t.groupToolsHint, rows: tools },
        kinds: { title: t.ctxKinds, total: draft.kinds.length, hint: t.groupKindsHint, rows: kinds },
        compact: { title: t.compactTitle },
      }
      const active = areas[area]
      const disabled = state.disabledSections.size + state.disabledContexts.size + state.denyTools.size + state.disabledKinds.size
      const overrides = Object.keys(state.sectionOverrides).length + Object.keys(state.contextOverrides).length
      const expand = (open) => {
        for (const item of detailList.current?.querySelectorAll('details') ?? []) item.open = open
      }
      const previewPane = h('aside', { className: 'mw-ctx2-preview', 'aria-label': t.previewTitle, 'aria-busy': previewPhase === 'loading' },
        h('header', { className: 'mw-ctx2-preview-head' },
          h('strong', null, t.previewTitle),
          h('span', { className: 'mw-ctx2-muted' },
            previewMeta ? locale(
              `${fmt(previewMeta.total)} 条消息 · 保留 ${fmt(previewMeta.keepTurns)} 轮 · 显示 ${fmt(previewItems.length)} 条`,
              `${fmt(previewMeta.total)} messages · Keep ${fmt(previewMeta.keepTurns)} turns · Showing ${fmt(previewItems.length)}`,
            ) : locale(`保留 ${fmt(Number(keep) || 2)} 轮`, `Keep ${fmt(Number(keep) || 2)} turns`)),
        ),
        h('div', { className: 'mw-ctx2-preview-legend', 'aria-label': locale('预览图例', 'Preview legend') },
          h('span', { className: 'mw-preview-tag mw-preview-tag-keep' }, t.previewKeepTag),
          h('span', { className: 'mw-preview-tag mw-preview-tag-drop' }, t.previewCompactTag),
        ),
        previewPhase === 'loading' ? h('span', { className: 'mw-ctx2-muted', role: 'status' }, t.previewLoading) : null,
        previewPhase === 'error' ? h('p', { className: 'mw-error', role: 'alert' }, `${t.previewFailed}: ${previewError}`) : null,
        h('div', { className: 'mw-preview-list mw-ctx2-preview-list', ref: previewListRef, tabIndex: 0 },
          previewItems?.length ? previewItems.map((item, index) => h('div', { className: 'mw-preview-item mw-ctx2-preview-item', key: index },
            h('span', { className: 'mw-preview-meta' },
              (item.turn ? locale(`第 ${item.turn} 轮 · `, `Turn ${item.turn} · `) : '') +
              (item.kind && !['user', 'tool', 'model'].includes(item.kind)
                ? `${surfaceRoleLabel(t, item.role)} · ${item.kind}`
                : surfaceRoleLabel(t, item.role))),
            h('span', { className: 'mw-preview-tag ' + (item.retained ? 'mw-preview-tag-keep' : 'mw-preview-tag-drop') },
              item.retained ? t.previewKeepTag : t.previewCompactTag),
            h('span', { className: 'mw-preview-text' }, String(item.text ?? '').slice(0, 140)),
          )) : previewPhase === 'ready' ? h('p', { className: 'mw-ctx2-muted', role: 'status' }, t.previewEmpty) : null,
        ),
      )

      return h('div', { className: 'mw-context mw-ctx2' },
        h('header', { className: 'mw-ctx2-hero mw-ctx2-policy-head' },
          h('div', { className: 'mw-ctx2-hero-main' },
            h('strong', { className: 'mw-ctx2-title' }, t.tabContext),
            h('span', { className: 'mw-ctx2-muted' }, t.ctxFreq),
            h('select', {
              className: 'mw-select mw-ctx2-freq', value: state.frequency, 'aria-label': t.ctxFreq,
              onChange: (event) => update({ ...state, frequency: event.target.value }),
            },
              h('option', { value: 'once' }, t.ctxFreqOnce),
              h('option', { value: 'session' }, t.ctxFreqSession),
            ),
            h('span', { className: 'mw-ctx2-hint' }, state.frequency === 'session' ? t.ctxSessionHint : t.ctxOnceHint),
          ),
          h('div', { className: 'mw-ctx2-status' },
          h('span', null, locale('已禁用 ', 'Disabled ') + fmt(disabled)),
          h('span', null, locale('已覆盖 ', 'Overridden ') + fmt(overrides)),
          h('span', { className: 'mw-ctx2-save mw-ctx2-save-' + savePhase, role: 'status', title: saveError ?? undefined },
            savePhase === 'saving' ? t.ctxSaving : savePhase === 'saved' ? t.ctxSaved : savePhase === 'error' ? t.ctxSaveFailed : t.ctxIdle,
          ),
            h('button', {
              type: 'button', className: 'mw-mini', 'aria-expanded': previewVisible,
              onClick: () => setPreviewOverride(!previewVisible),
            }, previewVisible ? locale('收起预览', 'Hide preview') : locale('显示预览', 'Show preview')),
          ),
        ),
        saveError ? h('p', { className: 'mw-error', role: 'alert' }, `${t.ctxSaveFailed}：${saveError}`) : null,
        h('div', { className: 'mw-ctx2-layout' + (narrow ? ' mw-ctx2-layout-narrow' : ''), ref: previewLayoutRef },
          h('nav', { className: 'mw-ctx2-nav', 'aria-label': locale('上下文分区', 'Context sections') },
            Object.entries(areas).map(([id, entry]) => h('button', { type: 'button', key: id, 'aria-current': area === id ? 'true' : undefined, onClick: () => setArea(id) }, entry.title,
              entry.total === undefined ? null : h('span', { className: 'mw-ctx2-count' }, fmt(entry.total)))),
          ),
          h('section', { className: 'mw-ctx2-detail' + (area === 'compact' ? ' mw-ctx2-detail-compact' : ''), key: area, 'aria-label': active.title }, area === 'compact'
          ? h(React.Fragment, null, h('div', { className: 'mw-ctx2-compact' },
          h('div', { className: 'mw-ctx2-compact-head' },
            h('strong', null, t.compactTitle),
            h('span', { className: 'mw-ctx2-muted' }, t.compactHint),
          ),
          h('div', { className: 'mw-ctx2-compact-row' },
            h('label', { className: 'mw-ctx2-keep' },
              h('span', { className: 'mw-ctx2-muted' }, t.compactKeep),
              h('input', {
                className: 'mw-input mw-num', type: 'number', min: 1, max: 20, value: keep, disabled: compacting,
                onChange: (event) => setKeep(event.target.value),
              }),
              h('span', { className: 'mw-ctx2-muted' }, t.turnsLabel),
            ),
            h('button', { type: 'button', className: 'mw-button', disabled: compacting, onClick: () => void compact() }, compacting ? t.compacting : t.compactRun),
            h('button', { type: 'button', className: 'mw-button mw-button-ghost', onClick: loadPreview, disabled: previewPhase === 'loading' },
              previewPhase === 'loading' ? t.previewLoading : locale('刷新预览', 'Refresh preview')),
          ),
          compactInfo ? h('div', { className: 'mw-row' },
            h('p', { className: compactInfo.ok ? 'mw-ctx2-ok' : 'mw-error' }, compactInfo.text),
            compactInfo.fallback ? h('button', { type: 'button', className: 'mw-mini', disabled: compacting, onClick: () => void compact(true) }, locale('用会话模型重试', 'Retry with session model')) : null,
          ) : null,
         ), previewVisible ? previewPane : null)
          : h(React.Fragment, null,
            h('header', { className: 'mw-ctx2-section-title' }, h('strong', null, active.title), h('p', { className: 'mw-ctx2-muted' }, active.hint)),
            h('div', { className: 'mw-ctx2-filter' },
              h('input', { type: 'search', className: 'mw-input', value: query, 'aria-label': locale('按名称搜索', 'Search by name'), placeholder: locale('按名称搜索', 'Search by name'), onChange: (event) => setQuery(event.target.value) }),
              h('select', { className: 'mw-select', value: statusFilter, 'aria-label': locale('按启用状态筛选', 'Filter by enabled status'), onChange: (event) => setStatusFilter(event.target.value) },
                h('option', { value: 'all' }, locale('全部状态', 'All statuses')),
                h('option', { value: 'enabled' }, locale('已启用', 'Enabled')),
                h('option', { value: 'disabled' }, locale('已禁用', 'Disabled')),
              ),
              h('button', { type: 'button', className: 'mw-mini', disabled: !active.rows.length, onClick: () => expand(true) }, locale('全部展开', 'Expand all')),
              h('button', { type: 'button', className: 'mw-mini', disabled: !active.rows.length, onClick: () => expand(false) }, locale('全部收起', 'Collapse all')),
            ),
            h('div', { className: 'mw-ctx2-entries', ref: detailList },
              active.rows.length ? active.rows : h('p', { className: 'mw-ctx2-muted', role: 'status' }, locale('没有匹配的条目。', 'No matching entries.')),
            ),
           )),
        ),
      )
    }

    // 上下文示意图：一条按轮宽度排的色带，亮色=原文还在 surface 里，暗色=只剩摘要。
    // 数据来自 buildState.map（只读，不写进块）。
    const CARD_W = 300
    const CARD_SPACING_H = 116
    const CARD_EXP_W = 380
    const SINK_W = 288
    const PIECE_INSET = 12
    const GROUP_W = SINK_W * 2
    const SINK_H = 108
    const DRAG_THRESHOLD = 4
    const SNAP_RADIUS = 10
    const CHAIN_SLOT_H = 12
    const CHAIN_BLOCK_H = 44
    const GROUP_ROW_STEP = CHAIN_BLOCK_H + CHAIN_SLOT_H
    const GROUP_SNAP_RADIUS = 24
    const GROUP_PORT_X = 39
    const FOLDER_W = 320

    function desktopFolders(data) {
      const folders = (data.folders ?? []).filter(({ id }) => typeof id === 'string' && id !== '' && id !== 'trash' && id !== 'canvas')
      const ordered = [...folders].sort((a, b) => (a.order ?? Number.MAX_SAFE_INTEGER) - (b.order ?? Number.MAX_SAFE_INTEGER))
      const saved = data.canvas?.folders ?? {}
      const origin = saved[ordered[0]?.id] ?? { x: 60, y: 120 }
      const occupied = ordered.flatMap(({ id }) => Object.hasOwn(saved, id) ? [saved[id]] : [])
      let slot = 0
      return ordered.map((folder) => {
        if (Object.hasOwn(saved, folder.id)) return { ...folder, position: saved[folder.id] }
        let position
        do {
          position = { x: origin.x + slot % 2 * (FOLDER_W + 40), y: origin.y + Math.floor(slot / 2) * 460 }
          slot++
        } while (occupied.some((point) => Math.abs(point.x - position.x) < FOLDER_W + 16 && Math.abs(point.y - position.y) < 420))
        occupied.push(position)
        return { ...folder, position }
      })
    }

    function canvasNode(attr) {
      const [, type, id, before] = /^(sink|stack):(section|context)(?::(.*))?$/.exec(attr) ?? []
      return type ? { id, before } : null
    }

    function summaryBadgeOf(block, t) {
      if (typeof block.summaryError === 'string' && block.summaryError !== '') {
        return { cls: 'mw-sumbadge mw-sumbadge-warn', text: t.summaryFailed, title: block.summaryError }
      }
      if (block.summarySource === 'model') return { cls: 'mw-sumbadge mw-sumbadge-model', text: t.summaryModel, title: t.summaryTip }
      if (block.summarySource === 'fallback') return { cls: 'mw-sumbadge mw-sumbadge-warn', text: t.summaryFallback, title: t.summaryTip }
      if (block.summarySource === 'none') return { cls: 'mw-sumbadge', text: t.summaryNone, title: t.summaryTip }
      return null
    }

    const tokenCount = (value) => Number.isFinite(value) && value >= 0 ? value : 0
    const sumTokens = (entries) => entries.reduce((total, entry) => total + tokenCount(entry.tokens), 0)

    function previewBudget(view, built, locale) {
      const isMemory = (entry) => entry.name === 'memory-workbench' || entry.name === 'preflight:memory-workbench'
      const sources = [view?.sections, view?.contexts]
      const memory = sources.map((entries, index) => {
        const key = index === 0 ? 'section' : 'context'
        return Array.isArray(entries) ? entries.filter(isMemory) : [{
          name: key, text: built[key + 'Text'], tokens: built[key + 'Tokens'] ?? estimateTokens(built[key + 'Text']),
        }]
      })
      const group = (key, label, entries) => ({ key, label, entries, tokens: sumTokens(entries) })
      const extra = (key, fallback) => tokenCount(view?.supplemental?.[key] ?? built[fallback])
      const groups = [
        group('system', locale('系统提示词', 'System prompt'), (Array.isArray(sources[0]) ? sources[0] : []).filter((entry) => !isMemory(entry))),
        group('tools', locale('工具声明', 'Tools'), Array.isArray(view?.tools) ? view.tools : []),
        group('runtime', locale('运行时上下文', 'Runtime context'), (Array.isArray(sources[1]) ? sources[1] : []).filter((entry) => !isMemory(entry))),
        group('skills', locale('技能目录', 'Skills'), [{ tokens: extra('skill-catalog', 'skillTokens') }]),
        group('time', locale('时间上下文', 'Time context'), [{ tokens: extra('time-context', 'timeTokens') }]),
        group('history', locale('历史消息', 'History'), Object.entries(view?.history ?? {}).map(([name, tokens]) => ({ name, tokens }))),
        group('canvas', locale('画布注入', 'Canvas injection'), memory.flat()),
      ]
      const used = sumTokens(groups)
      const capacity = tokenCount(view?.model?.contextWindow)
      if (capacity) groups.push(group('remaining', locale('剩余空间', 'Remaining'), [{ tokens: Math.max(0, capacity - used) }]))
      return { groups, memory, used, capacity }
    }

    function CanvasTokenChart({ budget, locale }) {
      const { groups, memory, used, capacity } = budget
      const scale = Math.max(1, used, capacity)
      const canvasTokens = sumTokens(memory.flat())
      const percent = capacity ? Math.round(used / capacity * 100) : null
      return h('div', { className: 'mw-cv-budget' },
        h('div', { className: 'mw-cv-occupancy' },
          h('strong', null, percent === null ? `~${fmt(used)} token` : `${percent}%`),
          percent === null ? null : h('span', null, `~${fmt(used)} / ${fmt(capacity)} token`),
        ),
        percent === null ? null : h('progress', {
          max: capacity, value: Math.min(used, capacity),
          'aria-label': locale('模型窗口占用', 'Model window usage'),
        }),
        h('div', { className: 'mw-cv-budget-bar', 'aria-label': locale('上下文构成', 'Context composition') },
          groups.filter(({ tokens }) => tokens > 0).map(({ key, label, tokens }) => h('span', {
            key, className: 'mw-cv-budget-segment mw-cv-budget-' + key,
            style: { width: `${tokens / scale * 100}%` },
            title: `${label} · ~${fmt(tokens)} token`,
          })),
        ),
        h('p', { className: 'mw-cv-budget-highlight' },
          `${locale('画布注入', 'Canvas injection')} ~${fmt(canvasTokens)} token · ${locale('占已用', 'of used')} ${used ? (canvasTokens / used * 100).toFixed(1) : '0.0'}%`,
          h('small', null, `section ~${fmt(sumTokens(memory[0]))} · context ~${fmt(sumTokens(memory[1]))}`),
        ),
        h('div', { className: 'mw-cv-budget-legend' },
          groups.map(({ key, label, tokens }) => h('span', { key, title: `${label} · ~${fmt(tokens)} token` },
            h('i', { className: 'mw-cv-budget-' + key, 'aria-hidden': true }), label,
          )),
        ),
      )
    }

    function CanvasPreview({ ctx, data, t, locale, onUsed }) {
      const [view, setView] = React.useState(null)
      const [error, setError] = React.useState('')
      const [refresh, setRefresh] = React.useState(0)
      const { sessionId, built } = data
      React.useEffect(() => {
        const controller = new AbortController()
        setError('')
        setView(null)
        const timer = setTimeout(() => {
          call(ctx, 'workbench.canvasPreview', { sessionId }, controller.signal).then((value) => {
            if (!controller.signal.aborted) setView(value)
          }, (err) => {
            if (!controller.signal.aborted) setError(err.message)
          })
        }, 180)
        return () => { clearTimeout(timer); controller.abort() }
      }, [ctx, sessionId, built.sectionText, built.contextText, refresh])

      const budget = previewBudget(view, built, locale)
      React.useEffect(() => onUsed?.(budget.used), [onUsed, budget.used])
      const breakdown = ({ key, label, entries, tokens }) => h('details', { key },
        h('summary', null, `${label} · ~${fmt(tokens)} token`),
        entries.filter((entry) => entry.name).map((entry, index) => h(
          'div', { key: index, className: 'mw-cv-preview-line' }, entry.name, h('span', null, `~${fmt(entry.tokens)}`),
        )),
      )
      return h('div', { className: 'mw-cv-panel-content' },
        h('div', { className: 'mw-cv-panel-head' },
          h('strong', null, locale('下一次模型调用', 'Next model call')),
          h('button', { type: 'button', className: 'mw-mini', onClick: () => setRefresh((n) => n + 1) }, locale('刷新', 'Refresh')),
        ),
        h(CanvasTokenChart, { budget, locale }),
        h('p', { className: 'mw-muted' }, view
          ? locale('按当前策略估算，未计输入框草稿、附件和协议开销。', 'Estimate with active policy, excluding the composer draft, attachments and protocol overhead.')
          : error || t.loading),
        budget.groups.map(breakdown),
        ['section', 'context'].map((target, index) => h('details', { key: target },
          h('summary', null, `${target} · ~${fmt(sumTokens(budget.memory[index]))} token`),
          h('pre', null, budget.memory[index].map((entry) => entry.text).filter(Boolean).join('\n\n') || t.emptyPreview),
          h(RetainBreakdown, { target, data, t, locale }),
        )),
      )
    }

    function RetainBreakdown({ target, data, t, locale }) {
      const byId = new Map(data.blocks.map((block) => [block.id, block]))
      const blocks = data.assembly[target].blocks.map((id) => byId.get(id)).filter((block) => block && block.status !== 'trashed')
      if (!blocks.length) return null
      return h('details', null,
        h('summary', null, locale('装配块的保留方式与正文量', 'Assembled blocks and text sizes')),
        blocks.map((block) => h('div', { key: block.id, className: 'mw-cv-preview-line' },
          h('span', null, block.title), h('span', null, `${retainLabel(t, block.retain)} · ${retainSize(block, t, data.retainTiers)}`),
        )),
      )
    }

    function StackDetails({ target, data, t, locale, onClose }) {
      const { mode, frequency } = data.assembly[target]
      const text = data.built[target + 'Text']
      return h('div', { className: 'mw-cv-panel-content' },
        h('div', { className: 'mw-cv-panel-head' },
          h('strong', null, `${target} · ${locale('注入详情', 'Injection details')}`),
          h('button', { type: 'button', className: 'mw-mini', onClick: onClose }, t.close),
        ),
        h('p', { className: 'mw-muted mw-cv-stack-help' }, target === 'section'
          ? locale(
            '注入系统提示词，适合身份、规则和约束。内容越稳定，越有利于前缀缓存。',
            'Part of the system prompt. Use it for identity, rules, and constraints. Stable text helps prefix caching.',
          ) : locale(
            '运行时上下文会在模型请求时重新解析，适合环境、时间、当前任务和记忆。必需项不可移除。',
            'Runtime context is resolved for each model request. Use it for environment, time, current tasks, or memories. Required entries cannot be removed.',
          )),
        h('p', null, `${{ minimal: t.modeMinimal, normal: t.modeNormal, full: t.modeFull }[mode]} · ~${fmt(data.built[target + 'Tokens'])} token`),
        h('p', { className: 'mw-muted' }, frequency === 'once'
          ? locale('本轮结束清除', 'Cleared at the end of the turn')
          : locale('本会话持续注入', 'Injected for this session')),
        h('pre', { className: 'mw-cv-stack-text', tabIndex: 0 }, text || t.emptyPreview),
        h(RetainBreakdown, { target, data, t, locale }),
      )
    }

    const FOLDER_PAGE_SIZE = 24

    function filterFolderBlocks(entries, query, kind, round, order) {
      const words = query.trim().toLocaleLowerCase().split(/\s+/).filter(Boolean)
      const matches = entries.filter((block) => {
        if (kind && block.kind !== kind) return false
        if (round && block.source?.turn !== Number(round)) return false
        if (words.length === 0) return true
        const text = [block.title, block.summary, block.body].filter(Boolean).join('\n').toLocaleLowerCase()
        return words.every((word) => text.includes(word))
      })
      const time = (block) => block.source?.time ?? block.createdAt ?? 0
      return matches.sort((a, b) => order === 'title'
        ? String(a.title ?? '').localeCompare(String(b.title ?? ''), undefined, { numeric: true })
        : order === 'oldest' ? time(a) - time(b) : time(b) - time(a))
    }

    function shortSessionId(id) {
      return id.length > 14 ? id.slice(0, 8) + '…' + id.slice(-4) : id
    }

    function FolderBrowser({ folders, folderId, entries, locale, t, onEdit, onPlace, onDrag, onBatch, onPurge }) {
      const [query, setQuery] = React.useState('')
      const [kind, setKind] = React.useState('')
      const [round, setRound] = React.useState('')
      const [order, setOrder] = React.useState('newest')
      const [layout, setLayout] = React.useState('list')
      const [page, setPage] = React.useState(0)
      const [selection, setSelection] = React.useState(() => new Set())
      const [destination, setDestination] = React.useState(null)
      const [pending, setPending] = React.useState(false)
      const [fullTitle, setFullTitle] = React.useState(null)
      const [trashConfirmation, setTrashConfirmation] = React.useState(null)
      const scroll = React.useRef(null)
      const trash = folderId === 'trash'
      const isTrash = (folder) => folder.id === 'trash'
      const destinations = folders.filter((folder) => !isTrash(folder) && folder.id !== folderId)
      const matches = React.useMemo(() => filterFolderBlocks(entries, query, kind, round, order), [entries, query, kind, round, order])
      const pageCount = Math.max(1, Math.ceil(matches.length / FOLDER_PAGE_SIZE))
      const current = Math.min(page, pageCount - 1)
      const visible = matches.slice(current * FOLDER_PAGE_SIZE, (current + 1) * FOLDER_PAGE_SIZE)
      const chosen = entries.filter((block) => selection.has(block.id)).map((block) => block.id)
      const allVisible = visible.length > 0 && visible.every((block) => selection.has(block.id))
      React.useEffect(() => { if (scroll.current) scroll.current.scrollTop = 0 }, [current, query, kind, round, order])
      const changeFilter = (set, value) => { set(value); setPage(0) }
      const toggleIds = (ids, remove) => setSelection((previous) => {
        const next = new Set(previous)
        for (const id of ids) {
          if (remove) next.delete(id)
          else next.add(id)
        }
        return next
      })
      const runBatch = async (operation, ids = chosen) => {
        if (!ids.length || pending) return
        if (operation === 'trash' && !window.confirm(locale(`将 ${ids.length} 个记忆块移到回收站？`, `Move ${ids.length} blocks to Trash?`))) return
        setPending(true)
        try {
          const result = await onBatch({
            operation, ids, sourceFolderId: folderId, folderId: destination || null,
          })
          if (result) toggleIds(ids, true)
        } finally { setPending(false) }
      }
      const purge = async (payload) => {
        if (pending) return
        setPending(true)
        try {
          if (await onPurge(payload)) {
            setTrashConfirmation(null)
            if (payload.action === 'purgeTrash') setSelection(new Set())
            else toggleIds(payload.ids ?? [payload.id], true)
          }
        } finally { setPending(false) }
      }
      const moveFocus = (event) => {
        if (!event.target.matches('[data-folder-result]')) return
        const controls = [...scroll.current.querySelectorAll('[data-folder-result]')]
        const index = controls.indexOf(event.target)
        const delta = { ArrowUp: layout === 'grid' ? -2 : -1, ArrowDown: layout === 'grid' ? 2 : 1, ArrowLeft: -1, ArrowRight: 1 }[event.key]
        if (event.key !== 'Home' && event.key !== 'End' && delta === undefined) return
        event.preventDefault()
        const next = event.key === 'Home' ? 0 : event.key === 'End' ? controls.length - 1 : clampNumber(index + delta, 0, controls.length - 1)
        controls[next]?.focus()
      }
      const option = (value, label) => h('option', { key: value, value }, label)
      const renderItems = (items) => h('ul', { className: 'mw-cv-browser-results mw-cv-browser-' + layout },
            items.map((block) => h('li', {
              key: block.id, className: 'mw-cv-browser-row' + (selection.has(block.id) ? ' mw-cv-browser-selected' : ''),
              title: block.folderGroup ? locale('拖动可将这叠块一起放回画布', 'Drag to return this bundle to the canvas') : undefined,
              onPointerDown: (event) => { if (!pending) onDrag(event, block.id) },
              onDoubleClick: (event) => {
                if (!pending && !event.target.closest('button:not(.mw-cv-browser-title), input')) onEdit(block)
              },
            },
              h('input', { type: 'checkbox', checked: selection.has(block.id), disabled: pending, 'aria-label': locale(`选择 ${block.title}`, `Select ${block.title}`), onChange: () => toggleIds([block.id], selection.has(block.id)) }),
              h('div', { className: 'mw-cv-browser-item' },
                h('button', {
                  type: 'button', className: 'mw-cv-browser-title' + (fullTitle === block.id ? ' mw-cv-browser-title-full' : ''), title: block.title, 'data-folder-result': '',
                  onClick: (event) => {
                    if (trash) setFullTitle(fullTitle === block.id ? null : block.id)
                    else if (!pending && event.detail === 0) onEdit(block)
                  },
                  'aria-expanded': trash ? fullTitle === block.id : undefined,
                }, h('span', null, block.title || locale('未命名', 'Untitled'))),
                h('span', { className: 'mw-muted' }, kindLabel(t, block.kind), Number.isFinite(block.source?.turn) ? ` · #${block.source.turn}` : ''),
                h('button', {
                  type: 'button', className: 'mw-mini ' + (trash ? 'mw-cv-action-primary' : 'mw-cv-action-secondary'), disabled: pending,
                  onClick: () => trash ? runBatch('restore', [block.id]) : onPlace(block.id),
                }, trash ? locale('恢复', 'Restore') : locale('放到画布', 'Place on canvas')),
                trash ? h('button', { type: 'button', className: 'mw-mini mw-cv-action-danger', disabled: pending, onClick: () => {
                  if (window.confirm(locale('彻底删除这个记忆块？此操作不可恢复。', 'Permanently delete this block? This cannot be undone.'))) {
                    void purge({ action: 'purgeBlock', id: block.id })
                  }
                } }, locale('彻底删除', 'Delete permanently')) : h('button', {
                  type: 'button', className: 'mw-mini mw-cv-action-danger', disabled: pending,
                  'aria-label': locale('移到回收站', 'Move to Trash'),
                  onClick: () => void runBatch('trash', [block.id]),
                }, '×'),
              ),
            ))
      )
      const renderPages = (index, count, change) => h('nav', { className: 'mw-cv-browser-pages', 'aria-label': locale('结果分页', 'Result pages') },
        h('button', { type: 'button', className: 'mw-mini', disabled: index === 0, onClick: () => change(index - 1) }, locale('上一页', 'Previous')),
        h('span', null, `${index + 1} / ${count}`),
        h('button', { type: 'button', className: 'mw-mini', disabled: index + 1 === count, onClick: () => change(index + 1) }, locale('下一页', 'Next')),
      )
      return h('div', { className: 'mw-cv-browser' },
        h('div', { className: 'mw-cv-browser-controls' },
          trash && entries.length ? h('button', {
            type: 'button', className: 'mw-mini mw-cv-action-danger', disabled: pending,
            onClick: () => setTrashConfirmation({ count: entries.length, text: '' }),
          }, locale(`清空回收站（${entries.length}）`, `Empty Trash (${entries.length})`)) : null,
          trashConfirmation ? h('form', { className: 'mw-cv-trash-confirm', onSubmit: (event) => {
            event.preventDefault()
            if (!pending && trashConfirmation.text === 'DELETE' && trashConfirmation.count === entries.length) {
              void purge({ action: 'purgeTrash', confirmation: 'DELETE', expectedCount: trashConfirmation.count })
            }
          } },
            h('label', null, locale(`将彻底删除 ${trashConfirmation.count} 块，无法恢复。请输入 DELETE。`, `Permanently delete ${trashConfirmation.count} blocks. This cannot be undone. Type DELETE.`),
              h('input', { className: 'mw-input', autoFocus: true, disabled: pending, value: trashConfirmation.text,
                onChange: (event) => setTrashConfirmation({ ...trashConfirmation, text: event.target.value }) }),
            ),
            h('button', { type: 'submit', className: 'mw-mini mw-cv-action-danger',
              disabled: pending || trashConfirmation.text !== 'DELETE' || trashConfirmation.count !== entries.length }, locale('确认清空', 'Empty Trash')),
            h('button', { type: 'button', className: 'mw-mini', disabled: pending, onClick: () => setTrashConfirmation(null) }, t.cancel),
          ) : null,
          h('input', {
            className: 'mw-input', type: 'search', value: query,
            'aria-label': locale('搜索文件夹', 'Search folder'),
            placeholder: locale('搜索标题、摘要或正文', 'Search titles, summaries or text'),
            onChange: (event) => changeFilter(setQuery, event.target.value),
          }),
          h('div', { className: 'mw-cv-browser-filters' },
            h('select', { className: 'mw-select', 'aria-label': locale('类型筛选', 'Filter by type'), value: kind, onChange: e => changeFilter(setKind, e.target.value) },
              option('', locale('全部类型', 'All types')), ['rule', 'fact', 'task', 'turn', 'note'].map(k => option(k, kindLabel(t, k)))),
            h('input', { className: 'mw-input', type: 'number', min: 1, step: 1, value: round, placeholder: locale('轮次', 'Turn'), 'aria-label': locale('按轮次编号筛选', 'Filter by turn number'), onChange: e => changeFilter(setRound, e.target.value) }),
            h('select', { className: 'mw-select', 'aria-label': locale('排序', 'Sort'), value: order, onChange: e => changeFilter(setOrder, e.target.value) },
              option('newest', locale('最新', 'Newest')), option('oldest', locale('最早', 'Oldest')), option('title', locale('标题', 'Title'))),
          ),
          h('div', { className: 'mw-cv-browser-toolbar' },
            h('span', { 'aria-live': 'polite' }, `${fmt(matches.length)} / ${fmt(entries.length)} ${t.canvasBlocks}`),
            h('button', { type: 'button', className: 'mw-mini', 'aria-pressed': layout === 'list', onClick: () => setLayout('list') }, locale('列表', 'List')),
            h('button', { type: 'button', className: 'mw-mini', 'aria-pressed': layout === 'grid', onClick: () => setLayout('grid') }, locale('网格', 'Grid')),
          ),
          h('div', { className: 'mw-cv-browser-toolbar' },
            h('label', { className: 'mw-check' }, h('input', {
              type: 'checkbox', checked: allVisible, disabled: !visible.length || pending,
              onChange: () => toggleIds(visible.map(({ id }) => id), allVisible),
            }), locale('本页全选', 'Select page')),
            h('span', null, locale(`已选 ${chosen.length}`, `${chosen.length} selected`)),
            chosen.length ? h('button', { type: 'button', className: 'mw-mini', disabled: pending, onClick: () => setSelection(new Set()) }, locale('取消选择', 'Clear')) : null,
          ),
        ),
        h('div', { ref: scroll, className: 'mw-cv-browser-scroll', onKeyDown: moveFocus },
          matches.length === 0 ? h('p', { className: 'mw-muted' }, locale('没有匹配的记忆块。', 'No matching memory blocks.'))
            : renderItems(visible),
        ),
        pageCount > 1 ? renderPages(current, pageCount, setPage) : null,
        chosen.length ? h('div', { className: 'mw-cv-browser-batch' }, trash
          ? [
              h('button', { key: 'restore', type: 'button', className: 'mw-mini mw-cv-action-primary', disabled: pending, onClick: () => void runBatch('restore') }, locale('恢复选中', 'Restore selected')),
              h('button', { key: 'purge', type: 'button', className: 'mw-mini mw-cv-action-danger', disabled: pending, onClick: () => {
                if (!pending && window.confirm(locale(
                  `彻底删除选中的 ${chosen.length} 个记忆块？此操作不可恢复。`,
                  `Permanently delete the ${chosen.length} selected blocks? This cannot be undone.`,
                ))) void purge({ action: 'purgeSelected', ids: chosen })
              } }, locale(`彻底删除选中（${chosen.length}）`, `Delete selected permanently (${chosen.length})`)),
            ]
          : [
              h('select', {
                key: 'target', className: 'mw-select', value: destination ?? '$choose', 'aria-label': locale('移动到文件夹', 'Move to folder'),
                onChange: e => setDestination(e.target.value), disabled: pending,
              }, h('option', { value: '$choose', disabled: true }, locale('选择目标文件夹', 'Choose destination')), destinations.map(folder => option(folder.id, folder.name))),
              h('button', { key: 'move', type: 'button', className: 'mw-mini mw-cv-action-primary', disabled: pending || !destinations.some(({ id }) => id === destination), onClick: () => void runBatch('move') }, locale('移动选中', 'Move selected')),
              h('button', { key: 'trash', type: 'button', className: 'mw-mini mw-cv-action-danger', disabled: pending, onClick: () => void runBatch('trash') }, locale('移到回收站', 'Move to Trash')),
            ],
        ) : null,
      )
    }

    function LibraryPanel({ ctx, data, status, t, locale, mutate }) {
      const { root, mode, report, warning, notices, defaultRoot, fallbackRoot } = status ?? data.library ?? {}
      const [path, setPath] = React.useState(root ?? '')
      const [candidate, setCandidate] = React.useState(null)
      const [busy, setBusy] = React.useState(false)
      const [error, setError] = React.useState(null)
      React.useEffect(() => { setPath(root ?? '') }, [root])
      const run = async (action) => {
        setBusy(true)
        setError(null)
        try { await action() } catch (failure) { setError(workbenchError(failure, t)) }
        finally { setBusy(false) }
      }
      const configure = async () => {
        await mutate({ action: 'setLibraryRoot', root: candidate, confirm: true })
        setCandidate(null)
      }
      const date = report?.at ? new Date(report.at).toLocaleString() : '—'
      const modeLabel = mode === 'watch' ? locale('递归监听', 'Recursive watch')
        : mode === 'poll' ? locale('轮询（2 秒）', 'Polling (2 seconds)')
          : mode === 'paused' ? locale('已暂停', 'Paused') : locale('未运行', 'Inactive')
      const list = (messages, className) => messages?.length
        ? h('ul', { className }, messages.map((text, index) => h('li', { key: index }, text))) : null
      return h('div', { className: 'mw-cv-panel-content mw-cv-library' },
        h('p', { className: 'mw-muted' }, locale('此目录中的 Markdown 与工作台双向同步。更换目录时请选择空目录。', 'Markdown in this directory syncs both ways. Choose an empty directory when switching.')),
        h('form', { onSubmit: (event) => { event.preventDefault(); if (path.trim() && path.trim() !== root) setCandidate(path.trim()) } },
          h('label', null, locale('记忆库目录', 'Library directory'), h('input', {
            className: 'mw-input', value: path, onChange: (event) => setPath(event.target.value), disabled: busy,
          })),
          h('button', { type: 'submit', className: 'mw-mini', disabled: busy || !path.trim() || path.trim() === root }, locale('使用此目录', 'Use this directory')),
          typeof ctx.uiWorkspace?.pickDirectory === 'function' ? h('button', {
            type: 'button', className: 'mw-mini', disabled: busy,
            onClick: () => void run(async () => {
              const selected = await ctx.uiWorkspace.pickDirectory()
              if (selected && selected !== root) setCandidate(selected)
            }),
          }, locale('选择目录', 'Choose directory')) : null,
        ),
        candidate ? h('div', { className: 'mw-settings-confirm', role: 'group', 'aria-label': locale('确认切换记忆库', 'Confirm library switch') },
          h('strong', null, candidate),
          h('p', null, locale('新目录必须为空。写入并校验完成后才启用新库，旧库文件会保留。', 'The new directory must be empty. The new library is activated after writing and verifying it. The old files are retained.')),
          /onedrive|icloud|dropbox|mobile documents/i.test(candidate)
            ? h('p', { className: 'mw-error' }, locale('看起来是云盘目录，同步软件的延迟可能影响冲突判定。', 'This appears to be a cloud directory. Sync delays may affect conflict handling.')) : null,
          h('div', { className: 'mw-row' },
            h('button', { type: 'button', className: 'mw-button', disabled: busy, onClick: () => void run(configure) }, locale('确认切换', 'Confirm switch')),
            h('button', { type: 'button', className: 'mw-mini', disabled: busy, onClick: () => setCandidate(null) }, t.cancel),
          ),
        ) : null,
        h('dl', { className: 'mw-settings-paths' },
          h('dt', null, locale('当前路径', 'Current path')), h('dd', null, root || '—'),
          h('dt', null, locale('默认路径', 'Default path')), h('dd', null, defaultRoot || '—'),
          h('dt', null, locale('回退路径', 'Fallback path')), h('dd', null, fallbackRoot || '—'),
        ),
        h('div', { className: 'mw-row' },
          h('button', { type: 'button', className: 'mw-mini', disabled: busy || !root,
            onClick: () => void run(() => call(ctx, 'memory-workbench.openLibrary', { sessionId: data.sessionId })),
          }, locale('打开文件夹', 'Open folder')),
          h('button', { type: 'button', className: 'mw-mini mw-cv-action-primary', disabled: busy || !root,
            onClick: () => void run(() => mutate({ action: 'rescanLibrary' })),
          }, locale('重新扫描', 'Rescan')),
        ),
        h('p', { className: 'mw-muted' }, modeLabel, ' · ', locale('上次同步', 'Last sync'), ' · ', date),
        warning ? h('p', { className: 'mw-error' }, warning) : null,
        error ? h('p', { className: 'mw-error', role: 'alert' }, error) : null,
        list(notices, 'mw-muted'),
        list(report?.errors, 'mw-error'),
      )
    }

    function useForecast(ctx, sessionId) {
      const [forecast, setForecast] = React.useState(null)
      React.useEffect(() => {
        const controller = new AbortController()
        let timer
        const refresh = () => {
          clearTimeout(timer)
          timer = setTimeout(async () => {
            try {
              const value = await call(ctx, 'workbench.forecast', { sessionId }, controller.signal)
              if (!controller.signal.aborted) setForecast(value)
            } catch {
              if (!controller.signal.aborted) setForecast(null)
            }
          }, 180)
        }
        let dispose
        try {
          const source = ctx.sessions?.binding(sessionId)?.session
          dispose = source?.subscribe(refresh)
        } catch {
          /* Some restored sessions do not expose a binding until opened. */
        }
        const poll = typeof dispose === 'function' ? null : setInterval(refresh, 5000)
        refresh()
        return () => { clearInterval(poll); clearTimeout(timer); dispose?.(); controller.abort() }
      }, [ctx, sessionId])
      return forecast
    }

    function forecastTurnCells(turns, currentTurn) {
      if (turns.length <= 12) return turns
      const current = turns.findIndex(({ turn }) => turn === currentTurn)
      const cells = []
      let skipped = 0
      turns.forEach((row, index) => {
        if (index < 2 || index >= turns.length - 4 || (current >= 0 && Math.abs(index - current) <= 2)) {
          if (skipped) cells.push({ skipped, before: row.turn })
          cells.push(row)
          skipped = 0
        } else skipped++
      })
      return cells
    }

    function ForecastStrip({ forecast, locale }) {
      const { threshold, used, currentTurn, turnsUntilCompaction, turns = [] } = forecast ?? {}
      const labels = {
        safe: locale('尚未压缩', 'Not compacted'),
        predicted: locale('预计压缩', 'Likely to compact'),
        compacted: locale('已压缩', 'Compacted'),
      }
      const headline = turnsUntilCompaction == null
        ? locale('暂不可预测', 'Forecast unavailable')
        : turnsUntilCompaction === 0
          ? locale('已达压缩阈值', 'At compaction threshold')
          : locale('预计 ' + turnsUntilCompaction + ' 轮后压缩', '~' + turnsUntilCompaction + ' turns until compaction')
      const tokenText = (n) => Number.isFinite(n) ? '~' + fmt(n) : '—'
      return h('section', { className: 'mw-cv-forecast', 'aria-label': locale('最近轮次压缩预测', 'Recent turn compaction forecast') },
        h('div', { className: 'mw-cv-forecast-head' },
          h('strong', null, locale('最近轮次', 'Recent turns')),
          Number.isFinite(currentTurn) && currentTurn > 0 ? h('span', null, locale('当前', 'Current') + ' #' + currentTurn) : null,
          h('span', { className: 'mw-cv-forecast-reading', title: locale('已用 / 压缩阈值', 'Used / compaction threshold') }, tokenText(used) + ' / ' + tokenText(threshold) + ' token'),
          Number.isFinite(used) && threshold > 0 ? h('progress', { max: threshold, value: Math.min(used, threshold), 'aria-label': locale('相对于压缩阈值的占用', 'Usage relative to compaction threshold') }) : null,
          h('span', { className: 'mw-cv-forecast-eta' }, headline),
        ),
        h('div', { className: 'mw-cv-forecast-rail' },
          turns.length ? h('div', { className: 'mw-cv-forecast-turns', role: 'group', 'aria-label': locale('轮次状态', 'Turn status') },
            forecastTurnCells(turns, currentTurn).map((row) => {
              if (row.skipped) {
                const omitted = locale('省略 ' + row.skipped + ' 轮', row.skipped + ' turns omitted')
                return h('span', { key: 'gap-' + row.before, className: 'mw-cv-forecast-gap', title: omitted, 'aria-label': omitted }, '…')
              }
              const status = Object.hasOwn(labels, row.status) ? row.status : 'safe'
              const current = row.turn === currentTurn
              const predicted = row.predictedTurn == null ? '' : locale('预计第 ' + row.predictedTurn + ' 轮压缩', 'Estimated compaction at turn ' + row.predictedTurn)
              const description = ['#' + row.turn, labels[status], tokenText(row.tokens) + ' token', predicted].filter(Boolean).join(' · ')
              return h('span', { key: row.turn, role: 'img', tabIndex: 0, title: description,
                'aria-label': description, 'aria-current': current ? 'true' : undefined,
                className: 'mw-cv-forecast-cell mw-cv-forecast-' + status + (current ? ' mw-cv-forecast-current' : '') })
            }),
          ) : null,
          h('details', { className: 'mw-cv-key mw-cv-forecast-key' }, h('summary', null, locale('状态图例', 'Status key')),
            h('div', { className: 'mw-cv-forecast-legend' }, Object.entries(labels).map(([status, label]) =>
              h('span', { key: status }, h('i', { className: 'mw-cv-forecast-cell mw-cv-forecast-' + status, 'aria-hidden': true }), label)))),
        ),
      )
    }

    const CANVAS_TEXT_SELECTION = '.mw-cv-detail, .mw-cv-floating pre, input, textarea, [contenteditable]:not([contenteditable="false"])'

    function canBeginCanvasDrag(event, allowCardTitle = false) {
      if (event.button !== 0 || window.getSelection?.()?.toString()) return false
      const controls = allowCardTitle ? 'button:not(.mw-cv-title, .mw-cv-browser-title)' : 'button'
      return !event.target.closest(`${CANVAS_TEXT_SELECTION}, ${controls}, select, .mw-cv-preview, .mw-cv-folder-menu`)
    }

    const DESKTOP_GAP = 8
    const FLOATING_HEADER = 36

    function initialDesktopBounds() {
      return {
        width: clampNumber((window.innerWidth || 960) - 48, 240, 1360),
        height: clampNumber((window.innerHeight || 720) - 220, 176, 760),
      }
    }

    function fitDesktopWindow(layout, bounds) {
      const width = bounds.width > 0 ? bounds.width : 396
      const height = bounds.height > 0 ? bounds.height : 436
      const maxW = Math.max(1, width - DESKTOP_GAP * 2)
      const maxH = Math.max(1, height - DESKTOP_GAP * 2)
      const w = clampNumber(layout.w, Math.min(220, maxW), maxW)
      const h = layout.collapsed ? Math.min(FLOATING_HEADER, maxH)
        : clampNumber(layout.h, Math.min(160, maxH), maxH)
      const right = Math.max(DESKTOP_GAP, width - w - DESKTOP_GAP)
      return {
        x: clampNumber(layout.x ?? right, DESKTOP_GAP, right),
        y: clampNumber(layout.y, DESKTOP_GAP, Math.max(DESKTOP_GAP, height - h - DESKTOP_GAP)),
        w, h,
      }
    }

    function placeDesktopWindow(layout, bounds, occupied) {
      const preferred = fitDesktopWindow(layout, bounds)
      if (!occupied.length) return preferred
      const { w, h } = preferred
      const guides = occupied.slice(0, 8)
      const columns = [preferred.x, DESKTOP_GAP, bounds.width - w - DESKTOP_GAP,
        ...guides.flatMap(({ x, w: width }) => [x - w - DESKTOP_GAP, x + width + DESKTOP_GAP])]
      const rows = [preferred.y, DESKTOP_GAP, bounds.height - h - DESKTOP_GAP,
        ...guides.flatMap(({ y, h: height }) => [y - h - DESKTOP_GAP, y + height + DESKTOP_GAP])]
      let best = preferred
      let leastOverlap = Infinity
      let shortest = Infinity
      for (const left of new Set(columns.map((x) => clampNumber(x, DESKTOP_GAP, Math.max(DESKTOP_GAP, bounds.width - w - DESKTOP_GAP))))) {
        for (const top of new Set(rows.map((y) => clampNumber(y, DESKTOP_GAP, Math.max(DESKTOP_GAP, bounds.height - h - DESKTOP_GAP))))) {
          let overlap = 0
          for (const area of occupied) {
            const width = Math.max(0, Math.min(left + w, area.x + area.w) - Math.max(left, area.x))
            const height = Math.max(0, Math.min(top + h, area.y + area.h) - Math.max(top, area.y))
            overlap += width * height * (area.weight ?? 1)
          }
          const distance = Math.abs(preferred.x - left) + Math.abs(preferred.y - top)
          if (overlap < leastOverlap || (overlap === leastOverlap && distance < shortest)) {
            best = { x: left, y: top, w, h }
            leastOverlap = overlap
            shortest = distance
          }
        }
      }
      return best
    }

    function FloatingPanel({ title, layout, bounds, level, locale, trackPointer, onRaise,
      onChange, onClose, onCollapse, folderId, appearance, highlighted, children }) {
      const [draft, setDraft] = React.useState(null)
      const frame = fitDesktopWindow(draft ?? layout, bounds)
      const start = (event, resize) => {
        if (!canBeginCanvasDrag(event)) return
        event.stopPropagation()
        const { clientX, clientY } = event
        let next = null
        trackPointer(event, {
          capture: true,
          move: (event, capture) => {
            const dx = event.clientX - clientX
            const dy = event.clientY - clientY
            if (!next && Math.hypot(dx, dy) < DRAG_THRESHOLD) return
            if (!next) capture()
            if (resize) {
              next = {
                ...layout, x: frame.x, y: frame.y,
                w: clampNumber(frame.w + dx, 220, Math.max(220, bounds.width - frame.x - DESKTOP_GAP)),
                h: clampNumber(frame.h + dy, 160, Math.max(160, bounds.height - frame.y - DESKTOP_GAP)),
              }
            } else {
              const { x, y } = fitDesktopWindow({ ...layout, x: frame.x + dx, y: frame.y + dy }, bounds)
              next = { ...layout, x, y }
            }
            setDraft(next)
          },
          up: (event) => {
            setDraft(null)
            if (next && event.type !== 'pointercancel') onChange(next)
          },
        })
      }

      return h('section', {
        className: 'mw-cv-floating' + (appearance ? ' mw-cv-floating-' + appearance : '') + (highlighted ? ' mw-cv-floating-drop' : ''),
        'aria-label': title,
        'data-desktop-folder': folderId,
        style: { left: frame.x, top: frame.y, width: frame.w, height: frame.h, zIndex: level },
        onPointerDownCapture: onRaise,
      },
        h('header', { className: 'mw-cv-floating-head', onPointerDown: (event) => start(event, false) },
          h('strong', { title }, title),
          onCollapse ? h('button', { className: 'mw-mini', type: 'button', 'aria-expanded': !layout.collapsed,
            'aria-label': layout.collapsed ? locale('展开面板', 'Expand panel') : locale('折叠面板', 'Collapse panel'),
            onClick: onCollapse,
          }, layout.collapsed ? '+' : '−') : null,
          h('button', { className: 'mw-mini', type: 'button', 'aria-label': locale('关闭面板', 'Close panel'), onClick: onClose }, '×'),
        ),
        h('div', { className: 'mw-cv-floating-body', hidden: layout.collapsed }, children),
        !layout.collapsed ? h('div', { className: 'mw-cv-floating-resize', title: locale('拖动调整窗口大小', 'Drag to resize'),
          onPointerDown: (event) => start(event, true),
        }) : null,
      )
    }

    function SummaryModelPanel({ ctx, data, t, locale, mutate }) {
      const saved = data.settings.summaryModel
      const savedProvider = saved?.provider ?? ''
      const savedModel = saved?.model ?? ''
      const [mode, setMode] = React.useState(saved ? 'selected' : 'session')
      const [provider, setProvider] = React.useState(savedProvider)
      const [model, setModel] = React.useState(savedModel)
      const [catalog, setCatalog] = React.useState(null)
      const [models, setModels] = React.useState(null)
      const [refresh, setRefresh] = React.useState(0)
      const [listError, setListError] = React.useState('')
      const [modelError, setModelError] = React.useState('')
      const [busy, setBusy] = React.useState(false)
      const [result, setResult] = React.useState(null)
      const action = React.useRef(null)
      const { sessionId } = data
      React.useEffect(() => () => action.current?.abort(), [])
      React.useEffect(() => {
        setMode(savedProvider ? 'selected' : 'session')
        setProvider(savedProvider)
        setModel(savedModel)
      }, [savedProvider, savedModel])

      React.useEffect(() => {
        const controller = new AbortController()
        setListError('')
        void call(ctx, 'memory-workbench.summaryCatalog', { sessionId }, controller.signal).then(
          (value) => { if (!controller.signal.aborted) setCatalog(value) },
          (error) => { if (!controller.signal.aborted) setListError(workbenchError(error, t)) },
        )
        return () => controller.abort()
      }, [ctx, sessionId, refresh, t])
      React.useEffect(() => {
        if (!provider || mode !== 'selected') return undefined
        const controller = new AbortController()
        setModelError('')
        setModels(null)
        void call(ctx, 'memory-workbench.summaryCatalog', { sessionId, provider }, controller.signal).then(
          (value) => { if (!controller.signal.aborted) setModels({ provider, entries: value.models }) },
          (error) => { if (!controller.signal.aborted) setModelError(workbenchError(error, t)) },
        )
        return () => controller.abort()
      }, [ctx, sessionId, provider, mode, refresh, t])

      const available = models?.provider === provider ? models.entries : null
      const valid = available?.some(({ id }) => id === model)
        && catalog?.providers?.some(({ id }) => id === provider)
      const current = saved ?? catalog?.sessionModel
      const changed = mode !== (saved ? 'selected' : 'session') || (mode === 'selected' && (provider !== savedProvider || model !== savedModel))
      const run = async (test) => {
        if (action.current) return
        const controller = new AbortController()
        action.current = controller
        setBusy(true)
        setResult(null)
        try {
          const selection = mode === 'selected' ? { provider, model } : null
          if (test) await call(ctx, 'memory-workbench.testSummaryModel', { sessionId, selection }, controller.signal)
          else await mutate({ action: 'setSummaryModel', selection })
          if (!controller.signal.aborted) setResult({ text: test ? locale('连接成功', 'Connection succeeded') : locale('已保存', 'Saved') })
        } catch (error) {
          if (!controller.signal.aborted) setResult({ error: workbenchError(error, t) })
        } finally {
          if (action.current === controller) action.current = null
          if (!controller.signal.aborted) setBusy(false)
        }
      }
      const option = (id, name) => h('option', { key: id, value: id }, name || id)
      return h('div', { className: 'mw-summary-model' },
        h('p', { className: 'mw-muted' }, saved ? locale('指定模型已启用', 'Selected model enabled') : locale('跟随会话模型', 'Following session model'),
          current ? ' · ' + current.provider + ' / ' + current.model : ''),
        h('label', { className: 'mw-field' }, locale('模型来源', 'Model source'),
          h('select', { className: 'mw-select', value: mode, disabled: busy, onChange: (event) => { setMode(event.target.value); setResult(null) } },
            option('session', locale('跟随会话', 'Follow session')),
            option('selected', locale('使用指定模型', 'Use selected model')))),
        mode === 'selected' ? h('div', { className: 'mw-summary-model-pair' },
          h('label', { className: 'mw-field' }, locale('供应商', 'Provider'),
            h('select', { className: 'mw-select', value: provider, disabled: busy, onChange: (event) => {
              setProvider(event.target.value); setModel(''); setResult(null); setModelError('')
            } }, option('', locale('请选择', 'Select')),
            provider && !catalog?.providers?.some(({ id }) => id === provider) ? option(provider, provider) : null,
            catalog?.providers?.map(({ id, name }) => option(id, name)))),
          h('label', { className: 'mw-field' }, locale('模型', 'Model'),
            h('select', { className: 'mw-select', value: model, disabled: busy || !provider || !available, onChange: (event) => {
              setModel(event.target.value); setResult(null)
            } }, option('', provider && !available && !modelError ? t.loading : locale('请选择', 'Select')),
            model && !available?.some(({ id }) => id === model) ? option(model, model) : null,
            available?.map(({ id, name }) => option(id, name)))),
        ) : null,
        h('div', { className: 'mw-row' },
          h('button', { type: 'button', className: 'mw-button', disabled: busy || !changed || (mode === 'selected' && !valid), onClick: () => void run(false) }, t.save),
          mode === 'selected' ? [
            h('button', { key: 'test', type: 'button', className: 'mw-mini', disabled: busy || !valid, onClick: () => void run(true) }, locale('测试连接', 'Test connection')),
            h('button', { key: 'refresh', type: 'button', className: 'mw-mini', disabled: busy, onClick: () => setRefresh((n) => n + 1) }, locale('刷新列表', 'Refresh catalog')),
          ] : null,
        ),
        mode === 'selected' && (listError || modelError) ? h('p', { className: 'mw-error', role: 'alert' }, listError || modelError) : null,
        mode === 'selected' && available?.length === 0 ? h('p', { className: 'mw-muted' }, locale('该供应商暂无可选文本模型。', 'This provider has no listed text models.')) : null,
        result ? h('p', { className: result.error ? 'mw-error' : 'mw-muted', role: result.error ? 'alert' : 'status' }, result.error || result.text) : null,
      )
    }

    function SettingsPage({ ctx, data, status, t, mutate }) {
      const locale = (zh, en) => t.tabCanvas === '画布' ? zh : en
      return h('div', { className: 'mw-context mw-settings' },
        h('section', { className: 'mw-settings-card', 'aria-label': locale('记忆库', 'Memory library') },
          h('h2', null, locale('记忆库', 'Memory library')),
          h(LibraryPanel, { ctx, data, status, t, locale, mutate }),
        ),
        h('section', { className: 'mw-settings-card', 'aria-label': locale('摘要模型', 'Summarization model') },
          h('h2', null, locale('摘要模型', 'Summarization model')),
          h(SummaryModelPanel, { ctx, data, t, locale, mutate }),
        ),
      )
    }

    function sessionDisplayName(data, id) {
      const fromState = data?.sessionId === id ? data : null
      return fromState?.sessionLabel || fromState?.sessions?.[id]?.title || shortSessionId(id)
    }

    function SessionLabelEditor({ data, t, onSave }) {
      const zh = t.tabCanvas === '画布'
      const prefix = zh ? '当前会话' : 'Current session'
      const editLabel = zh ? '编辑当前会话显示名' : 'Edit current session display name'
      const name = sessionDisplayName(data, data.sessionId)
      const [draft, setDraft] = React.useState(null)
      const editing = React.useRef(false)
      const close = (value, save) => {
        if (!editing.current) return
        editing.current = false
        setDraft(null)
        if (save) {
          const label = Array.from(value.trim()).slice(0, 40).join('').trimEnd()
          if (label !== (data.sessionLabel ?? '')) void onSave(label)
        }
      }
      return draft === null ? h('button', {
        type: 'button', className: 'mw-muted mw-session mw-cv-session-edit',
        title: `${name} · ${editLabel}`, 'aria-label': `${prefix} · ${name} · ${editLabel}`,
        onClick: () => { editing.current = true; setDraft(data.sessionLabel ?? '') },
      }, `${prefix} · ${name}`, h('span', { 'aria-hidden': true }, ' ✎')) : h('input', {
        autoFocus: true, className: 'mw-input mw-cv-session-input', value: draft,
        placeholder: data.sessions?.[data.sessionId]?.title || shortSessionId(data.sessionId),
        'aria-label': editLabel, onFocus: (event) => event.currentTarget.select(),
        onChange: (event) => setDraft(event.target.value),
        onBlur: (event) => close(event.currentTarget.value, true),
        onKeyDown: (event) => {
          if (event.nativeEvent.isComposing) return
          if (event.key === 'Enter' || event.key === 'Escape') {
            event.preventDefault()
            event.stopPropagation()
            close(event.currentTarget.value, event.key === 'Enter')
          }
        },
      })
    }

    function CanvasFolderWarning({ status, locale, onCancel, onRebuild }) {
      const [confirmed, setConfirmed] = React.useState(false)
      const [saving, setSaving] = React.useState(false)
      const [failed, setFailed] = React.useState(false)
      const inProgress = React.useRef(false)
      const cancelRef = React.useRef(null)
      const missing = status.problem === 'CANVAS_FOLDER_MISSING'
      const title = missing ? locale('画布文件夹缺失', 'Canvas folder is missing')
        : locale('画布目录无法使用', 'Canvas directory is unavailable')
      const rebuild = async () => {
        if (!confirmed) { setConfirmed(true); cancelRef.current?.focus(); return }
        if (inProgress.current) return
        inProgress.current = true
        setSaving(true)
        try { setFailed(!(await onRebuild())?.mutation?.completed) }
        finally { inProgress.current = false; setSaving(false) }
      }
      return h('div', { className: 'mw-dialog-layer mw-cv-canvas-recovery' },
        h('section', { className: 'mw-dialog mw-cv-recovery-dialog', role: 'alertdialog', 'aria-modal': true, 'aria-label': title,
          onKeyDown: (event) => {
            if (event.key === 'Escape' && !saving) { event.stopPropagation(); onCancel() }
            if (event.key !== 'Tab') return
            const buttons = [...event.currentTarget.querySelectorAll('button:not(:disabled)')]
            if (!buttons.length || (!event.shiftKey && event.target === buttons.at(-1)) ||
                (event.shiftKey && event.target === buttons[0])) {
              event.preventDefault()
              ;(event.shiftKey ? buttons.at(-1) : buttons[0])?.focus()
            }
          },
        },
        h('header', { className: 'mw-dialog-head' }, h('strong', null, title)),
        h('div', { className: 'mw-cv-recovery-content' },
          h('p', null, missing
            ? locale('「画布」是必要目录。同步已暂停。可先把原目录放回，保留当前画布块。',
              'The Canvas directory is required. Sync is paused. Restore the original directory to keep its blocks.')
            : status.problem === 'CANVAS_REBUILD_PENDING'
              ? locale('删除已提交，目录尚待恢复。修复目录访问权限后重新扫描。', 'Deletion is committed. Restore directory access and rescan to finish rebuilding.')
              : status.report?.errors?.[0]),
          missing ? h('p', null, locale(
            `重建为空目录会删除当前画布中的 ${status.canvasBlockCount} 个记忆块及其注入引用。`,
            `Rebuilding an empty directory removes ${status.canvasBlockCount} canvas blocks and their injection references.`,
          )) : null,
          failed ? h('p', { className: 'mw-error' }, locale('重建未完成。请在设置中检查同步状态后重试。', 'Rebuild did not complete. Check sync status in Settings and try again.')) : null,
          h('code', null, status.root || ''),
        ),
        h('footer', { className: 'mw-dialog-foot' },
          h('button', { ref: cancelRef, autoFocus: true, type: 'button', className: 'mw-button', disabled: saving, onClick: onCancel }, locale('取消', 'Cancel')),
          missing ? h('button', { key: confirmed ? 'confirm' : 'explain', type: 'button', className: 'mw-button mw-cv-action-danger', disabled: saving, onClick: () => void rebuild() },
            confirmed ? locale('确认重建并删除画布块', 'Confirm rebuild and delete canvas blocks')
              : locale('重建空目录（会丢失画布块）', 'Rebuild empty directory (lose canvas blocks)')) : null,
        )),
      )
    }

    function CanvasPage({ ctx, data, libraryStatus, t, mutate, onEdit, onSettings }) {
      const locale = (zh, en) => t.tabCanvas === '画布' ? zh : en
      const forecast = useForecast(ctx, data.sessionId)
      const forecastRows = new Map((forecast?.turns ?? []).map((row) => [row.turn, row]))
      const forecastClass = (block) => {
        const row = block.source?.sessionId === data.sessionId ? forecastRows.get(block.source.turn) : null
        return row ? ' mw-cv-turn-' + row.status : ''
      }
      const blocks = (data.blocks ?? []).filter((block) => block.status !== 'trashed')
      const byId = new Map(blocks.map((block) => [block.id, block]))
      const folders = desktopFolders(data)
      const browserFolders = [...folders, { id: 'trash' }]
      const [local, setLocal] = React.useState(() => {
        const canvas = data.canvas ?? {}
        return {
          nodes: { ...(canvas.nodes ?? {}) },
          sinks: {
            section: canvas.sinks?.section ?? { x: 700, y: 120 },
            context: canvas.sinks?.context ?? { x: 700, y: 440 },
          },
        }
      })
      const [camera, setCamera] = React.useState(() => {
        const { x, y } = folders[0]?.position ?? { x: 60, y: 120 }
        return { x: 24 - x, y: 24 - y, zoom: 1 }
      })
      const [folderMoves, setFolderMoves] = React.useState({})
      const [expanded, setExpanded] = React.useState(() => new Set())
      const [pulling, setPulling] = React.useState(null)
      const [notice, setNotice] = React.useState(null)
      const [folderMenu, setFolderMenu] = React.useState(null)
      const [dismissedProblem, setDismissedProblem] = React.useState(null)
      const menuRef = React.useRef(null)
      const dragCleanup = React.useRef(null)
      const groupMotion = React.useRef(null)
      const [selected, setSelected] = React.useState([])
      const [merge, setMerge] = React.useState(null)
      const [mergeLayout, setMergeLayout] = React.useState({ x: null, y: 24, w: 420, h: 540 })
      const [busy, setBusy] = React.useState(false)
      const [desktop, setDesktop] = React.useState(() => ({
        windows: data.canvas.windows ?? {},
        preview: data.canvas.panels?.preview ?? { x: null, y: 16, w: 340, h: 440, open: true, collapsed: false },
      }))
      const desktopRef = React.useRef(desktop)
      const [front, setFront] = React.useState([])
      const [bounds, setBounds] = React.useState(initialDesktopBounds)
      const [previewAnchor, setPreviewAnchor] = React.useState(null)
      const [trackpad, setTrackpad] = React.useState(false)
      const [navTarget, setNavTarget] = React.useState('section')
      const [movingBlock, setMovingBlock] = React.useState(false)
      const spacePan = React.useRef(false)
      const [stackDetails, setStackDetails] = React.useState(null)
      const [previewTokens, setPreviewTokens] = React.useState(null)
      const [snap, setSnap] = React.useState(null)
      const [groupDrop, setGroupDrop] = React.useState(null)
      const viewportRef = React.useRef(null)
      const localRef = React.useRef(local)
      const lastLibraryRevision = React.useRef(data.library?.revision)
      const lastCanvasMutation = React.useRef(null)
      const cameraRef = React.useRef(camera)
      cameraRef.current = camera

      const setLocalState = (next) => {
        localRef.current = next
        setLocal(next)
      }
      const applyLocal = (updater) => setLocalState(updater(localRef.current))

      const latestCanvas = React.useRef(data.canvas)
      latestCanvas.current = data.canvas
      const mergeAbort = React.useRef(null)
      const persistCanvas = () => {
        const seenRevision = data.library.revision
        const snapshot = { nodes: { ...localRef.current.nodes }, sinks: { ...localRef.current.sinks } }
        void mutate((lastMutated) => ({
          action: 'setCanvas',
          canvas: snapshot,
          expectedRevision: Math.max(seenRevision, lastMutated ?? 0),
        })).catch((error) => {
          const { nodes, sinks } = latestCanvas.current
          setLocalState({ nodes: { ...nodes }, sinks: { ...sinks } })
          setNotice(workbenchError(error, t))
        })
      }

      const chainIds = Object.fromEntries(['section', 'context'].map((target) => [target, data.assembly[target].blocks.filter((id) => byId.has(id))]))
      const chainLocations = new Map()
      for (const [target, ids] of Object.entries(chainIds)) {
        ids.forEach((id, index) => {
          if (!chainLocations.has(id)) chainLocations.set(id, { target, index })
        })
      }
      const rawGroups = data.canvas?.groups ?? []
      const visibleGroups = []
      const fallbackFreeFromGroups = new Map()
      for (const group of rawGroups) {
        const freeMembers = group.blocks.filter((id) => byId.has(id) && !chainLocations.has(id))
        if (freeMembers.length >= 2) visibleGroups.push({ ...group, blocks: freeMembers })
        else if (freeMembers.length === 1) fallbackFreeFromGroups.set(freeMembers[0], { x: group.x, y: group.y })
      }
      const groups = visibleGroups
      const groupedIds = new Set(groups.flatMap(({ blocks }) => blocks))
      const groupEligible = new Set(data.groupEligibleIds ?? [])
      const placedIds = [...new Set([...Object.keys(local.nodes), ...fallbackFreeFromGroups.keys()])]
        .filter((id) => byId.get(id)?.folderId === 'canvas' && !chainLocations.has(id) && !groupedIds.has(id))

      React.useLayoutEffect(() => {
        const external = lastLibraryRevision.current !== data.library?.revision
        const mutation = lastCanvasMutation.current !== data.mutation ? data.mutation : null
        lastCanvasMutation.current = data.mutation
        if (mutation?.syncCanvasNodes || (external && !dragCleanup.current)) {
          lastLibraryRevision.current = data.library?.revision
          applyLocal((prev) => ({ ...prev, nodes: { ...data.canvas.nodes } }))
        }
        if (mutation?.detachedFromGroups?.length) {
          setNotice(locale('已从组中断开', 'Removed from the memory group'))
        }
      }, [data, movingBlock, pulling])
      const folderPosition = (folder) => folderMoves[folder.id] ?? folder.position
      const folderIds = new Set(browserFolders.map(({ id }) => id))
      const openFolders = browserFolders.filter(({ id }) => desktop.windows[id]?.open)
      const folderBlocks = new Map(browserFolders.map(({ id }) => [id, []]))
      for (const block of data.blocks ?? []) {
        const id = block.status === 'trashed' ? 'trash' : block.folderId
        if (folderIds.has(id)) folderBlocks.get(id).push(block)
      }
      for (const entries of folderBlocks.values()) {
        entries.sort((a, b) => (b.source?.time ?? b.createdAt ?? 0) - (a.source?.time ?? a.createdAt ?? 0))
      }
      const attempt = async (action) => {
        try {
          setNotice(null)
          return await action()
        } catch (error) {
          setNotice(workbenchError(error, t))
          return null
        }
      }
      const hatAreas = () => {
        const { x, y, zoom } = cameraRef.current
        return Object.values(localRef.current.sinks).map((sink) => ({
          x: x + sink.x * zoom, y: y + sink.y * zoom, w: SINK_W * zoom, h: SINK_H * zoom, weight: 2,
        }))
      }
      React.useLayoutEffect(() => {
        const viewport = viewportRef.current
        if (!viewport) return undefined
        let placed = false
        const measure = () => {
          const { clientWidth: width, clientHeight: height } = viewport
          if (!width || !height) return
          const measured = { width, height }
          setBounds((previous) => previous.width === width && previous.height === height ? previous : measured)
          if (placed) return
          placed = true
          const { preview, windows } = desktopRef.current
          if (preview.x === null) {
            const occupied = openFolders.map(({ id }) => fitDesktopWindow(windows[id], measured))
            const { x, y } = placeDesktopWindow(preview, measured, [...hatAreas(), ...occupied])
            setPreviewAnchor({ x, y })
          }
        }
        measure()
        const observer = new ResizeObserver(measure)
        observer.observe(viewport)
        return () => observer.disconnect()
      }, [])

      const raise = (key) => setFront((previous) => previous.at(-1) === key ? previous : [...previous.filter((id) => id !== key), key])
      const saveDesktop = (patch) => {
        const previous = desktopRef.current
        const next = { windows: { ...previous.windows, ...patch.windows }, preview: patch.preview ?? previous.preview }
        desktopRef.current = next
        setDesktop(next)
        void mutate({ action: 'patchCanvasDesktop', ...patch }).catch((error) => {
          if (desktopRef.current === next) {
            desktopRef.current = previous
            setDesktop(previous)
          }
          setNotice(workbenchError(error, t))
        })
      }
      const folderPanelKey = (id) => 'folder:' + id
      const displayedPreview = (preview) => preview.x === null && previewAnchor
        ? { ...preview, ...previewAnchor } : preview
      const defaultFolderFrame = (index) => {
        // Keep successively opened title bars visible, including in a narrow viewport.
        const lap = index % Math.max(1, Math.floor((bounds.height - 100) / 40))
        const y = (bounds.width < 760 ? 54 : 16) + lap * 24
        return {
          x: 16 + lap * 24, y, w: Math.max(220, Math.min(380, bounds.width - 64)),
          h: Math.max(160, Math.min(420, bounds.height - y - DESKTOP_GAP)), open: true,
        }
      }
      const openFolderWindow = (id) => {
        const { windows, preview } = desktopRef.current
        raise(folderPanelKey(id))
        if (windows[id]?.open) return
        const occupied = [...hatAreas(), ...openFolders.map(({ id }) => fitDesktopWindow(windows[id], bounds))]
        const compact = bounds.width < 760 && preview.open && !preview.collapsed
        let nextPreview = preview
        if (compact) {
          nextPreview = { ...displayedPreview(preview), collapsed: true }
          const { x, y } = placeDesktopWindow({ ...nextPreview, y: 8 }, bounds, occupied)
          nextPreview = { ...nextPreview, x, y }
        }
        if (preview.open) occupied.push(fitDesktopWindow(displayedPreview(nextPreview), bounds))
        const layout = windows[id] ?? defaultFolderFrame(openFolders.length)
        const { x, y } = windows[id] ? layout : placeDesktopWindow(layout, bounds, occupied)
        saveDesktop({ windows: { [id]: { ...layout, x, y, open: true } }, ...(compact ? { preview: nextPreview } : {}) })
      }
      const changePreview = (patch) => saveDesktop({ preview: { ...desktopRef.current.preview, ...patch } })
      const showDetails = (target) => {
        setStackDetails(target)
        raise('preview')
        if (!desktopRef.current.preview.open || desktopRef.current.preview.collapsed) changePreview({ open: true, collapsed: false })
      }
      const arrangeWindows = () => {
        const preview = { ...desktopRef.current.preview, x: null, y: 8, w: 340, h: 440 }
        if (openFolders.length && bounds.width < 760) preview.collapsed = true
        const occupied = hatAreas()
        const frame = placeDesktopWindow(preview, bounds, occupied)
        if (preview.open) occupied.push(frame)
        const windows = Object.fromEntries(openFolders.map(({ id }, index) => {
          const layout = defaultFolderFrame(index)
          const frame = placeDesktopWindow(layout, bounds, occupied)
          occupied.push(frame)
          return [id, { ...layout, x: frame.x, y: frame.y }]
        }))
        setFront([])
        saveDesktop({ windows, preview: { ...preview, x: frame.x, y: frame.y } })
      }
      const clearSelection = (id) => setSelected((prev) => prev.filter((entry) => entry !== id))
      const toggleSelected = (id) => setSelected((prev) => prev.includes(id) ? prev.filter((entry) => entry !== id) : [...prev, id])
      const openMerge = () => {
        raise('merge')
        setMerge({
          ids: selected.filter((id) => byId.has(id)),
          method: 'direct',
          useSummaries: false,
          title: locale('合并记忆', 'Merged memory'),
          body: '',
          snapshot: null,
          replaceTarget: '',
        })
      }
      const updateMerge = (patch) => setMerge((prev) => prev ? { ...prev, ...patch } : prev)
      const draftMerge = async (useSessionModel = false) => {
        mergeAbort.current?.abort()
        const controller = new AbortController()
        mergeAbort.current = controller
        setBusy(true)
        try {
          const value = await attempt(() => call(ctx, 'memory-workbench.mergeDraft', {
            sessionId: data.sessionId, ids: merge.ids, method: merge.method, useSummaries: merge.useSummaries, useSessionModel,
          }, controller.signal))
          if (!controller.signal.aborted && value && !value.cancelled) updateMerge(value)
        } finally {
          if (mergeAbort.current === controller) mergeAbort.current = null
          if (!controller.signal.aborted) setBusy(false)
        }
      }

      React.useEffect(() => {
        if (notice === null) return undefined
        const timer = setTimeout(() => setNotice(null), 5000)
        return () => clearTimeout(timer)
      }, [notice])

      // 滚轮缩放（React 的 wheel 监听是被动的，必须原生挂）
      React.useEffect(() => {
        const node = viewportRef.current
        if (!node) return undefined
        const onWheel = (event) => {
          if (event.target.closest('.mw-cv-floating, .mw-cv-detail, textarea, select')) return
          event.preventDefault()
          const unit = event.deltaMode === 1 ? 16 : event.deltaMode === 2 ? node.clientHeight : 1
          const deltaX = event.deltaX * unit
          const deltaY = event.deltaY * unit
          if (trackpad && !event.ctrlKey && !event.metaKey) {
            setCamera((prev) => ({ ...prev, x: prev.x - deltaX, y: prev.y - deltaY }))
            return
          }
          const rect = node.getBoundingClientRect()
          const px = event.clientX - rect.left
          const py = event.clientY - rect.top
          setCamera((prev) => {
            const zoom = clampNumber(prev.zoom * Math.exp(-deltaY * 0.0015), 0.001, 2.2)
            const scale = zoom / prev.zoom
            return { x: px - (px - prev.x) * scale, y: py - (py - prev.y) * scale, zoom }
          })
        }
        node.addEventListener('wheel', onWheel, { passive: false })
        return () => node.removeEventListener('wheel', onWheel)
      }, [trackpad])

      React.useEffect(() => {
        const keyDown = (event) => {
          if (event.code !== 'Space' || !viewportRef.current?.matches(':hover, :focus-within')
            || event.target.closest?.('button, input, textarea, select, [contenteditable="true"]')) return
          event.preventDefault()
          spacePan.current = true
        }
        const keyUp = (event) => { if (event.code === 'Space') spacePan.current = false }
        const clear = () => { spacePan.current = false }
        document.addEventListener('keydown', keyDown)
        document.addEventListener('keyup', keyUp)
        window.addEventListener('blur', clear)
        return () => {
          document.removeEventListener('keydown', keyDown)
          document.removeEventListener('keyup', keyUp)
          window.removeEventListener('blur', clear)
        }
      }, [])

      const toWorld = (clientX, clientY) => {
        const rect = viewportRef.current?.getBoundingClientRect()
        if (!rect) return { x: 0, y: 0 }
        const cam = cameraRef.current
        return { x: (clientX - rect.left - cam.x) / cam.zoom, y: (clientY - rect.top - cam.y) / cam.zoom }
      }

      const trackPointer = (origin, handlers) => {
        dragCleanup.current?.()
        const source = handlers.capture ? origin.currentTarget : null
        const pointerId = origin.pointerId
        let captured = false
        const capture = () => {
          if (!source?.setPointerCapture) return
          try {
            source.setPointerCapture(pointerId)
            captured = true
          } catch {
            // Document listeners still handle the gesture if capture is unavailable.
          }
        }
        const move = (event) => {
          if (event.pointerId === pointerId) handlers.move(event, capture)
        }
        const finish = (event) => {
          if (event.pointerId !== pointerId) return
          detach()
          handlers.up?.(event)
        }
        const cancel = (event) => {
          if (!event || event.pointerId === pointerId) finish({ pointerId, type: 'pointercancel' })
        }
        const detach = () => {
          document.removeEventListener('pointermove', move)
          document.removeEventListener('pointerup', finish)
          document.removeEventListener('pointercancel', finish)
          source?.removeEventListener('lostpointercapture', cancel)
          if (captured && source.hasPointerCapture(pointerId)) source.releasePointerCapture(pointerId)
          dragCleanup.current = null
        }
        dragCleanup.current = () => cancel()
        document.addEventListener('pointermove', move)
        document.addEventListener('pointerup', finish)
        document.addEventListener('pointercancel', finish)
        source?.addEventListener('lostpointercapture', cancel)
      }
      React.useEffect(() => () => {
        dragCleanup.current?.()
        groupMotion.current?.()
        mergeAbort.current?.()
      }, [])

      React.useEffect(() => {
        const viewport = viewportRef.current
        if (!viewport) return undefined
        const onSelectStart = (event) => {
          if (!event.target.closest?.(CANVAS_TEXT_SELECTION)) event.preventDefault()
        }
        viewport.addEventListener('selectstart', onSelectStart)
        return () => viewport.removeEventListener('selectstart', onSelectStart)
      }, [])

      const dropNodeAt = (event) => document.elementFromPoint(event.clientX, event.clientY)?.closest('[data-canvas-node]')
      const snapAt = (event) => {
        const element = document.elementFromPoint(event.clientX, event.clientY)
        const hitSnap = (element) => {
          const slot = element?.closest('[data-snap]')
          if (slot) return slot.getAttribute('data-snap')
          const row = element?.closest('[data-chain-row]')
          if (!row) return null
          const rect = row.getBoundingClientRect()
          return row.getAttribute(event.clientY < rect.top + rect.height / 2 ? 'data-snap-above' : 'data-snap-below')
        }
        const direct = hitSnap(element)
        if (direct || element?.closest('[data-canvas-node], .mw-cv-floating, .mw-cv-folder-menu')) return direct
        const { clientX: x, clientY: y } = event
        for (const [dx, dy] of [[0, -SNAP_RADIUS], [0, SNAP_RADIUS], [-SNAP_RADIUS, 0], [SNAP_RADIUS, 0]]) {
          const nearby = hitSnap(document.elementFromPoint(x + dx, y + dy))
          if (nearby) return nearby
        }
        return null
      }

      // Compare connector centers in screen coordinates so the magnetic radius is stable at every zoom.
      const groupSnapAt = (point, height, excluded) => {
        const viewport = viewportRef.current
        const bounds = viewport.getBoundingClientRect()
        const { x, y, zoom } = cameraRef.current
        const portX = bounds.left + x + (point.x + GROUP_PORT_X) * zoom
        const top = bounds.top + y + point.y * zoom
        const bottom = top + (height + 4) * zoom
        let distance = GROUP_SNAP_RADIUS
        let match = null
        for (const port of viewport.querySelectorAll('[data-group-port]')) {
          const { blockId: id, groupPort: edge } = port.dataset
          if (excluded.has(id)) continue
          const rect = port.getBoundingClientRect()
          const px = rect.left + rect.width / 2
          const py = rect.top + rect.height / 2
          if (px < bounds.left || px > bounds.right || py < bounds.top || py > bounds.bottom) continue
          const delta = Math.hypot(portX - px, (edge === 'above' ? bottom : top) - py)
          if (delta >= distance || document.elementFromPoint(px, py)?.closest('.mw-cv-floating')) continue
          distance = delta
          match = { kind: 'group', id, edge }
        }
        return match
      }

      const canvasDropAllowed = (event) => {
        const rect = viewportRef.current?.getBoundingClientRect()
        return rect && event.clientX >= rect.left && event.clientX <= rect.right
          && event.clientY >= rect.top && event.clientY <= rect.bottom
          && !document.elementFromPoint(event.clientX, event.clientY)?.closest('.mw-cv-floating, .mw-cv-folder-menu')
      }

      const groupDestination = (event, point, height, excluded, { folderRow, singleRow } = {}) => {
        if (folderRow === 'trash') return null
        const element = document.elementFromPoint(event.clientX, event.clientY)
        const desktopTarget = element?.closest('[data-desktop-folder]')
        if (desktopTarget) {
          const id = desktopTarget.getAttribute('data-desktop-folder')
          if (id === folderRow) return null
          if (id === 'trash') return { kind: 'trash', id }
          return { kind: 'folder', id }
        }
        if (!canvasDropAllowed(event)) return null
        const hit = dropNodeAt(event)?.getAttribute('data-canvas-node') ?? ''
        if (hit.startsWith('folder:')) {
          const id = hit.slice(7)
          return id === folderRow ? { kind: 'stay' } : { kind: 'folder', id }
        }
        const slot = snapAt(event)
        if (slot) return { kind: 'stack', ...canvasNode(slot), slot }
        return singleRow ? null : groupSnapAt(point, height, excluded)
      }

      const showGroupDestination = (destination) => {
        setSnap(destination?.slot ?? null)
        setGroupDrop(destination)
      }

      const renderGroupPorts = (id) => ['above', 'below'].map((edge) => h('span', {
        key: edge, 'aria-hidden': true, 'data-group-port': edge, 'data-block-id': id,
        className: 'mw-cv-group-port mw-cv-group-port-' + edge
          + (groupDrop?.kind === 'group' && groupDrop.id === id && groupDrop.edge === edge ? ' mw-cv-group-port-active' : ''),
      }))

      const beginCardDrag = (event, id) => {
        if (!canBeginCanvasDrag(event, true)) return
        event.stopPropagation()
        // 拖动时让卡片本身不参与命中测试，否则 elementFromPoint 只会命中它自己，
        // 拖到文件夹/汇点上永远判定不到目标
        const self = event.currentTarget
        const cardHeight = self.offsetHeight
        const origin = { x: event.clientX, y: event.clientY }
        const start = toWorld(event.clientX, event.clientY)
        const base = { ...(localRef.current.nodes[id] ?? fallbackFreeFromGroups.get(id) ?? { x: 0, y: 0 }) }
        const positionAt = (event) => {
          const point = toWorld(event.clientX, event.clientY)
          return { x: Math.round(base.x + point.x - start.x), y: Math.round(base.y + point.y - start.y) }
        }
        let moved = false
        const excluded = new Set([id])
        const eligible = groupEligible.has(id)
        trackPointer(event, {
          move: (e) => {
            if (!moved && Math.hypot(e.clientX - origin.x, e.clientY - origin.y) < DRAG_THRESHOLD) return
            if (!moved) setMovingBlock(true)
            moved = true
            self.classList.add('mw-cv-drag-source')
            const position = positionAt(e)
            showGroupDestination(groupDestination(e, position, cardHeight, excluded, { singleRow: !eligible }))
            applyLocal((prev) => ({ ...prev, nodes: { ...prev.nodes, [id]: position } }))
          },
          up: (e) => {
            const position = moved && e.type !== 'pointercancel' ? positionAt(e) : null
            const destination = position ? groupDestination(e, position, cardHeight, excluded, { singleRow: !eligible }) : null
            showGroupDestination(null)
            setMovingBlock(false)
            self.classList.remove('mw-cv-drag-source')
            if (e.type === 'pointercancel') {
              applyLocal((prev) => ({ ...prev, nodes: { ...prev.nodes, [id]: base } }))
              return
            }
            if (!moved) {
              setExpanded((prev) => {
                const next = new Set(prev)
                if (next.has(id)) next.delete(id)
                else next.add(id)
                return next
              })
              return
            }
            if (destination?.kind === 'group') {
              applyLocal((prev) => ({ ...prev, nodes: { ...prev.nodes, [id]: base } }))
              void attempt(() => mutate({ action: 'moveGroupSegment', id, ids: [id], groupId: null, position, destination }))
              return
            }
            if (destination?.kind === 'folder' || destination?.kind === 'trash') {
              applyLocal((prev) => ({ ...prev, nodes: { ...prev.nodes, [id]: base } }))
              if (destination.kind === 'trash') void removeBlock(byId.get(id))
              else void attempt(() => mutate({ action: 'moveToFolder', id, folderId: destination.id }))
              return
            }
            if (destination?.kind === 'stack' || !canvasDropAllowed(e)) {
              if (destination?.kind === 'stack') void connectAt(id, destination.slot)
              applyLocal((prev) => ({ ...prev, nodes: { ...prev.nodes, [id]: base } }))
              return
            }
            if (fallbackFreeFromGroups.has(id)) {
              void attempt(() => mutate({ action: 'moveGroupSegment', id, ids: [id], groupId: null, position, destination: { kind: 'free' } }))
              return
            }
            persistCanvas()
          },
        })
      }

      const placeFromBrowser = (sourceFolderId, ids) => {
        const rect = viewportRef.current?.getBoundingClientRect()
        if (!rect) return
        const point = toWorld(rect.left + rect.width / 2, rect.top + rect.height / 2)
        void attempt(() => mutate({
          action: 'placeFolderBlocks', sourceFolderId, ids, destination: { kind: 'free' },
          position: { x: point.x - CARD_W / 2, y: point.y - CARD_SPACING_H / 2 },
        }))
      }

      const beginRowDrag = (event, id, folderRow) => {
        const entries = folderBlocks.get(folderRow)
        const groupId = entries.find((block) => block.id === id)?.folderGroup?.id
        const ids = groupId ? entries.filter((block) => block.folderGroup?.id === groupId)
          .sort((a, b) => a.folderGroup.order - b.folderGroup.order).map((block) => block.id) : [id]
        beginPieceDrag(event, ids, 0, { folderRow })
      }

      const beginFolderDrag = (event, folder) => {
        if (!canBeginCanvasDrag(event)) return
        event.stopPropagation()
        const start = toWorld(event.clientX, event.clientY)
        const base = folderPosition(folder)
        let position = base
        trackPointer(event, {
          move: (e) => {
            const point = toWorld(e.clientX, e.clientY)
            const next = { x: Math.round(base.x + point.x - start.x), y: Math.round(base.y + point.y - start.y) }
            position = next
            setFolderMoves((prev) => ({ ...prev, [folder.id]: next }))
          },
          up: async (e) => {
            if (e.type !== 'pointercancel' && position !== base) {
              const folderOrder = folders.map((entry) => ({
                id: entry.id, ...(entry.id === folder.id ? position : folderPosition(entry)),
              })).sort((a, b) => a.y - b.y || a.x - b.x).map(({ id }) => id)
              await attempt(() => mutate({ action: 'moveFolderCard', folderId: folder.id, position, folderOrder }))
            }
            setFolderMoves((prev) => {
              if (prev[folder.id] !== position) return prev
              const next = { ...prev }
              delete next[folder.id]
              return next
            })
          },
        })
      }

      const beginSinkDrag = (event, target) => {
        if (!canBeginCanvasDrag(event)) return
        event.stopPropagation()
        const start = toWorld(event.clientX, event.clientY)
        const base = { ...(localRef.current.sinks[target] ?? { x: 0, y: 0 }) }
        let moved = false
        trackPointer(event, {
          move: (e) => {
            const point = toWorld(e.clientX, e.clientY)
            const dx = point.x - start.x
            const dy = point.y - start.y
            if (Math.abs(dx) + Math.abs(dy) > 1) moved = true
            applyLocal((prev) => ({
              ...prev,
              sinks: { ...prev.sinks, [target]: { x: Math.round(base.x + dx), y: Math.round(base.y + dy) } },
            }))
          },
          up: (e) => {
            if (e.type === 'pointercancel') {
              applyLocal((prev) => ({ ...prev, sinks: { ...prev.sinks, [target]: base } }))
            } else if (moved) persistCanvas()
          },
        })
      }

      const beginPan = (event) => {
        if (!canBeginCanvasDrag(event)) return
        const cam = cameraRef.current
        const startX = event.clientX
        const startY = event.clientY
        trackPointer(event, {
          move: (e) => {
            setCamera({ x: cam.x + (e.clientX - startX), y: cam.y + (e.clientY - startY), zoom: cam.zoom })
          },
        })
      }

      const editStack = (payload) => attempt(() => mutate({ action: 'editStack', ...payload }))
      const connectAt = (id, attr, from) => {
        const node = canvasNode(attr)
        if (node) return editStack({ id, target: node.id, before: node.before, ...(from ? { from } : {}) })
      }

      const detachBlock = async (target, id, destination) => {
        const value = await editStack({ target, id, remove: true, ...destination })
        if (!value) return
        applyLocal((prev) => {
          const nodes = { ...prev.nodes }
          const position = value.canvas.nodes[id]
          if (position) nodes[id] = position
          else delete nodes[id]
          return { ...prev, nodes }
        })
      }

      const beginPieceDrag = (event, blocks, index, { groupId, from, folderRow }) => {
        const fromBrowser = folderRow !== undefined
        const singleRow = fromBrowser && blocks.length === 1
        if (!canBeginCanvasDrag(event, fromBrowser)) return
        event.stopPropagation()
        const ids = blocks.slice(index)
        const excluded = new Set(groupId ? blocks : ids)
        const source = event.currentTarget
        const container = fromBrowser ? null : source.closest('[data-canvas-group], [data-cv-script]')
        const liveGroup = Boolean(groupId && container)
        const rows = fromBrowser ? [source] : [...container
          .querySelectorAll('[data-free-group-row], [data-chain-row]')].slice(index)
        const origin = { x: event.clientX, y: event.clientY }
        const rect = source.getBoundingClientRect()
        const scale = fromBrowser ? 1 : cameraRef.current.zoom
        const offset = { x: (origin.x - rect.left) / scale, y: (origin.y - rect.top) / scale }
        if (fromBrowser) {
          offset.x = singleRow ? 0 : Math.min(CARD_W - 8, offset.x)
          offset.y = singleRow ? 0 : Math.min(CHAIN_BLOCK_H - 8, offset.y)
        }
        const height = (ids.length - 1) * GROUP_ROW_STEP + CHAIN_BLOCK_H
        const position = (event) => {
          const point = toWorld(event.clientX, event.clientY)
          return { x: point.x - offset.x, y: point.y - offset.y }
        }
        const originPoint = position(event)
        const movingNodes = liveGroup && index === 0 ? [container] : rows
        const reset = () => {
          for (const node of movingNodes) {
            node.classList.remove('mw-cv-drag-source', 'mw-cv-chain-drag-origin', 'mw-cv-group-moving')
            if (liveGroup) node.style.removeProperty('translate')
          }
          if (liveGroup) {
            container.classList.remove('mw-cv-group-split', 'mw-cv-group-layer')
            container.style.removeProperty('--mw-prefix-height')
            if (groupMotion.current === reset) groupMotion.current = null
          }
        }
        groupMotion.current?.()
        let moved = false
        trackPointer(event, {
          capture: true,
          move: (event, capture) => {
            if (!moved && Math.hypot(event.clientX - origin.x, event.clientY - origin.y) < DRAG_THRESHOLD) return
            if (!moved) {
              capture()
              for (const node of movingNodes) node.classList.add('mw-cv-drag-source', liveGroup ? 'mw-cv-group-moving' : 'mw-cv-chain-drag-origin')
              if (liveGroup) {
                groupMotion.current = reset
                container.classList.add('mw-cv-group-layer')
                if (index > 0) {
                  container.classList.add('mw-cv-group-split')
                  container.style.setProperty('--mw-prefix-height', ((index - 1) * GROUP_ROW_STEP + CHAIN_BLOCK_H) + 'px')
                }
                setMovingBlock(true)
              }
            }
            moved = true
            const point = position(event)
            if (liveGroup) {
              for (const node of movingNodes) node.style.translate = (point.x - originPoint.x) + 'px ' + (point.y - originPoint.y) + 'px'
            } else setPulling({ id: ids[0], ids, desktop: fromBrowser, group: Boolean(groupId), ...point })
            showGroupDestination(groupDestination(event, point, height, excluded, { folderRow, singleRow }))
          },
          up: (event) => {
            const point = moved && event.type !== 'pointercancel' ? position(event) : null
            const destination = point ? groupDestination(event, point, height, excluded, { folderRow, singleRow }) : null
            const hit = point ? dropNodeAt(event)?.getAttribute('data-canvas-node') : null
            if (!liveGroup) reset()
            else setMovingBlock(false)
            setPulling(null)
            showGroupDestination(null)
            if (!point || destination?.kind === 'stay' || (!destination && !canvasDropAllowed(event))
              || (groupId && !destination && hit === 'group:' + groupId)) { reset(); return }
            if (folderRow === 'trash' && destination) return
            if (destination?.kind === 'trash' && !window.confirm(locale(
              `将 ${ids.length} 个记忆块移到回收站？`, `Move ${ids.length} blocks to Trash?`,
            ))) { reset(); return }
            if (fromBrowser) {
              void attempt(() => mutate({
                action: 'placeFolderBlocks', sourceFolderId: folderRow, ids,
                position: point, destination: destination ?? { kind: 'free' },
              }))
              return
            }
            void attempt(() => mutate({
              ...(groupId ? { action: 'moveGroupSegment', groupId } : { action: 'moveChainSegment', from }),
              id: ids[0], ids, position: point, destination: destination ?? { kind: 'free' },
            })).finally(() => {
              if (liveGroup) requestAnimationFrame(() => { if (groupMotion.current === reset) reset() })
            })
          },
        })
      }

      const duplicate = async (block, pos) => {
        await attempt(() => mutate({ action: 'duplicateBlock', id: block.id, position: { x: pos.x + 36, y: pos.y + 24 } }))
      }

      const removeBlock = async (block) => {
        if (!window.confirm(locale('移到回收站？引用此块的会话会暂停注入它。', 'Move to trash? Sessions using this block will stop injecting it.'))) return
        const value = await attempt(() => mutate({ action: 'deleteBlock', id: block.id }))
        if (value) clearSelection(block.id)
      }

      const resetView = () => {
        const viewport = viewportRef.current
        const nodes = [...(viewport?.querySelectorAll('.mw-cv-world > [data-canvas-node]') ?? [])]
        if (nodes.length === 0) return
        const minX = Math.min(...nodes.map((node) => node.offsetLeft))
        const minY = Math.min(...nodes.map((node) => node.offsetTop))
        const maxX = Math.max(...nodes.map((node) => node.offsetLeft + node.offsetWidth))
        const maxY = Math.max(...nodes.map((node) => node.offsetTop + node.offsetHeight))
        const zoom = clampNumber(Math.min((viewport.clientWidth - 48) / (maxX - minX), (viewport.clientHeight - 48) / (maxY - minY)), 0.001, 1)
        setCamera({ x: 24 - minX * zoom, y: 24 - minY * zoom, zoom })
      }
      const jumpToChain = (end) => {
        const viewport = viewportRef.current
        const script = viewport?.querySelector(`[data-cv-script="${navTarget}"]`)
        if (!script) return
        const zoom = Math.max(cameraRef.current.zoom, 0.45)
        const x = Math.max(16, (viewport.clientWidth - script.offsetWidth * zoom) / 2) - script.offsetLeft * zoom
        const y = end ? viewport.clientHeight - 24 - (script.offsetTop + script.offsetHeight) * zoom : 24 - script.offsetTop * zoom
        setCamera({ x, y, zoom })
      }
      const activeSelection = selected.filter((id) => byId.has(id))
      const selectedBlock = activeSelection.length === 1 ? activeSelection[0] : null

      const contextIds = new Set(data.assembly.context.blocks)
      const legacyDuplicates = data.assembly.section.blocks.some((id) => contextIds.has(id))
      const openFolderMenu = (event) => {
        if (event.target.closest('[data-canvas-node], .mw-cv-floating, .mw-cv-folder-menu, input, textarea, select, button')) return
        event.preventDefault()
        const rect = viewportRef.current.getBoundingClientRect()
        setFolderMenu({
          name: locale('新建文件夹', 'New folder'),
          position: toWorld(event.clientX, event.clientY),
          x: clampNumber(event.clientX - rect.left, 4, Math.max(4, rect.width - 244)),
          y: clampNumber(event.clientY - rect.top, 4, Math.max(4, rect.height - 112)),
          pending: false,
        })
      }
      const menuOpen = folderMenu !== null
      React.useEffect(() => {
        if (!menuOpen) return
        const outside = (event) => { if (!menuRef.current?.contains(event.target)) setFolderMenu(null) }
        const escape = (event) => {
          if (event.key === 'Escape') { event.stopPropagation(); setFolderMenu(null) }
        }
        document.addEventListener('pointerdown', outside, true)
        document.addEventListener('keydown', escape, true)
        return () => {
          document.removeEventListener('pointerdown', outside, true)
          document.removeEventListener('keydown', escape, true)
        }
      }, [menuOpen])
      const createFolderAt = async (event) => {
        event.preventDefault()
        const name = folderMenu.name
        if (!name || folderMenu.pending) return
        const submitted = folderMenu
        setFolderMenu({ ...submitted, pending: true })
        const value = await attempt(() => mutate({ action: 'createFolder', name, position: submitted.position }))
        setFolderMenu((current) => current?.position !== submitted.position ? current : value ? null : { ...current, pending: false })
      }
      const folderMenuView = folderMenu && h('form', {
        ref: menuRef,
        className: 'mw-cv-folder-menu',
        style: { left: folderMenu.x, top: folderMenu.y },
        onSubmit: createFolderAt,
        onPointerDown: (event) => event.stopPropagation(),
      },
        h('label', null, locale('新建文件夹', 'New folder'),
          h('input', {
            autoFocus: true,
            className: 'mw-select',
            maxLength: 120,
            required: true,
            value: folderMenu.name,
            disabled: folderMenu.pending,
            onFocus: (event) => event.currentTarget.select(),
            onChange: (event) => setFolderMenu({ ...folderMenu, name: event.target.value }),
            onKeyDown: (event) => { if (event.key === 'Enter' && event.nativeEvent.isComposing) event.preventDefault() },
          }),
        ),
        h('button', { className: 'mw-mini mw-cv-action-primary', type: 'submit', disabled: folderMenu.pending }, locale('创建', 'Create')),
      )
      const stackSlot = (target, before) => before ? `stack:${target}:${before}` : `sink:${target}`
      const renderSlot = (slot, position, edge = false) => h('div', {
        key: position,
        className: 'mw-cv-chain-slot' + (snap === slot ? ' mw-cv-chain-slot-active' : '') + (edge ? ' mw-cv-chain-slot-end' : ''),
        'data-snap': slot,
        'data-canvas-node': slot,
        title: edge ? locale('拖放到链尾', 'Drop at end') : locale('插入到此处', 'Insert here'),
      }, edge ? locale('拖到这里追加', 'Drop here to append') : null)

      const renderPiece = ({ block, index, count, position, onDrag, onMove, onDetach, attrs, group }) => {
        const { id } = block
        return h('div', {
          key: id,
          className: 'mw-cv-piece mw-kind-' + block.kind + forecastClass(block),
          style: { height: CHAIN_BLOCK_H },
          ...attrs,
          onPointerDown: onDrag,
          onDoubleClick: (event) => { if (!event.target.closest('button')) onEdit(block) },
        },
          group ? renderGroupPorts(id) : null,
          group && index === 0 ? h('span', { className: 'mw-cv-group-badge', title: locale('拖动整组', 'Drag the entire group') },
            h('span', { className: 'mw-cv-group-grip', 'aria-hidden': true }, '≡'),
            h('span', null, locale('组 · ' + count, 'Group · ' + count)),
          ) : null,
          h('span', { className: 'mw-cv-piece-title', title: block.title }, block.title || '(untitled)'),
          h('small', { title: retainSize(block, t, data.retainTiers) }, retainLabel(t, block.retain)),
          h('button', { type: 'button', className: 'mw-mini', 'aria-pressed': selected.includes(id), 'aria-label': locale('选择积木', 'Select block'), onClick: () => toggleSelected(id) }, selected.includes(id) ? '✓' : '+'),
          h('button', { type: 'button', className: 'mw-mini', 'aria-label': t.canvasDuplicate, onClick: () => void (group
            ? attempt(() => mutate({ action: 'duplicateBlock', id, freeCopy: true, position }))
            : duplicate(block, position)) }, '⧉'),
          h('button', { type: 'button', className: 'mw-mini', 'aria-label': locale('上移', 'Move up'), disabled: index === 0, onClick: () => onMove(-1) }, '↑'),
          h('button', { type: 'button', className: 'mw-mini', 'aria-label': locale('下移', 'Move down'), disabled: index + 1 === count, onClick: () => onMove(1) }, '↓'),
          h('button', { type: 'button', className: 'mw-mini', 'aria-label': locale('拆下积木', 'Detach block'), onClick: onDetach }, '×'),
        )
      }

      const renderGroup = (group) => h('div', {
        key: group.id, className: 'mw-cv-free-group', 'data-canvas-node': 'group:' + group.id, 'data-canvas-group': '',
        style: { left: group.x - PIECE_INSET, top: group.y, width: GROUP_W },
      }, group.blocks.map((id, index) => {
        const block = byId.get(id)
        if (!block) return null
        const edit = (change) => void attempt(() => mutate({ action: 'editGroupRow', groupId: group.id, id, ...change }))
        return renderPiece({
          block, index, count: group.blocks.length, group,
          position: { x: group.x + GROUP_W, y: group.y + index * GROUP_ROW_STEP },
          attrs: { 'data-free-group-row': '' },
          onDrag: (event) => beginPieceDrag(event, group.blocks, index, { groupId: group.id }),
          onMove: (step) => edit({ step }),
          onDetach: () => edit({ remove: true }),
        })
      }))

      const renderChain = ([target, ids]) => {
        const sink = local.sinks[target]
        const config = data.assembly[target]
        const firstSlot = stackSlot(target, ids[0])
        return h('div', {
          key: target, className: 'mw-cv-script mw-cv-script-' + target,
          style: { left: sink.x, top: sink.y, width: SINK_W },
          'data-cv-script': target,
          'data-canvas-node': 'sink:' + target,
        },
          h('div', {
            className: 'mw-cv-hat' + (snap === firstSlot ? ' mw-cv-hat-active' : ''),
            style: { height: SINK_H }, 'data-snap': firstSlot, 'data-canvas-node': 'sink:' + target,
            onPointerDown: (event) => beginSinkDrag(event, target),
          },
            h('header', { className: 'mw-cv-sink-head' },
              h('strong', null, target),
              h('span', null, `${ids.length} ${t.canvasBlocks} · ~${fmt(data.built[target + 'Tokens'])} token`),
              h('button', {
                type: 'button', className: 'mw-mini',
                'aria-pressed': stackDetails === target,
                onClick: () => showDetails(stackDetails === target ? null : target),
              }, locale('详情', 'Details')),
            ),
            h('div', { className: 'mw-cv-stack-controls', onPointerDown: (event) => event.stopPropagation() },
              h('select', { className: 'mw-select', value: config.mode, 'aria-label': locale('注入格式', 'Format'), onChange: (e) => void attempt(() => mutate({ action: 'configureStack', target, mode: e.target.value })) },
                MODES.map((mode) => h('option', { key: mode, value: mode }, { minimal: t.modeMinimal, normal: t.modeNormal, full: t.modeFull }[mode])),
              ),
              h('select', { className: 'mw-select', value: config.frequency, 'aria-label': locale('注入频率', 'Frequency'), onChange: (e) => void attempt(() => mutate({ action: 'configureStack', target, frequency: e.target.value })) },
                h('option', { value: 'once' }, t.freqOnce),
                h('option', { value: 'session' }, t.freqSession),
              ),
            ),
          ),
          h('div', { className: 'mw-cv-chain' },
            ids.map((id, index) => {
              const before = stackSlot(target, id)
              const after = stackSlot(target, ids[index + 1])
              const position = { x: sink.x + SINK_W, y: sink.y + index * GROUP_ROW_STEP }
              return h('div', { key: id },
                renderSlot(before, 'before'),
                renderPiece({
                  block: byId.get(id), index, count: ids.length, position,
                  attrs: { 'data-chain-row': '', 'data-canvas-node': 'block:' + id, 'data-snap-above': before, 'data-snap-below': after },
                  onDrag: (event) => beginPieceDrag(event, ids, index, { from: target }),
                  onMove: (step) => void editStack({ target, id, before: ids[index + (step < 0 ? -1 : 2)] }),
                  onDetach: () => void detachBlock(target, id, { position: { x: position.x + 32, y: position.y } }),
                }),
              )
            }),
            renderSlot(stackSlot(target), 'end', true),
          ),
        )
      }

      const renderFolder = (folder) => {
        const { id } = folder
        const { name, description } = folder
        const entries = folderBlocks.get(id)
        const position = folderPosition(folder)
        const saveField = async (event, field, previous, action) => {
          const input = event.currentTarget
          const value = input.value
          if (field === 'name' && !value) { input.value = previous; return }
          if (value === previous) return
          if (!await attempt(() => mutate({ action, folderId: id, [field]: value }))) input.value = previous
        }
        return h('div', {
          key: id,
          'data-canvas-node': 'folder:' + id,
          onDoubleClick: (event) => {
            if (!event.target.closest('input, textarea, button')) openFolderWindow(id)
          },
          className: 'mw-cv-folder' + (folderMoves[id] ? ' mw-cv-folder-lifted' : '')
            + (groupDrop?.kind === 'folder' && groupDrop.id === id ? ' mw-cv-group-folder-active' : ''),
          style: { left: position.x, top: position.y, width: FOLDER_W },
        },
          h('header', { className: 'mw-cv-folder-head', title: locale('拖动文件夹', 'Drag folder'),
            'aria-label': locale('拖动文件夹', 'Drag folder'), onPointerDown: (event) => beginFolderDrag(event, folder) },
            h('span', { className: 'mw-cv-folder-grip', 'aria-hidden': true }, '⋮⋮'),
            h('input', {
              key: name,
              className: 'mw-cv-folder-name',
              defaultValue: name,
              maxLength: 120,
              'aria-label': locale('文件夹名称', 'Folder name'),
              onKeyDown: (event) => { if (event.key === 'Enter' && !event.nativeEvent.isComposing) event.currentTarget.blur() },
              onBlur: (event) => saveField(event, 'name', name, 'renameFolder'),
            }),
            h('span', { className: 'mw-cv-folder-date' }, folder.createdAt ? new Date(folder.createdAt).toLocaleDateString() : '—'),
            h('span', { className: 'mw-cv-folder-count' }, `${entries.length} ${t.canvasFiles}`),
          ),
          h('textarea', {
            key: description,
            className: 'mw-cv-folder-desc',
            defaultValue: description,
            maxLength: 600,
            'aria-label': locale('文件夹简介', 'Folder description'),
            placeholder: t.canvasFolderDesc,
            onBlur: (event) => saveField(event, 'description', description, 'updateFolder'),
          }),
          h('div', { className: 'mw-cv-folder-controls' },
            h('button', { type: 'button', className: 'mw-mini mw-cv-action-primary', onClick: () => openFolderWindow(id) },
              locale('打开', 'Open')),
            h('button', { type: 'button', className: 'mw-mini mw-cv-action-danger', onClick: () => {
              if (window.confirm(locale('删除文件夹？其中的块将移回画布。', 'Delete folder? Its blocks will move to the canvas.'))) {
                void attempt(() => mutate({ action: 'removeFolder', folderId: id }))
              }
            } }, t.delete),
          ),
          h('div', { className: 'mw-cv-folder-drop' }, locale('拖卡片到这里归档', 'Drop a card here to file it')),
        )
      }

      const finishMerge = async (event) => {
        event.preventDefault()
        setBusy(true)
        try {
          const anchor = localRef.current.nodes[merge.ids[0]] ?? (folders[0] ? folderPosition(folders[0]) : { x: 60, y: 120 })
          const position = { x: anchor.x + 40, y: anchor.y + CARD_SPACING_H + 20 }
          const value = await attempt(() => mutate({ ...merge, position, replaceTarget: merge.replaceTarget || null, action: 'mergeBlocks' }))
          if (!value?.mutation?.blockId) return
          setSelected([])
          setMerge(null)
        } finally { setBusy(false) }
      }
      const mergeForm = merge && h('form', { className: 'mw-cv-panel-content mw-cv-merge', onSubmit: finishMerge },
        h('ol', null, merge.ids.map((id, index) => h('li', { key: id },
          byId.get(id)?.title ?? id,
          h('button', {
            type: 'button', className: 'mw-mini', disabled: index === 0 || busy,
            'aria-label': locale('提前一位', 'Move earlier'),
            onClick: () => {
              const ids = [...merge.ids]
              const [moved] = ids.splice(index, 1)
              ids.splice(index - 1, 0, moved)
              updateMerge({ ids, snapshot: null, body: '' })
            },
          }, '↑'),
        ))),
        h('label', null, locale('标题', 'Title'), h('input', { className: 'mw-select', required: true, maxLength: 200, value: merge.title, onChange: (e) => updateMerge({ title: e.target.value }) })),
        h('label', null, locale('合并方式', 'Method'), h('select', { className: 'mw-select', value: merge.method, disabled: busy, onChange: (e) => updateMerge({ method: e.target.value, snapshot: null, body: '' }) },
          h('option', { value: 'direct' }, locale('按顺序拼接原文', 'Join originals in order')),
          h('option', { value: 'model' }, locale('用会话模型合并', 'Merge with the session model')),
        )),
        merge.method === 'model' ? h('label', null, h('input', {
          type: 'checkbox', checked: merge.useSummaries, disabled: busy,
          onChange: (e) => updateMerge({ useSummaries: e.target.checked, snapshot: null, body: '' }),
        }), locale('发送摘要，缺少摘要时发送原文', 'Send summaries, falling back to originals')) : null,
        h('button', { type: 'button', className: 'mw-button', disabled: busy, onClick: () => void draftMerge() }, busy ? t.loading : locale('生成草稿', 'Generate draft')),
        merge.method === 'model' && data.settings.summaryModel ? h('button', { type: 'button', className: 'mw-mini', disabled: busy,
          onClick: () => void draftMerge(true) }, locale('用会话模型生成', 'Generate with session model')) : null,
        merge.snapshot ? h('label', null, locale('合并正文', 'Merged text'), h('textarea', {
          required: true, value: merge.body, disabled: busy, onChange: (e) => updateMerge({ body: e.target.value }),
        })) : null,
        merge.snapshot && merge.truncated ? h('p', { className: 'mw-muted', role: 'status' }, locale('模型输入已截断。', 'Model input was trimmed.')) : null,
        merge.body.length > 20000 ? h('p', { className: 'mw-error' }, locale('缩短到 20,000 字符以内即可保存。', 'Shorten the draft to 20,000 characters to save.')) : null,
        h('label', null, locale('装配', 'Assembly'),
          h('select', { className: 'mw-select', value: merge.replaceTarget, disabled: busy, onChange: (e) => updateMerge({ replaceTarget: e.target.value }) },
            h('option', { value: '' }, locale('仅新建块', 'Create block only')),
            ['section', 'context'].filter((target) => merge.ids.every((id) => data.assembly[target].blocks.includes(id))).map((target) => h('option', { key: target, value: target }, locale(`替换 ${target} 堆叠中的选中块`, `Replace selected blocks in ${target}`))),
          ),
        ),
        h('button', { className: 'mw-button', type: 'submit', disabled: busy || !merge.snapshot || !merge.body.trim() || merge.body.length > 20000 }, locale('保存为新记忆块', 'Save as new block')),
      )

      const floatingProps = (key) => ({
        bounds, locale, trackPointer, level: 10 + Math.max(0, front.indexOf(key) + 1),
        onRaise: () => raise(key),
      })
      const renderFolderWindow = (folder) => {
        const { id } = folder
        const key = folderPanelKey(id)
        const entries = folderBlocks.get(id)
        const title = folder.name ?? locale('回收站', 'Trash')
        const layout = desktop.windows[id]
        const write = (layout) => saveDesktop({ windows: { [id]: layout } })
        return h(FloatingPanel, {
          key, ...floatingProps(key), layout, title: `${title} · ${fmt(entries.length)} ${t.canvasBlocks}`,
          folderId: id, appearance: id === 'trash' ? 'trash' : 'folder', highlighted: groupDrop?.id === id && ['folder', 'trash'].includes(groupDrop?.kind),
          onChange: write, onClose: () => write({ ...layout, open: false }),
        }, h(FolderBrowser, {
          folders: browserFolders, folderId: id, entries, locale, t,
          onEdit, onPlace: (blockId) => placeFromBrowser(id, [blockId]), onDrag: (event, blockId) => beginRowDrag(event, blockId, id),
          onPurge: (payload) => attempt(() => mutate(payload)),
          onBatch: (payload) => attempt(async () => {
            const result = await mutate({ action: 'batchFolderBlocks', ...payload })
            if (payload.operation === 'trash') {
              const trashed = new Set(payload.ids)
              setSelected((previous) => previous.filter((id) => !trashed.has(id)))
            }
            return result
          }),
        }))
      }
      const { preview } = desktop
      const previewName = locale('注入预览', 'Injection preview')
      const previewTitle = stackDetails ? stackDetails + ' ' + locale('注入详情', 'injection details')
        : preview.collapsed ? previewName + ' · ~' + fmt(previewTokens ?? ((data.built.sectionTokens ?? 0) + (data.built.contextTokens ?? 0))) + ' token' : previewName
      const previewPanel = preview.open ? h(FloatingPanel, {
        ...floatingProps('preview'), title: previewTitle, layout: displayedPreview(preview), appearance: 'preview',
        onChange: changePreview,
        onClose: () => stackDetails ? setStackDetails(null) : changePreview({ open: false }),
        onCollapse: () => changePreview({ collapsed: !preview.collapsed }),
      }, stackDetails
        ? h(StackDetails, { target: stackDetails, data, t, locale, onClose: () => setStackDetails(null) })
        : h(CanvasPreview, { ctx, data, t, locale, onUsed: setPreviewTokens })) : null
      const status = libraryStatus ?? data.library
      const mode = status?.mode ?? 'off'
      const problemKey = status?.problem ? status.root + ':' + status.problem : null
      React.useEffect(() => { if (!problemKey) setDismissedProblem(null) }, [problemKey])
      const errorCount = status?.report?.errors?.length ?? 0
      const syncAt = status?.report?.at ? new Date(status.report.at) : null
      const renderGhost = (screen) => {
        if (!pulling || Boolean(pulling.desktop) !== screen) return null
        const ghostBlock = (id) => byId.get(id) ?? folderBlocks.get('trash').find((block) => block.id === id)
        const left = pulling.x - (pulling.ids ? PIECE_INSET : 0)
        const width = pulling.group ? GROUP_W : pulling.ids ? SINK_W : CARD_W
        const style = screen ? {
          left: camera.x + left * camera.zoom, top: camera.y + pulling.y * camera.zoom,
          width, transform: `scale(${camera.zoom})`, transformOrigin: 'top left', zIndex: 12000,
        } : { left, top: pulling.y, width }
        return pulling.ids ? h('div', { className: 'mw-cv-ghost mw-cv-piece-ghost', style },
          h('span', { className: 'mw-cv-group-count' }, locale(pulling.ids.length + ' 块', pulling.ids.length + ' blocks')),
          pulling.ids.map((id) => h('div', { key: id, className: 'mw-cv-piece mw-kind-' + (ghostBlock(id)?.kind ?? 'note'),
            style: { height: CHAIN_BLOCK_H } }, h('span', { className: 'mw-cv-piece-title' }, ghostBlock(id)?.title))),
        ) : h('div', { className: 'mw-cv-ghost', style: { ...style, height: CARD_SPACING_H } }, ghostBlock(pulling.id)?.title || '(untitled)')
      }

      return h(
        'div',
        { className: 'mw-cv' + (pulling || movingBlock ? ' mw-cv-placing' : ''), style: { '--mw-piece-inset': PIECE_INSET + 'px' } },
        h('header', { className: 'mw-cv-desktop-head' },
        h('div', { className: 'mw-cv-bar' },
          h('div', { className: 'mw-cv-identity' }, h('strong', null, t.tabCanvas),
          h(SessionLabelEditor, { data, t, onSave: (label) => attempt(() => mutate({ action: 'setSessionLabel', label })) }),
          ),
          h('div', { className: 'mw-cv-actions mw-cv-actions-memory' },
          h('button', { type: 'button', className: 'mw-mini mw-cv-create', onClick: () => onEdit(null) }, t.newBlock),
          h('button', { type: 'button', className: 'mw-mini mw-cv-trash' + (groupDrop?.kind === 'trash' ? ' mw-cv-floating-drop' : ''),
            'data-desktop-folder': 'trash', onClick: () => openFolderWindow('trash'),
          }, `${locale('回收站', 'Trash')} · ${folderBlocks.get('trash').length}`),
          h('button', { type: 'button', className: 'mw-mini', disabled: activeSelection.length < 2, onClick: openMerge }, `${locale('合并', 'Merge')} · ${activeSelection.length}`),
          ),
          h('div', { className: 'mw-cv-actions' },
          h('button', { type: 'button', className: 'mw-mini', 'aria-pressed': preview.open, onClick: () => {
            if (!preview.open) raise('preview')
            setStackDetails(null)
            changePreview({ open: !preview.open })
          } }, previewName),
          problemKey ? h('button', { type: 'button', className: 'mw-mini mw-cv-action-danger', onClick: () => {
            setDismissedProblem(null)
            void attempt(() => mutate({ action: 'rescanLibrary' }))
          } }, locale('同步已暂停', 'Sync paused')) : null,
          h('button', { type: 'button', className: 'mw-mini mw-cv-library-entry', onClick: onSettings,
            title: syncAt?.toLocaleString(),
          }, locale('记忆库', 'Memory library'),
            h('span', { className: 'mw-cv-sync-mode' }, mode),
            syncAt ? h('time', { dateTime: syncAt.toISOString() }, syncAt.toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })) : null,
            errorCount ? h('span', { className: 'mw-cv-sync-errors', 'aria-label': locale(errorCount + ' 项同步错误', errorCount + ' sync errors') }, errorCount) : null),
          ),
          h('div', { className: 'mw-cv-actions mw-cv-actions-view' },
          h('button', { type: 'button', className: 'mw-mini', onClick: arrangeWindows }, locale('整理窗口', 'Arrange windows')),
          h('button', { type: 'button', className: 'mw-mini', 'aria-pressed': trackpad, onClick: () => setTrackpad(!trackpad),
            title: trackpad ? locale('双指平移，Ctrl 或 ⌘ 加滚轮缩放', 'Scroll to pan; Ctrl or Command scroll to zoom') : t.canvasZoom,
          }, locale('触控板', 'Trackpad')),
          h('button', { type: 'button', className: 'mw-mini', onClick: resetView }, t.canvasResetView),
          ),
        ),
        h('div', { className: 'mw-cv-dock' },
        h('div', { className: 'mw-cv-dock-tools' },
        h('div', { className: 'mw-cv-navigation' },
          h('select', { className: 'mw-select', value: navTarget, onChange: (event) => setNavTarget(event.target.value),
            'aria-label': locale('选择要定位的注入链', 'Chain to navigate'),
          }, h('option', { value: 'section' }, 'section'), h('option', { value: 'context' }, 'context')),
          h('button', { type: 'button', className: 'mw-mini', onClick: () => jumpToChain(false) }, locale('链首', 'Chain start')),
          h('button', { type: 'button', className: 'mw-mini', onClick: () => jumpToChain(true) }, locale('链尾', 'Chain end')),
          selectedBlock ? ['section', 'context'].map((target) => {
            const from = chainLocations.get(selectedBlock)?.target
            return h('button', { key: target, type: 'button', className: 'mw-mini',
              disabled: chainIds[target].includes(selectedBlock),
              onClick: () => void editStack({ id: selectedBlock, target, from }),
            }, from ? locale(`移到 ${target}`, `Move to ${target}`) : locale(`加入 ${target}`, `Add to ${target}`))
          }) : null,
        ),
        h('details', { className: 'mw-cv-key' }, h('summary', null, locale('记忆类型', 'Memory types')),
        h('div', { className: 'mw-cv-legend', 'aria-label': locale('记忆类型', 'Memory types') },
          ['rule', 'fact', 'task', 'turn', 'note'].map((kind) => h('span', { key: kind },
            h('i', { className: 'mw-cv-dot mw-kind-' + kind, 'aria-hidden': true }), kindLabel(t, kind),
          )),
        ),
        )),
        h(ForecastStrip, { forecast, locale }),
        ),
        legacyDuplicates ? h('p', { className: 'mw-cv-notice mw-muted' },
          locale('旧装配中有块同时连接两个注入端。可以从其中一端移除。', 'Some older blocks feed both sinks. You can remove either reference.'),
        ) : null,
        notice ? h('p', { className: 'mw-cv-notice mw-error', role: 'status' }, notice) : null,
        ),
        h('div', { className: 'mw-cv-main' }, h(
          'div',
          {
            className: 'mw-cv-viewport',
            ref: viewportRef,
            tabIndex: 0,
            'aria-label': locale('记忆画布，按空格拖动平移', 'Memory canvas, hold Space and drag to pan'),
            onContextMenu: openFolderMenu,
            onPointerDownCapture: (event) => {
              if (!spacePan.current || event.target.closest('.mw-cv-floating') || !canBeginCanvasDrag(event)) return
              event.stopPropagation()
              event.preventDefault()
              beginPan(event)
            },
            onPointerDown: (event) => {
              if (event.target.closest('[data-canvas-node], .mw-cv-floating')) return
              beginPan(event)
            },
          },
          h(
            'div',
            { className: 'mw-cv-world', style: { transform: `translate(${camera.x}px, ${camera.y}px) scale(${camera.zoom})` } },
            folders.map(renderFolder),
            groups.map(renderGroup),
            placedIds.map((id) => {
              const block = byId.get(id)
              const pos = local.nodes[id] ?? fallbackFreeFromGroups.get(id) ?? { x: 390, y: 256 }
              const badge = summaryBadgeOf(block, t)
              const isExpanded = expanded.has(id)
              const tierSummary = block.summaries?.[block.retain === 'original' ? 'summary-detailed' : block.retain]
              const summaryLabel = tierSummary ? locale('档位摘要', 'Tier summary')
                : badge?.text ?? (block.summary?.trim() ? locale('来源未记录', 'Source unrecorded') : t.summaryNone)
              return h(
                'div',
                {
                  key: id,
                  className: 'mw-cv-card mw-cv-card-idle mw-kind-' + block.kind + forecastClass(block) + (isExpanded ? ' mw-cv-card-expanded' : '') + (selected.includes(id) ? ' mw-cv-selected' : ''),
                  style: { left: pos.x, top: pos.y, width: isExpanded ? CARD_EXP_W : CARD_W },
                  'data-canvas-node': 'block:' + id,
                  onPointerDown: (event) => beginCardDrag(event, id),
                },
                groupEligible.has(id) ? renderGroupPorts(id) : null,
                h('span', { className: 'mw-cv-kind mw-kind-' + block.kind }),
                h(
                  'div',
                  { className: 'mw-cv-card-main' },
                  h('button', { type: 'button', className: 'mw-cv-title', 'aria-expanded': isExpanded,
                    onClick: (event) => {
                      if (event.detail !== 0) return
                      setExpanded((prev) => {
                        const next = new Set(prev)
                        if (next.has(id)) next.delete(id)
                        else next.add(id)
                        return next
                      })
                    },
                  }, block.title || '(untitled)'),
                  h(
                    'span',
                    { className: 'mw-block-meta' },
                    h('span', { className: 'mw-muted' }, `${kindLabel(t, block.kind)} · ${retainLabel(t, block.retain)} · ${retainSize(block, t, data.retainTiers)}`),
                    h('span', { title: badge?.title ?? summaryLabel }, summaryLabel),
                  ),
                  isExpanded
                    ? h(
                        'div',
                        { className: 'mw-cv-detail', tabIndex: 0, onPointerDown: (event) => event.stopPropagation() },
                        h('p', null, block.body || block.summary || t.emptyPreview),
                      )
                    : h('span', { className: 'mw-cv-preview' }, tierSummary || block.summary || block.body || t.emptyPreview),
                ),
                h(
                  'div',
                  { className: 'mw-cv-ops' },
                  h('button', { type: 'button', className: 'mw-mini', 'aria-pressed': selected.includes(id), 'aria-label': locale('选择记忆块', 'Select memory block'), onClick: () => toggleSelected(id) }, selected.includes(id) ? '✓' : '+'),
                  h('button', { type: 'button', className: 'mw-mini', onClick: (event) => { event.stopPropagation(); onEdit(block) } }, t.edit),
                  h('button', { type: 'button', className: 'mw-mini', onClick: (event) => { event.stopPropagation(); void duplicate(block, pos) } }, t.canvasDuplicate),
                  h('button', { type: 'button', className: 'mw-mini', onClick: async (event) => { event.stopPropagation(); await removeBlock(block) } }, t.delete),
                ),
              )
            }),
            renderGhost(false),
            Object.entries(chainIds).map(renderChain),
          ),
          folderMenuView,
          previewPanel,
          openFolders.map(renderFolderWindow),
          mergeForm ? h(FloatingPanel, {
            ...floatingProps('merge'), title: locale('合并记忆', 'Merge memory'), layout: mergeLayout,
            onChange: setMergeLayout, onClose: () => { if (!busy) setMerge(null) },
          }, mergeForm) : null,
          renderGhost(true),
          problemKey && problemKey !== dismissedProblem ? h(CanvasFolderWarning, {
            key: problemKey + ':' + status.canvasRebuildToken, status, locale,
            onCancel: () => setDismissedProblem(problemKey),
            onRebuild: () => attempt(() => mutate({ action: 'rebuildCanvasFolder', confirm: true,
              expectedCount: status.canvasBlockCount, token: status.canvasRebuildToken, root: status.root })),
          }) : null,
        )),
      )
    }

    function Window({ ctx }) {
      const { open, sessionId } = useUi()
      const [pos, setPos] = React.useState(null)
      const [maximized, setMaximized] = React.useState(false)
      if (!open) return null
      return h(SessionWindow, {
        key: sessionId ?? '',
        ctx, sessionId, pos, setPos, maximized, setMaximized,
      })
    }

    function SessionWindow({ ctx, sessionId, pos, setPos, maximized, setMaximized }) {
      const t = dictFor(ctx)
      const [page, setPage] = React.useState('canvas')
      const [data, setData] = React.useState(null)
      const [libraryStatus, setLibraryStatus] = React.useState(null)
      const latestData = React.useRef(data)
      latestData.current = data
      const [phase, setPhase] = React.useState('idle')
      const [error, setError] = React.useState(null)
      const [editor, setEditor] = React.useState(null)
      const mounted = React.useRef(false)
      React.useLayoutEffect(() => {
        mounted.current = true
        return () => { mounted.current = false }
      }, [])
      const acceptState = React.useCallback((value) => {
        if (!mounted.current || value.sessionId !== sessionId) return
        setData((old) => (old?.library?.revision ?? 0) <= value.library.revision ? value : old)
        setLibraryStatus((old) => (old?.revision ?? 0) <= value.library.revision ? value.library : old)
      }, [sessionId])
      const openBlockEditor = (id) => {
        const block = data?.blocks.find((entry) => entry.id === id)
        setEditor(block ? { block } : null)
      }
      const dragRef = React.useRef(null)

      const load = React.useCallback(async (id, signal) => {
        setPhase('loading')
        setError(null)
        try {
          await pendingWrites
          if (signal.aborted) return
          const value = await call(ctx, 'memory-workbench.state', { sessionId: id }, signal)
          if (signal.aborted || value.sessionId !== id) return
          acceptState(value)
          setPhase('ready')
        } catch (err) {
          if (signal && signal.aborted) return
          setPhase('error')
          setError(err instanceof Error ? err.message : String(err))
        }
      }, [ctx, acceptState])

      React.useEffect(() => {
        if (!sessionId) return undefined
        const controller = new AbortController()
        void load(sessionId, controller.signal)
        return () => controller.abort()
      }, [sessionId, load])

      const lastMutatedRevision = React.useRef(null)
      const mutate = React.useCallback(async (payloadOrFn) => {
        const request = pendingWrites.then(async () => {
          const payload = typeof payloadOrFn === 'function' ? payloadOrFn(lastMutatedRevision.current) : payloadOrFn
          const value = await call(ctx, 'memory-workbench.mutate', { ...payload, sessionId })
          lastMutatedRevision.current = value.library.revision
          return value
        })
        pendingWrites = request.then(() => {}, () => {})
        const value = await request
        acceptState(value)
        return value
      }, [ctx, sessionId, acceptState])

      React.useEffect(() => {
        if (!sessionId || phase !== 'ready') return undefined
        const controller = new AbortController()
        const { signal } = controller
        let timer
        const refresh = async () => {
          try {
            await pendingWrites
            if (signal.aborted) return
            const status = await call(ctx, 'memory-workbench.syncStatus', { sessionId }, signal)
            if (signal.aborted) return
            setLibraryStatus((old) => old && old.revision > status.revision ? old : status)
            const currentWrite = pendingWrites
            if (status.revision !== latestData.current?.library?.revision) {
              const value = await call(ctx, 'memory-workbench.state', { sessionId, rescan: false }, signal)
              if (!signal.aborted && pendingWrites === currentWrite && value.sessionId === sessionId) {
                acceptState(value)
              }
            }
          } catch {
            // Keep rendering the current canvas while the next poll retries.
          } finally {
            if (!signal.aborted) timer = setTimeout(refresh, 2500)
          }
        }
        timer = setTimeout(refresh, 2500)
        return () => { clearTimeout(timer); controller.abort() }
      }, [ctx, sessionId, phase, acceptState])

      const onHeaderPointerDown = (event) => {
        if (maximized) return
        if (event.target.closest('button') || event.target.closest('select') || event.target.closest('input')) return
        const rect = event.currentTarget.parentElement.getBoundingClientRect()
        dragRef.current = { x: event.clientX, y: event.clientY, left: rect.left, top: rect.top }
        event.currentTarget.setPointerCapture(event.pointerId)
      }
      const onHeaderPointerMove = (event) => {
        const drag = dragRef.current
        if (!drag) return
        const { width, height } = event.currentTarget.parentElement.getBoundingClientRect()
        const left = Math.max(8, Math.min(window.innerWidth - width - 8, drag.left + event.clientX - drag.x))
        const top = Math.max(8, Math.min(window.innerHeight - height - 8, drag.top + event.clientY - drag.y))
        setPos({ left, top })
      }
      const onHeaderPointerUp = () => {
        dragRef.current = null
      }

      const stats = data?.stats
      const sessionLabel = sessionId ? sessionDisplayName(data, sessionId) : t.noSession

      return h(
        'div',
        {
          className: 'mw-window' + (maximized ? ' mw-window-maximized' : ''),
          style: !maximized && pos ? { left: `${pos.left}px`, top: `${pos.top}px`, right: 'auto', transform: 'none' } : undefined,
        },
        h(
          'div',
          {
            className: 'mw-head',
            onPointerDown: onHeaderPointerDown,
            onPointerMove: onHeaderPointerMove,
            onPointerUp: onHeaderPointerUp,
            onPointerCancel: onHeaderPointerUp,
            onLostPointerCapture: onHeaderPointerUp,
          },
          h('strong', { className: 'mw-title', title: sessionId ? `${t.title} · ${sessionLabel}` : t.title }, t.title,
             sessionId ? h('span', { className: 'mw-session mw-window-session' }, ` · ${sessionLabel}`) : null),
          h(
            'div',
            { className: 'mw-tabs' },
            h('button', { type: 'button', className: 'mw-tab' + (page === 'canvas' ? ' mw-tab-on' : ''), onClick: () => setPage('canvas') }, t.tabCanvas),
            h('button', { type: 'button', className: 'mw-tab' + (page === 'context' ? ' mw-tab-on' : ''), onClick: () => setPage('context') }, t.tabContext),
            h('button', { type: 'button', className: 'mw-tab' + (page === 'settings' ? ' mw-tab-on' : ''), onClick: () => setPage('settings') }, t.tabCanvas === '画布' ? '设置' : 'Settings'),
          ),
          stats && page === 'canvas'
            ? h('span', { className: 'mw-muted' }, `${t.contextTotal} ~${fmt(stats.totalTokens)} ${t.tokens} · ${t.statsLine} ${fmt(Math.round(stats.systemChars / 1024))}K · ${t.toolsLine} ${fmt(Math.round(stats.toolChars / 1024))}K`)
            : null,
          data ? h('label', { className: 'mw-check' }, h('input', { type: 'checkbox', checked: data.settings.autoCapture === true, onChange: (e) => void mutate({ action: 'setSettings', settings: { autoCapture: e.target.checked } }) }), t.autoCapture) : null,
          h('button', { type: 'button', className: 'mw-mini', 'aria-pressed': maximized, onClick: () => setMaximized(!maximized) },
            t.tabCanvas === '画布' ? (maximized ? '还原' : '最大化') : (maximized ? 'Restore window' : 'Maximize')),
          h('button', { type: 'button', className: 'mw-close', onClick: () => ui.close() }, '×'),
        ),
        phase === 'loading' ? h('p', { className: 'mw-muted mw-pad' }, t.loading) : null,
        error ? h('p', { className: 'mw-error mw-pad' }, `${t.failed}: ${error}`) : null,
        data?.discardNoticeCount > 0 ? h('div', { className: 'mw-pad mw-row', role: 'status' },
          h('span', null, t.tabCanvas === '画布'
            ? `已将 ${data.discardNoticeCount} 个旧「丢弃」块移入回收站。恢复后可用简略摘要注入。`
            : `Moved ${data.discardNoticeCount} legacy discarded blocks to Trash. Restored blocks use the brief tier.`),
          h('button', { type: 'button', className: 'mw-mini', onClick: () => {
            void mutate({ action: 'dismissDiscardNotice' }).catch((error) => setError(error.message))
          } }, t.close),
        ) : null,
        page === 'context' && sessionId
          ? h(ContextPage, { key: sessionId, ctx, sessionId, t })
          : data?.sessionId === sessionId && data
            ? page === 'settings' ? h(SettingsPage, { key: sessionId, ctx, data, status: libraryStatus, t, mutate })
              : h(CanvasPage, { key: sessionId, ctx, data, libraryStatus, t, mutate, onEdit: (block) => setEditor({ block }), onSettings: () => setPage('settings') })
            : null,
        editor?.groupId
          ? h(GroupDialog, {
              key: editor.groupId, ctx, data, t, mutate,
              group: data?.canvas.groups?.find(({ id }) => id === editor.groupId),
              onBack: () => openBlockEditor(editor.originBlockId),
              onEditMember: openBlockEditor,
              onClose: () => setEditor(null),
            })
          : editor ? h(BlockDialog, {
              key: editor.block?.id ?? 'new',
              ctx,
              block: editor.block,
              latestBlock: editor.block ? data?.blocks.find(({ id }) => id === editor.block.id) ?? null : null,
              group: (() => {
                if (!editor.block) return null
                const found = data?.canvas.groups?.find(({ blocks }) => blocks.includes(editor.block.id))
                const eligible = new Set(data?.groupEligibleIds ?? [])
                return found && found.blocks.every((id) => eligible.has(id)) ? found : null
              })(),
              onEditGroup: () => {
                if (!editor.block) return
                const eligible = new Set(data?.groupEligibleIds ?? [])
                const group = data.canvas.groups.find(({ blocks }) => blocks.includes(editor.block.id) && blocks.every((id) => eligible.has(id)))
                if (group) setEditor({ groupId: group.id, originBlockId: editor.block.id })
              },
              retainTiers: data?.retainTiers,
              t,
              onRegenerate: async (body, retain, signal, useSessionModel) => {
                return await call(ctx, 'memory-workbench.summarize', { sessionId, body, retain, useSessionModel }, signal)
              },
              onDone: async (payload) => {
                if (payload === null) {
                  setEditor(null)
                  return
                }
                await mutate(payload)
                setEditor(null)
              },
            })
          : null,
      )
    }

    const CSS = `
.mw-trigger { display:inline-flex; align-items:center; border:1px solid var(--dsw-alias-border-l1); border-radius:8px; background:transparent; color:var(--dsw-alias-label-primary); padding:4px 9px; cursor:pointer; font:inherit; font-size:12px; white-space:nowrap; }
.mw-trigger:hover { background:var(--dsw-alias-bg-layer-2); }
.mw-window { position:fixed; left:50%; top:50%; right:auto; transform:translate(-50%,-50%); width:min(1360px, calc(100vw - 48px)); height:min(900px, calc(100vh - 64px)); box-sizing:border-box; z-index:80; display:flex; flex-direction:column; border:1px solid var(--dsw-alias-border-l1); border-radius:14px; background:var(--dsw-alias-bg-base); background:color-mix(in srgb, var(--dsw-alias-bg-base) 88%, transparent); backdrop-filter:blur(20px) saturate(150%); -webkit-backdrop-filter:blur(20px) saturate(150%); color:var(--dsw-alias-label-primary); box-shadow:0 24px 70px rgba(0,0,0,.45); overflow:hidden; font-size:13px; pointer-events:auto; }
.mw-window.mw-window-maximized { width:calc(100vw - 24px); height:calc(100vh - 24px); max-width:none; max-height:none; }
.mw-window-maximized .mw-head { cursor:default; }
.mw-head { display:flex; align-items:center; gap:10px; padding:10px 14px; border-bottom:1px solid var(--dsw-alias-border-l1); cursor:move; user-select:none; flex-wrap:wrap; }
.mw-title { display:flex; align-items:baseline; min-width:0; max-width:min(360px, 85vw); white-space:nowrap; font-size:15px; }
.mw-window-session { color:var(--dsw-alias-label-secondary); font-size:12px; font-weight:500; margin-inline-start:5px; }
.mw-session { max-width:260px; overflow:hidden; text-overflow:ellipsis; white-space:nowrap; }
.mw-close { margin-left:auto; border:0; background:none; color:var(--dsw-alias-label-secondary); font-size:20px; cursor:pointer; }
.mw-check { display:inline-flex; align-items:center; gap:4px; font-size:12px; color:var(--dsw-alias-label-secondary); }
.mw-tabs { display:flex; gap:4px; }
.mw-tab { border:1px solid var(--dsw-alias-border-l1); border-radius:999px; padding:2px 10px; background:transparent; color:var(--dsw-alias-label-secondary); font:inherit; font-size:12px; cursor:pointer; }
.mw-tab-on { color:var(--dsw-alias-brand-primary); border-color:currentColor; }
.mw-context { flex:1; min-height:0; overflow:auto; padding:10px 14px; display:flex; flex-direction:column; gap:10px; }
.mw-context-head { justify-content:space-between; }
.mw-cards { display:flex; flex-direction:column; gap:8px; }
.mw-cards-row { display:flex; gap:8px; }
.mw-card { display:grid; gap:2px; padding:8px 10px; border:1px solid var(--dsw-alias-border-l1); border-radius:8px; background:var(--dsw-alias-bg-layer-1); flex:1; min-width:0; }
.mw-card-label { font-size:11px; color:var(--dsw-alias-label-secondary); }
.mw-card-value { font-size:12px; overflow-wrap:anywhere; }
.mw-ctx-group { display:block; border-top:1px solid var(--dsw-alias-border-l1); padding-top:6px; }
.mw-ctx-group-summary { cursor:pointer; font-weight:600; font-size:13px; }
.mw-ctx-list { display:grid; gap:4px; max-height:40vh; overflow:auto; margin-top:6px; }
.mw-ctx-entry { border:1px solid var(--dsw-alias-border-l1); border-radius:8px; padding:6px 8px; background:var(--dsw-alias-bg-layer-1); }
.mw-ctx-head { display:flex; align-items:center; gap:8px; cursor:pointer; font-size:12px; }
.mw-ctx-head-col { flex-direction:column; align-items:stretch; cursor:pointer; }
.mw-ctx-line { display:flex; align-items:center; gap:8px; flex-wrap:wrap; }
.mw-ctx-note { display:flex; flex-wrap:wrap; gap:2px 12px; font-size:11px; line-height:1.5; margin-top:2px; }
.mw-note-good { color:var(--dsw-alias-label-secondary); }
.mw-note-bad { color:var(--dsw-alias-state-warn-primary); }
.mw-ctx-group-hint { margin:0 0 6px; font-size:11px; line-height:1.5; color:var(--dsw-alias-label-secondary); }
.mw-ctx-name { font-family:ui-monospace,monospace; overflow-wrap:anywhere; }
.mw-ctx-entry textarea { margin-top:6px; min-height:140px; }
.mw-ctx-tools { display:grid; gap:4px; margin-top:6px; }
.mw-ctx-sub { border:0; border-top:1px dashed var(--dsw-alias-border-l1); border-radius:0; padding:4px 0; background:transparent; }
.mw-num { width:84px; }
.mw-compact-row { display:grid; grid-template-columns:minmax(0,1fr) minmax(0,1fr); gap:10px; align-items:stretch; margin-top:8px; }
.mw-compact-controls { display:flex; flex-direction:column; gap:6px; }
.mw-compact-preview { border:1px solid var(--dsw-alias-border-l1); border-radius:8px; padding:8px; background:var(--dsw-alias-bg-layer-1); display:flex; flex-direction:column; min-height:170px; max-height:300px; }
.mw-preview-list { display:grid; gap:4px; overflow:auto; margin-top:6px; }
.mw-preview-item { display:flex; gap:8px; font-size:12px; align-items:flex-start; }
.mw-ctx2 { gap:12px; padding:12px 16px 18px; }
.mw-ctx2-hero { display:flex; align-items:center; justify-content:space-between; gap:14px; flex-wrap:wrap; padding:12px 14px; border:1px solid var(--dsw-alias-border-l1); border-radius:12px; background:var(--dsw-alias-bg-layer-1); }
.mw-ctx2-hero-main { display:flex; align-items:center; gap:8px; flex-wrap:wrap; min-width:0; }
.mw-ctx2-title { font-size:14px; }
.mw-ctx2-freq { min-width:96px; }
.mw-ctx2-muted { color:var(--dsw-alias-label-secondary); font-size:12px; }
.mw-ctx2-save { font-size:11px; padding:2px 8px; border-radius:999px; border:1px solid var(--dsw-alias-border-l1); color:var(--dsw-alias-label-secondary); white-space:nowrap; }
.mw-ctx2-save-saved { color:var(--dsw-alias-brand-primary); }
.mw-ctx2-save-error { color:var(--dsw-alias-state-warn-primary); }
.mw-context.mw-ctx2 { overflow:hidden; container-type:inline-size; }
.mw-ctx2-status { display:flex; flex-wrap:wrap; align-items:center; gap:8px; font-size:11px; color:var(--dsw-alias-label-secondary); }
.mw-ctx2-layout { position:relative; display:grid; grid-template-columns:minmax(145px, 18%) minmax(0,1fr); grid-template-rows:minmax(0,1fr); gap:12px; flex:1; min-height:0; }
.mw-ctx2-nav { display:flex; flex-direction:column; gap:4px; overflow:auto; padding:5px; align-self:start; max-height:100%; box-sizing:border-box; border:1px solid var(--dsw-alias-border-l1); border-radius:10px; background:var(--dsw-alias-bg-layer-1); }
.mw-ctx2-nav button { display:flex; gap:6px; justify-content:space-between; align-items:center; text-align:start; padding:7px 8px; min-height:32px; border:1px solid transparent; border-radius:6px; background:transparent; color:inherit; font:inherit; cursor:pointer; }
.mw-ctx2-nav button:hover, .mw-ctx2-nav button[aria-current] { border-color:var(--dsw-alias-border-l1); background:var(--dsw-alias-bg-base); }
.mw-ctx2-nav button[aria-current] { box-shadow:inset 2px 0 var(--dsw-alias-brand-primary); }
.mw-ctx2-nav button:focus-visible { outline:2px solid var(--dsw-alias-brand-primary); outline-offset:-2px; }
.mw-ctx2-detail { min-height:0; overflow:auto; }
.mw-ctx2-detail-compact { display:flex; flex-direction:column; gap:12px; overflow:hidden; }
.mw-ctx2-detail-compact > .mw-ctx2-compact { flex:none; }
.mw-ctx2-detail-compact > .mw-ctx2-preview { flex:1; min-height:0; }
.mw-ctx2-section-title { padding:2px 2px 5px; }
.mw-ctx2-section-title p { margin:4px 0; }
.mw-ctx2-filter { position:sticky; top:0; z-index:1; display:flex; align-items:center; flex-wrap:wrap; gap:6px; padding:7px; margin-block-end:6px; border:1px solid var(--dsw-alias-border-l1); border-radius:8px; background:var(--dsw-alias-bg-base); }
.mw-ctx2-filter input { flex:1 1 160px; min-width:0; width:auto; }
.mw-ctx2-count { font-size:11px; padding:1px 7px; border-radius:999px; background:var(--dsw-alias-bg-layer-1); color:var(--dsw-alias-label-secondary); white-space:nowrap; }
.mw-ctx2-hint { font-size:11px; color:var(--dsw-alias-label-secondary); }
.mw-ctx2-entries { display:grid; gap:6px; }
@container (max-width:620px) {
 .mw-ctx2-layout { grid-template-columns:minmax(0,1fr); grid-template-rows:auto minmax(0,1fr); }
 .mw-ctx2-nav { flex-direction:row; flex-wrap:wrap; }
  }
.mw-ctx2-compact { display:grid; gap:8px; padding:12px; border:1px solid var(--dsw-alias-border-l1); border-radius:12px; background:var(--dsw-alias-bg-base); }
.mw-ctx2-compact-head { display:flex; align-items:baseline; gap:8px; flex-wrap:wrap; }
.mw-ctx2-compact-row { display:flex; align-items:center; gap:8px; flex-wrap:wrap; }
.mw-ctx2-keep { display:inline-flex; align-items:center; gap:6px; }
.mw-ctx2-keep .mw-num { width:64px; }
.mw-ctx2-preview { box-sizing:border-box; display:flex; flex-direction:column; gap:8px; min-width:0; min-height:0; padding:12px; border:1px solid var(--dsw-alias-border-l1); border-radius:12px; background:var(--dsw-alias-bg-base); }
.mw-ctx2-preview-head { display:grid; gap:4px; }
.mw-ctx2-preview-legend { display:flex; flex-wrap:wrap; gap:6px; }
.mw-ctx2-preview-list { flex:1; min-height:0; align-content:start; margin:0; padding:6px; border:1px solid var(--dsw-alias-border-l1); border-radius:8px; background:var(--dsw-alias-bg-layer-1); overscroll-behavior:contain; }
.mw-ctx2-preview-item { display:grid; grid-template-columns:minmax(0,1fr) auto; align-items:center; gap:3px 6px; padding:6px; border-radius:6px; }
.mw-ctx2-preview-item .mw-preview-meta { overflow:hidden; text-overflow:ellipsis; }
.mw-ctx2-preview-item .mw-preview-text { grid-column:1 / -1; }
.mw-ctx2-preview-item:hover { background:color-mix(in srgb, var(--dsw-alias-brand-primary) 6%, transparent); }
.mw-ctx2-ok { color:var(--dsw-alias-brand-primary); font-size:12px; }
.mw-ctx2 .mw-ctx-entry { padding:0; border-radius:10px; overflow:hidden; }
.mw-ctx2 .mw-ctx-entry > summary { padding:8px 10px; list-style:none; }
.mw-ctx2 .mw-ctx-entry > summary::-webkit-details-marker { display:none; }
.mw-ctx2 .mw-ctx-entry > summary::after { content:'›'; margin-left:auto; color:var(--dsw-alias-label-secondary); transition:transform .15s; }
.mw-ctx2 .mw-ctx-entry[open] > summary { border-bottom:1px solid var(--dsw-alias-border-l1); background:color-mix(in srgb, var(--dsw-alias-brand-primary) 5%, transparent); }
.mw-ctx2 .mw-ctx-entry[open] > summary::after { transform:rotate(90deg); }
.mw-ctx2 .mw-ctx-entry textarea, .mw-ctx2 .mw-ctx-entry pre { margin:8px 10px; width:calc(100% - 20px); box-sizing:border-box; }
.mw-ctx2 .mw-ctx-entry textarea { min-height:120px; }
.mw-ctx2 .mw-ctx-entry .mw-mini { margin:0 10px 10px; }
.mw-ctx2 .mw-ctx-head { gap:8px; }
.mw-ctx2 .mw-ctx-line { flex:1; min-width:0; }
.mw-ctx2 .mw-ctx-name { flex:1; min-width:0; }
.mw-preview-meta { color:var(--dsw-alias-label-secondary); white-space:nowrap; }
.mw-preview-text { overflow-wrap:anywhere; }
.mw-preview-tag { flex:none; font-size:10px; line-height:1.6; padding:0 5px; border-radius:5px; border:1px solid var(--dsw-alias-border-l1); white-space:nowrap; }
.mw-preview-tag-keep { color:var(--dsw-alias-brand-primary); border-color:var(--dsw-alias-brand-primary); }
.mw-preview-tag-drop { color:var(--dsw-alias-state-warn-primary); border-color:var(--dsw-alias-state-warn-primary); }
.mw-cv { flex:1; min-height:0; display:flex; flex-direction:column; }
.mw-cv-main { display:flex; flex:1; min-height:0; position:relative; isolation:isolate; }
.mw-cv-floating { position:absolute; box-sizing:border-box; display:flex; flex-direction:column; overflow:hidden; border:1px solid var(--dsw-alias-border-l1); border-radius:11px; background:var(--dsw-alias-bg-base); box-shadow:0 8px 26px #0005; }
.mw-cv-floating-head { box-sizing:border-box; flex:none; height:34px; display:flex; align-items:center; gap:6px; padding:0 8px 0 12px; border-bottom:1px solid var(--dsw-alias-border-l1); background:var(--dsw-alias-bg-layer-1); cursor:grab; touch-action:none; }
.mw-cv-floating-folder { --mw-floating-edge:var(--mw-folder-edge); }
.mw-cv-floating-inbox { --mw-floating-edge:var(--mw-inbox-edge); }
.mw-cv-floating-trash { --mw-floating-edge:var(--mw-trash-edge); }
.mw-cv-floating-preview { --mw-floating-edge:var(--dsw-alias-brand-primary); }
.mw-cv-floating:is(.mw-cv-floating-folder, .mw-cv-floating-inbox, .mw-cv-floating-trash, .mw-cv-floating-preview) { border-color:color-mix(in srgb, var(--mw-floating-edge) 56%, var(--dsw-alias-border-l1)); }
.mw-cv-floating:is(.mw-cv-floating-folder, .mw-cv-floating-inbox, .mw-cv-floating-trash, .mw-cv-floating-preview) > .mw-cv-floating-head { background:color-mix(in srgb, var(--mw-floating-edge) 26%, var(--dsw-alias-bg-base)); box-shadow:inset 0 2px var(--mw-floating-edge); }
.mw-cv-floating:is(.mw-cv-floating-folder, .mw-cv-floating-inbox, .mw-cv-floating-trash) > .mw-cv-floating-body { background:color-mix(in srgb, var(--mw-floating-edge) 4%, var(--dsw-alias-bg-base)); }
.mw-cv-floating-head strong { flex:1; min-width:0; overflow:hidden; text-overflow:ellipsis; white-space:nowrap; font-size:12px; }
.mw-cv-floating-head button { flex:none; }
.mw-cv-floating-body { display:flex; flex:1; flex-direction:column; min-height:0; overflow:auto; overscroll-behavior:contain; }
.mw-cv-floating-body[hidden] { display:none; }
.mw-cv-floating-resize { position:absolute; right:0; bottom:0; width:16px; height:16px; cursor:nwse-resize; touch-action:none; }
.mw-cv-floating-resize::after { content:''; position:absolute; inset:5px 3px 3px 5px; border-right:2px solid var(--dsw-alias-label-secondary); border-bottom:2px solid var(--dsw-alias-label-secondary); pointer-events:none; }
.mw-cv-floating-drop { outline:2px solid var(--dsw-alias-brand-primary); outline-offset:-2px; }
.mw-settings { gap:12px; }
.mw-settings-card { padding:12px; border:1px solid var(--dsw-alias-border-l1); border-radius:12px; background:var(--dsw-alias-bg-base); }
.mw-summary-model { display:grid; gap:8px; }
.mw-summary-model p { margin:0; }
.mw-summary-model-pair { display:grid; grid-template-columns:repeat(auto-fit, minmax(min(100%, 180px), 1fr)); gap:8px; }
.mw-summary-model select { width:100%; }
.mw-settings-card h2 { margin:0 0 8px; font-size:14px; }
.mw-settings-card .mw-cv-panel-content { padding:0; }
.mw-settings-paths { display:grid; grid-template-columns:auto minmax(0,1fr); gap:5px 12px; font-size:12px; }
.mw-settings-paths dt { color:var(--dsw-alias-label-secondary); }
.mw-settings-paths dd { margin:0; overflow-wrap:anywhere; }
.mw-settings-confirm { margin-top:8px; padding:8px; border:1px solid var(--dsw-alias-state-warn-primary); border-radius:8px; overflow-wrap:anywhere; }
.mw-cv-sync-errors { display:inline-block; margin-inline-start:5px; padding-inline:5px; border-radius:8px; color:var(--dsw-alias-state-warn-primary); border:1px solid currentColor; }
.mw-cv-panel-content { min-height:0; overflow:auto; padding:12px; }
.mw-cv-library form { display:flex; flex-wrap:wrap; gap:6px; }
.mw-cv-library form label { flex-basis:100%; }
.mw-cv-library > .mw-mini { margin-inline-start:8px; }
.mw-cv-library p, .mw-cv-library li { overflow-wrap:anywhere; }
.mw-cv-forecast { flex:1 1 360px; min-width:0; display:flex; flex-wrap:wrap; justify-content:space-between; align-items:center; gap:3px 12px; padding:5px 8px; border:1px solid var(--dsw-alias-border-l1); border-radius:8px; background:var(--dsw-alias-bg-layer-1); font-size:11px; }
.mw-cv-forecast-reading { font-variant-numeric:tabular-nums; }
.mw-cv-forecast-eta { color:var(--dsw-alias-label-secondary); }
.mw-cv-forecast progress { width:42px; height:4px; accent-color:var(--dsw-alias-brand-primary); }
.mw-cv-forecast-head, .mw-cv-forecast-rail, .mw-cv-forecast-legend { display:flex; flex-wrap:wrap; align-items:center; gap:3px 9px; }
.mw-cv-forecast-turns { display:flex; align-items:center; gap:3px; padding:3px; border-radius:5px; background:var(--dsw-alias-bg-base); }
.mw-cv-forecast-legend > span { display:inline-flex; align-items:center; gap:4px; white-space:nowrap; }
.mw-cv-forecast-cell { display:inline-block; position:relative; flex:none; box-sizing:border-box; width:11px; height:11px; border:1px solid var(--mw-forecast-edge); border-radius:2px; }
.mw-cv-forecast-safe { background:var(--mw-forecast-safe); }
.mw-cv-forecast-predicted { background:var(--mw-forecast-predicted); }
.mw-cv-forecast-compacted { background:var(--mw-forecast-compacted); }
.mw-cv-forecast-current { outline:2px solid var(--dsw-alias-brand-primary); outline-offset:0; }
.mw-cv-forecast-current::after { content:''; position:absolute; bottom:-5px; left:2px; border:2px solid transparent; border-top-color:var(--dsw-alias-brand-primary); border-bottom:0; }
.mw-cv-forecast-cell:focus-visible { outline:2px solid var(--dsw-alias-label-primary); outline-offset:1px; }
.mw-cv-forecast-gap { color:var(--dsw-alias-label-secondary); line-height:11px; }
.mw-cv-browser { display:flex; flex:1; flex-direction:column; min-height:0; }
.mw-cv-browser-controls { display:grid; gap:8px; padding:10px 12px 8px; }
.mw-cv-browser-controls > .mw-input, .mw-cv-browser-controls > .mw-select { width:100%; box-sizing:border-box; min-width:0; }
.mw-cv-browser-filters { display:grid; grid-template-columns:minmax(0,1fr) minmax(0,.65fr) minmax(0,.8fr); gap:5px; }
.mw-cv-browser-filters > * { min-width:0; width:100%; box-sizing:border-box; }
.mw-cv-browser-toolbar { display:flex; align-items:center; flex-wrap:wrap; gap:6px; font-size:11px; }
.mw-cv-browser-toolbar > :first-child { margin-inline-end:auto; }
.mw-cv-browser-scroll { min-height:72px; flex:1; overflow:auto; scrollbar-width:thin; padding:4px 12px 8px; }
.mw-cv-browser-results { display:grid; align-content:start; gap:8px; margin:0; padding:0; list-style:none; }
.mw-cv-browser-grid { grid-template-columns:repeat(2,minmax(0,1fr)); }
.mw-cv-browser-row { display:flex; align-items:flex-start; gap:6px; min-width:0; padding:8px; border:1px solid var(--dsw-alias-border-l1); border-radius:8px; }
.mw-cv-browser-row:hover, .mw-cv-browser-selected { border-color:var(--dsw-alias-brand-primary); }
.mw-cv-browser-item { display:grid; gap:4px; min-width:0; flex:1; }
.mw-cv-browser-item > .mw-mini { justify-self:start; white-space:normal; }
.mw-cv-browser-title { padding:0; border:0; background:transparent; color:inherit; font:inherit; font-weight:600; text-align:start; cursor:pointer; min-width:0; }
.mw-cv-browser-title span { display:-webkit-box; -webkit-box-orient:vertical; -webkit-line-clamp:2; white-space:normal; overflow:hidden; overflow-wrap:anywhere; }
.mw-cv-browser-title-full span { display:block; }
.mw-cv-browser-title:focus-visible { outline:2px solid var(--dsw-alias-brand-primary); outline-offset:2px; }
.mw-cv-browser-pages, .mw-cv-browser-batch { display:flex; align-items:center; flex-wrap:wrap; gap:6px; padding:8px 12px; border-top:1px solid var(--dsw-alias-border-l1); }
.mw-cv-browser-pages { justify-content:space-between; }
.mw-cv-browser-batch > select { flex-basis:100%; width:100%; min-width:0; }
.mw-cv-browser-group { margin-block:0 12px; }
.mw-cv-browser-group-head { display:flex; align-items:center; justify-content:space-between; gap:6px; margin-block:0 6px; }
.mw-cv-browser-group-head > button { min-width:0; overflow:hidden; text-overflow:ellipsis; white-space:nowrap; }
.mw-cv-browser-group-head > label { flex:none; font-size:11px; }
.mw-cv-inbox { --mw-folder-entry-edge:var(--mw-inbox-edge); }
.mw-cv-trash { --mw-folder-entry-edge:var(--mw-trash-edge); }
.mw-mini:is(.mw-cv-inbox, .mw-cv-trash) { border-color:color-mix(in srgb, var(--mw-folder-entry-edge) 56%, var(--dsw-alias-border-l1)); background:color-mix(in srgb, var(--mw-folder-entry-edge) 15%, var(--dsw-alias-bg-base)); }
.mw-mini.mw-cv-action-primary { border-color:var(--dsw-alias-brand-primary); background:color-mix(in srgb, var(--dsw-alias-brand-primary) 14%, var(--dsw-alias-bg-base)); }
.mw-mini.mw-cv-action-secondary { background:transparent; }
.mw-mini.mw-cv-action-danger { border-color:var(--mw-k-rule); background:color-mix(in srgb, var(--mw-k-rule) 11%, var(--dsw-alias-bg-base)); }
.mw-cv-panel-head { display:flex; align-items:center; justify-content:space-between; gap:8px; }
.mw-cv-panel-content details { padding:8px 0; border-top:1px solid var(--dsw-alias-border-l1); }
.mw-cv-panel-content summary { cursor:pointer; }
.mw-cv-panel-content pre { margin:8px 0 0; padding:8px; white-space:pre-wrap; overflow-wrap:anywhere; max-height:220px; overflow:auto; background:var(--dsw-alias-bg-l1); font-size:12px; }
.mw-cv-preview-line { display:flex; justify-content:space-between; gap:8px; padding-top:5px; overflow-wrap:anywhere; }
.mw-cv-merge { display:flex; flex-direction:column; gap:10px; }
.mw-cv-merge label { display:grid; gap:4px; }
.mw-cv-merge label:has(input[type=checkbox]) { display:flex; align-items:flex-start; }
.mw-cv-merge li { margin:3px 0; overflow-wrap:anywhere; }
.mw-cv-merge li button { margin-inline-start:6px; }
.mw-cv-merge textarea { min-height:170px; resize:vertical; color:inherit; background:var(--dsw-alias-bg-base); border:1px solid var(--dsw-alias-border-l1); border-radius:6px; padding:8px; font:inherit; }
.mw-cv-folder-controls, .mw-cv-stack-controls { display:flex; gap:8px; align-items:center; }
.mw-cv-folder-controls .mw-select, .mw-cv-stack-controls .mw-select { flex:1; min-width:0; min-height:30px; font-size:12px; }
.mw-cv-script { position:absolute; color:var(--dsw-alias-label-primary); }
.mw-cv-script-section { --mw-hat-edge:var(--dsw-alias-brand-primary); }
.mw-cv-script-context { --mw-hat-edge:var(--dsw-alias-state-warn-primary); }
.mw-cv-hat { position:relative; z-index:1; box-sizing:border-box; display:flex; flex-direction:column; justify-content:center; gap:12px; padding:12px; border:2px solid var(--mw-hat-edge); border-radius:42px 42px 9px 9px / 26px 26px 9px 9px; background:color-mix(in srgb, var(--mw-hat-edge) 12%, var(--dsw-alias-bg-base)); cursor:grab; user-select:none; }
.mw-cv-hat::after, .mw-cv-piece::after, .mw-cv-card::after { content:''; position:absolute; z-index:1; left:21px; bottom:-8px; width:33px; height:8px; background:inherit; border:2px solid var(--mw-block-edge, var(--mw-hat-edge)); border-top:0; border-radius:0 0 5px 5px; box-sizing:border-box; pointer-events:none; }
.mw-cv-hat::after { left:33px; }
.mw-cv-hat-active { box-shadow:0 0 0 3px var(--dsw-alias-brand-primary); }
.mw-cv-sink-head { display:flex; align-items:center; gap:8px; justify-content:space-between; }
.mw-cv-sink-head strong { font-size:14px; }
.mw-cv-sink-head span { font-size:11px; }
.mw-cv-chain { position:relative; }
.mw-cv-chain-slot { height:12px; box-sizing:border-box; border-block-end:3px solid transparent; border-radius:4px; margin-inline:12px 16px; }
.mw-cv-chain-slot-active { border-block-end-color:var(--dsw-alias-brand-primary); background:color-mix(in srgb, var(--dsw-alias-brand-primary) 26%, var(--dsw-alias-bg-base)); }
.mw-cv-chain-slot-end, .mw-cv-folder-drop { display:grid; place-items:center; min-height:36px; border:1px dashed var(--dsw-alias-label-secondary); border-radius:8px; text-align:center; font-size:12px; }
.mw-cv-chain-slot-end { margin-block-start:8px; }
.mw-cv-chain-slot-end.mw-cv-chain-slot-active { border:2px solid var(--dsw-alias-brand-primary); }
.mw-cv-piece { --mw-block-edge:var(--mw-kind, var(--dsw-alias-label-secondary)); position:relative; box-sizing:border-box; display:flex; align-items:center; gap:4px; min-width:0; margin-inline:var(--mw-piece-inset); padding-inline:8px; border:2px solid var(--mw-block-edge); border-radius:8px; background:color-mix(in srgb, var(--mw-block-edge) 10%, var(--dsw-alias-bg-base)); cursor:grab; user-select:none; }
.mw-cv-piece::before, .mw-cv-card::before { content:''; position:absolute; top:-2px; left:21px; width:33px; height:7px; box-sizing:border-box; background:var(--dsw-alias-bg-base); border:2px solid var(--mw-block-edge); border-top:0; border-radius:0 0 5px 5px; pointer-events:none; }
.mw-cv-card { --mw-block-edge:var(--mw-kind, var(--dsw-alias-label-secondary)); }
.mw-cv-piece-title { flex:1 1 0; min-width:0; overflow:hidden; white-space:nowrap; text-overflow:ellipsis; font-size:12px; }
.mw-cv-piece small { flex:none; max-width:64px; overflow:hidden; text-overflow:ellipsis; font-size:10px; white-space:nowrap; }
.mw-cv-piece .mw-mini { flex:0 0 22px; box-sizing:border-box; width:22px; min-width:22px; min-height:22px; padding:1px 2px; white-space:nowrap; }
.mw-cv-chain-drag-origin { opacity:.3; }
.mw-cv-free-group.mw-cv-group-layer { z-index:5; }
.mw-cv-group-moving { z-index:5; }
.mw-cv-free-group.mw-cv-group-split { outline:none; background:none; }
.mw-cv-group-split::before { content:''; position:absolute; inset:0 0 auto; height:var(--mw-prefix-height); border-radius:9px; outline:1px solid var(--dsw-alias-border-l1); outline-offset:4px; background:color-mix(in srgb, var(--dsw-alias-label-secondary) 10%, transparent); pointer-events:none; }
.mw-cv-free-group { position:absolute; display:grid; grid-template-columns:minmax(0, 1fr); gap:12px; border-radius:9px; outline:1px solid var(--dsw-alias-border-l1); outline-offset:4px; background:color-mix(in srgb, var(--dsw-alias-label-secondary) 10%, transparent); }
.mw-cv-group-badge { position:absolute; z-index:4; inset-inline-end:0; bottom:100%; display:inline-flex; align-items:center; gap:5px; padding:0 5px; border:1px solid var(--dsw-alias-border-l1); border-radius:6px; background:var(--dsw-alias-bg-base); font-size:10px; white-space:nowrap; }
.mw-cv-group-grip { cursor:grab; font-size:16px; line-height:1; }
.mw-cv-group-count { white-space:nowrap; font-size:10px; padding:1px 4px; border:1px solid var(--dsw-alias-border-l1); border-radius:6px; }
.mw-cv-group-port { position:absolute; z-index:3; left:32px; width:10px; height:10px; opacity:.16; border-radius:2px; background:var(--dsw-alias-label-secondary); pointer-events:none; }
.mw-cv-group-port-above { top:-7px; }
.mw-cv-group-port-below { bottom:-11px; }
.mw-cv-piece:hover .mw-cv-group-port, .mw-cv-card:hover .mw-cv-group-port, .mw-cv-placing .mw-cv-group-port { opacity:.65; }
.mw-cv-placing .mw-cv-group-port-active { opacity:1; outline:2px solid var(--dsw-alias-label-primary); }
.mw-cv-group-port-active::after { content:''; position:absolute; left:-25px; width:245px; top:4px; border-top:2px solid var(--dsw-alias-label-primary); }
.mw-cv-free-group .mw-cv-group-port-active::after { width:530px; }
.mw-cv-folder.mw-cv-group-folder-active { outline:3px solid var(--mw-folder-edge); outline-offset:3px; }
.mw-cv-viewport .mw-cv-piece-ghost { display:grid; grid-template-columns:minmax(0, 1fr); gap:12px; border:0; padding:0; outline:1px dashed var(--dsw-alias-label-secondary); background:transparent; box-shadow:0 12px 28px #0005; }
.mw-cv-piece-ghost > .mw-cv-group-count { position:absolute; z-index:3; top:-16px; inset-inline-end:0; color:var(--dsw-alias-label-primary); background:var(--dsw-alias-bg-base); }
.mw-cv-viewport .mw-cv-ghost { z-index:4; }
.mw-cv-navigation { display:flex; align-items:center; gap:6px; flex-wrap:wrap; padding:4px 14px; }
.mw-cv-navigation .mw-select { padding-block:2px; }
.mw-cv-placing .mw-cv-hat { border-style:dashed; }
.mw-cv-placing .mw-cv-chain-slot { border-block-end-color:color-mix(in srgb, var(--dsw-alias-brand-primary) 36%, transparent); }
.mw-cv-placing .mw-cv-chain-slot-active { border-block-end-color:var(--dsw-alias-brand-primary); }
.mw-cv-stack-help { margin:5px 0; font-size:11px; line-height:1.45; }
.mw-cv-stack-text { white-space:pre-wrap; overflow-wrap:anywhere; font-family:inherit; font-size:12px; line-height:1.55; }
.mw-cv-budget { margin:12px 0; }
.mw-cv-occupancy { display:flex; align-items:baseline; justify-content:space-between; gap:8px; }
.mw-cv-occupancy strong { font-size:22px; }
.mw-cv-occupancy span { font-size:11px; }
.mw-cv-budget progress { display:block; width:100%; height:8px; margin-block:6px 12px; accent-color:var(--dsw-alias-brand-primary); }
.mw-cv-budget-bar { height:20px; display:flex; border-radius:6px; overflow:hidden; border:1px solid var(--dsw-alias-border-l1); margin-block:8px; }
.mw-cv-budget-segment { min-width:0; background:var(--mw-budget-color); }
.mw-cv-budget-system { --mw-budget-color:var(--mw-k-fact); }
.mw-cv-budget-tools { --mw-budget-color:var(--mw-k-task); }
.mw-cv-budget-runtime { --mw-budget-color:var(--mw-k-note); }
.mw-cv-budget-skills { --mw-budget-color:var(--mw-folder-edge); }
.mw-cv-budget-time { --mw-budget-color:var(--mw-k-turn); }
.mw-cv-budget-history { --mw-budget-color:light-dark(#496681, #7699BA); }
.mw-cv-budget-canvas { --mw-budget-color:light-dark(#A24D00, #FFBF66); }
.mw-cv-budget-segment.mw-cv-budget-canvas { box-shadow:inset 0 0 0 1px light-dark(#623000, #724500); }
.mw-cv-budget-remaining { --mw-budget-color:color-mix(in srgb, var(--dsw-alias-label-secondary) 18%, var(--dsw-alias-bg-base)); }
.mw-cv-budget-highlight { margin:10px 0; padding:8px; border:1px solid var(--dsw-alias-brand-primary); border-radius:8px; font-weight:600; }
.mw-cv-budget-highlight small { display:block; margin-top:4px; font-weight:400; }
.mw-cv-budget-legend { display:grid; grid-template-columns:repeat(2, minmax(0, 1fr)); gap:4px 8px; font-size:11px; }
.mw-cv-budget-legend span { display:flex; align-items:center; gap:5px; }
.mw-cv-budget-legend i { flex:none; width:9px; height:9px; border-radius:2px; background:var(--mw-budget-color); }
.mw-cv-desktop-head { position:relative; z-index:1; flex:none; display:grid; gap:8px; padding:9px 14px; border-bottom:1px solid var(--dsw-alias-border-l1); }
.mw-cv-bar { display:flex; align-items:center; gap:7px; flex-wrap:wrap; font-size:12px; }
.mw-cv-identity { display:grid; gap:1px; min-width:0; margin-inline-end:8px; }
.mw-cv-identity strong { font-size:14px; }
.mw-cv-session-edit { padding:0; border:0; background:transparent; font:inherit; text-align:start; cursor:pointer; }
.mw-cv-session-edit:hover { color:var(--dsw-alias-label-primary); }
.mw-cv-session-edit:focus-visible { outline:1px solid var(--dsw-alias-brand-primary); }
.mw-cv-session-input { width:min(33vw, 280px); box-sizing:border-box; }
.mw-cv-identity .mw-session { max-width:min(33vw, 280px); font-size:10px; overflow:hidden; white-space:nowrap; text-overflow:ellipsis; }
.mw-cv-actions { display:flex; flex-wrap:wrap; gap:4px; padding:3px; border:1px solid var(--dsw-alias-border-l1); border-radius:8px; background:var(--dsw-alias-bg-layer-1); }
.mw-cv-actions .mw-mini { min-height:25px; }
.mw-cv-actions-view { margin-inline-start:auto; }
.mw-cv-actions .mw-cv-create { border-color:var(--dsw-alias-brand-primary); background:color-mix(in srgb, var(--dsw-alias-brand-primary) 18%, var(--dsw-alias-bg-base)); }
.mw-cv-dock { display:flex; flex-wrap:wrap; align-items:center; gap:6px 12px; }
.mw-cv-dock-tools { display:flex; flex-wrap:wrap; align-items:center; gap:6px; }
.mw-cv-dock .mw-cv-navigation { padding:0; }
.mw-cv-key { position:relative; }
.mw-cv-key > summary { cursor:pointer; white-space:nowrap; font-size:11px; color:var(--dsw-alias-label-secondary); }
.mw-cv-key > div { position:absolute; z-index:3; min-width:max-content; top:calc(100% + 7px); inset-inline-start:0; background:var(--dsw-alias-bg-base); border:1px solid var(--dsw-alias-border-l1); border-radius:8px; padding:8px; box-shadow:0 6px 16px #0004; }
.mw-cv-forecast-key > div { inset-inline-start:auto; inset-inline-end:0; }
.mw-cv-library-entry { display:inline-flex; align-items:center; gap:5px; }
.mw-cv-sync-mode { padding:0 4px; border-radius:4px; background:var(--dsw-alias-bg-base); font-size:10px; }
.mw-cv-library-entry time { color:var(--dsw-alias-label-secondary); font-variant-numeric:tabular-nums; }
.mw-cv-notice { margin:0; }
@media (max-width:760px) { .mw-cv-actions-view { margin-inline-start:0; } .mw-cv-dock > .mw-cv-forecast { flex-basis:100%; } }
.mw-cv-viewport { position:relative; flex:1; min-height:0; overflow:hidden; cursor:grab; background:color-mix(in srgb, var(--dsw-alias-bg-base) 42%, transparent); backdrop-filter:blur(20px) saturate(150%); -webkit-backdrop-filter:blur(20px) saturate(150%); }
.mw-cv-viewport, .mw-cv-browser-row { user-select:none; }
.mw-cv-viewport :is(.mw-cv-detail, .mw-cv-floating pre, input, textarea, [contenteditable]:not([contenteditable="false"])),
.mw-cv-browser-row :is(input, textarea, [contenteditable]:not([contenteditable="false"])) { user-select:text; cursor:text; }
.mw-cv-viewport input[type="checkbox"], .mw-cv-browser-row input[type="checkbox"] { cursor:pointer; }
.mw-cv-preview { cursor:default; }
.mw-cv-folder-menu { position:absolute; z-index:10000; box-sizing:border-box; display:grid; gap:8px; width:236px; max-width:calc(100% - 8px); padding:12px; cursor:default; background:var(--dsw-alias-bg-base); border:1px solid var(--dsw-alias-border-l1); border-radius:12px; box-shadow:0 8px 24px #0004; }
.mw-cv-folder-menu label { display:grid; gap:4px; }
.mw-cv-folder-menu button { justify-self:end; }
.mw-cv-world { position:absolute; left:0; top:0; width:4000px; height:3000px; transform-origin:0 0; }
.mw-cv {
  --mw-k-rule:light-dark(#C92C3C, #D75A66);
  --mw-k-fact:light-dark(#2367BD, #5089CC);
  --mw-k-task:light-dark(#087C72, #35988E);
  --mw-k-turn:light-dark(#B23A8A, #D67FB6);
  --mw-k-note:light-dark(#7843AE, #986AC6);
  --mw-folder-edge:light-dark(#89611A, #C9942B);
  --mw-inbox-edge:light-dark(#55718C, #9CB3C9);
  --mw-trash-edge:light-dark(#9E4C50, #D38B90);
  --mw-forecast-safe:light-dark(#FFF, #EEF1F4);
  --mw-forecast-predicted:light-dark(#A0A6AD, #9299A3);
  --mw-forecast-compacted:light-dark(#454B53, #343A44);
  --mw-forecast-edge:light-dark(#626A76, #768090);
}
[data-theme="dark"] .mw-cv, .dark .mw-cv { color-scheme:dark; }
[data-theme="light"] .mw-cv, .light .mw-cv { color-scheme:light; }
.mw-cv .mw-kind-rule { --mw-kind:var(--mw-k-rule); }
.mw-cv .mw-kind-fact { --mw-kind:var(--mw-k-fact); }
.mw-cv .mw-kind-task { --mw-kind:var(--mw-k-task); }
.mw-cv .mw-kind-turn { --mw-kind:var(--mw-k-turn); }
.mw-cv .mw-kind-note { --mw-kind:var(--mw-k-note); }
.mw-cv-legend { display:flex; flex-wrap:wrap; gap:8px 12px; font-size:11px; }
.mw-cv-legend > span { display:inline-flex; align-items:center; gap:6px; }
.mw-cv-card { position:absolute; box-sizing:border-box; display:flex; align-items:stretch; gap:8px; padding:12px; border:2px solid var(--mw-kind, var(--dsw-alias-label-secondary)); border-radius:12px; background:color-mix(in srgb, var(--mw-kind, var(--dsw-alias-label-secondary)) 9%, var(--dsw-alias-bg-base)); color:var(--dsw-alias-label-primary); cursor:grab; user-select:none; }
.mw-cv-card { height:auto; min-height:70px; max-height:132px; }
.mw-cv-card-expanded { max-height:340px; }
.mw-cv-card-idle { opacity:.94; border-style:dashed; }
.mw-cv-card:hover, .mw-cv-card:focus-within { z-index:2; opacity:1; }
.mw-cv-card.mw-cv-selected { opacity:1; outline:2px solid var(--dsw-alias-label-primary); outline-offset:3px; background:color-mix(in srgb, var(--mw-kind) 13%, var(--dsw-alias-bg-base)); }
.mw-cv-kind { width:4px; border-radius:4px; flex:none; background:var(--mw-kind, var(--dsw-alias-label-secondary)); }
.mw-cv-card-main { display:flex; flex-direction:column; gap:6px; min-width:0; min-height:0; flex:1; }
.mw-cv-title { display:block; width:100%; padding:0; border:0; background:none; text-align:start; color:inherit; font-family:inherit; font-size:14px; font-weight:600; line-height:24px; white-space:nowrap; overflow:hidden; text-overflow:ellipsis; cursor:pointer; }
.mw-cv-card:hover .mw-cv-title, .mw-cv-card:focus-within .mw-cv-title { padding-inline-end:134px; }
.mw-cv-card .mw-block-meta { display:flex; flex-wrap:nowrap; min-width:0; white-space:nowrap; overflow:hidden; font-size:11px; gap:8px; }
.mw-cv-card .mw-block-meta > span { overflow:hidden; text-overflow:ellipsis; }
.mw-cv-card .mw-muted, .mw-cv-preview { color:inherit; }
.mw-cv-preview { font-size:12px; line-height:1.45; display:-webkit-box; -webkit-line-clamp:2; -webkit-box-orient:vertical; overflow:hidden; overflow-wrap:anywhere; }
.mw-cv-detail { flex:0 1 auto; min-height:0; max-height:240px; overflow:auto; overscroll-behavior:contain; font-size:13px; line-height:1.5; padding:8px 0; border-top:1px solid var(--dsw-alias-border-l1); user-select:text; }
.mw-cv-detail p { margin:0; white-space:pre-wrap; overflow-wrap:anywhere; }
.mw-cv-ops { position:absolute; top:10px; right:10px; display:flex; gap:3px; opacity:0; pointer-events:none; }
.mw-cv-ops .mw-mini { min-height:24px; padding:1px 4px; font-size:11px; }
.mw-cv-card:hover .mw-cv-ops, .mw-cv-card:focus-within .mw-cv-ops { opacity:1; pointer-events:auto; }
.mw-cv :is(.mw-cv-title, .mw-cv-folder-name, .mw-cv-folder-desc, .mw-cv-detail):focus-visible { outline:2px solid var(--dsw-alias-label-primary); outline-offset:1px; }
.mw-cv-drag-source, .mw-cv-drag-source * { pointer-events:none !important; }
.mw-cv-folder { position:absolute; box-sizing:border-box; display:flex; flex-direction:column; gap:8px; padding:12px; border:4px double var(--mw-folder-edge); border-radius:14px; background:color-mix(in srgb, var(--mw-folder-edge) 7%, var(--dsw-alias-bg-base)); color:var(--dsw-alias-label-primary); }
.mw-cv-folder-head { display:flex; align-items:center; gap:8px; padding:6px 8px; border-radius:9px 9px 0 0; border-bottom:1px solid var(--dsw-alias-border-l1); cursor:grab; user-select:none; background:color-mix(in srgb, var(--mw-folder-edge) 16%, transparent); }
.mw-cv-folder-head:hover { background:color-mix(in srgb, var(--mw-folder-edge) 24%, transparent); }
.mw-cv-folder-grip { letter-spacing:-2px; font-weight:bold; }
.mw-cv-folder-lifted { z-index:3; box-shadow:0 9px 22px #0003; }
.mw-cv-trash-confirm { display:flex; flex-wrap:wrap; gap:6px; }
.mw-cv-trash-confirm label { flex-basis:100%; }
.mw-cv-folder-name { flex:1; min-width:0; border:0; border-radius:4px; background:transparent; color:inherit; padding:2px 4px; font:inherit; font-size:14px; font-weight:600; }
.mw-cv-folder-date, .mw-cv-folder-count { font-size:11px; white-space:nowrap; }
.mw-cv-folder-desc { box-sizing:border-box; height:54px; min-height:54px; max-height:140px; resize:vertical; border:1px solid var(--dsw-alias-border-l1); border-radius:8px; background:transparent; color:inherit; padding:8px; font:inherit; font-size:12px; }
.mw-cv-folder-drop { border-color:var(--mw-folder-edge); }
.mw-cv-folder-drop:hover { background:color-mix(in srgb, var(--mw-folder-edge) 11%, var(--dsw-alias-bg-base)); }
.mw-cv-dot { display:inline-block; width:8px; height:8px; border-radius:50%; flex:none; background:var(--mw-kind, var(--dsw-alias-label-secondary)); }
.mw-cv-ghost { position:absolute; pointer-events:none; display:flex; align-items:center; padding:8px 10px; font-size:12px; border-radius:10px; border:1px dashed var(--dsw-alias-brand-primary); background:color-mix(in srgb, var(--dsw-alias-bg-base) 70%, transparent); box-shadow:0 10px 26px rgba(0,0,0,.3); }
.mw-required { color:var(--dsw-alias-state-warn-primary); font-size:11px; white-space:nowrap; }
.mw-muted { color:var(--dsw-alias-label-secondary); font-size:12px; }
.mw-pad { padding:12px 16px; }
.mw-error { color:var(--dsw-alias-state-warn-primary); font-size:12px; }
.mw-input, .mw-select, .mw-textarea { box-sizing:border-box; padding:5px 8px; border:1px solid var(--dsw-alias-border-l1); border-radius:7px; background:var(--dsw-alias-bg-layer-1); color:var(--dsw-alias-label-primary); font:12px/1.5 ui-monospace,monospace; }
.mw-input { width:100%; }
.mw-textarea { width:100%; min-height:90px; resize:vertical; }
.mw-button { border:1px solid var(--dsw-alias-border-l1); border-radius:7px; padding:4px 10px; background:var(--dsw-alias-bg-layer-1); color:var(--dsw-alias-label-primary); font:inherit; font-size:12px; cursor:pointer; }
.mw-button:hover, .mw-mini:hover { background:var(--dsw-alias-bg-layer-2); }
.mw-button-ghost { background:transparent; }
.mw-mini { border:1px solid var(--dsw-alias-border-l1); border-radius:6px; padding:2px 7px; background:transparent; color:var(--dsw-alias-label-primary); font:inherit; font-size:11px; cursor:pointer; }
.mw-block-meta { display:flex; align-items:center; gap:6px; flex-wrap:wrap; }
.mw-sumbadge { font-size:10px; line-height:1.4; padding:1px 6px; border-radius:999px; border:1px solid var(--dsw-alias-border-l1); color:var(--dsw-alias-label-secondary); white-space:nowrap; }
.mw-sumbadge-model { color:var(--dsw-alias-brand-primary); border-color:var(--dsw-alias-brand-primary); }
.mw-sumbadge-warn { color:var(--dsw-alias-state-warn-primary); border-color:var(--dsw-alias-state-warn-primary); }
.mw-row { display:flex; align-items:center; gap:6px; flex-wrap:wrap; }
.mw-dialog-layer { position:absolute; inset:0; z-index:30; display:flex; align-items:center; justify-content:center; padding:20px; background:rgba(0,0,0,.55); backdrop-filter:blur(8px); -webkit-backdrop-filter:blur(8px); }
.mw-dialog { width:920px; max-width:100%; height:700px; max-height:100%; display:flex; flex-direction:column; border:1px solid var(--dsw-alias-border-l1); border-radius:14px; background:var(--dsw-alias-bg-base); background:color-mix(in srgb, var(--dsw-alias-bg-base) 96%, transparent); backdrop-filter:blur(24px) saturate(160%); -webkit-backdrop-filter:blur(24px) saturate(160%); box-shadow:0 24px 80px rgba(0,0,0,.55); overflow:hidden; }
.mw-cv-canvas-recovery { z-index:20000; }
.mw-cv-recovery-dialog { width:480px; height:auto; }
.mw-cv-recovery-content { min-height:0; padding:4px 16px 14px; overflow:auto; overflow-wrap:anywhere; }
.mw-dialog-head { display:flex; align-items:center; gap:8px; padding:12px 16px; border-bottom:1px solid var(--dsw-alias-border-l1); }
.mw-dialog-head .mw-close { margin-left:auto; }
.mw-dialog-body { display:grid; grid-template-columns:minmax(0,1fr) 300px; gap:14px; padding:14px 16px; overflow:auto; flex:1; min-height:0; }
.mw-dialog-main, .mw-dialog-side { display:flex; flex-direction:column; gap:8px; min-height:0; }
.mw-dialog .mw-grow { display:flex; flex-direction:column; flex:1; min-height:0; }
.mw-dialog .mw-grow textarea { flex:1; }
.mw-dialog-main .mw-body-input { min-height:340px; }
.mw-dialog-side .mw-summary-input { min-height:220px; }
.mw-group-entry { margin-inline-end:auto; }
.mw-group-members { flex:none; max-height:150px; overflow:auto; margin:0; padding-inline-start:25px; }
.mw-group-members > li { padding-block:3px; overflow-wrap:anywhere; }
.mw-group-foot { flex-wrap:wrap; align-items:center; }
.mw-dialog-foot { display:flex; justify-content:flex-end; gap:8px; padding:12px 16px; border-top:1px solid var(--dsw-alias-border-l1); }
.mw-field { display:grid; gap:4px; font-size:12px; color:var(--dsw-alias-label-secondary); }
.mw-trigger:focus-visible, .mw-button:focus-visible, .mw-mini:focus-visible, .mw-input:focus-visible, .mw-select:focus-visible, .mw-textarea:focus-visible { outline:2px solid var(--dsw-alias-brand-primary); outline-offset:2px; }
`

    const inject = ['slots', 'connection', 'locale', 'uiWorkspace', 'sessions']

    function apply(ctx) {
      ctx.effect(() => followWorkspace(ctx))
      const style = document.createElement('style')
      style.textContent = CSS
      document.head.append(style)
      ctx.effect(() => () => style.remove())

      ctx.slots.inject('conversation.input.left', () => ctx.slots.register({
        name: 'conversation.input.left',
        id: 'memory-workbench',
        order: 40,
      }, (props) => h(Entry, { ...props, ctx })))

      ctx.slots.inject('shell.overlay', () => ctx.slots.register({
        name: 'shell.overlay',
        id: 'memory-workbench',
        order: 60,
      }, (props) => h(Window, { ...props, ctx })))
    }

    return { inject, apply }
  },
})
