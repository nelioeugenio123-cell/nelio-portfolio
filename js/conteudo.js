// =====================================================================
//  CONTEÚDO DO SITE
//  Tudo o que muda no site (projetos, serviços, contactos) vem daqui.
//  Os textos abaixo são EXEMPLOS — troca-os pela tua informação.
// =====================================================================

window.CONTEUDO = {
  // Mostra o aviso "conteúdo de exemplo". Muda para false quando estiver tudo certo.
  rascunho: false,

  contacto: {
    whatsapp: "258842462749",   // só números, com indicativo
    email: "nelioeugenio123@gmail.com",
    instagram: "https://www.instagram.com/kaythe9in_/",
    facebook: "https://www.facebook.com/nelio.eugenio.chiulele.2025",
    linkedin: "https://www.linkedin.com/in/n%C3%A9lio-eug%C3%A9nio-chiulele-4907572a9/",
    behance: "",    // link completo (opcional; vazio = não aparece)
    local: "Moçambique"
  },

  servicos: {
    design: [
      { t: "Identidade visual", d: "Logótipo, cores, tipografia e um guia simples para usar a marca em todo o lado." },
      { t: "Design UX/UI", d: "Ecrãs de sites e apps pensados para quem os usa: pesquisa, wireframes e protótipos no Figma." },
      { t: "Artes para redes sociais", d: "Posts, stories e capas com a cara do teu negócio, prontos a publicar." },
      { t: "Motion design", d: "Vídeos e animações curtas para stories, Reels e estados do WhatsApp: datas especiais, lançamentos e promoções." },
      { t: "Material impresso", d: "Flyers, cartões de visita, banners, menus e etiquetas." },
      { t: "Catálogos e promoções", d: "Artes de produto com preços, para partilhar no WhatsApp e no Facebook." }
    ],
    it: [
      { t: "Sites e presença online", d: "Sites, catálogos online, domínio próprio e email profissional." },
      { t: "Redes e Wi-Fi", d: "Instalação e configuração de redes para casa, loja ou escritório." },
      { t: "Instalação de sistemas", d: "Windows, Office, antivírus e os programas de que o teu trabalho precisa." },
      { t: "Suporte técnico", d: "Diagnóstico e reparação de computadores, portáteis e impressoras." }
    ]
  },

  categorias: [
    { id: "identidade", nome: "Identidade visual" },
    { id: "redes", nome: "Redes sociais" },
    { id: "motion", nome: "Motion design" },
    { id: "impressos", nome: "Impressos" },
    { id: "it", nome: "IT e web" }
  ],

  // Cada projeto: põe as imagens na pasta /img e escreve o caminho, ex: "img/nexa-1.jpg".
  // Projetos em vídeo: "video" aponta para o .mp4 (pasta /video) e a 1.ª imagem é a capa.
  // Sem imagem, o site desenha uma arte provisória com a cor indicada.
  projetos: [
    { destaque: true, titulo: "Redes sociais da Aanzoo Distribuidor", cliente: "Aanzoo Distribuidor", categoria: "redes", ano: "2026", cor: "#1F2A44", capa: [0, 1],
      imagens: ["img/aanzoo-redes-4.jpg", "img/aanzoo-redes-5.jpg", "img/aanzoo-redes-1.jpg", "img/aanzoo-redes-2.jpg", "img/aanzoo-redes-3.jpg"],
      desafio: "Um distribuidor com centenas de produtos precisa de mostrar novidades e promoções todas as semanas, com uma imagem que as lojas clientes reconheçam logo.",
      solucao: "Criei um estilo fixo para as artes de produto, com o preço em destaque e a faixa de contacto do WhatsApp, e faço as artes, os vídeos promocionais e os anúncios pagos para Facebook, Instagram e TikTok.",
      porque: "Uso sempre o mesmo modelo de arte, com o preço grande e a faixa do WhatsApp em baixo, porque as lojas veem dezenas de promoções por dia e precisam de reconhecer a Aanzoo e o preço num segundo, e encomendar logo a seguir.",
      resultado: "",
      resumo: "Gestão das páginas de Facebook, Instagram e TikTok de um grande distribuidor em Moçambique: artes de produto, vídeos promocionais para lojas clientes e anúncios pagos.",
      links: [{ t: "Ver no Instagram", url: "https://www.instagram.com/aanzoodistribuidor.shop/" }] },
    { destaque: true, titulo: "Vídeo de Boas Festas da Aanzoo", cliente: "Aanzoo Distribuidor", categoria: "motion", ano: "2026", cor: "#B3121B",
      video: "video/aanzoo-boas-festas.mp4", imagens: ["img/aanzoo-boas-festas.jpg"],
      desafio: "Uma mensagem de fim de ano para os clientes da Aanzoo, em formato vertical para stories, Reels e estados do WhatsApp.",
      solucao: "Animação de 20 segundos: a marca ganha enfeites de Natal, surge o agradecimento pela parceria em 2026 e um laço dourado abre o cartão final com o contacto para encomendas.",
      porque: "Fiz o vídeo vertical e curto, com 20 segundos, porque é o formato que as lojas veem nos estados do WhatsApp e nos stories. Terminei com o contacto para encomendas, para que a mensagem também trouxesse pedidos.",
      resultado: "",
      resumo: "Animação de Boas Festas em formato vertical para as redes sociais da Aanzoo Distribuidor." },
    { destaque: true, titulo: "Site da NEXA Microcrédito & Finanças", cliente: "NEXA (empresa própria)", categoria: "it", ano: "2026", cor: "#0E4D3A", capa: 0,
      imagens: ["img/nexa-site-1.jpg", "img/nexa-site-2.jpg"],
      desafio: "Explicar o microcrédito de forma simples e receber pedidos sem obrigar o cliente a ir ao escritório.",
      solucao: "Site com os produtos de crédito, como funciona e os requisitos, e um pedido de empréstimo online em quatro passos que chega pelo WhatsApp.",
      resultado: "",
      resumo: "Site completo da NEXA: produtos de crédito, como funciona, requisitos, contactos e um pedido de empréstimo online em quatro passos que chega pelo WhatsApp.",
      links: [{ t: "Abrir o site", url: "https://nexa-creditos.vercel.app/" }] },
    { titulo: "Catálogo online da Aanzoo", cliente: "Aanzoo Distribuidor", categoria: "it", ano: "2026", cor: "#2B2F3A", capa: 0,
      imagens: ["img/aanzoo-catalogo-1.jpg", "img/aanzoo-catalogo-2.jpg"],
      desafio: "Pôr mais de 700 produtos à mão das lojas clientes, no telemóvel e sem aplicação para instalar.",
      solucao: "Catálogo online com pesquisa por produto ou marca, 22 categorias e envio da encomenda direto para o WhatsApp do vendedor de cada loja.",
      resultado: "",
      resumo: "Catálogo com mais de 700 produtos em 22 categorias. A loja procura por produto ou marca, escolhe o seu vendedor e envia a encomenda diretamente para o WhatsApp dele.",
      links: [{ t: "Abrir o catálogo", url: "https://claude.ai/artifact/HpXjB6LAPPdruvruj9uyN8" }] },
    { titulo: "Identidade visual da NEXA", cliente: "NEXA (empresa própria)", categoria: "identidade", ano: "2026", cor: "#0E4D3A", capa: 0,
      imagens: ["img/nexa-aplicacao-1.jpg", "img/nexa-logo-2.jpg", "img/nexa-logo-1.jpg", "img/nexa-logo-3.jpg", "img/nexa-logo-4.jpg", "img/nexa-logo-5.jpg", "img/nexa-aplicacao-2.jpg", "img/nexa-aplicacao-3.jpg"],
      desafio: "Uma empresa de microcrédito nova precisa de passar confiança desde o primeiro contacto.",
      solucao: "Logótipo com o X em dourado, quatro versões de cor, tipografia Montserrat e as aplicações da marca em cartões de visita, posts e stories.",
      porque: "Escolhi o verde-escuro por estar ligado a dinheiro e estabilidade, e o X em dourado para dar à marca um ar de valor e segurança, que é o que uma empresa de crédito nova precisa para ganhar confiança. A Montserrat é simples e lê-se bem em tamanhos pequenos, como nos cartões e nos stories.",
      resultado: "",
      resumo: "Logótipo da NEXA Microcrédito & Finanças e as suas versões de cor: verde-escuro, verde, creme e preto, sempre com o X em dourado. Tipografia Montserrat. Inclui as aplicações da marca: cartões de visita, posts e stories para as redes sociais.",
      links: [{ t: "Ver no Instagram", url: "https://www.instagram.com/nexacreditos.mz/" }] },
    { destaque: true, titulo: "HUBSOCIAL: marca, site e briefing de clientes", cliente: "HUBSOCIAL", categoria: "identidade", ano: "2026", cor: "#161826", capa: [0, 1],
      imagens: ["img/hubsocial-marca.jpg", "img/hubsocial-briefing-1.jpg", "img/hubsocial-briefing-2.jpg"],
      desafio: "Antes de desenhar uma identidade visual é preciso conhecer bem o negócio do cliente, e as conversas soltas perdem-se.",
      solucao: "Site institucional da HUBSOCIAL e um inquérito de briefing com a marca, que o cliente preenche no telemóvel. As respostas chegam já organizadas pelo WhatsApp.",
      porque: "Fiz o briefing como um inquérito no telemóvel porque os clientes respondem mais depressa assim do que numa reunião, e as respostas chegam organizadas, sem se perder informação antes de desenhar a marca.",
      resultado: "",
      resumo: "Trabalho para a HUBSOCIAL, produtora de fotografia, vídeo, drone e reels: o site institucional da marca e um inquérito de briefing com a identidade da HUBSOCIAL, que o cliente preenche no telemóvel antes de começarmos uma identidade visual. As respostas chegam já organizadas pelo WhatsApp.",
      links: [{ t: "Ver o site", url: "https://claude.ai/artifact/MW8Mu7hbK3sh889peNtijT" }, { t: "Abrir o briefing", url: "https://claude.ai/artifact/QSVYxZVV2qiwHFAKxASDYS" }] },
    { titulo: "Cartão de visita digital da direção da Aanzoo", cliente: "Aanzoo Distribuidor", categoria: "it", ano: "2026", cor: "#2B2F3A", capa: 0,
      imagens: ["img/aanzoo-cartao-1.jpg", "img/aanzoo-cartao-2.jpg", "img/aanzoo-cartao-3.jpg"],
      desafio: "A direção do grupo precisava de um cartão que funcionasse em papel e no telemóvel.",
      solucao: "Cartão em azul e dourado com uma versão clara, verso com os países onde o grupo opera, e uma página digital com chamada, WhatsApp, email e guardar contacto a um toque.",
      resultado: "",
      resumo: "Cartão de visita do General Manager da Aanzoo Group: frente em azul e dourado e numa versão clara, verso com os países onde o grupo opera, e uma página digital com os contactos a um toque (chamada, WhatsApp, email e guardar contacto).",
      links: [{ t: "Ver o cartão", url: "https://claude.ai/artifact/PG5q2RwqvGECUHDCikG2at" }] }
  ],

  processo: [
    { t: "Conversa", d: "Falamos sobre o teu negócio e o que precisas, por WhatsApp ou pessoalmente." },
    { t: "Proposta", d: "Recebes o plano do trabalho, o prazo e o preço antes de começarmos." },
    { t: "Criação", d: "Mostro-te as primeiras versões e ajustamos juntos." },
    { t: "Entrega", d: "Recebes os ficheiros finais ou o sistema a funcionar, com as explicações necessárias." }
  ],

  // Formação: "detalhe" é opcional (instituição, ano). Vazio = não aparece.
  formacao: [
    { curso: "Licenciatura em Design Gráfico", detalhe: "" },
    { curso: "Técnico de TI", detalhe: "" },
    { curso: "Design UX", detalhe: "" }
  ],

  // Programas de design (página Sobre). "logo" vazio = só o nome.
  programas: [
    { nome: "Photoshop", tipo: "Edição de imagem e artes", logo: "img/ferramentas/photoshop.svg" },
    { nome: "Illustrator", tipo: "Logótipos e ilustração vetorial", logo: "img/ferramentas/illustrator.svg" },
    { nome: "InDesign", tipo: "Paginação de catálogos e impressos", logo: "" }
  ],

  // IA e ferramentas de código (página Sobre).
  // "logo": ficheiro do logótipo. "mono: true" = logótipo de uma só cor, que
  // fica branco no tema escuro e escuro no tema claro (pintado pelo CSS).
  ia: [
    { nome: "Claude", tipo: "Assistente de IA", logo: "img/ferramentas/claude.png" },
    { nome: "ChatGPT", tipo: "Assistente de IA", logo: "img/ferramentas/chatgpt.png", mono: true },
    { nome: "Grok", tipo: "Assistente de IA", logo: "img/ferramentas/grok.png", mono: true },
    { nome: "VS Code", tipo: "Editor de código", logo: "img/ferramentas/vscode.png" },
    { nome: "GitHub", tipo: "Código e versões", logo: "img/ferramentas/github.png", mono: true },
    { nome: "Vercel", tipo: "Publicação de sites", logo: "img/ferramentas/vercel.png", mono: true }
  ],
  ferramentas: ["Figma", "Design UI", "Pesquisa UX", "Photoshop", "Wireframes", "Illustrator", "InDesign", "Protótipos", "Canva", "HTML e CSS", "Windows", "Redes e Wi-Fi"]
};
