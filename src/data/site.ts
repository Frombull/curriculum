// O domínio sem www redireciona para cá; canonical e sitemap precisam do endereço que responde.
export const SITE_URL = 'https://www.marcoditoro.com.br';

// PDFs do currículo em public/, gerados por cv/build.sh.
export const CV_PDF = {
  pt: '/CV_Marco_Di_Toro.pdf',
  en: '/CV_Marco_Di_Toro_EN.pdf',
} as const;
