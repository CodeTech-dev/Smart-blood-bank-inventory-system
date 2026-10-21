import type { ReactNode } from "react"
import { Droplet } from "lucide-react"

export const authLabelClass =
  "text-xs font-semibold uppercase tracking-wide text-slate-600"

interface AuthLayoutProps {
  title: string
  subtitle: string
  children: ReactNode
}

export default function AuthLayout({ title, subtitle, children }: AuthLayoutProps) {
  return (
    <div className="auth-bg min-h-screen flex flex-col">
      <header className="flex items-center h-16 px-6 border-b border-sidebar-border">
        <div className="flex items-center gap-3">
          <div className="h-9 w-9 rounded-lg bg-primary flex items-center justify-center">
            <Droplet className="h-5 w-5 text-white" />
          </div>
          <div>
            <p className="text-lg font-bold leading-tight text-white">
              Blood<span className="text-[#EF4444]">Line</span>
            </p>
            <p className="text-[10px] font-semibold tracking-[0.08em] text-slate-400 uppercase">
              Blood Bank System
            </p>
          </div>
        </div>
      </header>

      <main className="flex-1 flex items-center justify-center px-4 py-10">
        <div className="w-full max-w-md rounded-lg border border-border bg-card p-8 shadow-[0_20px_25px_-5px_rgba(15,23,42,0.15),0_8px_10px_-6px_rgba(15,23,42,0.1)]">
          <div className="flex flex-col items-center text-center mb-6">
            <Droplet className="h-8 w-8 text-primary fill-primary mb-3" />
            <h1 className="text-2xl font-bold text-foreground">{title}</h1>
            <p className="text-sm text-muted-foreground mt-1">{subtitle}</p>
          </div>
          {children}
        </div>
      </main>

      <footer className="px-6 py-4 border-t border-sidebar-border text-xs text-slate-500">
        © {new Date().getFullYear()} BloodLine
      </footer>
    </div>
  )
}
