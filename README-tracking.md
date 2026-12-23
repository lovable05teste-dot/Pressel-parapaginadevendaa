# Rastreamento da pressel

As 38 páginas carregam `/tracking.js`, com o mesmo dashboard UTMify da loja:
`6b2214dc2507c8a8676955f1`.

- PageView e ViewContent continuam sob responsabilidade do pixel oficial da UTMify.
- O script oficial de UTMs usa as proteções de `xcod/sck` e subids.
- Os links mantêm os parâmetros recebidos na URL entre pressel e loja.
- Continuar envia ProductClick quando o pixel está disponível. O texto oculto
  “comprar” foi removido para não sugerir início de checkout na pressel.
- InitiateCheckout continua no fluxo de checkout da loja.

Verificação sem instalar dependências: `node scripts/verify-tracking.cjs`.
O teste usa um navegador simulado e não envia eventos reais ao Meta.

As alterações locais precisam ser publicadas no projeto Vercel conectado a este
repositório. A confirmação de recebimento e atribuição depende dos Eventos de
Teste do Meta e da configuração do dashboard UTMify.
