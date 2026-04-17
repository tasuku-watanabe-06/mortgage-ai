import { Building2, Brain, Shield, TrendingUp, ChevronRight, Users } from 'lucide-react'

export default function LandingPage({ onStart, onBankView }) {
  return (
    <div className="min-h-screen bg-white">
      {/* Header */}
      <header className="bg-blue-900 text-white">
        <div className="max-w-6xl mx-auto px-6 py-4 flex items-center justify-between">
          <div className="flex items-center gap-3">
            <Building2 size={28} />
            <div>
              <div className="font-bold text-lg tracking-wider">みらい銀行</div>
              <div className="text-xs text-blue-300">Mirai Bank</div>
            </div>
          </div>
          <nav className="hidden md:flex items-center gap-8 text-sm">
            <a href="#" className="text-blue-200 hover:text-white transition-colors">ローン</a>
            <a href="#" className="text-blue-200 hover:text-white transition-colors">預金</a>
            <a href="#" className="text-blue-200 hover:text-white transition-colors">資産運用</a>
            <a href="#" className="text-blue-200 hover:text-white transition-colors">法人サービス</a>
          </nav>
          <button
            onClick={onBankView}
            className="flex items-center gap-2 bg-blue-700 hover:bg-blue-600 transition-colors px-4 py-2 rounded-lg text-sm"
          >
            <Users size={16} />
            銀行員ログイン
          </button>
        </div>
      </header>

      {/* Hero */}
      <section className="bg-gradient-to-br from-blue-900 via-blue-800 to-indigo-900 text-white py-24">
        <div className="max-w-6xl mx-auto px-6">
          <div className="max-w-3xl">
            <div className="inline-flex items-center gap-2 bg-blue-700/50 border border-blue-500/50 rounded-full px-4 py-2 text-sm mb-8">
              <Brain size={16} className="text-blue-300" />
              <span className="text-blue-200">AI Scientist による次世代与信審査</span>
            </div>
            <h1 className="text-5xl font-bold leading-tight mb-6">
              あなたの<span className="text-blue-300">可能性</span>を、<br />
              正しく評価する住宅ローン。
            </h1>
            <p className="text-xl text-blue-200 mb-4 leading-relaxed">
              スタートアップで働くあなたの現在だけでなく、<br className="hidden md:block" />
              <strong className="text-white">キャリア・成長性・市場価値</strong>を総合的にAIが分析。
            </p>
            <p className="text-blue-300 mb-10">
              従来の審査では見えなかった「潜在的な優良顧客」を発掘する、みらい銀行の革新的な与信システムです。
            </p>
            <div className="flex flex-wrap gap-4">
              <button
                onClick={onStart}
                className="flex items-center gap-2 bg-white text-blue-900 hover:bg-blue-50 transition-colors px-8 py-4 rounded-xl font-bold text-lg shadow-xl"
              >
                無料で審査シミュレーション
                <ChevronRight size={20} />
              </button>
              <a href="#features" className="flex items-center gap-2 border border-blue-400 text-blue-200 hover:bg-blue-800/50 transition-colors px-8 py-4 rounded-xl font-medium text-lg">
                詳細を見る
              </a>
            </div>
          </div>
        </div>
      </section>

      {/* Stats */}
      <section className="bg-blue-50 py-10">
        <div className="max-w-6xl mx-auto px-6 grid grid-cols-2 md:grid-cols-4 gap-6 text-center">
          {[
            { value: '最短30分', label: '審査スコア算出' },
            { value: '92%', label: 'ユーザー満足度' },
            { value: '3,200+', label: 'スタートアップ社員への融資実績' },
            { value: '0.65%〜', label: '変動金利（年）' },
          ].map((s) => (
            <div key={s.label} className="bg-white rounded-xl p-5 shadow-sm">
              <div className="text-2xl font-bold text-blue-900 mb-1">{s.value}</div>
              <div className="text-sm text-gray-500">{s.label}</div>
            </div>
          ))}
        </div>
      </section>

      {/* Features */}
      <section id="features" className="py-20 max-w-6xl mx-auto px-6">
        <h2 className="text-3xl font-bold text-center text-gray-900 mb-4">
          AI Scientist が実現する、新しい与信審査
        </h2>
        <p className="text-center text-gray-500 mb-14">
          従来の「年収と勤続年数」だけに頼らない、多次元的なデータ分析
        </p>
        <div className="grid md:grid-cols-3 gap-8">
          {[
            {
              icon: <Brain className="text-blue-600" size={28} />,
              title: 'キャリア価値の定量化',
              desc: 'LinkedIn・職務経歴書・過去の勤務先実績を分析し、あなたの潜在的な市場価値を数値化。スタートアップ1年目でも、過去の大企業実績が正当に評価されます。',
              color: 'bg-blue-50',
            },
            {
              icon: <TrendingUp className="text-green-600" size={28} />,
              title: '企業成長性の評価',
              desc: '所属スタートアップのVC調達ラウンド、業界成長率、財務状況を自動取得・分析。会社の将来性があなたのスコアに反映されます。',
              color: 'bg-green-50',
            },
            {
              icon: <Shield className="text-purple-600" size={28} />,
              title: '説明可能な審査結果',
              desc: '「なぜそのスコアになったか」を日本語で明示。ブラックボックスではなく、あなたが理解できる透明な審査プロセス。',
              color: 'bg-purple-50',
            },
          ].map((f) => (
            <div key={f.title} className={`${f.color} rounded-2xl p-8`}>
              <div className="mb-4">{f.icon}</div>
              <h3 className="font-bold text-gray-900 text-lg mb-3">{f.title}</h3>
              <p className="text-gray-600 text-sm leading-relaxed">{f.desc}</p>
            </div>
          ))}
        </div>
      </section>

      {/* Process Flow */}
      <section className="bg-gray-900 text-white py-20">
        <div className="max-w-6xl mx-auto px-6">
          <h2 className="text-3xl font-bold text-center mb-4">申請から面談まで、End-to-End で自動化</h2>
          <p className="text-center text-gray-400 mb-14">AIが審査の重労働を担い、銀行員はより重要な判断に集中できます</p>
          <div className="flex flex-col md:flex-row items-start justify-between gap-4">
            {[
              { step: '1', icon: '📋', title: '情報入力', desc: '基本情報・収入・キャリアを入力' },
              { step: '2', icon: '🤖', title: 'AI分析', desc: 'データ収集・特徴量抽出・スコアリング' },
              { step: '3', icon: '📊', title: 'レポート生成', desc: '信用スコアと融資条件を自動算出' },
              { step: '4', icon: '🏦', title: '担当者確認', desc: '銀行員がAIと対話しながら精査' },
              { step: '5', icon: '🤝', title: '面談・契約', desc: '面談日程調整または自動お断りメール' },
            ].map((s, i) => (
              <div key={s.step} className="flex md:flex-col items-center gap-4 flex-1">
                <div className="flex md:flex-col items-center gap-2 md:gap-0 w-full">
                  <div className="w-12 h-12 rounded-full bg-blue-600 flex items-center justify-center text-xl flex-shrink-0">
                    {s.icon}
                  </div>
                  {i < 4 && (
                    <div className="flex-1 h-0.5 md:hidden bg-blue-700/50" />
                  )}
                </div>
                <div className="md:text-center mt-0 md:mt-4">
                  <div className="text-xs text-blue-400 mb-1">STEP {s.step}</div>
                  <div className="font-bold text-sm mb-1">{s.title}</div>
                  <div className="text-xs text-gray-400">{s.desc}</div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="py-20 text-center">
        <div className="max-w-2xl mx-auto px-6">
          <h2 className="text-3xl font-bold text-gray-900 mb-4">
            まず、シミュレーションを試してみましょう
          </h2>
          <p className="text-gray-500 mb-8">
            入力から審査スコア算出まで約5分。個人情報は暗号化して保護されます。
          </p>
          <button
            onClick={onStart}
            className="bg-blue-700 hover:bg-blue-800 transition-colors text-white px-10 py-4 rounded-xl font-bold text-lg shadow-lg"
          >
            無料で審査シミュレーションを始める
          </button>
        </div>
      </section>

      {/* Footer */}
      <footer className="bg-gray-900 text-gray-400 py-10">
        <div className="max-w-6xl mx-auto px-6 flex flex-col md:flex-row justify-between items-center gap-4 text-sm">
          <div className="flex items-center gap-2">
            <Building2 size={20} className="text-gray-500" />
            <span>みらい銀行 © 2025</span>
          </div>
          <div className="flex gap-6">
            <a href="#" className="hover:text-white">プライバシーポリシー</a>
            <a href="#" className="hover:text-white">利用規約</a>
            <a href="#" className="hover:text-white">お問い合わせ</a>
          </div>
          <div className="text-xs text-gray-600">※ このサービスはプロトタイプです</div>
        </div>
      </footer>
    </div>
  )
}
