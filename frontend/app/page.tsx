import { Car, ShoppingCart, MessageSquare, BarChart3, Camera, Users } from "lucide-react"
import { Button } from "@/components/ui/button"
import { Card, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import Link from "next/link"

export default function HomePage() {
  return (
    <div className="min-h-screen bg-background">
      {/* Hero Section */}
      <section className="relative bg-gradient-to-br from-primary/10 via-background to-accent/5 py-20 px-4">
        <div className="max-w-7xl mx-auto text-center">
          <h1 className="text-5xl md:text-7xl font-bold text-primary mb-6 text-balance">ViaggioVelogge</h1>
          <p className="text-xl md:text-2xl text-muted-foreground mb-8 max-w-3xl mx-auto text-pretty">
            Descubre el portafolio más completo de vehículos premium, accesorios exclusivos y asesorías personalizadas
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Button size="lg" className="text-lg px-8 py-6" asChild>
              <Link href="/cars">Explorar Vehículos</Link>
            </Button>
            <Button variant="outline" size="lg" className="text-lg px-8 py-6 bg-transparent" asChild>
              <Link href="/advisory">Solicitar Asesoría</Link>
            </Button>
          </div>
        </div>
      </section>

      {/* Features Grid */}
      <section className="py-20 px-4">
        <div className="max-w-7xl mx-auto">
          <h2 className="text-4xl font-bold text-center mb-16 text-balance">Todo lo que necesitas en un solo lugar</h2>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {/* Portafolio de Autos */}
            <Card className="group hover:shadow-lg transition-shadow">
              <CardHeader>
                <div className="w-12 h-12 bg-primary/10 rounded-lg flex items-center justify-center mb-4">
                  <Car className="w-6 h-6 text-primary" />
                </div>
                <CardTitle>Portafolio de Vehículos</CardTitle>
                <CardDescription>
                  Explora nuestra colección curada de vehículos premium con información detallada y especificaciones
                  completas
                </CardDescription>
              </CardHeader>
            </Card>

            {/* Tienda de Accesorios */}
            <Card className="group hover:shadow-lg transition-shadow">
              <CardHeader>
                <div className="w-12 h-12 bg-accent/10 rounded-lg flex items-center justify-center mb-4">
                  <ShoppingCart className="w-6 h-6 text-accent" />
                </div>
                <CardTitle>Tienda de Accesorios</CardTitle>
                <CardDescription>
                  Encuentra accesorios originales y premium para tu vehículo con nuestro sistema de carrito integrado
                </CardDescription>
              </CardHeader>
            </Card>

            {/* Asesorías */}
            <Card className="group hover:shadow-lg transition-shadow">
              <CardHeader>
                <div className="w-12 h-12 bg-primary/10 rounded-lg flex items-center justify-center mb-4">
                  <MessageSquare className="w-6 h-6 text-primary" />
                </div>
                <CardTitle>Asesorías Personalizadas</CardTitle>
                <CardDescription>
                  Conecta con nuestros expertos para recibir asesoría personalizada sobre tu próxima compra
                </CardDescription>
              </CardHeader>
            </Card>

            {/* Comparador */}
            <Card className="group hover:shadow-lg transition-shadow">
              <CardHeader>
                <div className="w-12 h-12 bg-accent/10 rounded-lg flex items-center justify-center mb-4">
                  <BarChart3 className="w-6 h-6 text-accent" />
                </div>
                <CardTitle>Comparador de Autos</CardTitle>
                <CardDescription>
                  Compara especificaciones, precios y características entre diferentes modelos de manera intuitiva
                </CardDescription>
              </CardHeader>
            </Card>

            {/* Galería de Usuarios */}
            <Card className="group hover:shadow-lg transition-shadow">
              <CardHeader>
                <div className="w-12 h-12 bg-primary/10 rounded-lg flex items-center justify-center mb-4">
                  <Camera className="w-6 h-6 text-primary" />
                </div>
                <CardTitle>Galería de Usuarios</CardTitle>
                <CardDescription>
                  Comparte fotos de tu vehículo y descubre la comunidad de entusiastas automotrices
                </CardDescription>
              </CardHeader>
            </Card>

            {/* Panel de Administración */}
            <Card className="group hover:shadow-lg transition-shadow">
              <CardHeader>
                <div className="w-12 h-12 bg-accent/10 rounded-lg flex items-center justify-center mb-4">
                  <Users className="w-6 h-6 text-accent" />
                </div>
                <CardTitle>Gestión Profesional</CardTitle>
                <CardDescription>
                  Herramientas avanzadas para asesores y administradores para gestionar inventario y consultas
                </CardDescription>
              </CardHeader>
            </Card>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="bg-card py-20 px-4">
        <div className="max-w-4xl mx-auto text-center">
          <h2 className="text-4xl font-bold mb-6 text-card-foreground text-balance">
            ¿Listo para encontrar tu próximo vehículo?
          </h2>
          <p className="text-xl text-muted-foreground mb-8 text-pretty">
            Únete a miles de usuarios que confían en ViaggioVelogge para sus decisiones automotrices
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Button size="lg" className="text-lg px-8 py-6" asChild>
              <Link href="/register">Crear Cuenta</Link>
            </Button>
            <Button variant="outline" size="lg" className="text-lg px-8 py-6 bg-transparent" asChild>
              <Link href="/login">Iniciar Sesión</Link>
            </Button>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="bg-primary text-primary-foreground py-12 px-4">
        <div className="max-w-7xl mx-auto text-center">
          <h3 className="text-2xl font-bold mb-4">ViaggioVelogge</h3>
          <p className="text-primary-foreground/80">La plataforma más completa para entusiastas automotrices</p>
        </div>
      </footer>
    </div>
  )
}
