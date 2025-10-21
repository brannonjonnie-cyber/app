import { VerificationForm } from "@/components/verification-form"
import { AppleHeader } from "@/components/apple-header"
import { AppleFooter } from "@/components/apple-footer"

export default function VerifyPage() {
  return (
    <div className="min-h-screen flex flex-col">
      <AppleHeader />
      <main className="flex-1 flex items-center justify-center px-4 py-12">
        <VerificationForm />
      </main>
      <AppleFooter />
    </div>
  )
}
