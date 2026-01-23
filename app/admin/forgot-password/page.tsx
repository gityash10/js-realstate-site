import Header from "@/components/header"
import ForgotPasswordForm from "@/components/admin/forgot-password-form"

export default function ForgotPasswordPage() {
    return (
        <main className="min-h-screen bg-background">
            <Header />
            <section className="flex items-center justify-center py-20">
                <div className="w-full max-w-md">
                    <div className="bg-card rounded-lg p-8 shadow-lg">
                        <h1 className="text-3xl font-bold text-center mb-2">Reset Password</h1>
                        <p className="text-center text-muted-foreground mb-8">
                            Enter your email to receive a reset link
                        </p>
                        <ForgotPasswordForm />
                    </div>
                </div>
            </section>
        </main>
    )
}
