import { Building2, TrendingUp, Shield, AlertTriangle, ChevronRight, Download, Users, RefreshCw } from 'lucide-react'

function ScoreGauge({ score }) {
  const pct = (score / 100) * 180
  const color = score >= 80 ? '#22c55e' : score >= 65 ? '#f59e0b' : '#ef4444'
  const label = score >= 80 ? '優良' : score >= 65 ? '良好' : '要検討'

  return (
    <div className="flex flex-col items-center">
      <svg viewBox="0 0 200 110" className="w-56">
        {/* Background arc */}
        <path d="M 20 100 A 80 80 0 0 1 180 100" fill="none" stroke="#e5e7eb" strokeWidth="16" strokeLinecap="round" />
        {/* Score arc */}
        <path
          d="M 20 100 A 80 80 0 0 1 180 100"
          fill="none"
          stroke={color}
          strokeWidth="16"
          strokeLinecap="round"
          strokeDasharray={`${(pct / 180) * 251} 251`}
          style={{ transition: 'stroke-dasharray 1.5s ease-out' }}
        />
        <text x="100" y="85" textAnchor="middle" fontSize="36" fontWeight="bold" fill="#111827">{score}</text>
        <text x="100" y="105" textAnchor="middle" fontSize="11" fill="#6b7280">/ 100点</text>
      </svg>
      <span className={`text-lg font-bold mt-1 ${score >= 80 ? 'text-green-600' : score >= 65 ? 'text-amber-500' : 'text-red-500'}`}>
        {label}
      </span>
    </div>
  )
}

function ScoreFactor({ label, value, positive, detail }) {
  return (
    <div className="flex items-start gap-3 py-3 border-b border-gray-100 last:border-0">
      <div className={`w-6 h-6 rounded-full flex items-center justify-center flex-shrink-0 mt-0.5 text-xs font-bold ${positive ? 'bg-green-100 text-green-700' : 'bg-red-100 text-red-700'}`}>
        {positive ? '+' : '−'}
      </div>
      <div className="flex-1">
        <div className="flex justify-between items-center">
          <span className="text-sm font-medium text-gray-800">{label}</span>
          <span className={`text-sm font-bold ${positive ? 'text-green-600' : 'text-red-500'}`}>{value}</span>
        </div>
        <p className="text-xs text-gray-500 mt-0.5">{detail}</p>
      </div>
    </div>
  )
}

export default function ResultsPage({ scoreData, formData, onBack, onBankView }) {
  if (!scoreData) return null
  const { score, maxLoan, rate, riskLevel, name, company, role, prevCompany, prevRole, prevTenure } = scoreData

  const hasPrevCareer = prevCompany && prevRole

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Header */}
      <div className="bg-blue-900 text-white px-6 py-4 flex items-center justify-between">
        <div className="flex items-center gap-3">
          <Building2 size={22} />
          <span className="font-bold">みらい銀行</span>
          <span className="text-blue-300 text-sm">— AI審査結果</span>
        </div>
        <button
          onClick={onBankView}
          className="flex items-center gap-2 bg-blue-700 hover:bg-blue-600 transition px-4 py-2 rounded-lg text-sm"
        >
          <Users size={16} />
          銀行員画面で確認
        </button>
      </div>

      <div className="max-w-3xl mx-auto px-6 py-10 space-y-6">
        {/* Score Card */}
        <div className="bg-white rounded-2xl shadow-sm p-8">
          <div className="text-center mb-6">
            <div className="inline-block bg-green-100 text-green-700 text-xs font-bold px-3 py-1 rounded-full mb-3">
              ✓ AI分析完了
            </div>
            <h1 className="text-2xl font-bold text-gray-900">信用スコアレポート</h1>
            <p className="text-gray-500 text-sm mt-1">{name} 様 / {company} · {role}</p>
          </div>

          <div className="flex flex-col md:flex-row items-center gap-8">
            <div className="flex-shrink-0">
              <ScoreGauge score={score} />
            </div>
            <div className="flex-1 grid grid-cols-3 gap-4 w-full">
              {[
                { label: '借入可能額', value: maxLoan, sub: '(上限目安)' },
                { label: '提案金利', value: rate, sub: '変動（年）' },
                { label: 'リスク水準', value: riskLevel, sub: '評価結果' },
              ].map(item => (
                <div key={item.label} className="bg-blue-50 rounded-xl p-4 text-center">
                  <div className="text-xs text-gray-500 mb-1">{item.label}</div>
                  <div className="text-lg font-bold text-blue-900">{item.value}</div>
                  <div className="text-xs text-gray-400">{item.sub}</div>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* Score Breakdown */}
        <div className="bg-white rounded-2xl shadow-sm p-8">
          <h2 className="font-bold text-gray-900 mb-1 flex items-center gap-2">
            <TrendingUp size={18} className="text-blue-600" />
            スコア評価の内訳
          </h2>
          <p className="text-xs text-gray-500 mb-5">AIが重視したポイントと、その理由を可視化しています</p>

          <div>
            <ScoreFactor
              label="現職の役職・ポジション"
              value={role ? '+12pt' : '+5pt'}
              positive={true}
              detail={`${company}での${role || 'ご職歴'}がポジティブに評価されました`}
            />
            {hasPrevCareer && (
              <ScoreFactor
                label="前職のキャリア価値"
                value="+15pt"
                positive={true}
                detail={`${prevCompany}での${prevRole}として${prevTenure === '10' ? '10年以上' : prevTenure === '5' ? '5〜10年' : '複数年'}の実績が市場価値を向上させています`}
              />
            )}
            <ScoreFactor
              label="所属企業の成長性"
              value="+8pt"
              positive={true}
              detail="所属企業のVCバックグラウンド・業界成長率を外部データと照合して評価しました"
            />
            {scoreData.linkedinUrl && (
              <ScoreFactor
                label="LinkedInプロフィール"
                value="+5pt"
                positive={true}
                detail="職歴の一貫性と業界内ネットワークがスコアを向上させています"
              />
            )}
            <ScoreFactor
              label="勤続年数（現職）"
              value="-5pt"
              positive={false}
              detail="現在の勤続年数が短いため、安定性係数がやや低下しています"
            />
            <ScoreFactor
              label="収入の変動リスク"
              value="-3pt"
              positive={false}
              detail="スタートアップ特有の収入不安定性リスクが一定程度考慮されています"
            />
          </div>
        </div>

        {/* AI Insights */}
        <div className="bg-white rounded-2xl shadow-sm p-8">
          <h2 className="font-bold text-gray-900 mb-5 flex items-center gap-2">
            <Shield size={18} className="text-purple-600" />
            AI インサイト
          </h2>
          <div className="space-y-4">
            <div className="bg-green-50 border border-green-200 rounded-xl p-5">
              <p className="text-sm font-bold text-green-800 mb-2">✅ ポジティブ評価のハイライト</p>
              <ul className="text-sm text-green-700 space-y-1.5">
                {hasPrevCareer && (
                  <li>・ 前職（{prevCompany}）での{prevRole}としての実績が現スタートアップ勤務を補完し、市場価値を押し上げています</li>
                )}
                <li>・ 所属企業のVCバッキングと業界の成長率を勘案し、将来の収入上昇ポテンシャルをプラスに評価しています</li>
                <li>・ 健康状態が良好であり、Worst Caseで現職が終わっても、前職同等の市場価値での転職可能性が高いと判断しています</li>
              </ul>
            </div>
            <div className="bg-amber-50 border border-amber-200 rounded-xl p-5">
              <p className="text-sm font-bold text-amber-800 mb-2">
                <AlertTriangle size={14} className="inline mr-1" />
                潜在リスク要因
              </p>
              <ul className="text-sm text-amber-700 space-y-1.5">
                <li>・ 現勤続年数が短く、雇用安定性スコアがやや低下しています</li>
                <li>・ スタートアップ特有のキャッシュフロー変動リスクが含まれます</li>
                <li>・ クレジットカード履歴が未提供のため、支出安定性の精度が限定的です</li>
              </ul>
            </div>
          </div>
        </div>

        {/* Next Steps */}
        <div className="bg-blue-900 text-white rounded-2xl p-8">
          <h2 className="font-bold text-xl mb-2">次のステップ</h2>
          <p className="text-blue-300 text-sm mb-6">
            このレポートは担当行員に自動送付されました。<br />
            行員が内容を確認後、面談のご案内または結果通知をお送りします。
          </p>
          <div className="flex flex-col sm:flex-row gap-3">
            <button
              onClick={onBankView}
              className="flex items-center justify-center gap-2 bg-white text-blue-900 hover:bg-blue-50 transition px-6 py-3 rounded-xl font-bold"
            >
              <Users size={18} />
              銀行員の審査画面を見る
            </button>
            <button className="flex items-center justify-center gap-2 border border-blue-400 text-blue-200 hover:bg-blue-800 transition px-6 py-3 rounded-xl font-medium">
              <Download size={18} />
              レポートをDL
            </button>
            <button
              onClick={onBack}
              className="flex items-center justify-center gap-2 border border-blue-700 text-blue-400 hover:bg-blue-800 transition px-6 py-3 rounded-xl font-medium"
            >
              <RefreshCw size={16} />
              最初に戻る
            </button>
          </div>
        </div>
      </div>
    </div>
  )
}
