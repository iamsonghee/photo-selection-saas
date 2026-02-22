export default function LoginPage() {
  return (
    <div className="w-full max-w-md card">
      <h1 className="text-3xl font-bold text-primary-900 text-center mb-8">로그인</h1>
      
      <div className="space-y-4">
        <button className="w-full bg-primary-700 text-white py-3 rounded-lg font-semibold hover:bg-primary-900 transition-colors flex items-center justify-center gap-2">
          🔵 Google로 로그인
        </button>
        
        <button className="w-full bg-accent-gold text-primary-900 py-3 rounded-lg font-semibold hover:opacity-90 transition-colors flex items-center justify-center gap-2">
          💛 Kakao로 로그인
        </button>
      </div>

      <div className="mt-8 pt-8 border-t border-neutral-300 text-center">
        <p className="text-neutral-600 mb-4">처음이신가요?</p>
        <a href="/" className="text-primary-700 font-semibold hover:text-primary-900 transition-colors">돌아가기</a>
      </div>
    </div>
  )
}
