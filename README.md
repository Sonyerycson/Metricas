# Clone Dashboard (Next.js + Tailwind)

Este é um scaffold inicial com sidebar lateral, dashboards de métricas e exportação para PDF (client-side).

Setup local
1. Instale dependências:
   - npm install
2. Rode em desenvolvimento:
   - npm run dev
3. Build:
   - npm run build
   - npm run start

Dependências importantes
- html2canvas, jspdf — export PDF no cliente.
- SWR (opcional) para fetch de dados.

Conectar ao banco
- Recomendo Supabase para início: crie projeto, cole as variáveis em `.env` (NEXT_PUBLIC_SUPABASE_URL, NEXT_PUBLIC_SUPABASE_ANON_KEY) e crie rotas API que consultem o banco.
- Alternativa: PostgreSQL/Prisma — preparar prisma schema e variáveis de ambiente para DATABASE_URL.

Deploy (Netlify)
- Netlify tem suporte a Next.js com o plugin oficial. No painel do Netlify:
  - Conecte o repo.
  - Build command: `npm run build`
  - Publish directory: `.next`
  - Ative o plugin "Next on Netlify" (se necessário).
- Observação: Vercel tem integração nativa mais simples para Next.js.

Deploy (Hostgator)
- Hostgator geralmente serve sites estáticos. Você pode gerar um `next export` (npm run export) e subir o diretório `out/` como site estático no Hostgator. Limitações: sem SSR/API server (a menos que use um VPS e rode `next start`).

Export PDF
- O botão usa html2canvas + jsPDF para capturar o conteúdo do DOM e gerar PDF client-side. Para páginas longas, podemos paginar a imagem em múltiplas páginas PDF.

Próximos passos recomendados
- Conectar backend (Supabase / Postgres) e substituir a rota /api/metrics por queries reais.
- Criar páginas de configuração e filtros dos dashboards (intervalo de datas).
- Adicionar autenticação quando for monetizar (NextAuth, Clerk ou Auth.js).
- Ajustes de impressão (CSS @media print) para melhor qualidade PDF.
