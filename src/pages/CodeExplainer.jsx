import { useState } from 'react'
import { useNavigate } from 'react-router-dom'
import {
  Sparkles,
  LayoutGrid,
  Code2,
  History,
  Bookmark,
  Settings,
  Search,
  Bell,
  CheckCircle2,
  ArrowUp
} from 'lucide-react'

/* ---------------- Static content (swap for real API data later) ---------------- */
const sidebarItems = [
  { label: 'Dashboard', icon: LayoutGrid, path: '/dashboard' },
  { label: 'Code Explainer', icon: Code2, path: '/code-explainer', active: true },
  { label: 'History', icon: History, path: '/history' },
  { label: 'Saved', icon: Bookmark, path: '/saved' }
]

const CODE_TABS = ['main.py', 'config.yaml']

const MAIN_PY_LINES = [
  { n: 1, tokens: [['import', 'kw'], [' asyncio', 'txt']] },
  { n: 2, tokens: [['import', 'kw'], [' math', 'txt']] },
  { n: 3, tokens: [] },
  { n: 4, tokens: [['# Initialize async data processor', 'cm']] },
  { n: 5, tokens: [['async', 'kw'], [' ', 'txt'], ['def', 'kw'], [' ', 'txt'], ['process_stream', 'fn'], ['(data_source: ', 'txt'], ['str', 'type'], ['):', 'txt']] },
  { n: 6, tokens: [['    logging.info(f', 'txt'], ['"Connecting to {data_source}..."', 'str'], [')', 'txt']] },
  { n: 7, tokens: [] },
  { n: 8, tokens: [['    async', 'kw'], [' with session.get(data_source) ', 'txt'], ['as', 'kw'], [' response:', 'txt']] },
  { n: 9, tokens: [['        if', 'kw'], [' response.status == ', 'txt'], ['200', 'num'], [':', 'txt']] },
  { n: 10, tokens: [['            while', 'kw'], [' ', 'txt'], ['True', 'num'], [':', 'txt']] },
  { n: 11, tokens: [['                chunk = ', 'txt'], ['await', 'kw'], [' response.content.read(', 'txt'], ['1024', 'num'], [')', 'txt']] },
  { n: 12, tokens: [['                if', 'kw'], [' ', 'txt'], ['not', 'kw'], [' chunk:', 'txt']] },
  { n: 13, tokens: [['                    break', 'kw']] },
  { n: 14, tokens: [['                await', 'kw'], [' transform_logic(chunk)', 'txt']] },
  { n: 15, tokens: [['                await', 'kw'], [' asyncio.sleep(', 'txt'], ['0.1', 'num'], [')  ', 'txt'], ['# Rate limiting', 'cm']] },
  { n: 16, tokens: [['async', 'kw'], [' ', 'txt'], ['def', 'kw'], [' ', 'txt'], ['transform_logic', 'fn'], ['(raw_payload):', 'txt']] },
  { n: 17, tokens: [['    # Complex logic mapped to LogicLens Analysis', 'cm']] },
  { n: 18, tokens: [['    result = ', 'txt'], ['await', 'kw'], [' parse_json(raw_payload)', 'txt']] },
  { n: 19, tokens: [['    return', 'kw'], [' result.optimize()', 'txt']] }
]

const CONFIG_YAML_LINES = [
  { n: 1, tokens: [['pipeline:', 'fn']] },
  { n: 2, tokens: [['  name: ', 'txt'], ['stream-ingestion', 'str']] },
  { n: 3, tokens: [['  chunk_size: ', 'txt'], ['1024', 'num']] },
  { n: 4, tokens: [['  rate_limit_sec: ', 'txt'], ['0.1', 'num']] },
  { n: 5, tokens: [] },
  { n: 6, tokens: [['# Retry policy for transient failures', 'cm']] },
  { n: 7, tokens: [['retry:', 'fn']] },
  { n: 8, tokens: [['  max_attempts: ', 'txt'], ['3', 'num']] }
]

const TOKEN_STYLES = {
  kw: 'text-rose-600 font-medium',
  fn: 'text-amber-600',
  str: 'text-emerald-600',
  cm: 'text-slate-400 italic',
  num: 'text-violet-600',
  type: 'text-sky-600',
  txt: 'text-slate-700'
}

const STRUCTURAL_FLOW = [
  {
    title: 'Entry Point',
    body: 'The process_stream function initiates a persistent HTTP session.',
    code: 'process_stream'
  },
  {
    title: 'Chunked Ingestion',
    body: 'Data is read in 1KB segments to maintain memory efficiency during large transfers.'
  },
  {
    title: 'Transformation',
    body: 'Payloads are delegated to transform_logic for schema validation.',
    code: 'transform_logic'
  }
]

const RIGHT_TABS = ['Summary', 'Deep Dive', 'Optimization']

/* ---------------- Component ---------------- */
export default function CodeExplainer() {
  const navigate = useNavigate()
  const [fileTab, setFileTab] = useState(CODE_TABS[0])
  const [rightTab, setRightTab] = useState(RIGHT_TABS[0])
  const [question, setQuestion] = useState('')

  const activeLines = fileTab === 'main.py' ? MAIN_PY_LINES : CONFIG_YAML_LINES

  const renderTokens = (tokens) =>
    tokens.map(([text, kind], i) => (
      <span key={i} className={TOKEN_STYLES[kind] || TOKEN_STYLES.txt}>
        {text}
      </span>
    ))

  return (
    <div className="flex h-screen w-full flex-col md:flex-row bg-slate-50 text-slate-900">
      {/* Sidebar — matches Dashboard's nav rail */}
      <aside className="hidden md:flex w-16 shrink-0 flex-col items-center justify-between border-r border-slate-200 bg-white py-5">
        <div className="flex flex-col items-center gap-5">
          {sidebarItems.map(({ label, icon: Icon, path, active }) => (
            <button
              key={label}
              title={label}
              onClick={() => path && navigate(path)}
              className={`rounded-lg p-2 ${
                active ? 'bg-blue-50 text-blue-600' : 'text-slate-400 hover:text-slate-600'
              }`}
            >
              <Icon size={18} />
            </button>
          ))}
        </div>
        <button title="Settings" className="text-slate-400 hover:text-slate-600">
          <Settings size={18} />
        </button>
      </aside>

      <div className="flex flex-1 flex-col overflow-hidden">
        {/* Top nav */}
        <header className="flex items-center gap-3 border-b border-slate-200 bg-white px-4 py-2.5 md:px-6">
          <div className="flex items-center gap-2 shrink-0">
            <Sparkles size={18} className="text-blue-600" />
            <span className="text-[15px] font-semibold tracking-tight">Explainer</span>
          </div>

          <span className="hidden shrink-0 items-center gap-1 rounded-md bg-slate-100 px-2.5 py-1 text-xs text-slate-500 sm:flex">
            Project Alpha <span className="text-slate-300">/</span> main
          </span>

          <div className="ml-2 hidden flex-1 items-center gap-2 rounded-lg border border-slate-200 bg-slate-50 px-3 py-1.5 text-sm text-slate-400 md:flex md:max-w-sm">
            <Search size={15} />
            Search commands...
          </div>

          <div className="ml-auto flex items-center gap-3">
            <Bell size={18} className="text-slate-400" />
            <div className="hidden items-center gap-2 sm:flex">
              <div className="grid h-7 w-7 place-items-center rounded-full bg-slate-800 text-xs font-semibold text-white">
                A
              </div>
              <span className="text-sm text-slate-600">Alex Chen</span>
            </div>
            <button className="rounded-lg bg-blue-600 px-3.5 py-1.5 text-sm font-medium text-white hover:bg-blue-700">
              Analyze
            </button>
          </div>
        </header>

        {/* Main split */}
        <main className="flex flex-1 flex-col overflow-hidden lg:flex-row">
          {/* Code panel */}
          <section className="flex flex-1 flex-col overflow-hidden border-b border-slate-200 lg:w-1/2 lg:border-b-0 lg:border-r">
            <div className="flex border-b border-slate-200 bg-white">
              {CODE_TABS.map((tab) => (
                <button
                  key={tab}
                  onClick={() => setFileTab(tab)}
                  className={`border-r border-slate-200 px-4 py-2.5 text-sm ${
                    fileTab === tab
                      ? 'bg-slate-50 font-medium text-slate-900'
                      : 'text-slate-500 hover:bg-slate-50'
                  }`}
                >
                  {tab}
                </button>
              ))}
            </div>

            <div className="flex-1 overflow-auto bg-white px-4 py-3 font-mono text-[13px] leading-6">
              {activeLines.map((line) => (
                <div key={line.n} className="flex">
                  <span className="mr-4 w-5 shrink-0 select-none text-right text-slate-300">
                    {line.n}
                  </span>
                  <span className="whitespace-pre">{renderTokens(line.tokens)}</span>
                </div>
              ))}
            </div>

            <div className="flex flex-wrap items-center gap-x-4 gap-y-1 border-t border-slate-200 bg-white px-4 py-1.5 text-[11px] text-slate-400">
              <span>0 Errors</span>
              <span>2 Warnings</span>
              <span className="hidden sm:inline">UTF-8</span>
              <span className="hidden sm:inline">Python 3.11</span>
              <span className="ml-auto hidden md:inline">LogicLens: syncing...</span>
            </div>
          </section>

          {/* Analysis panel */}
          <section className="flex flex-1 flex-col overflow-hidden lg:w-1/2">
            <div className="flex border-b border-slate-200 bg-white">
              {RIGHT_TABS.map((tab) => (
                <button
                  key={tab}
                  onClick={() => setRightTab(tab)}
                  className={`border-b-2 px-4 py-2.5 text-sm ${
                    rightTab === tab
                      ? 'border-blue-600 font-medium text-slate-900'
                      : 'border-transparent text-slate-500 hover:text-slate-700'
                  }`}
                >
                  {tab}
                </button>
              ))}
            </div>

            <div className="flex-1 space-y-4 overflow-auto px-4 py-4 sm:px-6">
              {rightTab === 'Summary' ? (
                <>
                  <div className="rounded-xl border border-slate-200 bg-white p-4 sm:p-5">
                    <h3 className="mb-2 text-sm font-semibold text-slate-900">Logic Summary</h3>
                    <p className="text-sm leading-6 text-slate-600">
                      This script implements an asynchronous data ingestion pipeline
                      designed for high-throughput stream processing. It leverages{' '}
                      <code className="rounded bg-slate-100 px-1.5 py-0.5 text-[13px] text-slate-700">
                        asyncio
                      </code>{' '}
                      for non-blocking I/O operations.
                    </p>
                  </div>

                  <div className="rounded-xl border border-slate-200 bg-white p-4 sm:p-5">
                    <h4 className="mb-4 text-xs font-semibold tracking-wide text-slate-400">
                      STRUCTURAL FLOW
                    </h4>
                    <ul className="space-y-4">
                      {STRUCTURAL_FLOW.map((item) => (
                        <li key={item.title} className="flex gap-3">
                          <span className="mt-0.5 grid h-5 w-5 shrink-0 place-items-center rounded-full bg-blue-600 text-white">
                            <CheckCircle2 size={12} />
                          </span>
                          <div>
                            <p className="text-sm font-medium text-slate-900">{item.title}</p>
                            <p className="mt-0.5 text-sm leading-6 text-slate-500">
                              {item.code ? (
                                <>
                                  {item.body.split(item.code)[0]}
                                  <code className="rounded bg-slate-100 px-1.5 py-0.5 text-[13px] text-slate-700">
                                    {item.code}
                                  </code>
                                  {item.body.split(item.code)[1]}
                                </>
                              ) : (
                                item.body
                              )}
                            </p>
                          </div>
                        </li>
                      ))}
                    </ul>
                  </div>
                </>
              ) : (
                <div className="rounded-xl border border-slate-200 bg-white p-4 sm:p-5">
                  <p className="text-sm text-slate-500">
                    {rightTab} isn't wired up yet — this is a placeholder for the{' '}
                    {rightTab.toLowerCase()} view.
                  </p>
                </div>
              )}
            </div>

            <form
              onSubmit={(e) => {
                e.preventDefault()
                setQuestion('')
              }}
              className="flex items-center gap-2 border-t border-slate-200 bg-white p-3"
            >
              <input
                value={question}
                onChange={(e) => setQuestion(e.target.value)}
                placeholder="Ask a follow-up question..."
                className="flex-1 rounded-lg border border-slate-200 bg-slate-50 px-3.5 py-2 text-sm outline-none placeholder:text-slate-400 focus:border-blue-400"
              />
              <button
                type="submit"
                className="grid h-9 w-9 shrink-0 place-items-center rounded-full bg-blue-600 text-white hover:bg-blue-700"
              >
                <ArrowUp size={16} />
              </button>
            </form>
          </section>
        </main>
      </div>
    </div>
  )
}