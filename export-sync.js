import {
  closeSync, constants, fstatSync, lstatSync, linkSync, mkdirSync, openSync, readFileSync,
  readdirSync, realpathSync, renameSync, rmdirSync, unlinkSync, watch, writeFileSync,
} from 'node:fs'
import { basename, dirname, extname, isAbsolute, join, resolve } from 'node:path'
import { createHash, randomUUID } from 'node:crypto'

const LEGACY_INBOX = '_未分类'
export const CANVAS = 'canvas'
export const CANVAS_DIR = '画布'
export const TRASH = '_回收站'
const ROOT_MARK = '.mw-library.json'
const FOLDER_MARK = '.mw-folder.json'
const ROOT_DOCS = new Set(['README.md', 'FORMAT.md', ROOT_MARK])
const KINDS = new Set(['rule', 'fact', 'task', 'turn', 'note'])
const RETAINS = new Set(['original', 'summary-full', 'summary-detailed', 'summary-brief'])
const CLOUD = /onedrive|icloud|dropbox|mobile documents/i
const DEVICES = /^(con|prn|aux|nul|com[1-9¹²³]|lpt[1-9¹²³])(?:[. ]|$)/i
const LIMIT = 32 * 1024 * 1024
const hash = (text) => createHash('sha256').update(text).digest('hex')
const own = (obj, key) => Object.hasOwn(obj, key) ? obj[key] : undefined
const validId = (id) => typeof id === 'string' && /^[\w.-]{1,200}$/.test(id)
  && !Object.hasOwn(Object.prototype, id) && id !== '.' && id !== '..' && id !== 'trash'
const onDisk = (path) => {
  try { return lstatSync(path) } catch (error) { if (error.code !== 'ENOENT') throw error; return null }
}
export const folderKey = (name) => name.normalize('NFC').toLowerCase()
export function validateFolderName(name) {
  if (typeof name !== 'string' || !name || name.length > 120 || name !== name.trim()
    || /[<>:"/\\|?*\u0000-\u001f]/.test(name) || /[. ]$/.test(name) || DEVICES.test(name)
    || [CANVAS_DIR, LEGACY_INBOX, TRASH, ...ROOT_DOCS].some((reserved) => folderKey(reserved) === folderKey(name))
    || name.startsWith('.mw-')) {
    throw new Error('文件夹名无效或为保留名称：' + (typeof name === 'string' ? name : ''))
  }
  return name
}

function safePath(root, relative) {
  let path = root
  const parts = relative.split('/')
  for (const [i, part] of parts.entries()) {
    if (!part || part === '.' || part === '..' || /[\\/:]/.test(part)) throw new Error('非法库路径：' + relative)
    path = join(path, part)
    const entry = onDisk(path)
    if (entry?.isSymbolicLink() || (entry && i < parts.length - 1 && !entry.isDirectory())) {
      throw new Error('已跳过链接或无效路径：' + relative)
    }
  }
  return path
}

function readDocument(path) {
  const before = onDisk(path)
  if (!before?.isFile() || before.size > LIMIT) throw new Error('文件类型不支持或超过 32 MiB')
  const fd = openSync(path, constants.O_RDONLY | (constants.O_NOFOLLOW ?? 0))
  try {
    const info = fstatSync(fd)
    if (!info.isFile() || info.ino !== before.ino || info.dev !== before.dev || info.size > LIMIT) throw new Error('读取时文件发生变化')
    const bytes = readFileSync(fd)
    const after = fstatSync(fd)
    if (after.size !== info.size || after.mtimeMs !== info.mtimeMs) throw new Error('读取时内容发生变化')
    return { text: new TextDecoder('utf-8', { fatal: true }).decode(bytes), hash: hash(bytes), mtime: info.mtimeMs, ctime: info.ctimeMs }
  } finally {
    closeSync(fd)
  }
}

// Prefer an exclusive link. Where unavailable, reserve the name before atomic rename.
function publishNew(from, to, onReserve) {
  try {
    linkSync(from, to)
    return false
  } catch (error) {
    if (!['EPERM', 'ENOTSUP', 'EOPNOTSUPP', 'EXDEV', 'ENOSYS'].includes(error.code)) throw error
  }
  const fd = openSync(to, 'wx')
  let reserved
  try { reserved = fstatSync(fd) } finally { closeSync(fd) }
  const stillReserved = () => {
    const info = onDisk(to)
    return info?.isFile() && info.size === 0 && info.ino === reserved.ino
      && info.dev === reserved.dev && info.ctimeMs === reserved.ctimeMs
  }
  try {
    onReserve?.({ ino: reserved.ino, dev: reserved.dev, ctimeMs: reserved.ctimeMs })
    if (!stillReserved()) throw new Error('目标路径在写入前发生变化')
    renameSync(from, to)
  } catch (error) {
    if (stillReserved()) unlinkSync(to)
    throw error
  }
  return true
}

function writeDocument(path, text, expected) {
  const bytes = Buffer.from(text)
  if (bytes.length > LIMIT) throw new Error('文件超过 32 MiB')
  const tmp = join(dirname(path), '.mw-write-' + randomUUID() + '.tmp')
  writeFileSync(tmp, bytes, { flag: 'wx' })
  try {
    if (expected) {
      if (readDocument(path).hash !== expected) throw new Error('文件已变化，将在下一次扫描重新判定')
      renameSync(tmp, path)
    } else publishNew(tmp, path)
  } finally {
    if (onDisk(tmp)) unlinkSync(tmp)
  }
  return hash(bytes)
}

function writeJson(path, value, expected) {
  return writeDocument(path, JSON.stringify(value, null, 2) + '\n', expected)
}

export function libraryPathCandidates(userHome, env = process.env, platform = process.platform) {
  const fallback = join(userHome, '.dsh', 'memory-workbench', 'library')
  let documents = join(userHome, 'Documents')
  if (platform === 'linux') {
    let xdg = env.XDG_DOCUMENTS_DIR
    if (!xdg) {
      try {
        const config = join(env.XDG_CONFIG_HOME || join(userHome, '.config'), 'user-dirs.dirs')
        xdg = /^XDG_DOCUMENTS_DIR="([^"\r\n]*)"/m.exec(readFileSync(config, 'utf8'))?.[1]
      } catch {}
    }
    const resolved = xdg?.replace(/^\$(?:HOME|\{HOME\})(?=\/|$)/, userHome)
    if (resolved && isAbsolute(resolved)) documents = resolved
  }
  return { documents, preferred: join(documents, 'DSH记忆库'), fallback }
}

export function defaultLibraryRoot(userHome, env = process.env, platform = process.platform) {
  const { documents, fallback } = libraryPathCandidates(userHome, env, platform)
  try {
    const actual = realpathSync(documents)
    if (CLOUD.test(documents) || CLOUD.test(actual)) return { root: fallback, warning: 'Documents 位于云盘，默认使用本地回退目录。' }
    if (!lstatSync(actual).isDirectory()) throw new Error('不是目录')
    probe(actual)
    const preferred = join(actual, 'DSH记忆库')
    if (onDisk(preferred)) {
      const resolved = realpathSync(preferred)
      if (CLOUD.test(resolved)) return { root: fallback, warning: '默认库位于云盘，已回退到本地目录。' }
      if (lstatSync(resolved).isDirectory() && readdirSync(resolved).length === 0) probe(resolved)
    }
    return { root: preferred }
  } catch {
    return { root: fallback, warning: 'Documents 不可用，默认使用本地回退目录。' }
  }
}

function probe(root) {
  const path = join(root, '.mw-probe-' + randomUUID())
  writeFileSync(path, '', { flag: 'wx' })
  unlinkSync(path)
}

export function initializeLibrary(raw) {
  if (typeof raw !== 'string' || !isAbsolute(raw.trim())) throw new Error('请选择空目录或输入绝对路径。')
  const requested = resolve(raw.trim())
  if (!onDisk(requested)) mkdirSync(requested, { recursive: true })
  const root = realpathSync(requested)
  if (!lstatSync(root).isDirectory()) throw new Error('记忆库路径必须是目录。')
  if (readdirSync(root).length) throw new Error('记忆库初始化要求空目录，请另选目录。')
  probe(root)
  const id = randomUUID()
  mkdirSync(join(root, CANVAS_DIR))
  mkdirSync(join(root, TRASH))
  writeDocument(join(root, 'README.md'), '# DSH 记忆库\n\n这个文件夹与记忆工作台双向同步。可以自行备份整个目录、移动其中的 Markdown，或直接编辑文件。删除 Markdown 会移除工作台里的块。\n')
  writeDocument(join(root, 'FORMAT.md'), '# 记忆库文件格式\n\nUTF-8 Markdown。可选的开头 front matter 使用单行 JSON 值或简单 YAML 标量。支持 id、title、kind、retain、status、createdAt、updatedAt、source.sessionId、source.turn、source.time。id 决定身份，请勿修改。front matter 后的全部内容是正文。\n\n画布是必要目录，不要删除；画布上的块 = 画布/ 下的 Markdown。根下的 Markdown 自动归入画布。目录决定归属和回收状态。文件改名不改标题。一级目录对应画布文件夹，目录名是显示名称，.mw-folder.json 保存身份。顺序、组和摘要留在插件状态。已登记的文件夹移动到另一个库文件夹下时保留身份。未知嵌套目录及非 Markdown 文件会被忽略。\n')
  writeJson(join(root, ROOT_MARK), { id })
  return { root, index: { id, blocks: {}, folders: {}, canvasReady: true, canvasFormat: true }, warning: CLOUD.test(requested) || CLOUD.test(root) ? '记忆库位于云盘，同步软件延迟可能影响冲突判定。' : '' }
}

export function seedLibrary(root, index, folders, blocks) {
  verifyLibrary(root, index)
  requireCanvasDirectory(root)
  const directories = new Map([[CANVAS, { relative: CANVAS_DIR }]])
  const names = new Set()
  for (const { id, name } of folders) {
    validateFolderName(name)
    if (!validId(id) || directories.has(id) || names.has(folderKey(name))) {
      throw new Error('文件夹身份或名称重复或无效：' + name)
    }
    names.add(folderKey(name))
    directories.set(id, { relative: name })
  }
  const ids = new Set()
  for (const block of blocks) {
    if (!validId(block.id) || ids.has(block.id)) throw new Error('记忆块身份重复或无效')
    if (block.folderId && !directories.has(block.folderId) && block.status !== 'trashed') {
      throw new Error('记忆块指向不存在的文件夹：' + block.id)
    }
    ids.add(block.id)
  }
  for (const [id, { relative }] of directories) {
    if (id === CANVAS) continue
    mkdirSync(safePath(root, relative))
    const marker = safePath(root, relative + '/' + FOLDER_MARK)
    const expected = writeJson(marker, { id, name: relative })
    if (readDocument(marker).hash !== expected) throw new Error('文件夹标记校验失败：' + relative)
    index.folders[id] = { name: relative, path: relative }
  }
  for (const block of blocks) {
    pushBlock(root, block, null, null, directories, index)
  }
  for (const id of ids) {
    const record = index.blocks[id]
    const document = record && readDocument(safePath(root, record.path))
    if (!document || document.hash !== record.hash || parseMarkdown(document.text, record.path).id !== id) {
      throw new Error('记忆块文件校验失败：' + id)
    }
  }
  verifyLibrary(root, index)
  return { at: Date.now(), errors: [] }
}

export function verifyLibrary(root, index) {
  if (typeof root !== 'string' || !isAbsolute(root) || realpathSync(root) !== root || !index?.id) {
    throw new Error('记忆库路径或身份已变更，请检查目录。')
  }
  const marker = JSON.parse(readDocument(safePath(root, ROOT_MARK)).text)
  if (marker.id !== index.id) throw new Error('记忆库身份不匹配，请检查目录。')
}

function canvasDirectoryError(code, message) {
  return Object.assign(new Error(message), { code })
}

function requireCanvasDirectory(root) {
  const path = join(root, CANVAS_DIR)
  const entry = onDisk(path)
  if (!entry) throw canvasDirectoryError('CANVAS_FOLDER_MISSING', '必要目录「画布」缺失，已暂停同步。')
  if (!entry.isDirectory() || entry.isSymbolicLink()) {
    throw canvasDirectoryError('CANVAS_FOLDER_INVALID', '「画布」必须是库内的真实目录，已暂停同步。')
  }
  return path
}

function prepareCanvasLibrary(root, index, checkpoint) {
  if (index.canvasRebuildPending) {
    if (!onDisk(join(root, CANVAS_DIR))) mkdirSync(join(root, CANVAS_DIR))
    requireCanvasDirectory(root)
    delete index.canvasRebuildPending
    checkpoint()
  }
  if (!index.canvasReady) {
    if (Object.values(index.folders).some((folder) => folderKey(String(folder.path ?? folder.name ?? '')) === folderKey(CANVAS_DIR))) {
      throw canvasDirectoryError('CANVAS_FOLDER_CONFLICT', '旧库已有同名受管文件夹「画布」。请先备份并在旧版改名。')
    }
    if (!onDisk(join(root, CANVAS_DIR))) mkdirSync(join(root, CANVAS_DIR))
    requireCanvasDirectory(root)
    if (onDisk(join(root, CANVAS_DIR, FOLDER_MARK))) {
      throw canvasDirectoryError('CANVAS_FOLDER_CONFLICT', '「画布」含有旧文件夹身份标记。请备份并在旧版改名。')
    }
    index.canvasReady = true
    index.legacyInbox = onDisk(join(root, LEGACY_INBOX))?.isDirectory() === true
    checkpoint()
  }
  requireCanvasDirectory(root)
}

export function checkCanvasRebuild(root, index) {
  verifyLibrary(root, index)
  if (!index.canvasReady) throw new Error('CANVAS_MIGRATION_PENDING')
  if (onDisk(join(root, CANVAS_DIR))) throw new Error('CANVAS_FOLDER_CHANGED')
  probe(root)
}

function updateCanvasFormat(root, index) {
  if (index.canvasFormat) return
  const path = safePath(root, 'FORMAT.md')
  const previous = onDisk(path) ? readDocument(path) : null
  const marker = '## 画布目录'
  if (!previous?.text.includes(marker)) {
    const note = marker + '\n\n画布是必要目录，不要删除。画布上的块 = 画布/ 下的 Markdown。根目录的 Markdown 自动移入画布。旧 _未分类/ 仅用于迁移。\n'
    const body = previous?.text.replace('根下的 Markdown 视为未分类。', '根下的 Markdown 自动归入画布。').trimEnd()
    writeDocument(path, (body ? body + '\n\n' : '# 记忆库文件格式\n\n') + note, previous?.hash)
  }
  index.canvasFormat = true
}

function scalar(raw) {
  const value = raw.trim()
  if (!value) return ''
  if (value.startsWith("'") && value.endsWith("'")) return value.slice(1, -1).replace(/''/g, "'")
  if (value.startsWith('"')) return JSON.parse(value)
  if (value === 'null' || value === '~') return null
  if (/^-?\d+(?:\.\d+)?$/.test(value)) return Number(value)
  return value.replace(/\s+#.*$/, '')
}

function parseMarkdown(text, name) {
  let body = text
  const meta = Object.create(null)
  const header = /^---[ \t]*\r?\n/.exec(text)
  if (header) {
    const tail = text.slice(header[0].length)
    const end = /^---[ \t]*(?:\r?\n|$)/m.exec(tail)
    if (!end) throw new Error('front matter 缺少结束分隔线')
    let parent = ''
    for (const line of tail.slice(0, end.index).split(/\r?\n/)) {
      if (!line.trim() || /^\s*#/.test(line)) continue
      const entry = /^(\s*)([\w.]+):(?:\s*(.*))?$/.exec(line)
      if (!entry) throw new Error('仅支持 front matter 单行标量和 source 子字段')
      const [, indent, key, value = ''] = entry
      if (!indent) parent = key === 'source' && value === '' ? 'source' : ''
      if (indent && !parent) throw new Error('不支持嵌套的 front matter 字段')
      if (key === 'source' && !indent) continue
      const field = indent ? 'source.' + key : key
      if (Object.hasOwn(meta, field)) throw new Error('重复字段：' + field)
      meta[field] = scalar(value)
    }
    body = tail.slice(end.index + end[0].length)
  }
  const asString = (value) => typeof value === 'number' && Number.isFinite(value) ? String(value) : value
  for (const key of ['id', 'title', 'kind', 'retain', 'status', 'source.sessionId']) {
    if (meta[key] != null) meta[key] = asString(meta[key])
  }
  if (meta.id != null && !validId(meta.id)) throw new Error('记忆块 id 无效')
  if (meta.kind != null && !KINDS.has(meta.kind)) throw new Error('kind 无效')
  if (meta.retain != null && !RETAINS.has(meta.retain)) throw new Error('retain 无效')
  if (meta.title != null && (typeof meta.title !== 'string' || !meta.title.trim())) throw new Error('title 无效')
  if (!body.trim()) throw new Error('正文为空')
  const stamp = (value) => typeof value === 'number' ? (Number.isFinite(value) && value >= 0 ? value : null)
    : (typeof value === 'string' && Number.isFinite(Date.parse(value)) ? Date.parse(value) : null)
  return {
    id: meta.id ?? null, body, title: (meta.title ?? basename(name, extname(name))).slice(0, 200),
    kind: meta.kind ?? 'note', retain: meta.retain ?? 'original', declaredStatus: meta.status,
    createdAt: stamp(meta.createdAt), updatedAt: stamp(meta.updatedAt),
    needsMetadata: ['id', 'title', 'kind', 'retain', 'status', 'createdAt', 'updatedAt',
      'source.sessionId', 'source.turn', 'source.time'].some((key) => !Object.hasOwn(meta, key)),
    source: {
      sessionId: typeof meta['source.sessionId'] === 'string' ? meta['source.sessionId'] : null,
      turn: Number.isFinite(meta['source.turn']) ? meta['source.turn'] : null,
      time: stamp(meta['source.time']),
    },
  }
}

function markdown(block) {
  const metadata = {
    id: block.id, title: block.title, kind: block.kind, retain: block.retain, status: block.status,
    createdAt: block.createdAt, updatedAt: block.updatedAt, 'source.sessionId': block.source?.sessionId,
    'source.turn': block.source?.turn, 'source.time': block.source?.time,
  }
  return '---\n' + Object.entries(metadata).map(([key, value]) => key + ': ' + JSON.stringify(value ?? null)).join('\n')
    + '\n---\n' + block.body
}

export function validateLibraryBlock(block) {
  if (Buffer.byteLength(markdown(block)) > LIMIT) throw new Error('文件超过 32 MiB')
}

const placementFolder = (block) => block.status === 'trashed' ? '' : block.folderId || ''

function signature(block) {
  return hash(JSON.stringify([block.title, block.body, block.kind, block.retain, block.status, placementFolder(block)]))
}

function targetName(block) {
  let stem = block.title.replace(/[<>:"/\\|?*\u0000-\u001f]/g, '_').slice(0, 80).replace(/[. ]+$/, '') || '未命名'
  if (DEVICES.test(stem) || stem.startsWith('.')) stem = '_' + stem
  const short = block.id.slice(-10).replace(/^\.+$/, 'memory')
  return stem + '__' + short + '.md'
}

function targetPath(root, dir, name, previous) {
  const stem = name.slice(0, -3)
  for (let offset = 1; ; offset++) {
    const file = offset === 1 ? name : stem + '-' + offset + '.md'
    const value = dir ? dir + '/' + file : file
    if (value === previous || !onDisk(safePath(root, value))) return value
  }
}

function reportError(errors, name, error) {
  if (errors.length < 100) errors.push(name + ' · ' + (error?.message ?? error))
}

function scanFolders(root, index, options, errors) {
  const dirs = new Map()
  const blocked = new Set()
  const names = new Map()
  let uncertain = false

  function inspect(relative, depth) {
    const name = basename(relative)
    try {
      const markerPath = safePath(root, relative + '/' + FOLDER_MARK)
      const marker = onDisk(markerPath) ? readDocument(markerPath) : null
      if (depth && !marker) return
      const parsed = marker ? JSON.parse(marker.text) : null
      const pendingFolder = Object.entries(index.folders).find(([, folder]) => folder.pending && folder.path === relative)
      const id = marker ? parsed.id : pendingFolder?.[0] ?? options.newId()
      // A nested directory is managed only if its identity was already in this library.
      if (depth && !own(index.folders, id)) return
      validateFolderName(name)
      if (!validId(id) || id === CANVAS) throw new Error('文件夹标记 id 无效')
      const sameName = names.get(folderKey(name))
      if (dirs.has(id) || sameName) {
        blocked.add(id)
        if (sameName) blocked.add(sameName)
        throw new Error('文件夹 id 或名称重复')
      }
      names.set(folderKey(name), id)
      const path = safePath(root, relative)
      dirs.set(id, { id, name, relative, marker, parsed, mtime: onDisk(path).ctimeMs })
      for (const entry of readdirSync(path, { withFileTypes: true })) {
        if (entry.isDirectory()) inspect(relative + '/' + entry.name, depth + 1)
      }
    } catch (error) {
      uncertain = true
      for (const [id, record] of Object.entries(index.folders)) {
        if ((record.path ?? record.name) === relative) blocked.add(id)
      }
      reportError(errors, relative, error)
    }
  }

  for (const entry of readdirSync(root, { withFileTypes: true })) {
    const name = entry.name
    if (ROOT_DOCS.has(name) || name === CANVAS_DIR || name === LEGACY_INBOX || name === TRASH || /^\.mw-(?:write|probe)-/.test(name)) continue
    if (entry.isDirectory()) inspect(name, 0)
    else if (!entry.isFile() || !/\.md$/i.test(name)) reportError(errors, name, '已忽略未知文件或链接')
  }
  for (const id of blocked) dirs.delete(id)
  return { dirs, blocked, uncertain }
}

function renameFolder(root, dirs, dir, next) {
  const oldPath = dir.relative
  const parent = oldPath.lastIndexOf('/') + 1
  const nextPath = oldPath.slice(0, parent) + next
  const from = safePath(root, oldPath)
  const to = safePath(root, nextPath)
  const current = onDisk(to)
  if (current && realpathSync(to) !== realpathSync(from)) throw new Error('目标目录已存在')
  const marker = readDocument(safePath(root, oldPath + '/' + FOLDER_MARK))
  if (marker.hash !== dir.marker.hash) throw new Error('目录身份在扫描后发生变化')
  requireCanvasDirectory(root)
  renameSync(from, to)
  for (const entry of dirs.values()) {
    if (entry.relative === oldPath || entry.relative.startsWith(oldPath + '/')) {
      entry.relative = nextPath + entry.relative.slice(oldPath.length)
    }
  }
  dir.name = next
}

function folderPhase(root, state, index, options, errors) {
  const { dirs, blocked, uncertain } = scanFolders(root, index, options, errors)
  requireCanvasDirectory(root)
  const folders = new Map(state.folders.map((folder) => [folder.id, folder]))
  let changed = false
  for (const [id, previous] of Object.entries(index.folders)) {
    if (uncertain || dirs.has(id) || blocked.has(id)) continue
    if (folders.delete(id)) { options.removeFolder(id); changed = true }
    delete index.folders[id]
  }
  const byFolderName = new Map([...folders.values()].map((entry) => [folderKey(entry.name), entry]))
  for (const [id, dir] of [...dirs]) {
    const previous = own(index.folders, id)
    if (previous?.retired) continue
    const folder = folders.get(id)
    if (!folder) {
      if (previous) { previous.retired = true; continue }
      const existing = byFolderName.get(folderKey(dir.name))
      if (existing) {
        if (!dir.marker && !own(index.folders, existing.id) && !dirs.has(existing.id)) {
          dirs.delete(id)
          dir.id = existing.id
          dirs.set(existing.id, dir)
          if (existing.name !== dir.name) {
            existing.name = dir.name
            changed = true
          }
          index.folders[existing.id] = { name: dir.name, path: dir.relative, pending: true }
          continue
        }
        blocked.add(id)
        reportError(errors, dir.name, '名称与画布现有文件夹重名')
        continue
      }
      const entry = { id, name: dir.name, description: '', order: options.nextFolderOrder(), createdAt: Date.now() }
      state.folders.push(entry)
      folders.set(id, entry)
      byFolderName.set(folderKey(dir.name), entry)
      index.folders[id] = { name: dir.name, path: dir.relative, pending: true }
      changed = true
    } else if (folder.name !== dir.name && (!previous || dir.name !== previous.name)) {
      const conflict = previous && folder.name !== previous.name
      const time = folder.updatedAt
      if (!conflict || !Number.isFinite(time) || !Number.isFinite(dir.mtime) || dir.mtime >= time) {
        if ([...folders.values()].some((entry) => entry.id !== id && folderKey(entry.name) === folderKey(dir.name))) {
          blocked.add(id)
          reportError(errors, dir.name, '改名与画布文件夹重名')
          continue
        }
        folder.name = dir.name
        changed = true
      }
      if (conflict) reportError(errors, dir.name, '文件夹名称冲突，已按时间处理')
    }
  }
  if (changed) options.checkpoint()
  for (const [id, folder] of folders) {
    if (blocked.has(id)) continue
    let dir = dirs.get(id)
    if (uncertain && !dir && own(index.folders, id)) {
      blocked.add(id)
      continue
    }
    try {
      const name = validateFolderName(folder.name)
      if (!dir) {
        mkdirSync(safePath(root, name))
        dir = { id, name, relative: name, marker: null }
        dirs.set(id, dir)
        index.folders[id] = { name, path: dir.relative, pending: true }
      }
      if (dir.name !== name) renameFolder(root, dirs, dir, name)
      if (!dir.marker || dir.parsed.name !== name) {
        const markerPath = safePath(root, dir.relative + '/' + FOLDER_MARK)
        dir.marker = { hash: writeJson(markerPath, { id, name }, dir.marker?.hash) }
        dir.parsed = { id, name }
      }
      index.folders[id] = { name, path: dir.relative }
    } catch (error) {
      propagateCanvasPause(error)
      blocked.add(id)
      reportError(errors, folder.name, error)
    }
  }
  for (const [id, dir] of dirs) if (blocked.has(id)) {
    dirs.delete(id)
    blocked.add(dir.relative)
  }
  return { dirs, blocked, changed, uncertain }
}

function scanBlocks(root, dirs, index, options, errors) {
  const files = new Map()
  const blocked = new Set()
  const pending = new Map(Object.entries(index.blocks).filter(([, record]) => record.pending)
    .map(([id, record]) => [record.path, id]))
  let unreadable = false
  const places = [{ relative: '', id: CANVAS }, { relative: CANVAS_DIR, id: CANVAS }, { relative: TRASH, id: '' }]
  if (index.legacyInbox && onDisk(safePath(root, LEGACY_INBOX))?.isDirectory()) places.push({ relative: LEGACY_INBOX, id: '' })
  places.push(...dirs.values())
  const managedDirs = new Set([...dirs.values()].map(({ relative }) => relative))
  for (const place of places) {
    const directory = place.relative ? safePath(root, place.relative) : root
    for (const entry of readdirSync(directory, { withFileTypes: true })) {
      if ((!place.relative && ROOT_DOCS.has(entry.name)) || (place.relative && entry.name === FOLDER_MARK)
        || /^\.mw-(?:write|probe)-/.test(entry.name)) continue
      if (!place.relative && entry.isDirectory()) continue
      const relative = place.relative ? place.relative + '/' + entry.name : entry.name
      if (managedDirs.has(relative)) continue
      if (!entry.isFile() || !/\.md$/i.test(entry.name)) {
        if (place.relative) reportError(errors, relative, '已忽略未知文件或子目录')
        if (!entry.isFile() && /\.md$/i.test(entry.name)) blocked.add(relative)
        continue
      }
      try {
        const read = readDocument(safePath(root, relative))
        const doc = parseMarkdown(read.text, entry.name)
        const id = doc.id ?? pending.get(relative) ?? options.newId()
        if (files.has(id)) {
          blocked.add(id)
          throw new Error('记忆块 id 重复，两个文件均保留')
        }
        files.set(id, {
          ...doc, id, hash: read.hash, mtime: read.mtime, ctime: read.ctime, path: relative,
          folderId: place.id, status: place.relative === TRASH ? 'trashed' : 'active', needsId: !doc.id,
          needsCanvas: place.relative === '' || place.relative === LEGACY_INBOX,
        })
      } catch (error) {
        blocked.add(relative)
        unreadable = true
        reportError(errors, relative, error)
      }
    }
  }
  return { files, blocked, unreadable }
}

function takeDisk(block, row) {
  const next = {
    ...block, id: row.id, title: row.title, body: row.body, kind: row.kind, retain: row.retain,
    status: row.status, folderId: row.status === 'trashed' ? 'trash' : row.folderId || CANVAS,
    createdAt: block?.createdAt ?? row.createdAt ?? Math.round(row.mtime),
    updatedAt: Math.round(Math.max(row.mtime, row.updatedAt ?? 0)), version: (block?.version ?? 0) + 1,
    source: block ? block.source : row.source,
  }
  if (next.folderId !== block?.folderId) {
    delete next.folderGroup
    if (row.status === 'trashed') next.restoreFolderId = block?.folderId || CANVAS
    else delete next.restoreFolderId
  }
  if (block?.body !== row.body) {
    next.summary = ''
    next.summaries = {}
    delete next.summaryError
    delete next.summarySource
  }
  return next
}

function samePlacement(block, row) {
  return block.status === row.status && placementFolder(block) === row.folderId
}

function diskEditTime(row, previous) {
  const moved = row.folderId !== previous.folderId || row.status !== previous.status
  return Math.round(Math.max(row.mtime, row.updatedAt ?? 0, moved ? row.ctime : 0))
}

function stateWins(block, row, previous, messages) {
  const local = signature(block) !== previous.sig
  const remote = row.hash !== previous.hash || row.status !== previous.status || row.folderId !== previous.folderId
  if (!remote) return local
  if (!local || signature(block) === signature(row)) return false
  const diskAt = diskEditTime(row, previous)
  const newestLocal = Number.isFinite(block.updatedAt) && Number.isFinite(diskAt) && block.updatedAt > diskAt
  reportError(messages, row.path, newestLocal ? '冲突：保留较新的工作台编辑。' :
    block.updatedAt === diskAt || !Number.isFinite(block.updatedAt) || !Number.isFinite(diskAt)
      ? '冲突：时间相同或无法判断，采用磁盘版本。' : '冲突：采用较新的磁盘编辑。')
  return newestLocal
}

function recordBlock(index, block, row) {
  index.blocks[block.id] = {
    path: row.path, hash: row.hash, sig: signature(block), folderId: placementFolder(block),
    status: block.status, title: block.title,
  }
}

export function assertLibraryBlockRevision(root, index, id) {
  const record = index?.blocks && own(index.blocks, id)
  if (!record) return
  try {
    verifyLibrary(root, index)
    requireCanvasDirectory(root)
    if (record.move || readDocument(safePath(root, record.path)).hash !== record.hash) throw new Error()
  } catch {
    throw new Error('BLOCK_DISK_CHANGED')
  }
}

function propagateCanvasPause(error) {
  if (error?.code === 'CANVAS_FOLDER_MISSING' || error?.code === 'CANVAS_FOLDER_INVALID') throw error
}

function deleteRevision(root, row) {
  const file = safePath(root, row.path)
  if (readDocument(file).hash !== row.hash) throw new Error('文件已变化，将在下次扫描重新核对')
  requireCanvasDirectory(root)
  unlinkSync(file)
}

function moveRevision(root, row, path, onReserve) {
  const from = safePath(root, row.path)
  const to = safePath(root, path)
  if (readDocument(from).hash !== row.hash) throw new Error('移动前文件已变化')
  requireCanvasDirectory(root)
  const renamed = publishNew(from, to, (reservation) => {
    onReserve?.(reservation)
    requireCanvasDirectory(root)
  })
  try {
    if (!renamed) deleteRevision(root, row)
  } catch (error) {
    propagateCanvasPause(error)
    // Only remove the link we just published if it still names the scanned bytes.
    if (readDocument(to).hash === row.hash) unlinkSync(to)
    throw error
  }
  row.path = path
}

function recoverBlockMoves(root, live, index, errors, checkpoint) {
  const blocked = new Set()
  for (const [id, record] of Object.entries(index.blocks)) {
    const move = record.move
    if (!move) continue
    try {
      if (!live.has(id)) throw new Error()
      const from = safePath(root, move.from)
      const to = safePath(root, move.to)
      const source = onDisk(from)
      let target = onDisk(to)
      const marked = move.reservation
      if (source && target?.isFile() && target.size === 0 && marked &&
          target.ino === marked.ino && target.dev === marked.dev && target.ctimeMs === marked.ctimeMs &&
          readDocument(from).hash === move.afterHash) {
        requireCanvasDirectory(root)
        unlinkSync(to)
        target = null
      }
      if (source && !target && readDocument(from).hash === move.beforeHash && move.beforeHash !== move.afterHash) continue
      if (target && readDocument(to).hash !== move.afterHash) throw new Error()
      if (source) {
        if (readDocument(from).hash !== move.afterHash) throw new Error()
        if (target) {
          if (source.dev !== target.dev || source.ino !== target.ino) throw new Error()
          deleteRevision(root, { path: move.from, hash: move.afterHash })
        } else moveRevision(root, { path: move.from, hash: move.afterHash }, move.to, (reservation) => {
          move.reservation = reservation
          checkpoint()
        })
      } else if (!target) throw new Error()
      index.blocks[id] = move.result
    } catch (error) {
      propagateCanvasPause(error)
      blocked.add(id)
      reportError(errors, move.from + ' → ' + move.to, '移动未完成，保留两侧文件。请核对文件后重扫。')
    }
  }
  return blocked
}

function pushBlock(root, block, row, previous, dirs, index, checkpoint) {
  const dir = block.status === 'trashed' ? TRASH : block.folderId && dirs.has(block.folderId) ? dirs.get(block.folderId).relative : block.folderId === CANVAS || !block.folderId ? CANVAS_DIR : null
  if (!dir) throw new Error('目标文件夹尚未同步')
  if (!validId(block.id)) throw new Error('记忆块 id 无效')
  const keepName = row && previous?.title === block.title
  const path = row && !row.needsCanvas && samePlacement(block, row) && keepName ? row.path :
    targetPath(root, dir, keepName ? basename(row.path) : targetName(block), row?.path)
  const text = markdown(block)
  if (row && path !== row.path) {
    const afterHash = hash(text)
    const result = { path, hash: afterHash, sig: signature(block), folderId: placementFolder(block), status: block.status, title: block.title }
    index.blocks[block.id] = { ...own(index.blocks, block.id), path: row.path, hash: row.hash,
      move: { from: row.path, to: path, beforeHash: row.hash, afterHash, result } }
    checkpoint()
    if (row.hash !== afterHash) row.hash = writeDocument(safePath(root, row.path), text, row.hash)
    moveRevision(root, row, path, (reservation) => {
      index.blocks[block.id].move.reservation = reservation
      checkpoint()
    })
    index.blocks[block.id] = result
    return
  }
  const updated = writeDocument(safePath(root, path), text, row?.hash)
  recordBlock(index, block, { path, hash: updated })
}

function cleanRetiredFolders(root, dirs, index, errors) {
  for (const [id, previous] of Object.entries(index.folders)) {
    if (!previous.retired) continue
    const dir = dirs.get(id)
    if (!dir) continue
    try {
      const path = safePath(root, dir.relative)
      if (readdirSync(path).some((entry) => entry !== FOLDER_MARK)) {
        reportError(errors, dir.name, '目录内还有未知或未同步的内容，已保留该目录')
        continue
      }
      const marker = safePath(root, dir.relative + '/' + FOLDER_MARK)
      if (readDocument(marker).hash !== dir.marker?.hash) throw new Error('删除前文件夹身份有变化')
      requireCanvasDirectory(root)
      unlinkSync(marker)
      try {
        requireCanvasDirectory(root)
        rmdirSync(path)
      } catch (error) {
        if (!onDisk(marker) && onDisk(path)?.isDirectory()) writeJson(marker, { id, name: dir.name })
        throw error
      }
      delete index.folders[id]
    } catch (error) {
      propagateCanvasPause(error)
      reportError(errors, dir.name, error)
    }
  }
}

function mergeResultPublished(root, id, tombstones, blocks, index) {
  const visited = new Set()
  while (Object.hasOwn(tombstones, id)) {
    if (visited.has(id)) return false
    visited.add(id)
    id = tombstones[id]
    if (id === '@explicit-merge-output-purge') return true
  }
  const block = blocks.get(id)
  if (!block) return false
  const record = own(index.blocks, id)
  if (!record || record.sig !== signature(block)) return false
  try {
    return readDocument(safePath(root, record.path)).hash === record.hash
  } catch {
    return false
  }
}

export function syncLibrary(root, state, index, options) {
  verifyLibrary(root, index)
  prepareCanvasLibrary(root, index, options.checkpoint)
  const errors = []
  const notices = []
  try { updateCanvasFormat(root, index) } catch (error) { reportError(errors, 'FORMAT.md', error) }
  for (const name of [TRASH]) {
    const path = safePath(root, name)
    const info = onDisk(path)
    if (!info) mkdirSync(path)
    else if (!info.isDirectory()) throw new Error('保留目录被其他文件占用：' + name)
  }
  const live = new Set(state.blocks.map(({ id }) => id))
  const blockedMoves = recoverBlockMoves(root, live, index, errors, options.checkpoint)
  const { dirs, blocked: blockedDirs, changed: foldersChanged, uncertain } = folderPhase(root, state, index, options, errors)
  const { files, blocked, unreadable } = scanBlocks(root, dirs, index, options, errors)
  requireCanvasDirectory(root)
  dirs.set(CANVAS, { relative: CANVAS_DIR })
  const byId = new Map(state.blocks.map((block, offset) => [block.id, { block, offset }]))
  const deleted = []
  const pushes = []
  const unlink = []
  let changed = foldersChanged
  for (const [id, previous] of Object.entries(index.blocks)) {
    const slash = previous.path.lastIndexOf('/')
    const parentDir = slash > 0 ? previous.path.slice(0, slash) : ''
    if (uncertain || blockedMoves.has(id) || files.has(id) || blocked.has(previous.path) || blocked.has(id) || unreadable
      || blockedDirs.has(previous.folderId) || blockedDirs.has(previous.path.split('/')[0]) || (parentDir && blockedDirs.has(parentDir))) continue
    if (byId.has(id)) {
      if (signature(byId.get(id).block) !== previous.sig) reportError(notices, previous.path, '文件消失且工作台有编辑，按磁盘删除处理。')
      deleted.push(id)
      byId.delete(id)
    }
    delete index.blocks[id]
  }
  for (const [id, row] of files) {
    if (blocked.has(id) || blockedMoves.has(id)) continue
    const previous = own(index.blocks, id)
    const local = byId.get(id)
    const tombstoned = Object.hasOwn(state.tombstones, id)
    const permit = previous?.deleteIntent
    if (tombstoned || (!local && previous && !previous.pending)) {
      if (permit && permit.hash === row.hash && permit.path === row.path && permit.version > 0 &&
          (tombstoned ? permit.mergedInto === state.tombstones[id] : permit.mergedInto == null)) {
        unlink.push(row)
      } else {
        reportError(errors, row.path, state.tombstones[id] === '@canvas-rebuilt'
          ? '画布已重建，已保留旧文件。' : '缺少匹配的删除凭据，已保留文件。')
      }
      continue
    }
    if (local && previous && stateWins(local.block, row, previous, notices)) {
      pushes.push({ block: local.block, row, previous })
      continue
    }
    let next = local && signature(local.block) === signature(row) ? local.block : takeDisk(local?.block, row)
    const migrationMove = previous?.canvasMigration && local?.block.folderId === CANVAS &&
      row.status === 'active' && row.folderId !== CANVAS
    if (migrationMove && next.folderId !== CANVAS) next = { ...next, folderId: CANVAS }
    if (!local) {
      state.blocks.push(next)
      changed = true
    } else if (local.block !== next) {
      state.blocks[local.offset] = next
      local.block = next
      changed = true
    }
    if (row.needsMetadata || row.declaredStatus !== row.status || row.needsCanvas || migrationMove) {
      if (!previous || row.needsId) {
        recordBlock(index, next, row)
        if (row.needsId) index.blocks[id].pending = true
        if (migrationMove) index.blocks[id].canvasMigration = true
      }
      pushes.push({ block: next, row, previous: { title: next.title } })
    } else recordBlock(index, next, row)
  }
  if (deleted.length) {
    requireCanvasDirectory(root)
    options.removeBlocks(deleted)
    changed = true
  }
  const folderIds = new Set(state.folders.map(({ id }) => id))
  for (const [id, { block, offset }] of byId) {
    if (files.has(id) || own(index.blocks, id) || Object.hasOwn(state.tombstones, id)) continue
    if (block.status !== 'trashed' && block.folderId !== CANVAS && !folderIds.has(block.folderId)) {
      const next = { ...block, folderId: CANVAS, updatedAt: Date.now() }
      // Removing a tracked block may already have compacted the array.
      const at = deleted.length ? state.blocks.indexOf(block) : offset
      if (at >= 0) state.blocks[at] = next
      pushes.push({ block: next })
      changed = true
    } else pushes.push({ block })
  }
  // Record imported identities and applied deletes before any managed Markdown is replaced or removed.
  requireCanvasDirectory(root)
  if (changed || unlink.length || pushes.length) options.checkpoint()
  requireCanvasDirectory(root)
  for (const { block, row, previous } of pushes) {
    requireCanvasDirectory(root)
    try { pushBlock(root, block, row, previous, dirs, index, options.checkpoint) }
    catch (error) {
      propagateCanvasPause(error)
      reportError(errors, row?.path ?? block.title, error)
    }
  }
  requireCanvasDirectory(root)
  const blocks = new Map(state.blocks.map((block) => [block.id, block]))
  for (const row of unlink) {
    try {
      if (Object.hasOwn(state.tombstones, row.id) &&
          !mergeResultPublished(root, row.id, state.tombstones, blocks, index)) {
        reportError(errors, row.path, '合并产物尚未写入，已保留源文件等待重试')
        continue
      }
      deleteRevision(root, row)
      delete index.blocks[row.id]
    } catch (error) {
      propagateCanvasPause(error)
      reportError(errors, row.path, error)
    }
  }
  cleanRetiredFolders(root, dirs, index, errors)
  if (index.legacyInbox) {
    const inbox = safePath(root, LEGACY_INBOX)
    if (!onDisk(inbox) || !readdirSync(inbox).some((name) => /\.md$/i.test(name))) index.legacyInbox = false
  }
  return { at: Date.now(), errors, notices, changed }
}

export function watchLibrary(root, scan, changeMode) {
  let watcher
  let poll
  let pending
  let closed = false
  const enqueue = () => {
    clearTimeout(pending)
    pending = setTimeout(scan, 500)
    pending.unref()
  }
  const fallback = () => {
    if (closed || poll) return
    watcher?.close()
    changeMode('poll')
    poll = setInterval(scan, 2000)
    poll.unref()
  }
  try {
    watcher = watch(root, { recursive: true, persistent: false }, enqueue)
    watcher.on('error', fallback)
    changeMode('watch')
  } catch {
    fallback()
  }
  return () => {
    closed = true
    clearTimeout(pending)
    clearInterval(poll)
    watcher?.close()
  }
}
