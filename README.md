# Jolie Boutique

Vitrine da Jolie Boutique — moda íntima e lingerie em Leme-SP, com catálogo e vendas pelo WhatsApp. Sem carrinho e sem pagamento online: cada peça leva a uma conversa no WhatsApp.

- Site: Leme-SP, envio para todo o Brasil
- WhatsApp: (19) 99508-6836 — https://wa.me/5519995086836
- Instagram: https://instagram.com/jo_lie.boutique

## Desenvolvimento

```sh
npm i
npm run dev
npm run build
```

Feito com TanStack Start, React, TypeScript e Tailwind CSS, com componentes shadcn/ui.

## Imagens

As fotos dos produtos são assets do Lovable, referenciadas por `src/assets/*.asset.json` (URLs `/__l5e/assets-v1/...`). Elas carregam quando o site é servido pelo Lovable. Para hospedar o site fora do Lovable (Vercel, Netlify etc.), baixe as imagens do editor do Lovable, coloque-as em `public/` e troque as importações em `src/routes/index.tsx` por caminhos locais.

## Origem

Código exportado do projeto Lovable "Jolie Boutique Online" em 2026-12-09 e redesenhado no GitHub em estilo editorial (hero em tela cheia, categorias, seção de destaque e mais vendidos).
