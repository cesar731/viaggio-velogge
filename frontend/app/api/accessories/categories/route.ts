import { type NextRequest, NextResponse } from "next/server"
import { accessoryQueries } from "@/lib/database"

export async function GET(request: NextRequest) {
  try {
    console.log("[v0] Categories API called")

    let categories
    try {
      categories = await accessoryQueries.getCategories()
      console.log("[v0] Database query successful, found", categories?.length || 0, "categories")
    } catch (dbError) {
      console.error("[v0] Database connection error:", dbError)
      return NextResponse.json(
        {
          error: "Error de conexión a la base de datos",
          details: "Verifica que MySQL esté ejecutándose y las credenciales sean correctas",
          categories: [],
        },
        { status: 500 },
      )
    }

    return NextResponse.json({
      categories: categories || [],
    })
  } catch (error) {
    console.error("[v0] Categories API error:", error)
    return NextResponse.json(
      {
        error: "Error interno del servidor",
        categories: [],
      },
      { status: 500 },
    )
  }
}
