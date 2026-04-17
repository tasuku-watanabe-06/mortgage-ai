import { useEffect, useState } from 'react'
import { Brain, Database, TrendingUp, Shield, CheckCircle } from 'lucide-react'

const STEPS = [
  { icon: <Database size={20} />, label: 'データ収集・統合', detail: '個人情報・企業情報・外部データを取得中...' },
  { icon: <Brain size={20} />, label: '特徴量エンジニアリング', detail: 'キャリア価値・企業成長性を分析中...' },
  { icon: <TrendingUp size={20} />, label: 'リスクプロファイリング', detail: '雇用安定性・キャッシュフロー変動を評価中...' },
  { icon: <Shield size={20} />, label: '信用スコアリング', detail: '最適なスコアリングモデルを選定・算出中...' },
  { icon: <CheckCircle size={20} />, label: 'レポート生成', detail: '審査結果レポートを作成中...' },
]

function calculateScore(formData) {
  if (!formData) return { score: 72, maxLoan: '4,200万円', rate: '0.75%', riskLevel: '低〜中' }

  let score = 50
  if (formData.annualIncome) {
    const income = parseInt(formData.annualIncome.replace(/[^0-9]/g, '')) || 0
    if (income >= 1000) score += 20
    else if (income >= 700) score += 15
    else if (income >= 500) score += 8
    else score += 3
  }
  if (formData.prevCompany) score += 10
  if (formData.prevTenure === '5' || formData.prevTenure === '10') score += 8
  if (formData.linkedinUrl) score += 5
  if (formData.snsUrl) score += 3
  if (formData.assets) score += 4

  score = Math.min(score, 98)

  const desiredRaw = parseInt((formData.desiredAmount || '5000').replace(/[^0-9]/g, '')) || 5000
  const income = parseInt((formData.annualIncome || '700').replace(/[^0-9]/g, '')) || 700
  const maxLoan = Math.min(Math.round(income * 8), desiredRaw)

  let rate = '0.80%'
  if (score >= 85) rate = '0.65%'
  else if (score >= 75) rate = '0.72%'

  let riskLevel = '中'
  if (score >= 85) riskLevel = '低'
  else if (score >= 75) riskLevel = '低〜中'
  else if (score < 60) riskLevel = '中〜高'

  return {
    score,
    maxLoan: `${maxLoan.toLocaleString()}万円`,
    rate,
    riskLevel,
    name: formData.name || '山田 太郎',
    company: formData.company || '〇〇株式会社',
    role: formData.role || 'エンジニア',
    prevCompany: formData.prevCompany,
    prevRole: formData.prevRole,
    prevTenure: formData.prevTenure,
    annualIncome: formData.annualIncome,
    linkedinUrl: formData.linkedinUrl,
  }
}

export default function ProcessingScreen({ formData, onComplete }) {
  const [currentStep, setCurrentStep] = useState(0)
  const [done, setDone] = useState(false)

  useEffect(() => {
    let step = 0
    const interval = setInterval(() => {
      step++
      setCurrentStep(step)
      if (step >= STEPS.length) {
        clearInterval(interval)
        setTimeout(() => {
          setDone(true)
          setTimeout(() => onComplete(calculateScore(formData)), 1000)
        }, 600)
      }
    }, 1100)
    return () => clearInterval(interval)
  }, [])

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-950 via-blue-900 to-indigo-950 flex items-center justify-center px-6">
      <div className="max-w-lg w-full text-center">
        {/* Animated brain icon */}
        <div className="relative mx-auto w-28 h-28 mb-10">
          <div className={`absolute inset-0 rounded-full bg-blue-500/20 ${done ? '' : 'animate-ping'}`} />
          <div className={`absolute inset-2 rounded-full bg-blue-500/30 ${done ? '' : 'animate-pulse'}`} />
          <div className="absolute inset-0 flex items-center justify-center">
            <Brain size={52} className={`text-blue-300 ${done ? 'text-green-400' : ''} transition-colors duration-500`} />
          </div>
        </div>

        <h2 className="text-2xl font-bold text-white mb-2">
          {done ? '分析完了！' : 'AI Scientist が分析中...'}
        </h2>
        <p className="text-blue-300 text-sm mb-10">
          {done ? 'レポートを生成しました。結果ページへ移動します。' : '複数のAIモデルを動的に選定しながら最適な評価を行っています'}
        </p>

        {/* Step list */}
        <div className="space-y-3 text-left">
          {STEPS.map((s, i) => {
            const isActive = i === currentStep - 1 && !done
            const isDone = i < currentStep || done
            return (
              <div
                key={i}
                className={`flex items-center gap-4 rounded-xl px-5 py-3 transition-all duration-500 ${
                  isActive ? 'bg-blue-700/60 border border-blue-500/50' :
                  isDone ? 'bg-white/5' : 'opacity-30'
                }`}
              >
                <div className={`flex-shrink-0 w-8 h-8 rounded-full flex items-center justify-center transition-colors ${
                  isDone ? 'bg-green-500 text-white' :
                  isActive ? 'bg-blue-500 text-white animate-pulse' :
                  'bg-white/10 text-gray-400'
                }`}>
                  {isDone ? <CheckCircle size={16} /> : s.icon}
                </div>
                <div className="flex-1 min-w-0">
                  <div className={`font-medium text-sm ${isDone ? 'text-white' : isActive ? 'text-blue-200' : 'text-gray-500'}`}>
                    {s.label}
                  </div>
                  {isActive && (
                    <div className="text-xs text-blue-400 mt-0.5 truncate">{s.detail}</div>
                  )}
                </div>
              </div>
            )
          })}
        </div>

        {/* Progress bar */}
        <div className="mt-8 bg-white/10 rounded-full h-2">
          <div
            className="bg-blue-400 h-2 rounded-full transition-all duration-700"
            style={{ width: `${done ? 100 : (currentStep / STEPS.length) * 100}%` }}
          />
        </div>
        <p className="text-blue-400 text-xs mt-2">
          {done ? '100%' : `${Math.round((currentStep / STEPS.length) * 100)}%`} 完了
        </p>
      </div>
    </div>
  )
}
