import type { NextApiRequest, NextApiResponse } from "next"
import { proxyRequest } from "../proxyUtils"

export default async function handler(req: NextApiRequest, res: NextApiResponse) {
  const { id } = req.query
  return proxyRequest(req, res, `/advisories/${id}`)
}
