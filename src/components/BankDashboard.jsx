import { useState } from 'react'
import { Building2, ChevronLeft, MessageSquare, Send, CheckCircle, XCircle, Calendar, Mail, User, TrendingUp, AlertTriangle, FileText, Clock } from 'lucide-react'

const DEMO_APPLICANT = {
  name: '山田 太郎',
  company: 'TechStart株式会社',
  role: 'シニアエンジニア',
  score: 78,
  maxLoan: '4,200万円',
  rate: '0.72%',
  riskLevel: '低〜中',
  receivedAt: '2025年4月17日 14:32',
}

const AI_QA = [
  {
    q: '前職の実績はどの程度スコアに影響していますか？',
    a: '前職（大手IT企業）でのシニアマネージャーとしての5年間の実績が、信用スコアの約15点を押し上げています。業界平均の市場価値と比較しても上位20%に位置しており、スタートアップ転職後も高い再就職可能性が見込まれます。',
  },
  {
    q: '現在の収入が不安定なリスクはどう評価しましたか？',
    a: 'スタートアップ固有の収入変動リスクは「中程度」と評価しています。ただし、VCシリーズBまで調達済みの安定段階にある企業であり、業界成長率も年率20%超と高水準です。過去の貯蓄傾向（推定）も含め、ダウンサイドシナリオでのキャッシュフロー維持可能性は十分と判断しました。',
  },
  {
    q: 'クレジット履歴が提供されていませんが、問題ありますか？',
    a: '今回の申請ではクレジットカード決済履歴が未提供です。スコアへの影響は約3〜5点の範囲です。面談時に12ヶ月分の決済履歴を追加提出いただければ、精度が向上し、金利の微調整（最大0.05%程度の改善）が可能になる可能性があります。',
  },
]

function MessageBubble({ role, text, time }) {
  const isBank = role === 'bank'
  return (
    <div className={`flex ${isBank ? 'justify-end' : 'justify-start'} gap-3 mb-4`}>
      {!isBank && (
        <div className="w-8 h-8 rounded-full bg-blue-600 flex items-center justify-center text-white text-xs font-bold flex-shrink-0">
          AI
        </div>
      )}
      <div className={`max-w-sm rounded-2xl px-4 py-3 ${isBank ? 'bg-blue-700 text-white rounded-tr-sm' : 'bg-gray-100 text-gray-800 rounded-tl-sm'}`}>
        <p className="text-sm leading-relaxed">{text}</p>
        <p className={`text-xs mt-1 ${isBank ? 'text-blue-200' : 'text-gray-400'}`}>{time}</p>
      </div>
      {isBank && (
        <div className="w-8 h-8 rounded-full bg-gray-300 flex items-center justify-center text-gray-700 text-xs font-bold flex-shrink-0">
          B
        </div>
      )}
    </div>
  )
}

export default function BankDashboard({ scoreData, formData, onBack }) {
  const data = scoreData || DEMO_APPLICANT
  const applicant = {
    name: data.name || DEMO_APPLICANT.name,
    company: data.company || DEMO_APPLICANT.company,
    role: data.role || DEMO_APPLICANT.role,
    score: data.score || DEMO_APPLICANT.score,
    maxLoan: data.maxLoan || DEMO_APPLICANT.maxLoan,
    rate: data.rate || DEMO_APPLICANT.rate,
    riskLevel: data.riskLevel || DEMO_APPLICANT.riskLevel,
  }

  const [messages, setMessages] = useState([
    { role: 'ai', text: `${applicant.name}様の審査レポートを受信しました。信用スコアは ${applicant.score}点（100点満点）です。融資推奨: 金利${applicant.rate}、35年型、上限${applicant.maxLoan}。ご質問があればお気軽にどうぞ。`, time: '14:32' },
  ])
  const [input, setInput] = useState('')
  const [qaIndex, setQaIndex] = useState(0)
  const [decision, setDecision] = useState(null) // null | 'proceed' | 'reject'
  const [showMeeting, setShowMeeting] = useState(false)
  const [showReject, setShowReject] = useState(false)
  const [meetingDate, setMeetingDate] = useState('')
  const [meetingDone, setMeetingDone] = useState(false)
  const [rejectDone, setRejectDone] = useState(false)

  const sendMessage = () => {
    if (!input.trim()) return
    const now = new Date().toLocaleTimeString('ja-JP', { hour: '2-digit', minute: '2-digit' })
    setMessages(prev => [...prev, { role: 'bank', text: input, time: now }])
    setInput('')

    const qa = AI_QA[qaIndex % AI_QA.length]
    setTimeout(() => {
      setMessages(prev => [...prev, { role: 'ai', text: qa.a, time: now }])
      setQaIndex(i => i + 1)
    }, 800)
  }

  const handleQuickQuestion = (q) => {
    const now = new Date().toLocaleTimeString('ja-JP', { hour: '2-digit', minute: '2-digit' })
    setMessages(prev => [...prev, { role: 'bank', text: q.q, time: now }])
    setTimeout(() => {
      setMessages(prev => [...prev, { role: 'ai', text: q.a, time: now }])
    }, 800)
  }

  return (
    <div className="min-h-screen bg-gray-100">
      {/* Header */}
      <div className="bg-gray-900 text-white px-6 py-4 flex items-center justify-between">
        <div className="flex items-center gap-3">
          <button onClick={onBack} className="hover:bg-gray-700 rounded-lg p-2 transition-colors">
            <ChevronLeft size={20} />
          </button>
          <Building2 size={22} />
          <span className="font-bold">みらい銀行</span>
          <span className="hidden sm:inline text-gray-400 text-sm">— 与信審査 担当者ダッシュボード</span>
        </div>
        <div className="flex items-center gap-2 text-sm text-gray-400">
          <User size={16} />
          <span className="hidden sm:inline">担当: 鈴木 B</span>
          <span className="sm:hidden">鈴木 B</span>
        </div>
      </div>

      <div className="max-w-6xl mx-auto px-6 py-8 grid grid-cols-1 lg:grid-cols-3 gap-6">

        {/* Left: Applicant Summary */}
        <div className="lg:col-span-1 space-y-4">
          {/* Profile */}
          <div className="bg-white rounded-2xl shadow-sm p-6">
            <div className="flex items-center gap-3 mb-4">
              <div className="w-12 h-12 rounded-full bg-blue-100 flex items-center justify-center text-blue-700 font-bold text-lg">
                {applicant.name.charAt(0)}
              </div>
              <div>
                <div className="font-bold text-gray-900">{applicant.name} 様</div>
                <div className="text-xs text-gray-500">{applicant.company} · {applicant.role}</div>
              </div>
            </div>
            <div className="flex items-center gap-2 text-xs text-gray-400 mb-4">
              <Clock size={13} />
              受信: 2025年4月17日 14:32
            </div>
            <div className="grid grid-cols-2 gap-3">
              {[
                { label: '信用スコア', value: `${applicant.score}点`, color: applicant.score >= 75 ? 'text-green-600' : 'text-amber-500' },
                { label: 'リスク水準', value: applicant.riskLevel, color: 'text-blue-700' },
                { label: '借入上限', value: applicant.maxLoan, color: 'text-gray-800' },
                { label: '提案金利', value: applicant.rate, color: 'text-gray-800' },
              ].map(item => (
                <div key={item.label} className="bg-gray-50 rounded-xl p-3">
                  <div className="text-xs text-gray-400 mb-1">{item.label}</div>
                  <div className={`font-bold text-sm ${item.color}`}>{item.value}</div>
                </div>
              ))}
            </div>
          </div>

          {/* Key Insights */}
          <div className="bg-white rounded-2xl shadow-sm p-6">
            <h3 className="font-bold text-gray-900 text-sm mb-4 flex items-center gap-2">
              <TrendingUp size={16} className="text-blue-600" />
              AIサマリー
            </h3>
            <div className="space-y-3 text-xs">
              <div className="bg-green-50 border border-green-200 rounded-xl p-3">
                <p className="font-bold text-green-800 mb-1">✅ 推奨ポイント</p>
                <ul className="text-green-700 space-y-1">
                  <li>・ 前職大企業でSr.Manager実績あり</li>
                  <li>・ 所属企業はシリーズB調達済み</li>
                  <li>・ 業界成長率 +22%/年（外部データ）</li>
                </ul>
              </div>
              <div className="bg-amber-50 border border-amber-200 rounded-xl p-3">
                <p className="font-bold text-amber-800 mb-1">
                  <AlertTriangle size={12} className="inline mr-1" />
                  確認推奨
                </p>
                <ul className="text-amber-700 space-y-1">
                  <li>・ クレジット履歴 未提供</li>
                  <li>・ 現勤続年数: 1年未満</li>
                </ul>
              </div>
            </div>
          </div>

          {/* Quick Questions */}
          <div className="bg-white rounded-2xl shadow-sm p-6">
            <h3 className="font-bold text-gray-900 text-sm mb-3 flex items-center gap-2">
              <MessageSquare size={16} className="text-purple-600" />
              クイック質問
            </h3>
            <div className="space-y-2">
              {AI_QA.map((qa, i) => (
                <button
                  key={i}
                  onClick={() => handleQuickQuestion(qa)}
                  className="w-full text-left text-xs bg-gray-50 hover:bg-blue-50 border border-gray-200 hover:border-blue-300 rounded-xl p-3 transition-colors"
                >
                  {qa.q}
                </button>
              ))}
            </div>
          </div>
        </div>

        {/* Right: Chat + Decision */}
        <div className="lg:col-span-2 flex flex-col gap-4">
          {/* Chat with AI */}
          <div className="bg-white rounded-2xl shadow-sm flex flex-col" style={{ height: '420px' }}>
            <div className="px-6 py-4 border-b flex items-center gap-2">
              <div className="w-2 h-2 rounded-full bg-green-500 animate-pulse" />
              <span className="font-bold text-gray-900 text-sm">AI Scientist とのチャット</span>
              <span className="text-xs text-gray-400 ml-auto">分析済みデータを基に質疑応答</span>
            </div>
            <div className="flex-1 overflow-y-auto p-5">
              {messages.map((m, i) => (
                <MessageBubble key={i} role={m.role} text={m.text} time={m.time} />
              ))}
            </div>
            <div className="px-4 py-3 border-t flex gap-2">
              <input
                type="text"
                value={input}
                onChange={e => setInput(e.target.value)}
                onKeyDown={e => e.key === 'Enter' && sendMessage()}
                placeholder="AIに質問する..."
                className="flex-1 border border-gray-300 rounded-xl px-4 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-blue-500"
              />
              <button
                onClick={sendMessage}
                className="bg-blue-700 hover:bg-blue-800 text-white p-2 rounded-xl transition"
              >
                <Send size={18} />
              </button>
            </div>
          </div>

          {/* Decision Panel */}
          {!decision && (
            <div className="bg-white rounded-2xl shadow-sm p-6">
              <h3 className="font-bold text-gray-900 mb-2">面談への進行可否を判断する</h3>
              <p className="text-sm text-gray-500 mb-6">AIの分析レポートと担当者の確認を踏まえ、次のアクションを選択してください</p>
              <div className="flex gap-4">
                <button
                  onClick={() => { setDecision('proceed'); setShowMeeting(true) }}
                  className="flex-1 flex items-center justify-center gap-3 bg-green-600 hover:bg-green-700 text-white py-4 rounded-xl font-bold transition"
                >
                  <CheckCircle size={20} />
                  面談に進む
                </button>
                <button
                  onClick={() => { setDecision('reject'); setShowReject(true) }}
                  className="flex-1 flex items-center justify-center gap-3 bg-red-500 hover:bg-red-600 text-white py-4 rounded-xl font-bold transition"
                >
                  <XCircle size={20} />
                  お断りメールを送る
                </button>
              </div>
            </div>
          )}

          {/* Meeting Scheduler */}
          {showMeeting && !meetingDone && (
            <div className="bg-white rounded-2xl shadow-sm p-6 border-2 border-green-200">
              <h3 className="font-bold text-gray-900 mb-1 flex items-center gap-2">
                <Calendar size={18} className="text-green-600" />
                面談日程の調整
              </h3>
              <p className="text-sm text-gray-500 mb-5">選択した日程でシステムから申請者（{applicant.name}様）へ自動でメールが送信されます</p>
              <div className="space-y-4">
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1">希望面談日時</label>
                  <input
                    type="datetime-local"
                    value={meetingDate}
                    onChange={e => setMeetingDate(e.target.value)}
                    className="w-full border border-gray-300 rounded-xl px-4 py-3 text-sm focus:outline-none focus:ring-2 focus:ring-green-500"
                  />
                </div>
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1">面談形式</label>
                  <select className="w-full border border-gray-300 rounded-xl px-4 py-3 text-sm bg-white focus:outline-none focus:ring-2 focus:ring-green-500">
                    <option>対面（新宿支店）</option>
                    <option>ビデオ通話（Zoom）</option>
                    <option>電話</option>
                  </select>
                </div>
                <div className="bg-green-50 rounded-xl p-4 text-xs text-green-700">
                  <p className="font-bold mb-1">送信予定のメール内容（プレビュー）</p>
                  <p className="whitespace-pre-wrap">{`${applicant.name} 様

この度はみらい銀行AI審査をご利用いただきありがとうございます。
ご申請内容を拝見し、ぜひ詳しくお話しさせていただきたく、面談のご案内をお送りします。

【面談日時】${meetingDate ? new Date(meetingDate).toLocaleString('ja-JP') : '未選択'}
【担当者】みらい銀行 新宿支店 鈴木

ご都合が合わない場合はご連絡ください。

みらい銀行 住宅ローン部`}</p>
                </div>
                <button
                  onClick={() => setMeetingDone(true)}
                  className="w-full bg-green-600 hover:bg-green-700 text-white py-3 rounded-xl font-bold transition flex items-center justify-center gap-2"
                >
                  <Mail size={18} />
                  面談案内メールを送信する
                </button>
              </div>
            </div>
          )}

          {meetingDone && (
            <div className="bg-green-50 border border-green-200 rounded-2xl p-6 text-center">
              <CheckCircle size={40} className="text-green-500 mx-auto mb-3" />
              <h3 className="font-bold text-green-800 text-lg mb-1">面談案内メールを送信しました</h3>
              <p className="text-green-700 text-sm">{applicant.name}様に面談日程の案内メールを送付しました。<br />面談後に契約フローへ進むかを最終判断します。</p>
              <div className="mt-4 bg-white rounded-xl p-4 text-xs text-gray-500">
                <p className="font-bold text-gray-700 mb-1">📋 次のステップ（シナリオ7-8）</p>
                <p>面談にて定性情報を確認 → 契約go / no-go の最終判断 → 契約プロセス開始</p>
                <p className="mt-1 text-gray-400">※ 契約過程もEnd-to-EndでAI Scientistでカバーできる余地があります（エッセイより）</p>
              </div>
            </div>
          )}

          {/* Rejection flow */}
          {showReject && !rejectDone && (
            <div className="bg-white rounded-2xl shadow-sm p-6 border-2 border-red-200">
              <h3 className="font-bold text-gray-900 mb-1 flex items-center gap-2">
                <XCircle size={18} className="text-red-500" />
                お断りメールの送信
              </h3>
              <p className="text-sm text-gray-500 mb-5">自動でお断りメールを生成し、申請者へ送付します</p>
              <div className="bg-red-50 rounded-xl p-4 text-xs text-red-700 mb-5">
                <p className="font-bold mb-1">送信予定のメール内容（プレビュー）</p>
                <p className="whitespace-pre-wrap">{`${applicant.name} 様

この度はみらい銀行AI審査をご利用いただきありがとうございます。
審査の結果、誠に恐れ入りますが今回はご希望に沿いかねる結果となりました。

なお、今回の審査結果はご申請時点の情報をもとにしたものです。
勤続年数の増加や追加情報のご提供により、改めてご申請いただける場合がございます。

引き続きみらい銀行をよろしくお願い申し上げます。

みらい銀行 住宅ローン部`}</p>
              </div>
              <button
                onClick={() => setRejectDone(true)}
                className="w-full bg-red-500 hover:bg-red-600 text-white py-3 rounded-xl font-bold transition flex items-center justify-center gap-2"
              >
                <Mail size={18} />
                お断りメールを送信する
              </button>
            </div>
          )}

          {rejectDone && (
            <div className="bg-red-50 border border-red-200 rounded-2xl p-6 text-center">
              <XCircle size={40} className="text-red-400 mx-auto mb-3" />
              <h3 className="font-bold text-red-800 text-lg mb-1">お断りメールを送信しました</h3>
              <p className="text-red-700 text-sm">{applicant.name}様に自動でお断りメールを送付しました。<br />案件はクローズされました。</p>
            </div>
          )}
        </div>
      </div>
    </div>
  )
}
