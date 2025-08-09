"use client"

import { ReactNode } from 'react'

export default function VendedorLayout({ children }: { children: ReactNode }) {
  // As páginas do vendedor já rendem com ProtectedRoute + FinanceLayout
  return children
}


