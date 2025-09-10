// pages/api/proxyUtils.ts
import type { NextApiRequest, NextApiResponse } from "next"

export async function proxyRequest(
  req: NextApiRequest,
  res: NextApiResponse,
  backendPath: string,
  method?: string
) {
  try {
    const response = await fetch(`${process.env.BACKEND_URL}${backendPath}`, {
      method: method || req.method,
      headers: {
        "Content-Type": "application/json",
        Authorization: req.headers.authorization || "",
      },
      body: req.method === "GET" ? undefined : JSON.stringify(req.body),
    })

    const data = await response.json()
    return res.status(response.status).json(data)
  } catch (error) {
    console.error("Proxy error:", error)
    return res.status(500).json({ error: "Error comunicándose con el backend" })
  }
}
