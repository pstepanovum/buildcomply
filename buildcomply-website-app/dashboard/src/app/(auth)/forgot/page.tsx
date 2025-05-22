import ForgotPasswordForm from '@/src/components/onboard/ForgotPasswordForm'

export default function Reset() {
  return (
    <div className="shape col-span-12 grid place-items-center xl:col-span-5 min-h-screen">
      <div className="w-full p-2 max-w-md mx-auto">
        <ForgotPasswordForm />
      </div>
    </div>
  )
}