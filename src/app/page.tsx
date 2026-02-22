export default function Home() {
  return (
    <div className="w-full min-h-screen bg-neutral-50">
      {/* Header */}
      <div className="border-b border-neutral-300 px-4 py-4 sm:px-6 lg:px-8 bg-white sticky top-0 z-10">
        <div className="max-w-7xl mx-auto flex justify-between items-center">
          <h1 className="text-2xl font-bold text-primary-900">Photo Selection</h1>
          <a href="/auth" className="text-primary-700 font-semibold hover:text-primary-900 transition-colors">로그인</a>
        </div>
      </div>

      {/* Hero */}
      <div className="px-4 py-24 sm:px-6 lg:px-8 bg-white border-b border-neutral-300">
        <div className="max-w-3xl mx-auto text-center">
          <h2 className="text-5xl font-bold text-primary-900 mb-4 leading-tight">
            사진작가를 위한<br />스마트 선택 플랫폼
          </h2>
          <p className="text-lg text-neutral-600 mb-8">고객이 선택하고, 당신이 보정하세요</p>
          <button className="btn-primary">
            🎉 무료로 지금 시작하기
          </button>
        </div>
      </div>

      {/* Features */}
      <div className="px-4 py-20 sm:px-6 lg:px-8 bg-neutral-50">
        <div className="max-w-7xl mx-auto">
          <h3 className="text-3xl font-bold text-primary-900 text-center mb-16">주요 기능</h3>
          
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-8">
            <div className="card-hover group">
              <div className="text-4xl mb-4 group-hover:scale-110 transition-transform">📤</div>
              <h4 className="text-xl font-semibold text-primary-900 mb-2">업로드</h4>
              <p className="text-neutral-600">사진 업로드 간편함</p>
            </div>

            <div className="card-hover group">
              <div className="text-4xl mb-4 group-hover:scale-110 transition-transform">🎯</div>
              <h4 className="text-xl font-semibold text-primary-900 mb-2">선택</h4>
              <p className="text-neutral-600">고객 선택 태깅 & 피드백</p>
            </div>

            <div className="card-hover group">
              <div className="text-4xl mb-4 group-hover:scale-110 transition-transform">✏️</div>
              <h4 className="text-xl font-semibold text-primary-900 mb-2">보정</h4>
              <p className="text-neutral-600">선택된 사진 보정 및 관리</p>
            </div>

            <div className="card-hover group">
              <div className="text-4xl mb-4 group-hover:scale-110 transition-transform">👥</div>
              <h4 className="text-xl font-semibold text-primary-900 mb-2">초대</h4>
              <p className="text-neutral-600">링크로 초대 간단함</p>
            </div>
          </div>
        </div>
      </div>

      {/* Pricing */}
      <div className="px-4 py-20 sm:px-6 lg:px-8 bg-white border-t border-neutral-300">
        <div className="max-w-3xl mx-auto text-center">
          <h3 className="text-3xl font-bold text-primary-900 mb-2">무료 체험 후 월 29,900원</h3>
          <p className="text-neutral-600 mb-12">(필요할 때만 구독)</p>
          
          <div className="card">
            <p className="text-lg text-neutral-700 mb-4">✓ 첫 프로젝트 100% 무료</p>
            <p className="text-lg text-neutral-700 mb-8">✓ 신용카드 필요 없음</p>
            <button className="btn-primary">
              무료로 시작하기
            </button>
          </div>
        </div>
      </div>

      {/* Footer */}
      <div className="border-t border-neutral-300 px-4 py-8 sm:px-6 lg:px-8 bg-primary-900 text-neutral-200">
        <div className="max-w-7xl mx-auto flex justify-between items-center">
          <p>Copyright © 2024 Photo Selection</p>
          <div className="space-x-6">
            <a href="#" className="hover:text-accent-gold transition-colors">개인정보보호정책</a>
            <a href="#" className="hover:text-accent-gold transition-colors">이용약관</a>
          </div>
        </div>
      </div>
    </div>
  )
}
