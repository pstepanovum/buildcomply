import LoginForm from '@/components/onboard/LoginForm'

export default function Login() {
  return (
    <div className="shape col-span-12 grid place-items-center xl:col-span-5">
      <div className="w-full p-4">  {/* Removed max-width restriction */}
        <LoginForm />
      </div>
    </div>
  )
}