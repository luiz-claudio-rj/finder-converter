// Gera as páginas de guia em docs/<endereço>/index.html e atualiza o docs/sitemap.xml.
// Uso: node site/gerar-guias.mjs   (o texto de cada guia fica em site/guias.mjs)
import { writeFileSync, mkdirSync } from 'node:fs';
import { dirname, join } from 'node:path';
import { fileURLToPath } from 'node:url';
import { guias, HOJE } from './guias.mjs';

const BASE = 'https://converter.oluiz.dev/';
const DOCS = join(dirname(fileURLToPath(import.meta.url)), '..', 'docs');
const INSTALAR = 'brew install luiz-claudio-rj/tap/finder-converter';
const semTags = s => s.replace(/<[^>]+>/g, '').replace(/&nbsp;/g, ' ').replace(/\s+/g, ' ').trim();
const json = o => JSON.stringify(o, null, 2).replace(/</g, '\\u003c');

function pagina(g) {
  const url = BASE + g.slug + '/';
  const outros = guias.filter(o => o.slug !== g.slug);
  const dados = [
    {
      '@context': 'https://schema.org', '@type': 'Article',
      headline: g.h1, description: g.descricao, inLanguage: 'pt-BR', url,
      image: BASE + 'og.png', datePublished: g.publicado || HOJE, dateModified: HOJE,
      author: { '@type': 'Person', name: 'Luiz Claudio', url: 'https://oluiz.dev/' },
      about: { '@type': 'SoftwareApplication', name: 'Converter', url: BASE, operatingSystem: 'macOS' },
    },
    {
      '@context': 'https://schema.org', '@type': 'BreadcrumbList',
      itemListElement: [
        { '@type': 'ListItem', position: 1, name: 'Converter', item: BASE },
        { '@type': 'ListItem', position: 2, name: g.curto, item: url },
      ],
    },
    {
      '@context': 'https://schema.org', '@type': 'FAQPage',
      mainEntity: g.perguntas.map(([q, r]) => ({ '@type': 'Question', name: q, acceptedAnswer: { '@type': 'Answer', text: semTags(r) } })),
    },
  ];
  let n = 0;
  const cmd = c => `<div class="cmd"><code id="c${++n}">${c}</code><button class="copiar" type="button" data-copiar="c${n}">Copiar</button></div>`;

  return `<!doctype html>
<html lang="pt-BR">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
<title>${g.titulo}</title>
<meta name="description" content="${g.descricao}">
<link rel="canonical" href="${url}">
<meta name="theme-color" content="#1F2B52">
<meta name="color-scheme" content="light">
<meta property="og:type" content="article">
<meta property="og:locale" content="pt_BR">
<meta property="og:site_name" content="Converter para Mac">
<meta property="og:title" content="${g.h1}">
<meta property="og:description" content="${g.descricao}">
<meta property="og:url" content="${url}">
<meta property="og:image" content="${BASE}og.png">
<meta property="og:image:width" content="1200">
<meta property="og:image:height" content="630">
<meta property="og:image:alt" content="Menu do Finder com a opção Converter e a janela de progresso mostrando Pronto">
<meta name="twitter:card" content="summary_large_image">
<link rel="icon" href="../favicon.svg" type="image/svg+xml">
<link rel="preconnect" href="https://fonts.googleapis.com">
<link rel="preconnect" href="https://fonts.gstatic.com" crossorigin>
<link href="https://fonts.googleapis.com/css2?family=Instrument+Sans:wght@400;600;700&family=Bricolage+Grotesque:opsz,wght@12..96,700;12..96,800&display=swap" rel="stylesheet">
<link rel="stylesheet" href="../guia.css">
<script type="application/ld+json">
${json(dados)}
</script>
</head>
<body style="--c: var(--${g.cor})">
<a class="skip" href="#conteudo">Pular para o conteúdo</a>
<header class="top">
  <div class="wrap">
    <nav aria-label="Principal">
      <a class="brand" href="../">
        <svg viewBox="0 0 32 32" aria-hidden="true"><rect width="32" height="32" rx="8" fill="#fff"/><path d="M9 12h11l-3-3M23 20H12l3 3" fill="none" stroke="#1F2B52" stroke-width="2.6" stroke-linecap="round" stroke-linejoin="round"/></svg>
        Converter
      </a>
      <a href="../#instalar">Instalar grátis</a>
    </nav>
  </div>
</header>

<main id="conteudo">
<div class="wrap">
  <nav class="migalhas" aria-label="Você está em">
    <ol><li><a href="../">Converter</a></li><li aria-current="page">${g.curto}</li></ol>
  </nav>
  <article>
    <h1>${g.h1}</h1>
    <div class="resposta"><p>${g.resposta}</p></div>

    <h2>Passo a passo com o Converter</h2>
    <ol class="passos">
${g.passos.map(p => `      <li><p>${p}</p></li>`).join('\n')}
    </ol>

${g.secoes.map(s => `    <h2>${s.titulo}</h2>\n${s.texto.map(t => t.startsWith('$ ') ? '    ' + cmd(t.slice(2)) : t.startsWith('<') ? '    ' + t : `    <p>${t}</p>`).join('\n')}`).join('\n\n')}

    <section class="faq" aria-labelledby="t-faq">
      <h2 id="t-faq">Perguntas frequentes</h2>
${g.perguntas.map(([q, r]) => `      <details><summary>${q}</summary><p>${r}</p></details>`).join('\n')}
    </section>
  </article>
</div>

<section class="instalar" aria-labelledby="t-instalar">
  <div class="wrap">
    <h2 id="t-instalar">Instale o Converter em um minuto</h2>
    <p>Grátis, de código aberto e sem enviar nada para a internet. Com o <a href="https://brew.sh/pt-br/">Homebrew</a>, é um comando só: ele instala o app, liga a opção Converter no Finder e traz o ffmpeg junto.</p>
    ${cmd(INSTALAR)}
    <p>Funciona do macOS 13 Ventura em diante, em Macs Intel e Apple Silicon. <a href="../">Veja tudo o que ele converte</a>.</p>
  </div>
</section>

<section class="outros" aria-labelledby="t-outros">
  <div class="wrap">
    <h2 id="t-outros">Outros guias</h2>
    <ul>
${outros.map(o => `      <li><a href="../${o.slug}/">${o.h1}</a></li>`).join('\n')}
    </ul>
  </div>
</section>
</main>

<footer>
  <div class="wrap">Converter, feito por <a href="https://oluiz.dev/">Luiz Claudio</a>. Licença MIT. Usa <a href="https://ffmpeg.org">FFmpeg</a> e <a href="https://developers.google.com/speed/webp">libwebp</a>. Não é afiliado à Apple.</div>
</footer>
<script>
document.querySelectorAll('[data-copiar]').forEach(b => b.addEventListener('click', () => {
  navigator.clipboard.writeText(document.getElementById(b.dataset.copiar).textContent).then(() => {
    b.textContent = 'Copiado'; setTimeout(() => (b.textContent = 'Copiar'), 1800);
  });
}));
</script>
</body>
</html>
`;
}

for (const g of guias) {
  const arq = join(DOCS, g.slug, 'index.html');
  mkdirSync(dirname(arq), { recursive: true });
  writeFileSync(arq, pagina(g));
  console.log('ok', g.slug);
}

const urls = [{ loc: BASE, pri: '1.0' }, ...guias.map(g => ({ loc: BASE + g.slug + '/', pri: '0.8' }))];
writeFileSync(join(DOCS, 'sitemap.xml'), `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">
${urls.map(u => `  <url>\n    <loc>${u.loc}</loc>\n    <lastmod>${HOJE}</lastmod>\n    <priority>${u.pri}</priority>\n  </url>`).join('\n')}
</urlset>
`);
console.log('ok sitemap');
