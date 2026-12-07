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
      { t: "Artes para redes sociais", d: "Posts, stories e capas com a cara do teu negócio, prontos a publicar." },
      { t: "Material impresso", d: "Flyers, cartões de visita, banners, menus e etiquetas." },
      { t: "Catálogos e promoções", d: "Artes de produto com preços, para partilhar no WhatsApp e no Facebook." }
    ],
    it: [
      { t: "Suporte técnico", d: "Diagnóstico e reparação de computadores, portáteis e impressoras." },
      { t: "Redes e Wi-Fi", d: "Instalação e configuração de redes para casa, loja ou escritório." },
      { t: "Instalação de sistemas", d: "Windows, Office, antivírus e os programas de que o teu trabalho precisa." },
      { t: "Sites e presença online", d: "Sites simples, domínio próprio e email profissional." }
    ]
  },

  categorias: [
    { id: "identidade", nome: "Identidade visual" },
    { id: "redes", nome: "Redes sociais" },
    { id: "impressos", nome: "Impressos" },
    { id: "it", nome: "IT e web" }
  ],

  // Cada projeto: põe as imagens na pasta /img e escreve o caminho, ex: "img/nexa-1.jpg".
  // Sem imagem, o site desenha uma arte provisória com a cor indicada.
  projetos: [
    { destaque: true, titulo: "Redes sociais da Aanzoo Distribuidor", cliente: "Aanzoo Distribuidor", categoria: "redes", ano: "2026", cor: "#1F2A44", capa: [0, 1],
      imagens: ["img/aanzoo-redes-4.jpg", "img/aanzoo-redes-5.jpg", "img/aanzoo-redes-1.jpg", "img/aanzoo-redes-2.jpg", "img/aanzoo-redes-3.jpg"],
      resumo: "Gestão das páginas de Facebook, Instagram e TikTok de um grande distribuidor em Moçambique: artes de produto, vídeos promocionais para lojas clientes e anúncios pagos.",
      links: [{ t: "Ver no Instagram", url: "https://www.instagram.com/aanzoodistribuidor.shop/" }] },
    { destaque: true, titulo: "Site da NEXA Microcrédito & Finanças", cliente: "NEXA (empresa própria)", categoria: "it", ano: "2026", cor: "#0E4D3A", capa: 0,
      imagens: ["img/nexa-site-1.jpg", "img/nexa-site-2.jpg"],
      resumo: "Site completo da NEXA: produtos de crédito, como funciona, requisitos, contactos e um pedido de empréstimo online em quatro passos que chega pelo WhatsApp.",
      links: [{ t: "Abrir o site", url: "https://nexa-creditos.vercel.app/" }] },
    { titulo: "Catálogo online da Aanzoo", cliente: "Aanzoo Distribuidor", categoria: "it", ano: "2026", cor: "#2B2F3A", capa: 0,
      imagens: ["img/aanzoo-catalogo-1.jpg", "img/aanzoo-catalogo-2.jpg"],
      resumo: "Catálogo com mais de 700 produtos em 22 categorias. A loja procura por produto ou marca, escolhe o seu vendedor e envia a encomenda diretamente para o WhatsApp dele.",
      links: [{ t: "Abrir o catálogo", url: "https://claude.ai/artifact/HpXjB6LAPPdruvruj9uyN8" }] },
    { destaque: true, titulo: "Identidade visual da NEXA", cliente: "NEXA (empresa própria)", categoria: "identidade", ano: "2026", cor: "#0E4D3A", capa: 0,
      imagens: ["img/nexa-aplicacao-1.jpg", "img/nexa-logo-2.jpg", "img/nexa-logo-1.jpg", "img/nexa-logo-3.jpg", "img/nexa-logo-4.jpg", "img/nexa-logo-5.jpg", "img/nexa-aplicacao-2.jpg", "img/nexa-aplicacao-3.jpg"],
      resumo: "Logótipo da NEXA Microcrédito & Finanças e as suas versões de cor: verde-escuro, verde, creme e preto, sempre com o X em dourado. Tipografia Montserrat. Inclui as aplicações da marca: cartões de visita, posts e stories para as redes sociais.",
      links: [{ t: "Ver no Instagram", url: "https://www.instagram.com/nexacreditos.mz/" }] },
    { destaque: true, titulo: "HUBSOCIAL: marca, site e briefing de clientes", cliente: "HUBSOCIAL", categoria: "identidade", ano: "2026", cor: "#161826", capa: [0, 1],
      imagens: ["img/hubsocial-marca.jpg", "img/hubsocial-briefing-1.jpg", "img/hubsocial-briefing-2.jpg"],
      resumo: "Trabalho para a HUBSOCIAL, produtora de fotografia, vídeo, drone e reels: o site institucional da marca e um inquérito de briefing com a identidade da HUBSOCIAL, que o cliente preenche no telemóvel antes de começarmos uma identidade visual. As respostas chegam já organizadas pelo WhatsApp.",
      links: [{ t: "Ver o site", url: "https://claude.ai/artifact/MW8Mu7hbK3sh889peNtijT" }, { t: "Abrir o briefing", url: "https://claude.ai/artifact/QSVYxZVV2qiwHFAKxASDYS" }] },
    { titulo: "Cartão de visita digital da direção da Aanzoo", cliente: "Aanzoo Distribuidor", categoria: "impressos", ano: "2026", cor: "#2B2F3A", capa: 0,
      imagens: ["img/aanzoo-cartao-1.jpg", "img/aanzoo-cartao-2.jpg", "img/aanzoo-cartao-3.jpg"],
      resumo: "Cartão de visita do General Manager da Aanzoo Group: frente em azul e dourado e numa versão clara, verso com os países onde o grupo opera, e uma página digital com os contactos a um toque (chamada, WhatsApp, email e guardar contacto).",
      links: [{ t: "Ver o cartão", url: "https://claude.ai/artifact/PG5q2RwqvGECUHDCikG2at" }] },
    { titulo: "Campanha de perfis de streaming", cliente: "Projeto próprio", categoria: "redes", ano: "2026", cor: "#2B2F3A", capa: [0, 1],
      imagens: ["img/streaming-1.jpg", "img/streaming-2.jpg"],
      resumo: "Artes para divulgar um serviço próprio nas redes sociais: tabela com os dois tipos de perfil e os preços, e um guia visual em quatro passos para o cliente entrar na conta no ecrã da televisão." }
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

  ferramentas: ["Photoshop", "Illustrator", "Canva", "Figma", "Windows", "Redes e Wi-Fi", "HTML e CSS"]
};
