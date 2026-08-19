import { useState, useEffect } from 'react'
import { useNavigate } from 'react-router-dom'
import {
  Sparkles,
  LayoutGrid,
  Code2,
  History as HistoryIcon,
  Bookmark,
  Settings as SettingsIcon,
  CheckCircle2,
  ArrowUp,
  Loader2,
  AlertCircle,
  Zap,
  Layers,
  FileCode
} from 'lucide-react'
import { analyzeCodeWithGroq, askFollowUpWithGroq } from '../api/groqService'

const sidebarItems = [
  { label: 'Dashboard', icon: LayoutGrid, path: '/dashboard' },
  { label: 'Code Explainer', icon: Code2, path: '/code-explainer', active: true },
  { label: 'History', icon: HistoryIcon, path: '/history' },
  { label: 'Saved', icon: Bookmark, path: '/saved' },
  { label: 'Settings', icon: SettingsIcon, path: '/settings' }
]

const TEMPLATES = {
  'main.py': {
    language: 'python',
    code: import asyncio
import logging

async def process_stream(data_source: str):
    logging.info(fConnecting to {data_source}...)
    async with session.get(data_source) as response:
        if response.status == 200:
            while True:
                chunk = await response.content.read(1024)
                if not chunk:
                    break
                await transform_logic(chunk)
                await asyncio.sleep(0.1)
  },
  'config.yaml': {
    language: 'yaml',
    code: pipeline:
  name: stream-ingestion
  chunk_size: 1024
  rate_limit_sec: 0.1
retry:
  max_attempts: 3
  },
  'authService.js': {
    language: 'javascript',
    code: import jwt from 'jsonwebtoken'
import bcrypt from 'bcrypt'

export async function authenticateUser(email, password, userDb) {
  const user = await userDb.findOne({ email })
  if (!user) throw new Error('User not found')

  const isValid = await bcrypt.compare(password, user.passwordHash)
  if (!isValid) throw new Error('Invalid credentials')

  const token = jwt.sign({ id: user._id, role: user.role }, process.env.JWT_SECRET, {
    expiresIn: '2h'
  })

  return { token, user: { id: user._id, email: user.email } }
}
  }
}

const RIGHT_TABS = ['Summary', 'Deep Dive', 'Optimization']

export default function CodeExplainer() {
  const navigate = useNavigate()
  const [selectedTab, setSelectedTab] = useState('main.py')
  const [codeContent, setCodeContent] = useState(TEMPLATES['main.py'].code)
  const [language, setLanguage] = useState('python')
  const [rightTab, setRightTab] = useState('Summary')
  
  const [loading, setLoading] = useState(false)
  const [error, setError] = useState(null)
  const [analysisData, setAnalysisData] = useState(null)
  
  const [question, setQuestion] = useState('')
  const [chatHistory, setChatHistory] = useState([])
  const [askingFollowUp, setAskingFollowUp] = useState(false)

  const handleTabSelect = (tabKey) => {
    setSelectedTab(tabKey)
    if (TEMPLATES[tabKey]) {
      setCodeContent(TEMPLATES[tabKey].code)
      setLanguage(TEMPLATES[tabKey].language)
    }
  }

  const handleAnalyze = async () => {
    if (!codeContent.trim()) return
    setLoading(true)
    setError(null)

    try {
      const result = await analyzeCodeWithGroq(codeContent, language)
      setAnalysisData(result)
      setChatHistory([])
    } catch (err) {
      console.error(err)
      setError(err.message || 'Analysis failed. Check your API key in .env')
    } finally {
      setLoading(false)
    }
  }

  useEffect(() => {
    handleAnalyze()
  }, [])

  const handleQuestionSubmit = async (e) => {
    e.preventDefault()
    if (!question.trim() || askingFollowUp) return

    const userQ = question.trim()
    setQuestion('')
    setAskingFollowUp(true)

    const updatedHistory = [...chatHistory, { sender: 'user', text: userQ }]
    setChatHistory(updatedHistory)

    try {
      const answer = await askFollowUpWithGroq(codeContent, language, userQ, chatHistory)
      setChatHistory([...updatedHistory, { sender: 'ai', text: answer }])
    } catch (err) {
      console.error(err)
      setChatHistory([
        ...updatedHistory,
        { sender: 'ai', text: Sorry, could not get answer:  }
      ])
    } finally {
      setAskingFollowUp(false)
    }
  }

  const lines = codeContent.split('\n')

  return (
    <div className=flex h-screen w-full flex-col md:flex-row bg-slate-50 text-slate-900 overflow-hidden font-sans>
      <aside className=hidden md:flex w-16 shrink-0 flex-col items-center justify-between border-r border-slate-200 bg-white py-5>
        <div className=flex flex-col items-center gap-5>
          {sidebarItems.map(({ label, icon: Icon, path, active }) => (
            <button
              key={label}
              title={label}
              onClick={() => path && navigate(path)}
              className={ounded-lg p-2.5 transition-all }
            >
              <Icon size={19} />
            </button>
          ))}
        </div>
        <button
          title=Settings
          onClick={() => navigate('/settings')}
          className=text-slate-400 hover:text-slate-600 p-2 rounded-lg
        >
          <SettingsIcon size={19} />
        </button>
      </aside>

      <div className=flex flex-1 flex-col overflow-hidden>
        <header className=flex items-center gap-3 border-b border-slate-200 bg-white px-4 py-2.5 shrink-0>
          <div className=flex items-center gap-2 cursor-pointer onClick={() => navigate('/dashboard')}>
            <Sparkles size={20} className=text-cyan-500 />
            <span className=text-base font-bold text-slate-900>LogicLens AI</span>
          </div>

          <div className=ml-auto flex items-center gap-3>
            <select
              value={language}
              onChange={(e) => setLanguage(e.target.value)}
              className=bg-slate-50 border border-slate-200 rounded-lg px-2.5 py-1 text-xs outline-none
            >
              <option value=python>Python</option>
              <option value=javascript>JavaScript</option>
              <option value=typescript>TypeScript</option>
              <option value=yaml>YAML</option>
              <option value=java>Java</option>
              <option value=cpp>C++</option>
            </select>

            <button
              onClick={handleAnalyze}
              disabled={loading || !codeContent.trim()}
              className=flex items-center gap-2 rounded-lg bg-cyan-500 hover:bg-cyan-600 disabled:opacity-50 px-4 py-1.5 text-sm font-semibold text-white transition-all shadow-sm
            >
              {loading ? (
                <>
                  <Loader2 size={16} className=animate-spin />
                  Analyzing...
                </>
              ) : (
                <>
                  <Sparkles size={16} />
                  Analyze
                </>
              )}
            </button>
          </div>
        </header>

        {error && (
          <div className=bg-rose-50 border-b border-rose-200 px-6 py-2.5 flex items-center gap-2 text-xs text-rose-700>
            <AlertCircle size={15} className=text-rose-500 shrink-0 />
            <span>{error}</span>
          </div>
        )}

        <main className=flex flex-1 flex-col overflow-hidden lg:flex-row>
          <section className=flex flex-1 flex-col border-b border-slate-200 lg:w-1/2 lg:border-b-0 lg:border-r bg-white overflow-hidden>
            <div className=flex items-center justify-between border-b border-slate-200 bg-slate-50 px-2 shrink-0>
              <div className=flex>
                {Object.keys(TEMPLATES).map((tab) => (
                  <button
                    key={tab}
                    onClick={() => handleTabSelect(tab)}
                    className={order-r border-slate-200 px-4 py-2.5 text-xs font-medium }
                  >
                    {tab}
                  </button>
                ))}
              </div>
              <span className=text-[11px] text-slate-400 font-mono pr-2>Editable Code</span>
            </div>

            <div className=flex-1 overflow-auto bg-[#fafafa] flex font-mono text-[13px] leading-6>
              <div className=py-3 px-2 bg-slate-100 border-r border-slate-200 text-slate-400 select-none text-right min-w-[2.5rem]>
                {lines.map((_, idx) => (
                  <div key={idx}>{idx + 1}</div>
                ))}
              </div>
              <textarea
                value={codeContent}
                onChange={(e) => setCodeContent(e.target.value)}
                placeholder=Paste code here...
                spellCheck=false
                className=flex-1 p-3 bg-transparent text-slate-800 outline-none resize-none font-mono text-[13px] leading-6
              />
            </div>
          </section>

          <section className=flex flex-1 flex-col bg-white overflow-hidden lg:w-1/2>
            <div className=flex border-b border-slate-200 bg-slate-50 shrink-0 px-2>
              {RIGHT_TABS.map((tab) => (
                <button
                  key={tab}
                  onClick={() => setRightTab(tab)}
                  className={px-4 py-2.5 text-xs font-semibold }
                >
                  {tab}
                </button>
              ))}
            </div>

            <div className=flex-1 space-y-4 overflow-y-auto px-4 py-4 sm:px-6 bg-slate-50/30>
              {loading && (
                <div className=h-64 flex flex-col items-center justify-center text-slate-400 gap-3>
                  <Loader2 size={28} className=animate-spin text-cyan-500 />
                  <p className=text-xs font-medium>Groq AI is analyzing code...</p>
                </div>
              )}

              {!loading && !analysisData && (
                <div className=h-64 flex flex-col items-center justify-center text-slate-400 text-center p-6>
                  <FileCode size={36} className=text-slate-300 mb-2 />
                  <p className=text-sm font-medium text-slate-600>Ready for Analysis</p>
                  <p className=text-xs text-slate-400 mt-1>Click <strong>Analyze</strong> to run AI explanation.</p>
                </div>
              )}

              {!loading && analysisData && (
                <>
                  {rightTab === 'Summary' && (
                    <div className=space-y-4>
                      <div className=rounded-xl border border-slate-200 bg-white p-4 shadow-sm>
                        <div className=flex items-center gap-2 mb-2>
                          <Sparkles size={16} className=text-cyan-500 />
                          <h3 className=text-sm font-bold text-slate-900>Logic Summary</h3>
                        </div>
                        <p className=text-xs sm:text-sm leading-relaxed text-slate-600 whitespace-pre-line>
                          {analysisData.summary}
                        </p>
                      </div>

                      {analysisData.structuralFlow?.length > 0 && (
                        <div className=rounded-xl border border-slate-200 bg-white p-4 shadow-sm>
                          <h4 className=mb-3 text-[11px] font-bold tracking-wider text-slate-400 uppercase>
                            Structural Flow
                          </h4>
                          <ul className=space-y-2.5>
                            {analysisData.structuralFlow.map((item, idx) => (
                              <li key={idx} className=flex gap-3 items-start bg-slate-50 p-2.5 rounded-lg border border-slate-100>
                                <span className=mt-0.5 grid h-5 w-5 shrink-0 place-items-center rounded-full bg-cyan-500 text-white text-[11px] font-bold>
                                  {idx + 1}
                                </span>
                                <div>
                                  <p className=text-xs font-bold text-slate-900>{item.title}</p>
                                  <p className=mt-0.5 text-xs leading-relaxed text-slate-600>{item.body}</p>
                                </div>
                              </li>
                            ))}
                          </ul>
                        </div>
                      )}
                    </div>
                  )}

                  {rightTab === 'Deep Dive' && (
                    <div className=rounded-xl border border-slate-200 bg-white p-4 shadow-sm>
                      <div className=flex items-center gap-2 mb-3>
                        <Layers size={16} className=text-indigo-500 />
                        <h3 className=text-sm font-bold text-slate-900>Architectural Deep Dive</h3>
                      </div>
                      <p className=text-xs sm:text-sm leading-relaxed text-slate-700 whitespace-pre-line bg-slate-50 p-3.5 rounded-lg border border-slate-100>
                        {analysisData.deepDive}
                      </p>
                    </div>
                  )}

                  {rightTab === 'Optimization' && (
                    <div className=rounded-xl border border-slate-200 bg-white p-4 shadow-sm>
                      <div className=flex items-center gap-2 mb-3>
                        <Zap size={16} className=text-amber-500 />
                        <h3 className=text-sm font-bold text-slate-900>Complexity & Optimizations</h3>
                      </div>
                      <p className=text-xs sm:text-sm leading-relaxed text-slate-700 whitespace-pre-line bg-amber-50/40 p-3.5 rounded-lg border border-amber-100>
                        {analysisData.optimization}
                      </p>
                    </div>
                  )}
                </>
              )}

              {chatHistory.length > 0 && (
                <div className=mt-4 pt-3 border-t border-slate-200 space-y-2>
                  <h4 className=text-[11px] font-bold uppercase tracking-wider text-slate-400>
                    Follow-up Q&A
                  </h4>
                  {chatHistory.map((msg, i) => (
                    <div
                      key={i}
                      className={p-2.5 rounded-lg text-xs leading-relaxed }
                    >
                      <strong className=block text-[10px] uppercase text-slate-400 mb-0.5>
                        {msg.sender === 'user' ? 'You' : 'AI Assistant'}
                      </strong>
                      {msg.text}
                    </div>
                  ))}
                </div>
              )}
            </div>

            <form
              onSubmit={handleQuestionSubmit}
              className=flex items-center gap-2 border-t border-slate-200 bg-white p-3 shrink-0
            >
              <input
                value={question}
                onChange={(e) => setQuestion(e.target.value)}
                placeholder=Ask a follow-up question...
                className=flex-1 rounded-lg border border-slate-200 bg-slate-50 px-3 py-2 text-xs outline-none focus:border-cyan-400
              />
              <button
                type=submit
                disabled={!question.trim() || askingFollowUp}
                className=grid h-8 w-8 place-items-center rounded-full bg-cyan-500 text-white disabled:opacity-40
              >
                {askingFollowUp ? <Loader2 size={14} className=animate-spin /> : <ArrowUp size={14} />}
              </button>
            </form>
          </section>
        </main>
      </div>
    </div>
  )
}