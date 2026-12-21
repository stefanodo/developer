// Configuración central de uxui media.
// Dominio actual PROVISIONAL (vercel.app). Al tener dominio definitivo, cambiar
// `site` aquí, en astro.config.mjs, public/robots.txt, public/sitemap.xml y
// public/llms.txt, y actualizar canonical/OG/schema de las páginas.
export const site = {
  name: 'uxui media',
  url: 'https://developer-iota-ten.vercel.app',
  instagram: 'https://www.instagram.com/uxuimedia',
  // Verificación buscadores: pegar los códigos cuando Stefano los genere.
  googleSiteVerification: '', // Search Console > etiqueta HTML
  bingSiteVerification: '', // Bing Webmaster Tools > metaetiqueta msvalidate.01
  // Datos legales/fiscales: COMPLETAR con datos reales antes de facturar.
  legal: {
    titular: '[COMPLETAR: titular — autónomo o sociedad]',
    nif: '[COMPLETAR: NIF/CIF]',
    direccion: '[COMPLETAR: dirección postal en Madrid]',
    email: '[COMPLETAR: email de contacto y privacidad]',
    registro: '[COMPLETAR: registro mercantil, si es sociedad]',
  },
};
