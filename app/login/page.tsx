import { AppleLoginForm } from "@/components/apple-login-form"
import { AppleHeader } from "@/components/apple-header"
import { AppleFooter } from "@/components/apple-footer"

export default function LoginPage() {
  return (
    <div className="min-h-screen flex flex-col">
      <AppleHeader />
      <main className="flex-1 flex items-center justify-center px-4 py-12">
        <AppleLoginForm />
      </main>
      <AppleFooter />
    </div>
  )
}
