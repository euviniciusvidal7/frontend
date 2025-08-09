"use client"

import { ReactNode } from 'react'

export default function AdminLayout({ children }: { children: ReactNode }) {
  // As páginas em /admin já aplicam sua própria estrutura (ProtectedRoute + FinanceLayout).
  // Mantemos o layout simples para evitar sidebars duplicadas.
  return children
}


