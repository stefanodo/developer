# uxui media — productora de marketing en Madrid

Web de Stefano y Domenico Dell'Olio: fotografía para eventos, books de modelaje,
vídeos para artistas, podcasts, marketing digital, webs y agentes de IA.
Astro + Vercel. Producción provisional: https://developer-iota-ten.vercel.app

## SEO e IA (activo)
- Indexable: meta robots index,follow con max-image-preview/snippet en todas las páginas.
- `public/robots.txt` abierto a Google, Bing y crawlers de IA (GPTBot, OAI-SearchBot,
  ChatGPT-User, ClaudeBot, Claude-User, PerplexityBot, Perplexity-User,
  Google-Extended, Applebot-Extended, Meta-ExternalAgent, CCBot).
- `public/sitemap.xml` con las URL canónicas (las de servicio /fotografia/, /video/,
  /marketing/, /eventos/, /books/, /podcasts/, /artistas/ redirigen a anclas de
  /servicios/ en vercel.json y no van en el sitemap).
- `public/llms.txt` citable para agentes de IA.
- Schema.org en grafo: ProfessionalService, Person Stefano y Domenico,
  OfferCatalog de servicios, WebSite/WebPage y FAQPage en la home.
- IndexNow activo: clave en `public/41501c461621559dad1b938d49cd5f20.txt`. Tras publicar cambios, avisar con
  POST a https://api.indexnow.org/indexnow con host, key, keyLocation y urlList.

## Search Console y Bing (pendiente de Stefano, con su cuenta)
1. Google Search Console: añadir propiedad de prefijo de URL
   `https://developer-iota-ten.vercel.app`, verificar por etiqueta HTML y pasar el
   código para pegarlo en el <head> de las páginas (hueco comentado) y en
   `src/config/site.ts`. Enviar `sitemap.xml` y solicitar indexación de la home.
2. Bing Webmaster Tools: importar desde Search Console o verificar por
   metaetiqueta `msvalidate.01`; enviar el sitemap. IndexNow ya avisa a Bing.

## Dominio definitivo (cuando exista)
El vercel.app es provisional. Al tener dominio: cambiar `site` en
`astro.config.mjs` y `src/config/site.ts`, canonical/OG/schema de las páginas,
`public/robots.txt`, `public/sitemap.xml`, `public/llms.txt`, redirigir el
vercel.app al dominio y crear propiedades de dominio en Search Console/Bing.

## Legal y cookies
- Cero cookies, cero analítica, cero píxeles: no hay banner porque no hace falta.
  Solo localStorage técnico `uxui-theme` (modo claro/oscuro) e imágenes Unsplash.
- Páginas: /aviso-legal/, /privacidad/, /cookies/, /condiciones/.
- Formulario sin backend: copia el mensaje y abre Instagram; lleva información
  básica y casilla obligatoria de privacidad.
- Pendiente: rellenar datos fiscales reales en `src/config/site.ts` (titular,
  NIF/CIF, dirección, email, registro) y en las páginas legales, señal/cancelación/
  responsabilidad en /condiciones/, contratos de encargado si se activa backend o
  analítica, y revisión profesional antes de facturar. Si se activa analítica/ads,
  banner de consentimiento previo y actualización de /cookies/ antes de encenderlo.
