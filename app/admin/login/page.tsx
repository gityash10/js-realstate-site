import Header from "@/components/header"
import LoginForm from "@/components/admin/login-form"

export default function AdminLoginPage() {
  return (
    <main className="min-h-screen bg-background">
      <Header />
      <section className="flex items-center justify-center py-20">
        <div className="w-full max-w-md">
          <div className="bg-card rounded-lg p-8 shadow-lg">
            <h1 className="text-3xl font-bold text-center mb-2">Admin Portal</h1>
            <p className="text-center text-muted-foreground mb-8">Sign in to manage properties</p>
            <LoginForm />
          </div>
        </div>
      </section>
    </main>
  )
}
