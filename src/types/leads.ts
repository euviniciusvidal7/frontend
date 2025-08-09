export interface Lead {
  id: string
  nome: string | null
  contato: string | null
  status: string | null
  rec?: boolean
  created_at?: string
  // Campos opcionais usados em admin e vendedor
  arquivo?: string
  hora_chegada?: string
  tipo?: string
  perguntas_feitas?: string[]
  conversa_ia?: any[]
  pacote_escolhido?: string | null
  endereco?: string | null
}


