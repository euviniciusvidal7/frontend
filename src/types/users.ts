export interface VendedorStatus {
  id: string
  login: string
  nome_completo: string
  online: boolean
  ultimo_acesso: string
  nivel_acesso: string
}

export interface VendedorPresencaStat {
  user_id: string
  segundos_online_hoje: number
}


