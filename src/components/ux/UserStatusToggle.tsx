"use client"

import { useEffect, useMemo, useState } from 'react'
import { Switch } from '@/components/ui/Switch'
import { api } from '@/lib/api'
import toast from 'react-hot-toast'

function getRole(): string {
  try {
    if (typeof window === 'undefined') return ''
    const cargo = localStorage.getItem('cargo')
    if (cargo) return String(cargo).toLowerCase()
    const userRaw = localStorage.getItem('user')
    const user = userRaw ? JSON.parse(userRaw) : null
    return String(user?.nivel_acesso || '').toLowerCase()
  } catch {
    return ''
  }
}

export default function UserStatusToggle() {
  const [loading, setLoading] = useState(true)
  const [updating, setUpdating] = useState(false)
  const [online, setOnline] = useState(false)
  const role = useMemo(() => getRole(), [])

  const isVendedor = ['vendedor', 'recuperacao', 'vendas'].includes(role)

  useEffect(() => {
    if (!isVendedor) return
    let mounted = true
    ;(async () => {
      try {
        const resp = await api.get('/api/admin/vendedor/status', true)
        if (resp.ok) {
          const json = await resp.json()
          if (mounted) setOnline(!!json?.data?.online)
        }
      } catch {}
      finally {
        if (mounted) setLoading(false)
      }
    })()
    return () => { mounted = false }
  }, [isVendedor])

  if (!isVendedor) return null

  const toggle = async (next: boolean) => {
    try {
      setUpdating(true)
      const resp = await api.post('/api/admin/vendedor/toggle-online', { status: next }, true)
      if (resp.ok) {
        setOnline(next)
        toast.success(next ? 'Você está Online' : 'Você está Offline')
      } else {
        toast.error('Não foi possível atualizar seu status')
      }
    } catch {
      toast.error('Erro ao atualizar status')
    } finally {
      setUpdating(false)
    }
  }

  return (
    <div className="flex items-center gap-2 text-sm">
      <span className="text-gray-600 dark:text-gray-400">Status:</span>
      <div className="flex items-center gap-2">
        <Switch checked={online} onCheckedChange={toggle} disabled={loading || updating} />
        <span className="font-medium">
          {online ? 'Online' : 'Offline'}
        </span>
      </div>
    </div>
  )
}


