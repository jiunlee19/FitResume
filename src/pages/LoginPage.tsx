import GoogleLoginButton from '../components/GoogleLoginButton'

interface LoginPageProps {
  onLogin: () => void
}

function LoginPage({ onLogin }: LoginPageProps) {
  return (
    <div className="min-h-screen bg-gray-50 flex flex-col items-center justify-center px-4">
      <div className="max-w-md w-full text-center">
        <h1 className="text-4xl font-bold text-primary mb-4">FitResume</h1>
        <p className="text-gray-600 mb-8">
          채용 공고 맞춤 자소서 자동화 서비스
        </p>

        <div className="bg-white rounded-lg shadow-sm p-8">
          <h2 className="text-xl font-semibold text-gray-900 mb-6">
            로그인
          </h2>
          <p className="text-gray-500 text-sm mb-6">
            Google 계정으로 간편하게 시작하세요.
          </p>
          <div className="flex justify-center">
            <GoogleLoginButton onClick={onLogin} />
          </div>
        </div>

        <p className="mt-6 text-sm text-gray-400">
          로그인 시 서비스 이용약관에 동의하는 것으로 간주됩니다.
        </p>
      </div>
    </div>
  )
}

export default LoginPage
