import { Sidebar } from "@/components/layout/sidebar"

export default function AdminLayout({ children }: { children: React.ReactNode }) {
  return (
    <div className="flex h-[100dvh]">
      <Sidebar />
      <main className="flex-1 flex flex-col p-4 md:p-8 overflow-y-auto w-full relative">
        {children}
      </main>
    </div>
  )
}
