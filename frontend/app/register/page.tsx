import { RegisterForm } from "@/components/auth/register-form"
import Link from "next/link"

export default function RegisterPage() {
  return (
    <div className="min-h-screen bg-gradient-to-br from-primary/5 via-background to-accent/5 flex items-center justify-center p-4">
      <div className="w-full max-w-md space-y-6">
        <div className="text-center">
          <Link href="/" className="text-3xl font-bold text-primary hover:text-primary/80 transition-colors">
            ViaggioVelogge
          </Link>
        </div>

        <RegisterForm />

        <div className="text-center text-sm text-muted-foreground">
          ¿Ya tienes una cuenta?{" "}
          <Link href="/login" className="text-primary hover:text-primary/80 font-medium">
            Iniciar sesión
          </Link>
        </div>
      </div>
    </div>
  )
}
