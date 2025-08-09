---
name: Lovable - Recriar Frontend (moderno, mantendo integrações)
about: Briefing para o Lovable refazer SOMENTE o frontend mantendo rotas e contratos
title: "Lovable: Recriar frontend moderno mantendo rotas/contratos"
labels: enhancement, ui, lovable
assignees: ''
---

## Contexto
- Repositório base (mesmos arquivos da pasta local `frontend/`): https://github.com/euviniciusvidal7/frontend
- Referência visual/UX: https://github.com/TheOrcDev/orcish-dashboard/tree/main/app
- Objetivo: REFAZER SOMENTE O FRONTEND (Next.js + Tailwind) com visual moderno, mantendo rotas/contratos/integrações do repo base. Não criar backend.

## Regras críticas
- Não alterar contratos de API nem caminhos de rotas. Se sugerir ajustes, manter compatibilidade e documentar.
- Preservar fetches (Authorization Bearer quando aplicável) e SSE.
- Não introduzir Supabase/DB/CORS novos. Se CORS for necessário, documentar headers no backend ou criar proxy local mantendo compatibilidade.
- TypeScript sem `any`; sem warnings de hooks; dark mode; acessibilidade mínima.
- Validar em Preview; documentar que Live pode exigir redeploy.

## Rotas que DEVEM continuar funcionais
- /login
- /finance
- /admin/overview
- /admin/logistica
- /vendedor (+ subrotas)

## Entregáveis
- Tokens (radius/cores/sombras) e utilitários `.glass`/`.elevation-*`.
- `Sidebar` sólida (desktop) + off‑canvas (mobile, overlay + body lock).
- `Topbar` glass (blur, busca, ações, tema, sair).
- `StatsCard`/`SectionCard`/`DataTable` com motion (stagger), header sticky, zebra, hover e empty states.
- Tipagem estrita; build Next OK.
- README atualizado: dependências@versão, `.env.local` (modelo), comandos, mapeamento rotas↔endpoints, notas Preview vs Live/redeploy.

## .env.local (modelo)
```
NEXT_PUBLIC_API_URL=http://localhost:3001
# Se usar Supabase (não obrigatório):
NEXT_PUBLIC_SUPABASE_URL=
NEXT_PUBLIC_SUPABASE_ANON_KEY=
```

## Anti‑erros
- Preview ≠ Live: documentar redeploy ao final.
- Evitar "Try to Fix" em loop; trabalhar em fases curtas com plano → implementação → teste.

## Checklist de validação
- [ ] Rotas citadas OK
- [ ] Tema claro/escuro + responsividade (≥320px)
- [ ] Build Next (prod) OK
- [ ] README e `.env.local` claros


