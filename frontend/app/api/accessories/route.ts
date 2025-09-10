import { type NextRequest, NextResponse } from "next/server"
import { accessoryQueries } from "../../../../backend/app/database"

export async function GET(request: NextRequest) {
  try {
    const { searchParams } = new URL(request.url)
    const page = Number.parseInt(searchParams.get("page") || "1")
    const limit = Number.parseInt(searchParams.get("limit") || "12")
    const categoria = searchParams.get("categoria")
    const search = searchParams.get("search")
    const featured = searchParams.get("featured") === "true"

    const offset = (page - 1) * limit

    let accessories

    if (featured) {
      accessories = await accessoryQueries.getFeaturedAccessories(limit)
    } else if (search) {
      accessories = await accessoryQueries.searchAccessories(search, limit, offset)
    } else if (categoria) {
      accessories = await accessoryQueries.getAccessoriesByCategory(Number.parseInt(categoria), limit, offset)
    } else {
      accessories = await accessoryQueries.getAllAccessories(limit, offset)
    }

    return NextResponse.json({
      accessories,
      pagination: {
        page,
        limit,
        hasMore: Array.isArray(accessories) && accessories.length === limit,
      },
    })
  } catch (error) {
    console.error("Accessories API error:", error)
    return NextResponse.json({ error: "Error al obtener los accesorios" }, { status: 500 })
  }
}
