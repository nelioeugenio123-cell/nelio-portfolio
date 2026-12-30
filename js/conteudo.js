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
    { id: "espacos", nome: "Stands e 3D" },
    { id: "impressos", nome: "Impressos" },
    { id: "it", nome: "IT e web" }
  ],

  // Cada projeto: põe as imagens na pasta /img e escreve o caminho, ex: "img/nexa-1.jpg".
  // Projetos em vídeo: "video" aponta para o .mp4 (pasta /video) e a 1.ª imagem é a capa.
  // "slug" é o endereço da página do projeto (projeto/slug). Depois de publicado, não o mudes.
  // Ao mudar ou juntar projetos, corre "npm run paginas" para refazer as páginas e o sitemap.
  // Sem imagem, o site desenha uma arte provisória com a cor indicada.
  projetos: [
    { destaque: true, slug: "aanzoo-campanha-racao", titulo: "Campanha de Natal da ração da Aanzoo", cliente: "Aanzoo Distribuidor", categoria: "redes", ano: "2026", cor: "#B3121B", capa: [0, 1],
      imagens: ["img/aanzoo-racao-1.jpg", "img/aanzoo-racao-2.jpg", "img/aanzoo-racao-3.jpg", "img/aanzoo-racao-4.jpg", "img/aanzoo-racao-5.jpg", "img/aanzoo-racao-6.jpg"],
      desafio: "A Aanzoo queria vender por grosso a ração para cães e gatos no Natal: quatro marcas (Jock, Epol, Catmor e Bobtail), cada uma com vários sacos e preços.",
      solucao: "Uma arte de abertura com todas as marcas, uma arte por produto com a tabela de preços de cada embalagem, um catálogo em PDF para enviar às lojas e um anúncio em vídeo de 30 segundos com voz.",
      porque: "Mantive o modelo das artes da Aanzoo, com o preço em destaque e o contacto em baixo, mas em vermelho e com enfeites de Natal, para a campanha se distinguir das promoções de todas as semanas. Os nomes dos produtos estão escritos tal como na lista de preços da Aanzoo, para a loja encomendar sem dúvidas.",
      resultado: "",
      resumo: "Campanha de Natal da ração para cães e gatos da Aanzoo Distribuidor: artes de produto com preços por embalagem, catálogo em PDF e anúncio em vídeo com voz.",
      links: [{ t: "Ver o catálogo (PDF)", url: "docs/catalogo-racao-aanzoo-natal-2026.pdf" }, { t: "Ver o anúncio em vídeo", url: "video/aanzoo-racao-anuncio.mp4" }] },
    { destaque: true, slug: "aanzoo-racao-3d", titulo: "Ração em 3D para o Natal", cliente: "Aanzoo Distribuidor", categoria: "motion", ano: "2026", cor: "#7A0E14",
      video: "video/aanzoo-racao-3d.mp4", imagens: ["img/aanzoo-racao-3d.jpg"],
      desafio: "Destacar um produto, a ração Jock Puppy, nos Reels e stories de Natal, onde as artes paradas passam depressa.",
      solucao: "Animação 3D feita no Blender: o saco cai num pedestal vermelho com bolas de Natal e neve, dá uma volta completa com luz de estúdio e termina de frente, com o preço de 950 MT e o contacto para encomendas.",
      porque: "Escolhi o 3D porque um produto a girar prende o olhar mais tempo do que uma foto. O vídeo é vertical e tem 10 segundos, o formato dos Reels e dos estados do WhatsApp, e acaba com o preço e o contacto para trazer encomendas.",
      resultado: "",
      resumo: "Animação 3D da ração Jock Puppy, feita no Blender, para os Reels e stories de Natal da Aanzoo Distribuidor." },
    { slug: "aanzoo-stand-facim", titulo: "Proposta de stand da Aanzoo para a FACIM", cliente: "Aanzoo Distribuidor", categoria: "espacos", ano: "2026", cor: "#022855", capa: 0,
      imagens: ["img/aanzoo-stand-1.jpg", "img/aanzoo-stand-2.jpg", "img/aanzoo-stand-3.jpg", "img/aanzoo-stand-4.jpg", "img/aanzoo-stand-5.jpg"],
      desafio: "Levar a Aanzoo à FACIM, a feira internacional de Maputo onde muitas empresas se juntam no mesmo espaço, com um stand moderno que mostrasse os produtos e recebesse bem os clientes.",
      solucao: "Proposta de stand de esquina com 6 × 4 m, modelada e renderizada no Blender: prateleiras iluminadas com os produtos reais da Aanzoo, balcão de atendimento, parede com o logótipo iluminado, armazém escondido, lounge para conversar com clientes e um totem de 4,2 m visível dos dois corredores.",
      porque: "Usei o azul e o laranja da Aanzoo Group para o stand ser reconhecido de longe. Deixei a frente e o lado abertos para as pessoas entrarem à vontade, pus os produtos por categoria como numa loja e juntei um QR code que abre o catálogo online, para as lojas encomendarem logo.",
      resultado: "",
      resumo: "Proposta de stand 3D da Aanzoo Distribuidor para a FACIM, feita no Blender: imagens, planta com medidas e vídeo à volta do stand.",
      links: [{ t: "Ver o vídeo à volta do stand", url: "video/aanzoo-stand-facim.mp4" }] },
    { slug: "aanzoo-redes-sociais", titulo: "Redes sociais da Aanzoo Distribuidor", cliente: "Aanzoo Distribuidor", categoria: "redes", ano: "2026", cor: "#1F2A44", capa: [0, 1],
      imagens: ["img/aanzoo-produto-balaji.jpg", "img/aanzoo-produto-glamour.jpg", "img/aanzoo-produto-bic.jpg", "img/aanzoo-produto-desrisante.jpg", "img/aanzoo-produto-goodday.jpg", "img/aanzoo-produto-boom.jpg", "img/aanzoo-redes-4.jpg", "img/aanzoo-redes-5.jpg"],
      desafio: "Um distribuidor com centenas de produtos precisa de mostrar novidades e promoções todas as semanas, com uma imagem que as lojas clientes reconheçam logo.",
      solucao: "Criei um estilo fixo para as artes de produto, com o preço em destaque e a faixa de contacto do WhatsApp, e faço as artes, os vídeos promocionais e os anúncios pagos para Facebook, Instagram e TikTok.",
      porque: "Uso sempre o mesmo modelo de arte, com o preço grande e a faixa do WhatsApp em baixo, porque as lojas veem dezenas de promoções por dia e precisam de reconhecer a Aanzoo e o preço num segundo, e encomendar logo a seguir.",
      resultado: "",
      resumo: "Gestão das páginas de Facebook, Instagram e TikTok de um grande distribuidor em Moçambique: artes de produto, vídeos promocionais para lojas clientes e anúncios pagos.",
      links: [{ t: "Ver no Instagram", url: "https://www.instagram.com/aanzoo_distribuidor/" }] },
    { slug: "aanzoo-boas-festas", titulo: "Vídeo de Boas Festas da Aanzoo", cliente: "Aanzoo Distribuidor", categoria: "motion", ano: "2026", cor: "#B3121B",
      video: "video/aanzoo-boas-festas.mp4", imagens: ["img/aanzoo-boas-festas.jpg"],
      desafio: "Uma mensagem de fim de ano para os clientes da Aanzoo, em formato vertical para stories, Reels e estados do WhatsApp.",
      solucao: "Animação de 20 segundos: a marca ganha enfeites de Natal, surge o agradecimento pela parceria em 2026 e um laço dourado abre o cartão final com o contacto para encomendas.",
      porque: "Fiz o vídeo vertical e curto, com 20 segundos, porque é o formato que as lojas veem nos estados do WhatsApp e nos stories. Terminei com o contacto para encomendas, para que a mensagem também trouxesse pedidos.",
      resultado: "",
      resumo: "Animação de Boas Festas em formato vertical para as redes sociais da Aanzoo Distribuidor." },
    { destaque: true, slug: "nexa-site", titulo: "Site da NEXA Microcrédito & Finanças", cliente: "NEXA (empresa própria)", categoria: "it", ano: "2026", cor: "#0E4D3A", capa: 0,
      imagens: ["img/nexa-site-1.jpg", "img/nexa-site-2.jpg"],
      desafio: "Explicar o microcrédito de forma simples e receber pedidos sem obrigar o cliente a ir ao escritório.",
      solucao: "Site com os produtos de crédito, como funciona e os requisitos, e um pedido de empréstimo online em quatro passos que chega pelo WhatsApp.",
      resultado: "",
      resumo: "Site completo da NEXA: produtos de crédito, como funciona, requisitos, contactos e um pedido de empréstimo online em quatro passos que chega pelo WhatsApp.",
      links: [{ t: "Abrir o site", url: "https://nexa-creditos.vercel.app/" }] },
    { slug: "centerpay", titulo: "Marca e anúncios da CenterPay", cliente: "CenterPay (loja própria)", categoria: "redes", ano: "2026", cor: "#0E162E", capa: [1, 2],
      imagens: ["img/centerpay-marca.jpg", "img/centerpay-anuncio-laranja.jpg", "img/centerpay-anuncio-escuro.jpg", "img/centerpay-loja.jpg"],
      desafio: "Uma loja online nova, com entrega em Maputo e Matola, precisava de uma imagem que passasse confiança a quem ainda tem receio de comprar pela internet.",
      solucao: "Capa e foto de perfil para as páginas, anúncios dos rádios Baofeng em duas versões de cor, laranja e escura, com vídeo vertical, e a loja online pensada para o telemóvel.",
      porque: "Pus o preço do kit, a entrega grátis em Maputo e Matola e o envio para as províncias logo na arte, porque são as perguntas que o cliente faz antes de encomendar. As duas versões de cor usam a mesma estrutura, para a marca ser reconhecida nas duas.",
      resultado: "",
      resumo: "Marca, anúncios e loja online da CenterPay, uma loja própria com entrega em Maputo e Matola: capa e perfil das páginas, anúncios dos rádios Baofeng e a loja no telemóvel.",
      links: [{ t: "Ver o anúncio em vídeo", url: "video/centerpay-anuncio-radios.mp4" }] },
    { slug: "aanzoo-catalogo-online", titulo: "Catálogo online da Aanzoo", cliente: "Aanzoo Distribuidor", categoria: "it", ano: "2026", cor: "#2B2F3A", capa: 0,
      imagens: ["img/aanzoo-catalogo-1.jpg", "img/aanzoo-catalogo-2.jpg"],
      desafio: "Pôr mais de 700 produtos à mão das lojas clientes, no telemóvel e sem aplicação para instalar.",
      solucao: "Catálogo online com pesquisa por produto ou marca, 22 categorias e envio da encomenda direto para o WhatsApp do vendedor de cada loja.",
      resultado: "",
      resumo: "Catálogo com mais de 700 produtos em 22 categorias. A loja procura por produto ou marca, escolhe o seu vendedor e envia a encomenda diretamente para o WhatsApp dele.",
      links: [{ t: "Abrir o catálogo", url: "https://claude.ai/artifact/HpXjB6LAPPdruvruj9uyN8" }] },
    { slug: "nexa-identidade-visual", titulo: "Identidade visual da NEXA", cliente: "NEXA (empresa própria)", categoria: "identidade", ano: "2026", cor: "#0E4D3A", capa: 0,
      imagens: ["img/nexa-aplicacao-1.jpg", "img/nexa-logo-2.jpg", "img/nexa-logo-1.jpg", "img/nexa-logo-3.jpg", "img/nexa-logo-4.jpg", "img/nexa-logo-5.jpg", "img/nexa-aplicacao-2.jpg", "img/nexa-aplicacao-3.jpg"],
      desafio: "Uma empresa de microcrédito nova precisa de passar confiança desde o primeiro contacto.",
      solucao: "Logótipo com o X em dourado, quatro versões de cor, tipografia Montserrat e as aplicações da marca em cartões de visita, posts e stories.",
      porque: "Escolhi o verde-escuro por estar ligado a dinheiro e estabilidade, e o X em dourado para dar à marca um ar de valor e segurança, que é o que uma empresa de crédito nova precisa para ganhar confiança. A Montserrat é simples e lê-se bem em tamanhos pequenos, como nos cartões e nos stories.",
      resultado: "",
      resumo: "Logótipo da NEXA Microcrédito & Finanças e as suas versões de cor: verde-escuro, verde, creme e preto, sempre com o X em dourado. Tipografia Montserrat. Inclui as aplicações da marca: cartões de visita, posts e stories para as redes sociais.",
      links: [{ t: "Ver no Instagram", url: "https://www.instagram.com/nexacreditos.mz/" }] },
    { destaque: true, slug: "hubsocial", titulo: "HUBSOCIAL: marca, site e briefing de clientes", cliente: "HUBSOCIAL", categoria: "identidade", ano: "2026", cor: "#161826", capa: [0, 1],
      imagens: ["img/hubsocial-marca.jpg", "img/hubsocial-briefing-1.jpg", "img/hubsocial-briefing-2.jpg"],
      desafio: "Antes de desenhar uma identidade visual é preciso conhecer bem o negócio do cliente, e as conversas soltas perdem-se.",
      solucao: "Site institucional da HUBSOCIAL e um inquérito de briefing com a marca, que o cliente preenche no telemóvel. As respostas chegam já organizadas pelo WhatsApp.",
      porque: "Fiz o briefing como um inquérito no telemóvel porque os clientes respondem mais depressa assim do que numa reunião, e as respostas chegam organizadas, sem se perder informação antes de desenhar a marca.",
      resultado: "",
      resumo: "Trabalho para a HUBSOCIAL, produtora de fotografia, vídeo, drone e reels: o site institucional da marca e um inquérito de briefing com a identidade da HUBSOCIAL, que o cliente preenche no telemóvel antes de começarmos uma identidade visual. As respostas chegam já organizadas pelo WhatsApp.",
      links: [{ t: "Ver o site", url: "https://claude.ai/artifact/MW8Mu7hbK3sh889peNtijT" }, { t: "Abrir o briefing", url: "https://claude.ai/artifact/QSVYxZVV2qiwHFAKxASDYS" }] },
    { slug: "aanzoo-cartao-digital", titulo: "Cartão de visita digital da direção da Aanzoo", cliente: "Aanzoo Distribuidor", categoria: "it", ano: "2026", cor: "#2B2F3A", capa: 0,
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
    { curso: "Licenciatura em Design", detalhe: "ISArC, em curso" },
    { curso: "Técnico de TI", detalhe: "" },
    { curso: "Design UX", detalhe: "" }
  ],

  // Programas de design (página Sobre). "logo" vazio = só o nome.
  programas: [
    { nome: "Photoshop", tipo: "Edição de imagem e artes", logo: "img/ferramentas/photoshop.svg" },
    { nome: "Illustrator", tipo: "Logótipos e ilustração vetorial", logo: "img/ferramentas/illustrator.svg" },
    { nome: "InDesign", tipo: "Paginação de catálogos e impressos", logo: "" },
    { nome: "Blender", tipo: "Modelação e animação 3D", logo: "img/ferramentas/blender.png" }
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
  ferramentas: ["Figma", "Design UI", "Pesquisa UX", "Photoshop", "Wireframes", "Illustrator", "InDesign", "Blender", "Protótipos", "Canva", "HTML e CSS", "Windows", "Redes e Wi-Fi"]
};
