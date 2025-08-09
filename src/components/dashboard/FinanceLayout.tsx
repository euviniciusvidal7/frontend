"use client"

import { ReactNode, useState, useEffect } from 'react'
import FinanceSidebar from '@/components/sidebar/FinanceSidebar'
import Breadcrumb from '@/components/ui/Breadcrumb'
import UserStatusToggle from '@/components/ux/UserStatusToggle'
import TopbarSearch from '@/components/ux/TopbarSearch'
import { SidebarProvider } from '@/components/ux/SidebarContext'

interface FinanceLayoutProps {
  children: ReactNode
}

export default function FinanceLayout({ children }: FinanceLayoutProps) {
  const [sidebarState, setSidebarState] = useState({
    collapsed: false,
    isMobile: false
  })

  useEffect(() => {
    const checkMobile = () => {
      const isMobile = window.innerWidth < 768
      setSidebarState(prev => ({
        ...prev,
        isMobile,
        collapsed: isMobile ? true : prev.collapsed
      }))
    }

    checkMobile()
    window.addEventListener('resize', checkMobile)
    return () => window.removeEventListener('resize', checkMobile)
  }, [])

  // Heartbeat global: mantém ultimo_acesso atualizado em qualquer página autenticada
  useEffect(() => {
    const apiUrl = process.env.NEXT_PUBLIC_API_URL || 'http://localhost:3001'
    const token = typeof window !== 'undefined' ? localStorage.getItem('token') : null
    if (!token) return
    const interval = setInterval(() => {
      fetch(`${apiUrl}/api/auth/heartbeat`, {
        method: 'POST',
        headers: { 'Authorization': `Bearer ${token}` }
      }).catch(() => {})
    }, 60000)
    return () => clearInterval(interval)
  }, [])

  const getMainContentClasses = () => {
    // Em desktop usamos um layout em flex para dividir a tela, sem sobreposição.
    // Mantemos o fallback de margin-left apenas se for necessário para páginas legadas.
    if (sidebarState.isMobile) return 'ml-0'
    return 'ml-0'
  }

  return (
    <SidebarProvider>
      <div className="min-h-screen bg-gradient-to-br from-gray-50 via-blue-50 to-indigo-50 dark:from-gray-900 dark:via-gray-800 dark:to-gray-900">
        <div className="flex min-h-screen">
        {/* Sidebar integra no fluxo (sólida) no desktop; off-canvas no mobile */}
        <FinanceSidebar
          collapsed={sidebarState.collapsed}
          isMobile={sidebarState.isMobile}
          setCollapsed={(next?: boolean) =>
            setSidebarState(prev => ({
              ...prev,
              collapsed: typeof next === 'boolean' ? next : !prev.collapsed,
            }))
          }
        />

        {/* Main Content */}
        <div className={`flex-1 min-w-0 transition-all duration-300 ${getMainContentClasses()}`}>
          <TopbarSearch />
          <div className="p-6 mx-auto max-w-7xl">
            <div className="flex items-center justify-between gap-4">
              <Breadcrumb />
              <UserStatusToggle />
            </div>
            <div className="mt-4">
              {children}
            </div>
          </div>
        </div>
      </div>
      {/* fecha container de fundo */}
      </div>
    </SidebarProvider>
  )
} 