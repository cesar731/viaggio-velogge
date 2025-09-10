import type { NextApiRequest, NextApiResponse } from "next"
import { proxyRequest } from "../proxyUtils"

export default async function handler(req: NextApiRequest, res: NextApiResponse) {
  return proxyRequest(req, res, "/advisories")
}
