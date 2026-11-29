// Texto dos guias. Cada um vira converter.oluiz.dev/<slug>/ (rode node site/gerar-guias.mjs).
// Escreva para quem chegou pela busca: a resposta primeiro, depois o passo a passo,
// e o caminho que já vem no macOS, quando existir, contado com honestidade.
export const HOJE = '2026-11-29';

const m = t => `<span class="menu">${t}</span>`;
const ABRIR = `Clique com o botão direito no arquivo no Finder e vá em ${m('Ações Rápidas › Converter…')}. Pode selecionar vários de uma vez.`;
const PRONTO = `Clique em ${m('Converter')}. A janela mostra cada passo e o tempo restante, e o arquivo novo aparece ao lado do original, com o mesmo nome. O original não é alterado.`;

export const guias = [
  {
    slug: 'converter-mov-para-mp4-no-mac',
    cor: 'video',
    curto: 'MOV para MP4',
    titulo: 'Como converter MOV para MP4 no Mac (grátis e sem upload)',
    descricao: 'Converta vídeo MOV do iPhone ou do QuickTime para MP4 no Mac com o botão direito do Finder, sem site e sem enviar o vídeo para a internet. Passo a passo e o que já vem no macOS.',
    h1: 'Como converter MOV para MP4 no Mac',
    resposta: `Clique com o botão direito no vídeo, vá em ${m('Ações Rápidas › Converter…')} e escolha ${m('MP4 (H.264)')}. O MP4 sai ao lado do MOV, com o mesmo nome, e tudo acontece no seu Mac, sem enviar o vídeo para nenhum site.`,
    passos: [
      ABRIR,
      `Em ${m('Formato')}, escolha ${m('MP4 (H.264)')}. É o MP4 que abre em qualquer lugar: Windows, Android, WhatsApp, YouTube e sites de envio. Se o destino aceitar e você quiser um arquivo menor, use ${m('MP4 comprimido (HEVC)')}.`,
      `Em ${m('Resolução')}, deixe ${m('Original')} para manter o tamanho da imagem, ou escolha ${m('1080p (Full HD)')} ou ${m('720p (HD)')} para um arquivo mais leve. O Converter nunca aumenta um vídeo menor.`,
      `Quer mais rapidez? Em ${m('Velocidade')}, escolha ${m('Rápida (chip do Mac)')}. Num MacBook com M1, um vídeo de 20 segundos do iPhone ficou pronto em 14 segundos, contra 32 no modo normal.`,
      PRONTO,
    ],
    secoes: [
      {
        titulo: 'Vídeo do iPhone saindo com as cores lavadas?',
        texto: [
          'Os iPhones gravam em HDR (Dolby Vision) por padrão. Muitos conversores ignoram isso e o MP4 sai pálido, com o céu acinzentado. O Converter percebe quando o vídeo é HDR e ajusta as cores para o padrão comum (SDR) com o conversor da própria Apple antes de gerar o MP4. Não precisa marcar nada.',
        ],
      },
      {
        titulo: 'Dá para fazer sem instalar nada?',
        texto: [
          `Mais ou menos. O macOS tem a opção ${m('Codificar Arquivos de Vídeo Selecionados')} no menu do botão direito, mas ela gera um arquivo <code>.m4v</code> (com H.264) ou <code>.mov</code> (com HEVC), não um <code>.mp4</code>. O <code>.m4v</code> quase sempre funciona como MP4, mas alguns sites e apps recusam a extensão. O QuickTime Player, em ${m('Arquivo › Exportar como')}, só salva em <code>.mov</code>.`,
          'Se você usa o Terminal e já tem o ffmpeg, este comando faz a conversão (troque os nomes dos arquivos):',
          '$ ffmpeg -i video.mov -c:v libx264 -crf 20 -c:a aac video.mp4',
        ],
      },
    ],
    perguntas: [
      ['Converter MOV para MP4 perde qualidade?', 'Um pouco, porque o vídeo é codificado de novo. Com a qualidade Alta e a resolução Original, a diferença não aparece a olho nu. O MOV original continua intacto ao lado do MP4.'],
      ['Qual a diferença entre MOV e MP4?', 'Os dois guardam vídeo e áudio. O MOV é o formato da Apple, que o iPhone e o QuickTime usam; o MP4 é o padrão que abre em quase tudo. Por isso vale converter antes de mandar o vídeo para quem não usa Mac ou iPhone.'],
      ['Dá para converter vários vídeos de uma vez?', 'Sim. Selecione todos no Finder e use o botão direito uma vez só. Cada vídeo vira um MP4 ao lado do original.'],
      ['Preciso enviar o vídeo para algum site?', 'Não. O Converter roda no seu Mac, com o ffmpeg e ferramentas do próprio macOS. O vídeo não sai do computador, o que também evita limite de tamanho e espera de upload.'],
    ],
  },

  {
    slug: 'comprimir-video-para-whatsapp-no-mac',
    cor: 'video',
    curto: 'Vídeo para o WhatsApp',
    titulo: 'Como diminuir um vídeo para mandar no WhatsApp pelo Mac (16 MB)',
    descricao: 'Comprima um vídeo no Mac para ficar abaixo de 16 MB e mandar no WhatsApp, com o botão direito do Finder. Também tem 8 MB para o Discord e 25 MB para e-mail. Grátis e sem upload.',
    h1: 'Como diminuir um vídeo para mandar no WhatsApp pelo Mac',
    resposta: `Clique com o botão direito no vídeo, vá em ${m('Ações Rápidas › Converter…')}, escolha ${m('MP4 (H.264)')} e o limite ${m('16 MB (WhatsApp)')}. O Converter calcula a compressão para o arquivo ficar abaixo de 16 MB e, se o vídeo for longo, reduz a resolução sozinho.`,
    passos: [
      ABRIR,
      `Em ${m('Formato')}, escolha ${m('MP4 (H.264)')}, que toca em qualquer celular.`,
      `Em ${m('Limite')}, escolha ${m('16 MB (WhatsApp)')}. Também tem ${m('8 MB (Discord)')}, ${m('25 MB (e-mail)')}, 50 MB, 100 MB e ${m('Outro valor…')}, para digitar o seu.`,
      'Não precisa mexer na resolução: o vídeo é comprimido em duas passadas, a primeira mede o vídeo e a segunda acerta o tamanho. Se a qualidade fosse ficar baixa demais, a resolução é reduzida e a janela avisa.',
      PRONTO,
    ],
    secoes: [
      {
        titulo: 'Por que 16 MB?',
        texto: [
          'Durante anos, 16 MB foi o limite de vídeo do WhatsApp, e continua sendo uma boa medida: o vídeo sobe rápido mesmo com internet fraca, toca dentro da conversa e não lota o celular de quem recebe. O WhatsApp aceita arquivos maiores hoje, mas comprime o vídeo do jeito dele, e você não controla o resultado.',
          'Para ter uma ideia: em 720p, cabe por volta de um minuto de vídeo com boa qualidade em 16 MB. Vídeos de vários minutos cabem também, com resolução menor.',
        ],
      },
      {
        titulo: 'Dá para fazer sem instalar nada?',
        texto: [
          `O QuickTime Player diminui o vídeo em ${m('Arquivo › Exportar como › 720p')} ou ${m('480p')}, mas não deixa escolher o tamanho final do arquivo. Você exporta, confere o tamanho e, se passou, tenta de novo com uma resolução menor.`,
          'No Terminal, com o ffmpeg, dá para chegar perto com um comando como este. Ele deixa o vídeo bem menor, mas não garante que fique abaixo de 16 MB:',
          '$ ffmpeg -i video.mov -vf scale=-2:720 -c:v libx264 -crf 28 -preset slow -c:a aac -b:a 96k video-whatsapp.mp4',
        ],
      },
    ],
    perguntas: [
      ['O vídeo fica com qualidade ruim?', 'Depende da duração. Um vídeo de até um minuto fica bom em 16 MB. Quanto mais longo, menos dados sobram para cada segundo, e o Converter reduz a resolução para a imagem não ficar quadriculada.'],
      ['Funciona com vídeo gravado no iPhone?', 'Sim, e com as cores certas. Os iPhones gravam em HDR, e o Converter ajusta as cores antes de comprimir, para o vídeo não chegar pálido no WhatsApp.'],
      ['Também serve para o Discord e para e-mail?', 'Sim. Escolha 8 MB (Discord) ou 25 MB (e-mail) no Limite, ou Outro valor… para qualquer tamanho.'],
      ['Meu vídeo é enviado para algum servidor?', 'Não. A compressão acontece no seu Mac e nada sai do computador.'],
    ],
  },

  {
    slug: 'converter-heic-para-jpg-no-mac',
    cor: 'image',
    curto: 'HEIC para JPG',
    titulo: 'Como converter HEIC para JPG no Mac (várias fotos de uma vez)',
    descricao: 'Converta fotos HEIC do iPhone para JPG no Mac com o botão direito do Finder, uma ou várias de uma vez. Também mostra o que já vem no macOS e como fazer o iPhone salvar em JPG.',
    h1: 'Como converter HEIC para JPG no Mac',
    resposta: `Selecione as fotos no Finder, clique com o botão direito, vá em ${m('Ações Rápidas › Converter…')} e escolha ${m('JPG')}. As fotos em JPG aparecem ao lado das originais, que continuam como estão.`,
    passos: [
      ABRIR,
      `Em ${m('Formato')}, escolha ${m('JPG')}. Se a imagem tiver fundo transparente, prefira ${m('PNG')}.`,
      `Em ${m('Tamanho')}, deixe ${m('Original')} ou escolha o lado maior da foto (${m('2048 px')}, ${m('1920 px')}, ${m('1280 px')}…) para arquivos bem mais leves, bons para mandar por e-mail ou subir em sites.`,
      `Em ${m('Qualidade')}, ${m('Alta')} mantém a foto quase idêntica; ${m('Baixa (arquivo menor)')} economiza espaço.`,
      PRONTO,
    ],
    secoes: [
      {
        titulo: 'Dá para fazer sem instalar nada?',
        texto: [
          `Sim. Do macOS 12 Monterey em diante, o Finder tem a Ação Rápida ${m('Converter Imagem')}: botão direito na foto, ${m('Ações Rápidas › Converter Imagem')}, formato JPEG. Para o básico, ela resolve. O Converter acrescenta WebP, AVIF e PDF, três níveis de qualidade e o mesmo menu para vídeo e áudio.`,
          `Também dá para abrir a foto no Pré-Visualização e usar ${m('Arquivo › Exportar')}, uma por vez. No Terminal, o comando <code>sips</code>, que já vem no macOS, converte sem instalar nada:`,
          '$ sips -s format jpeg foto.heic --out foto.jpg',
        ],
      },
      {
        titulo: 'Como fazer o iPhone salvar em JPG',
        texto: [
          `Se você prefere que as fotos já saiam em JPG, no iPhone vá em ${m('Ajustes › Câmera › Formatos')} e escolha ${m('Mais Compatível')}. As fotos novas passam a ser JPG, e ocupam mais espaço no celular.`,
        ],
      },
    ],
    perguntas: [
      ['O que é HEIC?', 'É o formato de foto do iPhone desde o iOS 11. Ocupa por volta da metade do espaço de um JPG com a mesma qualidade, mas muitos sites, o Windows antigo e vários programas não abrem.'],
      ['Converter HEIC para JPG perde qualidade?', 'O JPG comprime com perda, mas com a qualidade Alta a diferença não aparece. A foto HEIC original não é alterada.'],
      ['Dá para converter várias fotos de uma vez?', 'Sim. Selecione todas no Finder e use o botão direito uma vez. Cada foto vira um JPG ao lado da original.'],
      ['Também converte PNG, WebP e outros para JPG?', 'Sim. O Converter lê HEIC, PNG, JPG, TIFF, WebP e outros formatos de imagem, e converte para JPG, PNG, WebP, HEIC, AVIF ou PDF.'],
    ],
  },

  {
    slug: 'extrair-audio-de-video-no-mac',
    cor: 'audio',
    curto: 'Áudio de vídeo em MP3',
    titulo: 'Como extrair o áudio de um vídeo em MP3 no Mac (grátis)',
    descricao: 'Tire o áudio de um vídeo MP4, MOV ou MKV e salve em MP3 ou M4A no Mac, com o botão direito do Finder. Sem site, sem upload e grátis.',
    h1: 'Como extrair o áudio de um vídeo em MP3 no Mac',
    resposta: `Clique com o botão direito no vídeo, vá em ${m('Ações Rápidas › Converter…')} e escolha ${m('MP3 (só o áudio)')}. O MP3 sai ao lado do vídeo, com o mesmo nome.`,
    passos: [
      ABRIR,
      `Em ${m('Formato')}, escolha ${m('MP3 (só o áudio)')}, que toca em qualquer aparelho, ou ${m('M4A (só o áudio)')}, que soa um pouco melhor no mesmo tamanho e abre bem em iPhone e Mac.`,
      `Em ${m('Qualidade')}, ${m('Alta')} é a melhor para música; ${m('Baixa (arquivo menor)')} basta para voz, como aulas e reuniões.`,
      PRONTO,
    ],
    secoes: [
      {
        titulo: 'Dá para fazer sem instalar nada?',
        texto: [
          `Em M4A, sim. No QuickTime Player, abra o vídeo e use ${m('Arquivo › Exportar como › Somente Áudio')}. O resultado é um arquivo <code>.m4a</code>. O macOS não salva em MP3 sozinho.`,
          'No Terminal, com o ffmpeg, este comando tira o áudio em MP3:',
          '$ ffmpeg -i video.mp4 -vn -c:a libmp3lame -q:a 2 audio.mp3',
        ],
      },
    ],
    perguntas: [
      ['MP3 ou M4A?', 'MP3 abre em qualquer lugar, de carro a caixinha de som. M4A tem som um pouco melhor no mesmo tamanho e é o formato que o iPhone e o Mac usam. Na dúvida, MP3.'],
      ['Funciona com qualquer vídeo?', 'Funciona com MOV, MP4, MKV, WebM, AVI e outros formatos de vídeo que o ffmpeg lê, inclusive vídeos gravados no iPhone.'],
      ['Também converte áudio para MP3?', 'Sim. Arquivos de áudio como WAV, M4A, FLAC e OGG viram MP3, M4A, WAV, FLAC ou OGG pelo mesmo menu.'],
      ['O vídeo original é apagado?', 'Não. O áudio é salvo num arquivo novo ao lado do vídeo, que continua como estava.'],
    ],
  },

  {
    slug: 'converter-webp-para-jpg-no-mac',
    cor: 'image',
    curto: 'WebP para JPG',
    titulo: 'Como converter WebP para JPG ou PNG no Mac',
    descricao: 'Baixou uma imagem WebP e o programa não abre? Converta WebP para JPG ou PNG no Mac com o botão direito do Finder, uma ou várias de uma vez, sem site e sem upload.',
    h1: 'Como converter WebP para JPG ou PNG no Mac',
    resposta: `Clique com o botão direito na imagem, vá em ${m('Ações Rápidas › Converter…')} e escolha ${m('JPG')}, ou ${m('PNG')} se a imagem tiver fundo transparente. A imagem nova aparece ao lado da original.`,
    passos: [
      ABRIR,
      `Em ${m('Formato')}, escolha ${m('JPG')} para fotos ou ${m('PNG')} para prints, logos e imagens com fundo transparente.`,
      `Se quiser uma imagem menor, escolha o lado maior em ${m('Tamanho')} (${m('1920 px')}, ${m('1280 px')}…). O Converter nunca aumenta uma imagem pequena.`,
      PRONTO,
    ],
    secoes: [
      {
        titulo: 'Dá para fazer sem instalar nada?',
        texto: [
          `Sim, uma imagem por vez. Do macOS 11 Big Sur em diante, o Pré-Visualização abre WebP: abra a imagem e use ${m('Arquivo › Exportar')}, escolhendo JPEG ou PNG. Para várias imagens, o botão direito do Converter é mais rápido.`,
          'No Terminal, o <code>dwebp</code>, que vem com a libwebp (o Converter já instala), converte para PNG:',
          '$ dwebp imagem.webp -o imagem.png',
        ],
      },
    ],
    perguntas: [
      ['Por que tanta imagem da internet vem em WebP?', 'O WebP é um formato criado pelo Google que deixa as imagens menores e os sites mais rápidos. O problema é que vários programas, sites de envio e formulários ainda não aceitam.'],
      ['JPG ou PNG?', 'JPG para fotos: o arquivo fica menor. PNG para prints, ilustrações, logos e qualquer imagem com fundo transparente, que o JPG não guarda.'],
      ['E o contrário, converter JPG ou PNG para WebP?', 'Também dá. Escolha WebP no Formato para deixar imagens de site bem mais leves.'],
      ['A imagem é enviada para algum site?', 'Não. A conversão acontece no seu Mac, sem upload.'],
    ],
  },
];
