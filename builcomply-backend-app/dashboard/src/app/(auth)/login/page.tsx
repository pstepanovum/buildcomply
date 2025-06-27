import LoginForm from '@/src/components/onboard/LoginForm'

export default function Login() {
  return (
    <div className="shape col-span-12 grid place-items-center xl:col-span-5 min-h-screen">
      <div className="w-full p-2 max-w-md mx-auto"> {/* Reduced padding and added constraints */}
        <LoginForm />
      </div>
    </div>
  )
}