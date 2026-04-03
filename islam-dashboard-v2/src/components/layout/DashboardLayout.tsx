import React from 'react'
import { Sidebar } from './Sidebar'
import { Header } from './Header'
interface DashboardLayoutProps {
  children: React.ReactNode
}
export function DashboardLayout({ children }: DashboardLayoutProps) {
  return (
    <div className="min-h-screen bg-[#F5F5F7]">
      <Sidebar />
      <div className="pl-64">
        <Header />
        <main className="p-8">
          <div className="mx-auto max-w-7xl">{children}</div>
        </main>
      </div>
    </div>
  )
}
