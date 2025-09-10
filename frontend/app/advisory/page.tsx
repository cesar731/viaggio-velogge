import { AdvisoryForm } from "@/components/advisory/advisory-form"

export default function AdvisoryPage() {
  return (
    <div className="min-h-screen bg-background">
      {/* Header */}
      <div className="bg-gradient-to-r from-primary/10 to-accent/10 py-12">
        <div className="max-w-4xl mx-auto px-4">
          <div className="text-center">
            <h1 className="text-4xl md:text-5xl font-bold text-primary mb-4 text-balance">Asesoría Personalizada</h1>
            <p className="text-xl text-muted-foreground max-w-2xl mx-auto text-pretty">
              Conecta con nuestros expertos automotrices para recibir asesoría especializada
            </p>
          </div>
        </div>
      </div>

      <div className="max-w-4xl mx-auto px-4 py-8">
        <AdvisoryForm />
      </div>
    </div>
  )
}
