import { NextRequest } from "next/server"

const ROOT = process.env.ROOT_DOMAIN ?? "localhost"

export const getSubDomain = (req: NextRequest) => {
  const host = (req.headers.get("host") ?? "").split(":")[0].toLowerCase()
  // const sub = host.endsWith(`.${ROOT}`) ? host.slice(0, -(ROOT.length + 1)) : null

  if (!host.endsWith(`.${ROOT}`)) return null
  return host.replace(`.${ROOT}`, "")
}
