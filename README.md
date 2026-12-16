# Bem Disfarçado — Magic Cuts (Link in Bio)

Mini site estático, mobile-first, editorial e otimizado para SEO técnico e SEO local da barbearia **Bem Disfarçado — Magic Cuts** (Icoaraci, Belém — PA).

## Estrutura do projeto

```text
.
├── index.html                     # HTML5 semântico, SEO, Open Graph, Twitter Cards e Schema.org JSON-LD
├── robots.txt                     # Diretivas de rastreamento (pronto para sitemap definitivo)
├── sitemap.xml                    # Template XML pronto para receber o domínio definitivo
├── site.webmanifest               # Manifesto web com ícones de 192×192 e 512×512
├── vercel.json                    # Cabeçalhos de cache e segurança para publicação na Vercel
├── favicon.ico                    # Favicon multi-resolução (16×16, 32×32 e 48×48) do selo circular
├── css/
│   └── styles.css                 # Sistema visual, fundo fotográfico WebP e sobreposição
├── js/
│   ├── config.js                  # Configuração centralizada (seo.siteUrl, contatos, links, serviços, horários)
│   └── app.js                     # Renderização, acordeões e sincronização dinâmica de SEO/JSON-LD
└── assets/
    ├── logo.webp                  # Logo oficial (Est. 2023) em WebP transparente
    ├── logo.jpg                   # Logo oficial (Est. 2023) com fundo (usada no Schema.org)
    ├── og-share.jpg               # Imagem de compartilhamento Open Graph / Twitter (1200×630)
    ├── favicon-16x16.png          # Selo circular 16×16
    ├── favicon-32x32.png          # Selo circular 32×32
    ├── favicon-192x192.png        # Selo circular 192×192
    ├── favicon-512x512.png        # Selo circular 512×512
    ├── apple-touch-icon.png       # Ícone Apple Touch 180×180
    ├── barbershop-bg.webp         # Fotografia de fundo otimizada (desktop)
    ├── barbershop-bg-mobile.webp  # Fotografia de fundo otimizada (mobile)
    └── README.md
```

## Configurações pendentes ao ativar o domínio definitivo

1. **URL de produção centralizada**: preencha `seo.siteUrl` em `js/config.js` com o domínio definitivo em HTTPS. (Enquanto vazio, nenhuma URL fictícia é emitida e o site resolve automaticamente a origem ativa da hospedagem.)
2. **Metadados estáticos para crawlers sem JS**: ao ativar o domínio definitivo, adicione `<link rel="canonical">` e atualize `og:url`, `og:image` e `twitter:image` para URLs absolutas em `index.html`, além de descomentar a diretiva `Sitemap:` em `robots.txt` e incluir o `<url><loc>` em `sitemap.xml`.
3. **Google Search Console**: descomente `<meta name="google-site-verification">` em `index.html`, cole seu código de verificação e envie `sitemap.xml`.
4. **Perfil da Empresa no Google (quando recuperado)**: preencha `location.googleMapsUrl` e `links.googleReviewsUrl` em `js/config.js`. O SEO atual não depende dessa recuperação.
5. **Dados comerciais opcionais**: preencha `services`, `hours` (com `schemaDays`, `opens`, `closes`), `location.postalCode` e `location.geo` em `js/config.js` quando confirmados.

## Publicação

Projeto 100% estático (HTML, CSS e JavaScript Vanilla), pronto para publicação direta na Vercel, Netlify, Cloudflare Pages ou GitHub Pages sem etapa de build.
