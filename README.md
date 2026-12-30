# Site da Personal Contabilidade

Next.js 16 (App Router), TypeScript e Tailwind CSS 4. Requer Node.js 20.9 ou superior.

## Rodar localmente

```bash
npm install
npm run dev
```

Abra http://localhost:3000. Neste modo, os rascunhos de artigos aparecem.

Para testar a versão final:

```bash
npm run lint && npm run build && npm start
```

## Onde editar

| O quê | Arquivo |
|---|---|
| Contatos, horário, Onvio, redes sociais, CNPJ, CRC, equipe e números | `src/config/site.ts` |
| Calendário mensal | `src/content/calendar.ts` |
| Serviços (cada um gera uma página, um card e um item do submenu) | `src/content/services.ts` |
| Parceiros | `src/components/sections/Partners.tsx` |
| Cronograma da Reforma Tributária | `src/content/tax-reform.ts` |
| Artigos | `src/content/articles/articles.ts` |
| Cores e fontes | `src/app/globals.css` |
| Logo | `public/logo-personal-contabilidade.png` |

Campos com `null` em `site.ts` ficam ocultos no site até serem preenchidos.

### Publicar um mês do calendário

Copie o bloco do mês anterior em `calendar.ts`, troque `month` e confira cada data. O site troca de mês sozinho. A partir de fevereiro de 2027, substitua PIS/Cofins pela CBS e confira o vencimento.

### Publicar um artigo

Revise o texto e troque `approved: false` por `approved: true`. Com o primeiro artigo aprovado, "Conteúdos" aparece no menu.

## Publicar

1. Envie esta pasta para um repositório no GitHub.
2. Na Vercel, importe o repositório. As configurações são detectadas automaticamente.
3. Em **Settings > Domains**, adicione `personalcontabilidade.com.br` e siga as instruções de DNS.
4. Cadastre `https://personalcontabilidade.com.br/sitemap.xml` no Google Search Console.

O plano gratuito da Vercel é para uso não comercial. Confira as condições antes de publicar. Qualquer hospedagem com Node.js também serve, com `npm run build` e `npm start`.

## Antes de publicar

- [ ] Testar o botão "Área do Cliente" com um acesso de cliente
- [ ] Grafia da rua ("Abott" ou "Abbott")
- [ ] E-mail e redes sociais
- [ ] Condições da apólice do seguro e dos descontos com parceiros
- [ ] Revisão dos artigos e da Política de Privacidade
