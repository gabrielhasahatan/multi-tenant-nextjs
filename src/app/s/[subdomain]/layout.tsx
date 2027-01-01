import { ReactNode } from "react";

export default async function SubLayout({ children }: { children: ReactNode }) {
  return (
    <div>
      {children}
    </div>
  )

}
