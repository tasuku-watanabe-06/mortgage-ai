import { useState } from 'react'
import { ChevronRight, ChevronLeft, Upload, Link, FileText, CreditCard, User, Building2, DollarSign, Briefcase, Star } from 'lucide-react'

const STEPS = [
  { id: 1, title: '基本情報', icon: <User size={18} /> },
  { id: 2, title: '財務情報', icon: <DollarSign size={18} /> },
  { id: 3, title: 'キャリア', icon: <Briefcase size={18} /> },
  { id: 4, title: '支出データ', icon: <CreditCard size={18} /> },
  { id: 5, title: 'オプション', icon: <Star size={18} /> },
]

function StepIndicator({ current }) {
  return (
    <div className="flex items-center justify-center mb-10">
      {STEPS.map((s, i) => (
        <div key={s.id} className="flex items-center">
          <div className={`flex items-center gap-2 px-3 py-2 rounded-full text-sm font-medium transition-all ${
            s.id < current ? 'bg-blue-600 text-white' :
            s.id === current ? 'bg-white text-blue-700 border-2 border-blue-700 font-bold shadow-lg' :
            'bg-gray-100 text-gray-400'
          }`}>
            <span>{s.icon}</span>
            <span className="hidden sm:inline">{s.title}</span>
            <span className="sm:hidden">{s.id}</span>
          </div>
          {i < STEPS.length - 1 && (
            <div className={`w-6 sm:w-10 h-0.5 mx-1 ${s.id < current ? 'bg-blue-600' : 'bg-gray-200'}`} />
          )}
        </div>
      ))}
    </div>
  )
}

function FileUploadField({ label, hint }) {
  const [uploaded, setUploaded] = useState(false)
  return (
    <div>
      <label className="block text-sm font-medium text-gray-700 mb-1">{label}</label>
      <div
        className={`border-2 border-dashed rounded-xl p-4 text-center cursor-pointer transition-colors ${
          uploaded ? 'border-green-400 bg-green-50' : 'border-gray-300 hover:border-blue-400 hover:bg-blue-50'
        }`}
        onClick={() => setUploaded(!uploaded)}
      >
        {uploaded ? (
          <div className="text-green-600 text-sm font-medium">✓ アップロード済み（クリックで取り消し）</div>
        ) : (
          <div className="text-gray-400 text-sm">
            <Upload size={20} className="mx-auto mb-1" />
            クリックしてアップロード（PDF）
            {hint && <div className="text-xs mt-1">{hint}</div>}
          </div>
        )}
      </div>
    </div>
  )
}

function InputField({ label, placeholder, type = 'text', required, value, onChange, hint }) {
  return (
    <div>
      <label className="block text-sm font-medium text-gray-700 mb-1">
        {label} {required && <span className="text-red-500">*</span>}
      </label>
      <input
        type={type}
        placeholder={placeholder}
        value={value}
        onChange={e => onChange(e.target.value)}
        className="w-full border border-gray-300 rounded-xl px-4 py-3 text-sm focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent transition"
      />
      {hint && <p className="text-xs text-gray-400 mt-1">{hint}</p>}
    </div>
  )
}

function SelectField({ label, options, required, value, onChange }) {
  return (
    <div>
      <label className="block text-sm font-medium text-gray-700 mb-1">
        {label} {required && <span className="text-red-500">*</span>}
      </label>
      <select
        value={value}
        onChange={e => onChange(e.target.value)}
        className="w-full border border-gray-300 rounded-xl px-4 py-3 text-sm focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent transition bg-white"
      >
        <option value="">選択してください</option>
        {options.map(o => <option key={o.value} value={o.value}>{o.label}</option>)}
      </select>
    </div>
  )
}

export default function ApplicationForm({ onSubmit, onBack }) {
  const [step, setStep] = useState(1)
  const [data, setData] = useState({
    name: '', birthdate: '', company: '', role: '', tenure: '',
    desiredAmount: '', annualIncome: '', assets: '',
    linkedinUrl: '', prevCompany: '', prevRole: '', prevTenure: '',
    hasCreditCard: false,
    snsUrl: '', portfolio: '',
  })

  const set = (key) => (val) => setData(prev => ({ ...prev, [key]: val }))

  const next = () => setStep(s => Math.min(s + 1, 5))
  const prev = () => setStep(s => Math.max(s - 1, 1))

  const handleSubmit = () => {
    onSubmit(data)
  }

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Header */}
      <div className="bg-blue-900 text-white px-6 py-4 flex items-center gap-4">
        <button onClick={onBack} className="hover:bg-blue-800 rounded-lg p-2 transition-colors">
          <ChevronLeft size={20} />
        </button>
        <div className="flex items-center gap-2">
          <Building2 size={20} />
          <span className="font-bold">みらい銀行</span>
          <span className="text-blue-300 text-sm ml-2">— AI審査申請フォーム</span>
        </div>
      </div>

      <div className="max-w-2xl mx-auto px-6 py-10">
        <StepIndicator current={step} />

        {/* Step 1: 基本情報 */}
        {step === 1 && (
          <div className="bg-white rounded-2xl shadow-sm p-8">
            <h2 className="text-xl font-bold text-gray-900 mb-2">基本情報</h2>
            <p className="text-sm text-gray-500 mb-8">お名前・生年月日・所属企業などを入力してください</p>
            <div className="space-y-5">
              <InputField label="お名前" placeholder="山田 太郎" required value={data.name} onChange={set('name')} />
              <InputField label="生年月日" type="date" required value={data.birthdate} onChange={set('birthdate')} />
              <div className="grid grid-cols-2 gap-4">
                <InputField label="所属企業名" placeholder="〇〇株式会社" required value={data.company} onChange={set('company')} />
                <InputField label="役職名" placeholder="シニアエンジニア" required value={data.role} onChange={set('role')} />
              </div>
              <SelectField
                label="現在の勤続年数"
                required
                value={data.tenure}
                onChange={set('tenure')}
                options={[
                  { value: '0', label: '1年未満' },
                  { value: '1', label: '1〜2年' },
                  { value: '3', label: '3〜5年' },
                  { value: '5', label: '5年以上' },
                ]}
              />
            </div>
          </div>
        )}

        {/* Step 2: 財務情報 */}
        {step === 2 && (
          <div className="bg-white rounded-2xl shadow-sm p-8">
            <h2 className="text-xl font-bold text-gray-900 mb-2">財務情報</h2>
            <p className="text-sm text-gray-500 mb-8">希望借入額・収入・資産情報を入力してください</p>
            <div className="space-y-5">
              <InputField
                label="希望借入額"
                placeholder="5,000万円"
                required
                value={data.desiredAmount}
                onChange={set('desiredAmount')}
                hint="物件価格の目安としてご入力ください"
              />
              <InputField
                label="直近の年収（税込）"
                placeholder="800万円"
                required
                value={data.annualIncome}
                onChange={set('annualIncome')}
              />
              <FileUploadField
                label="年収証明書（源泉徴収票）"
                hint="PDF形式、最新年度分"
              />
              <InputField
                label="総資産額（有価証券・預金等）"
                placeholder="500万円"
                required
                value={data.assets}
                onChange={set('assets')}
                hint="預金口座・証券口座の合計"
              />
            </div>
          </div>
        )}

        {/* Step 3: キャリア */}
        {step === 3 && (
          <div className="bg-white rounded-2xl shadow-sm p-8">
            <h2 className="text-xl font-bold text-gray-900 mb-2">キャリア情報</h2>
            <p className="text-sm text-gray-500 mb-8">あなたの職歴・市場価値を分析するための情報です</p>
            <div className="space-y-5">
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">
                  LinkedIn プロフィールURL
                </label>
                <div className="flex items-center gap-2 border border-gray-300 rounded-xl px-4 py-3 focus-within:ring-2 focus-within:ring-blue-500">
                  <Link size={18} className="text-blue-600 flex-shrink-0" />
                  <input
                    type="text"
                    placeholder="https://linkedin.com/in/yourname"
                    value={data.linkedinUrl}
                    onChange={e => set('linkedinUrl')(e.target.value)}
                    className="flex-1 text-sm focus:outline-none"
                  />
                </div>
              </div>
              <FileUploadField label="職務経歴書" hint="PDF形式" />
              <div className="border-t pt-5">
                <p className="text-sm font-medium text-gray-700 mb-4">直前の勤務先情報（任意）</p>
                <div className="space-y-4">
                  <div className="grid grid-cols-2 gap-4">
                    <InputField label="前職企業名" placeholder="〇〇株式会社" value={data.prevCompany} onChange={set('prevCompany')} />
                    <InputField label="前職の役職" placeholder="Sr.Manager" value={data.prevRole} onChange={set('prevRole')} />
                  </div>
                  <SelectField
                    label="前職の勤続年数"
                    value={data.prevTenure}
                    onChange={set('prevTenure')}
                    options={[
                      { value: '1', label: '1〜2年' },
                      { value: '3', label: '3〜5年' },
                      { value: '5', label: '5〜10年' },
                      { value: '10', label: '10年以上' },
                    ]}
                  />
                </div>
              </div>
            </div>
          </div>
        )}

        {/* Step 4: 支出データ */}
        {step === 4 && (
          <div className="bg-white rounded-2xl shadow-sm p-8">
            <h2 className="text-xl font-bold text-gray-900 mb-2">支出データ（任意）</h2>
            <p className="text-sm text-gray-500 mb-2">
              提供いただくとスコアが向上する可能性があります
            </p>
            <div className="bg-blue-50 rounded-xl p-4 mb-8 text-sm text-blue-700">
              ※ 提供は任意です。提供いただけない場合も審査は進行します。<br />
              利用可能な情報ベースで結果が微妙な場合、後続の面談で改めて確認する場合があります。
            </div>
            <div className="space-y-5">
              <FileUploadField
                label="直近12ヶ月のクレジットカード決済履歴"
                hint="PDF または CSV形式"
              />
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">月々の固定費（概算）</label>
                <div className="grid grid-cols-2 gap-4">
                  <InputField label="家賃" placeholder="15万円" value="" onChange={() => {}} />
                  <InputField label="その他固定費" placeholder="5万円" value="" onChange={() => {}} />
                </div>
              </div>
            </div>
          </div>
        )}

        {/* Step 5: オプション */}
        {step === 5 && (
          <div className="bg-white rounded-2xl shadow-sm p-8">
            <h2 className="text-xl font-bold text-gray-900 mb-2">その他のポートフォリオ（任意）</h2>
            <p className="text-sm text-gray-500 mb-2">
              SNSフォロワー数・資格・執筆履歴なども審査に加味されます
            </p>
            <div className="bg-amber-50 rounded-xl p-4 mb-8 text-sm text-amber-700">
              これらの情報はソフトデータとして信用スコアに反映されます。提供は任意です。
            </div>
            <div className="space-y-5">
              <InputField
                label="SNS プロフィールURL（X / note / GitHub など）"
                placeholder="https://x.com/yourname"
                value={data.snsUrl}
                onChange={set('snsUrl')}
              />
              <FileUploadField
                label="資格証明書・受賞履歴（任意）"
                hint="PDF形式、複数可"
              />
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">自由記入欄（アピール情報など）</label>
                <textarea
                  placeholder="例：業界内での知名度、プロジェクト実績、出版物など"
                  className="w-full border border-gray-300 rounded-xl px-4 py-3 text-sm focus:outline-none focus:ring-2 focus:ring-blue-500 h-28 resize-none"
                />
              </div>
              <div className="bg-gray-50 rounded-xl p-5 border">
                <p className="font-medium text-gray-800 text-sm mb-2">入力内容の確認</p>
                <ul className="text-xs text-gray-500 space-y-1">
                  <li>・ お名前: <span className="text-gray-800">{data.name || '未入力'}</span></li>
                  <li>・ 所属企業: <span className="text-gray-800">{data.company || '未入力'}</span></li>
                  <li>・ 希望借入額: <span className="text-gray-800">{data.desiredAmount || '未入力'}</span></li>
                  <li>・ 年収: <span className="text-gray-800">{data.annualIncome || '未入力'}</span></li>
                  <li>・ LinkedIn: <span className="text-gray-800">{data.linkedinUrl || '未入力'}</span></li>
                </ul>
              </div>
            </div>
          </div>
        )}

        {/* Navigation */}
        <div className="flex justify-between mt-6">
          {step > 1 ? (
            <button
              onClick={prev}
              className="flex items-center gap-2 px-6 py-3 border border-gray-300 rounded-xl text-gray-600 hover:bg-gray-100 transition font-medium"
            >
              <ChevronLeft size={18} />
              戻る
            </button>
          ) : (
            <div />
          )}
          {step < 5 ? (
            <button
              onClick={next}
              className="flex items-center gap-2 bg-blue-700 hover:bg-blue-800 transition text-white px-8 py-3 rounded-xl font-medium"
            >
              次へ
              <ChevronRight size={18} />
            </button>
          ) : (
            <button
              onClick={handleSubmit}
              className="flex items-center gap-2 bg-green-600 hover:bg-green-700 transition text-white px-8 py-3 rounded-xl font-bold"
            >
              AI審査を開始する
              <ChevronRight size={18} />
            </button>
          )}
        </div>
        <p className="text-center text-xs text-gray-400 mt-6">
          入力された情報はSSL暗号化通信で保護されます。個人情報保護方針に従い厳重に管理されます。
        </p>
      </div>
    </div>
  )
}
