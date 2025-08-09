// Mock de serviço de rastreamento
// Mantém a assinatura esperada por pages/api/logistica/sincronizar.js

export type EventoRastreamento = {
  _CodigoEvento?: string | null
  _DescricaoEvento?: string | null
  _CodigoMotivo?: string | null
  _CodigoSituacao?: string | null
}

// Retorna um evento “estável”, mas com leve pseudo-aleatoriedade para testes
export async function consultarStatus(nObjecto: string): Promise<EventoRastreamento> {
  // Pseudo-aleatório simples com base no hash do objeto
  let acc = 0
  for (let i = 0; i < nObjecto.length; i++) acc = (acc + nObjecto.charCodeAt(i)) % 97
  const bucket = acc % 6

  switch (bucket) {
    case 0:
      return { _CodigoEvento: 'EMZ', _DescricaoEvento: 'Objeto em trânsito', _CodigoMotivo: null, _CodigoSituacao: 'TR' }
    case 1:
      return { _CodigoEvento: 'EMI', _DescricaoEvento: 'Objeto entregue - pago', _CodigoMotivo: null, _CodigoSituacao: 'OK' }
    case 2:
      return { _CodigoEvento: 'EMH', _DescricaoEvento: 'Objeto devolvido', _CodigoMotivo: 'H1', _CodigoSituacao: 'DV' }
    case 3:
      return { _CodigoEvento: 'EMV', _DescricaoEvento: 'Objeto devolvido ao remetente', _CodigoMotivo: 'V3', _CodigoSituacao: 'DV' }
    case 4:
      return { _CodigoEvento: 'ΕΜΗ', _DescricaoEvento: 'Objeto devolvido (variação)', _CodigoMotivo: 'G1', _CodigoSituacao: 'DV' }
    default:
      return { _CodigoEvento: null, _DescricaoEvento: 'Sem atualização', _CodigoMotivo: null, _CodigoSituacao: null }
  }
}


