/* =========================================================
   jotafólio — interações
   - idioma PT/EN (botão, ?lang=en e idioma do navegador)
   - modo claro/escuro (salvo no navegador)
   - grid de layout, menu mobile, menu ativo na rolagem
   - filtros do índice, prévia no hover, visualizador de imagens
   - e-mail montado por script (contra robôs de spam) e botão copiar
   Os textos ficam em I18N (logo abaixo): cada chave tem "pt" e "en" lado a lado.
   ========================================================= */
(function () {
  'use strict';

  var I18N = {
    "meta.title": {
      "pt": "João Oliveira · Designer gráfico — jotafólio",
      "en": "João Oliveira · Graphic Designer — jotafólio"
    },
    "meta.desc": {
      "pt": "Portfólio de João Oliveira, designer gráfico focado em design editorial e comunicação empresarial: cartas institucionais, apresentações, posts, logos e identidade visual.",
      "en": "Portfolio of João Oliveira, a graphic designer focused on editorial and corporate communication: internal newsletters, presentations, social posts, logos, brand identity and image editing."
    },
    "skip": {
      "pt": "Pular para o conteúdo",
      "en": "Skip to content"
    },
    "brand.aria": {
      "pt": "jotafólio, voltar ao início",
      "en": "jotafólio, back to top"
    },
    "nav.aria": {
      "pt": "Navegação principal",
      "en": "Main navigation"
    },
    "nav.work": {
      "pt": "Trabalhos",
      "en": "Work"
    },
    "nav.posts": {
      "pt": "Posts",
      "en": "Posts"
    },
    "nav.about": {
      "pt": "Sobre",
      "en": "About"
    },
    "nav.contact": {
      "pt": "Contato",
      "en": "Contact"
    },
    "nav.menu": {
      "pt": "Abrir menu",
      "en": "Open menu"
    },
    "nav.close": {
      "pt": "Fechar menu",
      "en": "Close menu"
    },
    "ui.lang_group": {
      "pt": "Idioma",
      "en": "Language"
    },
    "ui.theme_to_dark": {
      "pt": "Ativar modo escuro (canvas)",
      "en": "Switch to dark mode (canvas)"
    },
    "ui.theme_to_light": {
      "pt": "Ativar modo claro",
      "en": "Switch to light mode"
    },
    "ui.grid_show": {
      "pt": "Mostrar o grid de 12 colunas do layout",
      "en": "Show the 12-column layout grid"
    },
    "ui.enlarge": {
      "pt": "Ampliar imagem",
      "en": "Enlarge image"
    },
    "ui.newtab": {
      "pt": "(abre em nova aba)",
      "en": "(opens in a new tab)"
    },
    "hero.frame": {
      "pt": "Frame 01 — Início",
      "en": "Frame 01 — Home"
    },
    "hero.kicker": {
      "pt": "Meu propósito?",
      "en": "My purpose?"
    },
    "hero.title_html": {
      "pt": "Criar <em>conexões<\/em> e <em>memórias<\/em> por meio do design<span class=\"dot\">.<\/span>",
      "en": "Creating <em>connections<\/em> and <em>memories<\/em> through design<span class=\"dot\">.<\/span>"
    },
    "hero.lead": {
      "pt": "Sou João Oliveira, designer gráfico. Transformo a comunicação de empresas em peças claras e atraentes: comunicados internos, apresentações, posts e carrosséis, logos, identidade visual, edição de imagem e ilustração.",
      "en": "I’m João Oliveira, a graphic designer. I turn company communication into clear, compelling pieces: internal newsletters, presentations, social posts and carousels, logos, brand identity, image editing and illustration."
    },
    "hero.cta_work": {
      "pt": "Ver trabalhos",
      "en": "See my work"
    },
    "hero.cta_contact": {
      "pt": "Fale comigo",
      "en": "Get in touch"
    },
    "hero.f1_k": {
      "pt": "Formação",
      "en": "Education"
    },
    "hero.f1_v": {
      "pt": "Design Gráfico · Anhembi Morumbi",
      "en": "Graphic Design · Anhembi Morumbi"
    },
    "hero.f2_k": {
      "pt": "Estudando",
      "en": "Studying"
    },
    "hero.f2_v": {
      "pt": "UX/UI Design · EBAC",
      "en": "UX/UI Design · EBAC"
    },
    "hero.f3_k": {
      "pt": "Experiência",
      "en": "Experience"
    },
    "hero.f3_v": {
      "pt": "Estágio em design · CBT // Cargo Booking Logistics",
      "en": "Design intern · CBT // Cargo Booking Logistics"
    },
    "hero.f4_k": {
      "pt": "Base",
      "en": "Based in"
    },
    "hero.f4_v": {
      "pt": "Diadema · SP · Brasil",
      "en": "Diadema, São Paulo · Brazil"
    },
    "board.aria": {
      "pt": "Canvas com quatro trabalhos: capa da Imersão China, carta do McDia Feliz, post 2027 e logo do Cyberganso",
      "en": "Canvas with four pieces: the Imersão China cover, the McDia Feliz letter, the 2027 post and the Cyberganso logo"
    },
    "board.a": {
      "pt": "Imersão China / capa",
      "en": "Imersão China / cover"
    },
    "board.b": {
      "pt": "Carta institucional",
      "en": "Internal newsletter"
    },
    "board.c": {
      "pt": "Post / 3:4",
      "en": "Post / 3:4"
    },
    "board.d": {
      "pt": "Cyberganso / logo",
      "en": "Cyberganso / logo"
    },
    "work.frame": {
      "pt": "Frame 02 — Trabalhos",
      "en": "Frame 02 — Work"
    },
    "work.title_html": {
      "pt": "Trabalhos selecionados<span class=\"dot\">.<\/span>",
      "en": "Selected work<span class=\"dot\">.<\/span>"
    },
    "work.lead": {
      "pt": "Seis projetos, do comunicado interno à identidade visual. Os três primeiros são comunicação empresarial; os três últimos, marca.",
      "en": "Six projects, from internal comms to brand identity. The first three are corporate communication; the last three are branding."
    },
    "filter.aria": {
      "pt": "Destacar projetos por disciplina",
      "en": "Highlight projects by discipline"
    },
    "filter.all": {
      "pt": "Tudo",
      "en": "All"
    },
    "filter.editorial": {
      "pt": "Editorial",
      "en": "Editorial"
    },
    "filter.corporate": {
      "pt": "Empresarial",
      "en": "Corporate"
    },
    "filter.social": {
      "pt": "Social media",
      "en": "Social media"
    },
    "filter.brand": {
      "pt": "Identidade visual",
      "en": "Brand identity"
    },
    "ix.h_no": {
      "pt": "Nº",
      "en": "No."
    },
    "ix.h_project": {
      "pt": "Projeto",
      "en": "Project"
    },
    "ix.h_disc": {
      "pt": "Disciplina",
      "en": "Discipline"
    },
    "ix.h_deliv": {
      "pt": "Entregas",
      "en": "Deliverables"
    },
    "ix.1.title": {
      "pt": "Cartas Institucionais",
      "en": "Internal Newsletters"
    },
    "ix.1.disc": {
      "pt": "Design editorial · Comunicação interna",
      "en": "Editorial design · Internal comms"
    },
    "ix.1.deliv": {
      "pt": "3 cartas e 1 voucher",
      "en": "3 letters and 1 voucher"
    },
    "ix.2.title": {
      "pt": "Imersão China 2026",
      "en": "Imersão China 2026"
    },
    "ix.2.disc": {
      "pt": "Apresentação empresarial",
      "en": "Corporate presentation"
    },
    "ix.2.deliv": {
      "pt": "Identidade do deck, capa e slides",
      "en": "Deck identity, cover and slides"
    },
    "ix.3.title": {
      "pt": "Posts & carrosséis",
      "en": "Posts & carousels"
    },
    "ix.3.disc": {
      "pt": "Social media B2B · Logística e comex",
      "en": "B2B social media · Logistics & trade"
    },
    "ix.3.deliv": {
      "pt": "9 peças para feed",
      "en": "9 feed pieces"
    },
    "ix.4.title": {
      "pt": "1% Melhor a Cada Dia",
      "en": "1% Melhor a Cada Dia"
    },
    "ix.4.disc": {
      "pt": "Identidade visual",
      "en": "Brand identity"
    },
    "ix.4.deliv": {
      "pt": "Logo, malha, padronagem e aplicações",
      "en": "Logo, grid, pattern and mockups"
    },
    "ix.5.title": {
      "pt": "Cyberganso",
      "en": "Cyberganso"
    },
    "ix.5.disc": {
      "pt": "Identidade visual · E-sports",
      "en": "Brand identity · E-sports"
    },
    "ix.5.deliv": {
      "pt": "Mascote, logo, grid e aplicações",
      "en": "Mascot, logo, grid and mockups"
    },
    "ix.6.title": {
      "pt": "Jotafólio",
      "en": "Jotafólio"
    },
    "ix.6.disc": {
      "pt": "Marca pessoal",
      "en": "Personal brand"
    },
    "ix.6.deliv": {
      "pt": "Logo, variações e aplicações",
      "en": "Logo, variations and mockups"
    },
    "meta.format": {
      "pt": "Formato",
      "en": "Format"
    },
    "meta.tools": {
      "pt": "Ferramentas",
      "en": "Tools"
    },
    "meta.tool": {
      "pt": "Ferramenta",
      "en": "Tool"
    },
    "meta.brand": {
      "pt": "Marca",
      "en": "Brand"
    },
    "meta.brands": {
      "pt": "Marcas",
      "en": "Brands"
    },
    "meta.deliv": {
      "pt": "Entregas",
      "en": "Deliverables"
    },
    "meta.scope": {
      "pt": "Escopo",
      "en": "Scope"
    },
    "meta.type": {
      "pt": "Tipo",
      "en": "Type"
    },
    "c1.frame": {
      "pt": "Frame 03 — Case 01",
      "en": "Frame 03 — Case 01"
    },
    "c1.kicker": {
      "pt": "Design editorial · Comunicação interna",
      "en": "Editorial design · Internal comms"
    },
    "c1.title_html": {
      "pt": "Cartas Institucionais<span class=\"dot\">.<\/span>",
      "en": "Internal Newsletters<span class=\"dot\">.<\/span>"
    },
    "c1.format": {
      "pt": "Carta digital para e-mail",
      "en": "Email-ready digital letter"
    },
    "c1.lead": {
      "pt": "Comunicados enviados por e-mail aos colaboradores, para avisos não urgentes e descontraídos. O objetivo: quem abre entende o assunto no primeiro olhar, mesmo sem ler tudo.",
      "en": "Email newsletters for employees, built for non-urgent, light-hearted announcements. The goal: anyone who opens one gets the point at first glance, even without reading every line."
    },
    "c1.d1_html": {
      "pt": "<strong>Título que resolve sozinho.<\/strong> Condensado, em caixa alta e em dois tons de azul, ele entrega o assunto antes do texto.",
      "en": "<strong>A headline that does the work.<\/strong> Condensed, all caps and in two shades of blue, it delivers the message before the body copy."
    },
    "c1.d2_html": {
      "pt": "<strong>Imagem-conceito.<\/strong> O lanche içado por um guindaste traduz a campanha para a linguagem da logística: “carga especial a bordo”.",
      "en": "<strong>A concept image.<\/strong> A meal box lifted by a port crane translates the campaign into logistics language: “special cargo on board.”"
    },
    "c1.d3_html": {
      "pt": "<strong>Leitura em camadas.<\/strong> Parágrafos curtos, datas e chamadas em azul, e um voucher que funciona como peça própria.",
      "en": "<strong>Layered reading.<\/strong> Short paragraphs, dates and calls to action in blue, plus a voucher that works as a standalone piece."
    },
    "c1.aware_html": {
      "pt": "<strong>O mesmo sistema, outro tom.<\/strong> Para Setembro Amarelo e Agosto Lilás, as cartas ficam empáticas e leves, sem perder a importância do tema, e destacam os canais de ajuda (CVV 188 e Ligue 180).",
      "en": "<strong>Same system, different tone.<\/strong> For Brazil’s Yellow September (suicide prevention) and Lilac August (ending violence against women) campaigns, the letters stay empathetic and light without losing the weight of the topic, and highlight the help lines (CVV 188 and Ligue 180)."
    },
    "c1.fig1": {
      "pt": "Fig. 1.1 — McDia Feliz 2026: carta “Carga especial a bordo” e voucher “Seu ticket chegou!”.",
      "en": "Fig. 1.1 — McDia Feliz 2026: the “Special cargo on board” letter and the “Your ticket is here!” voucher."
    },
    "c1.fig2": {
      "pt": "Fig. 1.2 — Cartas de conscientização: Setembro Amarelo e Agosto Lilás.",
      "en": "Fig. 1.2 — Awareness letters: Yellow September and Lilac August."
    },
    "c1.alt1": {
      "pt": "Carta institucional da Cargo Booking com o título Carga especial a bordo, um guindaste levando uma caixa de lanche e, ao lado, o voucher Seu ticket chegou do McDia Feliz.",
      "en": "Cargo Booking internal letter titled Special cargo on board, showing a crane lifting a meal box, next to the McDia Feliz voucher card."
    },
    "c1.alt2": {
      "pt": "Duas cartas de conscientização, Setembro Amarelo e Agosto Lilás, com uma fita amarela passando à frente.",
      "en": "Two awareness letters, Yellow September and Lilac August, with a yellow ribbon flowing in front of them."
    },
    "c2.frame": {
      "pt": "Frame 04 — Case 02",
      "en": "Frame 04 — Case 02"
    },
    "c2.kicker": {
      "pt": "Apresentação empresarial",
      "en": "Corporate presentation"
    },
    "c2.title_html": {
      "pt": "Imersão China 2026<span class=\"dot\">.<\/span>",
      "en": "Imersão China 2026<span class=\"dot\">.<\/span>"
    },
    "c2.format": {
      "pt": "Apresentação em slides · 16:9",
      "en": "Slide deck · 16:9"
    },
    "c2.lead": {
      "pt": "Apresentação institucional em que desenvolvi a identidade visual da empresa e o jeito como ela conversa com os clientes, slide a slide.",
      "en": "A company presentation where I developed the visual identity and the way the business speaks to its clients, slide by slide."
    },
    "c2.d1_html": {
      "pt": "<strong>Capa de impacto.<\/strong> Tipografia pesada em vermelho profundo, atravessada pela fotografia em preto e branco de um pagode.",
      "en": "<strong>A cover with impact.<\/strong> Heavy type in deep red, cut through by a black-and-white photo of a pagoda."
    },
    "c2.d2_html": {
      "pt": "<strong>Informação densa, leitura rápida.<\/strong> Tabela comparativa com ícones de linha para idioma, moeda, indústria e internet, um mapa com destaque e um quadro de insight.",
      "en": "<strong>Dense information, quick read.<\/strong> A comparison table with line icons for language, currency, industry and internet, a highlighted map and an insight callout."
    },
    "c2.d3_html": {
      "pt": "<strong>Um sistema só.<\/strong> Capa e slides de conteúdo dividem a mesma paleta, a mesma assinatura (CBT | CDS) e o mesmo respiro.",
      "en": "<strong>One system.<\/strong> The cover and content slides share the same palette, the same sign-off (CBT | CDS) and the same white space."
    },
    "c2.fig1": {
      "pt": "Fig. 2.1 — Capa.",
      "en": "Fig. 2.1 — Cover."
    },
    "c2.fig2": {
      "pt": "Fig. 2.2 — Slide “Hong Kong vs China Continental”.",
      "en": "Fig. 2.2 — “Hong Kong vs Mainland China” slide."
    },
    "c2.alt1": {
      "pt": "Capa da apresentação com o título Imersão China 2026 em vermelho e a fotografia em preto e branco de um pagode, com as marcas CBT e CDS.",
      "en": "Presentation cover with the title Imersão China 2026 in red and a black-and-white photo of a pagoda, signed CBT and CDS."
    },
    "c2.alt2": {
      "pt": "Slide comparando Hong Kong e China Continental em uma tabela com ícones de idioma, moeda, fábricas e internet, ao lado de um mapa da China.",
      "en": "Slide comparing Hong Kong and Mainland China in a table with icons for language, currency, factories and internet, next to a map of China."
    },
    "c3.frame": {
      "pt": "Frame 05 — Case 03",
      "en": "Frame 05 — Case 03"
    },
    "c3.kicker": {
      "pt": "Social media B2B",
      "en": "B2B social media"
    },
    "c3.title_html": {
      "pt": "Posts &amp; carrosséis<span class=\"dot\">.<\/span>",
      "en": "Posts &amp; carousels<span class=\"dot\">.<\/span>"
    },
    "c3.format": {
      "pt": "Post único e carrossel · 3:4",
      "en": "Single posts and carousels · 3:4"
    },
    "c3.scope": {
      "pt": "Planejamento de conteúdo e criação",
      "en": "Content planning and design"
    },
    "c3.lead": {
      "pt": "Conteúdo para marcas de logística e comércio exterior: planejamento, datas que mexem com a operação, certificações e endomarketing. Assunto técnico, com leitura de feed.",
      "en": "Content for logistics and foreign-trade brands: planning, dates that affect operations, certifications and internal culture. Technical topics, made for the feed."
    },
    "c3.note": {
      "pt": "Clique ou toque em um post para ampliar.",
      "en": "Click or tap any post to enlarge it."
    },
    "p1.tag": {
      "pt": "Planejamento · Carrossel",
      "en": "Planning · Carousel"
    },
    "p1.title": {
      "pt": "2027 começa nas decisões tomadas agora",
      "en": "2027 starts with the decisions made now"
    },
    "p1.alt": {
      "pt": "Post da Cargo Booking com o título 2027 começa nas decisões tomadas agora sobre a foto de um navio porta-contêineres no mar.",
      "en": "Cargo Booking post titled 2027 starts with the decisions made now, over a photo of a container ship at sea."
    },
    "p2.tag": {
      "pt": "China Business Travel",
      "en": "China Business Travel"
    },
    "p2.title": {
      "pt": "Por que os empresários estão indo para a China?",
      "en": "Why are business owners heading to China?"
    },
    "p2.alt": {
      "pt": "Post da China Business Travel com fotos de empresários e o título Por que os empresários estão indo para a China?",
      "en": "China Business Travel post with photos of business people and the headline Why are business owners heading to China?"
    },
    "p3.tag": {
      "pt": "Endomarketing",
      "en": "Internal culture"
    },
    "p3.title": {
      "pt": "Clube do Livro",
      "en": "Book Club"
    },
    "p3.alt": {
      "pt": "Post Clube do Livro da Cargo Booking com um carrinho de compras cheio de livros sobre a grama e o convite Traga seu livro, de 24 a 28 de agosto.",
      "en": "Cargo Booking Book Club post with a shopping cart full of books on grass and the invite Bring your book, August 24 to 28."
    },
    "p4.tag": {
      "pt": "Comércio exterior",
      "en": "Foreign trade"
    },
    "p4.title": {
      "pt": "Efeito dominó: como decisões globais chegam ao custo da sua operação",
      "en": "Domino effect: how global decisions reach your operating costs"
    },
    "p4.alt": {
      "pt": "Post Efeito dominó, sobre como decisões globais chegam ao custo da operação, com peças de dominó azuis caindo.",
      "en": "Domino effect post about how global decisions reach operating costs, with blue dominoes falling."
    },
    "p5.tag": {
      "pt": "Calendário · Carrossel",
      "en": "Calendar · Carousel"
    },
    "p5.title": {
      "pt": "Feriados chineses: o calendário que impacta produção e embarques",
      "en": "Chinese holidays: the calendar that drives production and shipments"
    },
    "p5.alt": {
      "pt": "Capa de carrossel Feriados Chineses, o calendário que impacta produção e embarques, com lanternas vermelhas.",
      "en": "Carousel cover Chinese Holidays, the calendar that affects production and shipments, with red lanterns."
    },
    "p6.tag": {
      "pt": "Carrossel · Visão geral",
      "en": "Carousel · Overview"
    },
    "p6.title": {
      "pt": "A sequência completa de um carrossel",
      "en": "A full carousel sequence"
    },
    "p6.alt": {
      "pt": "Grade com vários slides de um carrossel da Cargo Booking sobre mercado, logística e planejamento.",
      "en": "Grid of several slides from a Cargo Booking carousel about markets, logistics and planning."
    },
    "p7.tag": {
      "pt": "Importação",
      "en": "Importing"
    },
    "p7.title": {
      "pt": "A conta que seu fornecedor nacional não quer que você faça",
      "en": "The math your local supplier doesn’t want you to do"
    },
    "p7.alt": {
      "pt": "Post A conta que seu fornecedor nacional não quer que você faça, com uma calculadora e moedas.",
      "en": "Post The math your local supplier doesn’t want you to do, with a calculator and coins."
    },
    "p8.tag": {
      "pt": "Planejamento",
      "en": "Planning"
    },
    "p8.title": {
      "pt": "Calendário logístico do 2º semestre",
      "en": "Second-half logistics calendar"
    },
    "p8.alt": {
      "pt": "Post Calendário logístico do 2º semestre da Cargo Booking com um calendário de mesa.",
      "en": "Cargo Booking post Logistics calendar for the second half of the year, with a desk calendar."
    },
    "p9.tag": {
      "pt": "Institucional",
      "en": "Announcement"
    },
    "p9.title": {
      "pt": "Agora somos OEA",
      "en": "We’re now an Authorized Economic Operator"
    },
    "p9.alt": {
      "pt": "Post Agora somos OEA anunciando a certificação da Cargo Booking como Operador Econômico Autorizado, com o selo AEO.",
      "en": "Post announcing Cargo Booking’s certification as an Authorized Economic Operator, with the AEO seal."
    },
    "c4.frame": {
      "pt": "Frame 06 — Case 04",
      "en": "Frame 06 — Case 04"
    },
    "c4.kicker": {
      "pt": "Identidade visual",
      "en": "Brand identity · “1% better every day”"
    },
    "c4.title_html": {
      "pt": "1% Melhor a Cada Dia<span class=\"dot\">.<\/span>",
      "en": "1% Melhor a Cada Dia<span class=\"dot\">.<\/span>"
    },
    "c4.deliv": {
      "pt": "Logotipo, símbolo, malha, padronagem e aplicações",
      "en": "Logo, symbol, grid, pattern and mockups"
    },
    "c4.lead": {
      "pt": "Identidade para um projeto que incentiva uma rotina mais saudável para quem quer sair do sedentarismo. Sem extremismo: evoluir ao menos 1% ao dia já é um avanço.",
      "en": "Identity for a project that encourages a healthier routine for people ready to leave a sedentary life behind. No extremes: getting at least 1% better each day is already progress."
    },
    "c4.d1_html": {
      "pt": "<strong>Símbolo com malha construtiva.<\/strong> Círculos e uma diagonal formam um sinal de % simples e memorável.",
      "en": "<strong>A symbol built on a grid.<\/strong> Circles and a single diagonal form a simple, memorable percent sign."
    },
    "c4.d2_html": {
      "pt": "<strong>Padronagem que vira produto.<\/strong> O símbolo se repete em canecas, estampas e moletons.",
      "en": "<strong>A pattern that becomes product.<\/strong> The symbol repeats across mugs, prints and sweatshirts."
    },
    "c4.d3_html": {
      "pt": "<strong>Azul que dá energia.<\/strong> Fotografia de pessoas em movimento sob um filtro azul, com o logotipo em branco.",
      "en": "<strong>Blue that brings energy.<\/strong> Photos of people in motion under a blue filter, with the logo in white."
    },
    "c4.malha_title": {
      "pt": "Malha construtiva",
      "en": "Construction grid"
    },
    "c4.malha_text": {
      "pt": "O símbolo foi construído a partir de uma malha simples, para se assimilar ao sinal de % (porcentagem).",
      "en": "The symbol was built from a simple grid so it reads as a percent sign."
    },
    "c4.logo_label": {
      "pt": "Logotipo",
      "en": "Logo"
    },
    "c4.fig1": {
      "pt": "Fig. 4.1 — Capa.",
      "en": "Fig. 4.1 — Cover."
    },
    "c4.fig2": {
      "pt": "Fig. 4.2 — Canecas.",
      "en": "Fig. 4.2 — Mugs."
    },
    "c4.fig3": {
      "pt": "Fig. 4.3 — Padronagem.",
      "en": "Fig. 4.3 — Pattern."
    },
    "c4.fig4": {
      "pt": "Fig. 4.4 — Malha construtiva do símbolo.",
      "en": "Fig. 4.4 — The symbol’s construction grid."
    },
    "c4.fig5": {
      "pt": "Fig. 4.5 — Moletons.",
      "en": "Fig. 4.5 — Sweatshirts."
    },
    "c4.fig6": {
      "pt": "Fig. 4.6 — Logotipo.",
      "en": "Fig. 4.6 — Logo."
    },
    "c4.alt1": {
      "pt": "Logotipo 1% Melhor a cada dia em branco sobre a foto azulada de pessoas correndo.",
      "en": "The 1% Melhor a cada dia logo in white over a blue-tinted photo of people running."
    },
    "c4.alt2": {
      "pt": "Duas canecas empilhadas, uma com a padronagem de símbolos de porcentagem e outra azul com o símbolo em branco.",
      "en": "Two stacked mugs, one with the percent-symbol pattern and one blue with the symbol in white."
    },
    "c4.alt3": {
      "pt": "Padronagem de símbolos de porcentagem azuis com um selo oval azul no centro.",
      "en": "Pattern of blue percent symbols with a blue oval badge in the middle."
    },
    "c4.alt4": {
      "pt": "Símbolo de porcentagem preto ao lado da sua malha construtiva com círculos e diagonais em vermelho.",
      "en": "Black percent symbol next to its construction grid, with circles and diagonals drawn in red."
    },
    "c4.alt5": {
      "pt": "Dois moletons brancos com o símbolo, a frase 1% melhor a cada dia nas costas e linhas do símbolo nas mangas.",
      "en": "Two white sweatshirts with the symbol, the phrase 1% melhor a cada dia on the back and symbol lines on the sleeves."
    },
    "c4.alt6": {
      "pt": "Logotipo 1% Melhor a cada dia em branco sobre fundo azul.",
      "en": "The 1% Melhor a cada dia logo in white on a blue background."
    },
    "c5.frame": {
      "pt": "Frame 07 — Case 05",
      "en": "Frame 07 — Case 05"
    },
    "c5.kicker": {
      "pt": "Identidade visual · E-sports",
      "en": "Brand identity · E-sports"
    },
    "c5.title_html": {
      "pt": "Cyberganso<span class=\"dot\">.<\/span>",
      "en": "Cyberganso<span class=\"dot\">.<\/span>"
    },
    "c5.type": {
      "pt": "Conceito de marca",
      "en": "Brand concept"
    },
    "c5.deliv": {
      "pt": "Mascote, logotipo, versões de cor, grid e aplicações",
      "en": "Mascot, logo, color versions, grid and mockups"
    },
    "c5.lead": {
      "pt": "Conceito de marca para um time de e-sports de jogos competitivos como Valorant. O mascote é um ganso com traços de circuito, e os valores do time são companheirismo, persistência e evolução.",
      "en": "Brand concept for an e-sports team competing in games like Valorant. The mascot is a goose with circuit-board details, and the team’s values are camaraderie, persistence and growth."
    },
    "c5.d1_html": {
      "pt": "<strong>Mascote no grid.<\/strong> Construído sobre círculos, com versão completa e versão só do símbolo.",
      "en": "<strong>A mascot on a grid.<\/strong> Built on circles, with a full lockup and a symbol-only version."
    },
    "c5.d2_html": {
      "pt": "<strong>Roxo e laranja.<\/strong> Contraste alto, com versões para fundo claro e fundo escuro.",
      "en": "<strong>Purple and orange.<\/strong> High contrast, with versions for light and dark backgrounds."
    },
    "c5.d3_html": {
      "pt": "<strong>Pronto para o dia a dia.<\/strong> Aplicado em caneca, copo, cartão de visita, fita de embalagem, cartaz e banners.",
      "en": "<strong>Ready for everyday use.<\/strong> Applied to a mug, cup, business card, packing tape, poster and banners."
    },
    "c5.fig0": {
      "pt": "Fig. 5.1 — Banner de valores: companheirismo, persistência e evolução.",
      "en": "Fig. 5.1 — Values banner: camaraderie, persistence and growth."
    },
    "c5.fig1": {
      "pt": "Fig. 5.2 — Versões do logotipo em fundo claro e escuro.",
      "en": "Fig. 5.2 — Logo versions on light and dark backgrounds."
    },
    "c5.fig2": {
      "pt": "Fig. 5.4 — Grid de construção do mascote.",
      "en": "Fig. 5.4 — The mascot’s construction grid."
    },
    "c5.fig4": {
      "pt": "Fig. 5.3 — Caneca, copo, cartão de visita e paleta.",
      "en": "Fig. 5.3 — Mug, cup, business card and palette."
    },
    "c5.fig5": {
      "pt": "Fig. 5.5 — Embalagem e fita personalizada.",
      "en": "Fig. 5.5 — Packaging and custom tape."
    },
    "c5.fig3": {
      "pt": "Fig. 5.6 — Cartaz “Ressurja, seja campeão!”.",
      "en": "Fig. 5.6 — “Rise again, be a champion!” poster."
    },
    "c5.fig6": {
      "pt": "Fig. 5.7 — Banner de encerramento. Personagens de VALORANT © Riot Games.",
      "en": "Fig. 5.7 — Closing banner. VALORANT characters © Riot Games."
    },
    "c5.alt1": {
      "pt": "Quatro versões do logotipo Cyberganso, um ganso com detalhes de circuito, em fundos branco e roxo.",
      "en": "Four versions of the Cyberganso logo, a goose with circuit details, on white and purple backgrounds."
    },
    "c5.alt2": {
      "pt": "Mascote do Cyberganso sobreposto aos círculos do grid de construção.",
      "en": "The Cyberganso mascot overlaid on the circles of its construction grid."
    },
    "c5.alt3": {
      "pt": "Cartaz iluminado em uma rua à noite com um jogador comemorando e o logo do Cyberganso.",
      "en": "Backlit street poster at night with a cheering gamer and the Cyberganso logo."
    },
    "c5.alt4": {
      "pt": "Mockups de caneca e copo roxos, cartão de visita laranja e roxo e amostras de cor do Cyberganso.",
      "en": "Mockups of a purple mug and cup, an orange and purple business card and Cyberganso color swatches."
    },
    "c5.alt0": {
      "pt": "Banner roxo com os valores do time, companheirismo, persistência e evolução, e o mascote do Cyberganso.",
      "en": "Purple banner with the team values, camaraderie, persistence and growth, and the Cyberganso mascot."
    },
    "c5.alt5": {
      "pt": "Caixa embalada com fita adesiva estampada com o ganso do Cyberganso e um rolo da fita ao lado.",
      "en": "A box sealed with tape printed with the Cyberganso goose, with a roll of the tape beside it."
    },
    "c5.alt6": {
      "pt": "Banner roxo com o mascote do Cyberganso e o texto /jotafolio sobre personagens de Valorant ao fundo.",
      "en": "Purple banner with the Cyberganso mascot and the text /jotafolio over Valorant characters in the background."
    },
    "c6.frame": {
      "pt": "Frame 08 — Case 06",
      "en": "Frame 08 — Case 06"
    },
    "c6.kicker": {
      "pt": "Marca pessoal",
      "en": "Personal brand"
    },
    "c6.title_html": {
      "pt": "Jotafólio<span class=\"dot\">.<\/span>",
      "en": "Jotafólio<span class=\"dot\">.<\/span>"
    },
    "c6.deliv": {
      "pt": "Logotipo, símbolo, variações e aplicações",
      "en": "Logo, symbol, variations and mockups"
    },
    "c6.lead": {
      "pt": "A marca deste site. Um conceito de marca pessoal com traços da minha personalidade e dos meus gostos.",
      "en": "The brand behind this site: a personal identity shaped by my personality and the things I love."
    },
    "c6.d1_html": {
      "pt": "<strong>Lexend.<\/strong> Sem serifa, simples e fácil de ler, com a versatilidade que a marca precisa.",
      "en": "<strong>Lexend.<\/strong> A simple, highly readable sans serif with the versatility the brand needs."
    },
    "c6.d2_html": {
      "pt": "<strong>Um sorriso nos “dois pontos”.<\/strong> A distância e a posição foram ajustadas para formar um sorriso mais carismático e simpático.",
      "en": "<strong>A smile in the colon.<\/strong> Its spacing and position were tuned to form a friendlier, more charismatic smile."
    },
    "c6.d3_html": {
      "pt": "<strong>Variações.<\/strong> jota., jotafólio. e jotablog. dão versatilidade à aplicação e diferenciam cada uso.",
      "en": "<strong>Variations.<\/strong> jota., jotafólio. and jotablog. keep the brand flexible and set each use apart."
    },
    "c6.logo_title": {
      "pt": "Logotipo",
      "en": "Logo"
    },
    "c6.logo_text": {
      "pt": "Lexend ajustada: a distância e a posição dos “dois pontos” formam um sorriso.",
      "en": "Custom-tuned Lexend: the colon’s spacing and position form a smile."
    },
    "c6.var_title": {
      "pt": "Variações",
      "en": "Variations"
    },
    "c6.var_text": {
      "pt": "Uma versão para cada contexto, com a mesma voz.",
      "en": "A version for every context, with one voice."
    },
    "c6.fig1": {
      "pt": "Fig. 6.1 — Logotipo.",
      "en": "Fig. 6.1 — Logo."
    },
    "c6.fig2": {
      "pt": "Fig. 6.2 — Copo.",
      "en": "Fig. 6.2 — Cup."
    },
    "c6.fig3": {
      "pt": "Fig. 6.3 — Bóton.",
      "en": "Fig. 6.3 — Pin badge."
    },
    "c6.fig4": {
      "pt": "Fig. 6.4 — Símbolo “:J”.",
      "en": "Fig. 6.4 — The “:J” symbol."
    },
    "c6.fig5": {
      "pt": "Fig. 6.5 — Variações do logotipo.",
      "en": "Fig. 6.5 — Logo variations."
    },
    "c6.alt1": {
      "pt": "Logotipo jota. em branco sobre um quadrado azul.",
      "en": "The jota. logo in white on a blue square."
    },
    "c6.alt2": {
      "pt": "Copo de café azul com o símbolo :J sobre um piso de azulejos verdes.",
      "en": "Blue coffee cup with the :J symbol on green tiles."
    },
    "c6.alt3": {
      "pt": "Bóton azul com o símbolo :J preso em um tecido jeans.",
      "en": "Blue pin badge with the :J symbol on denim."
    },
    "c6.alt4": {
      "pt": "Símbolo :J em azul sobre fundo branco.",
      "en": "The :J symbol in blue on white."
    },
    "c6.alt5": {
      "pt": "Variações do logotipo: jota., jotafólio. e jotablog., em branco sobre azul.",
      "en": "Logo variations jota., jotafólio. and jotablog., in white on blue."
    },
    "about.frame": {
      "pt": "Frame 09 — Sobre",
      "en": "Frame 09 — About"
    },
    "about.title_html": {
      "pt": "Sobre mim<span class=\"dot\">.<\/span>",
      "en": "About me<span class=\"dot\">.<\/span>"
    },
    "about.alt": {
      "pt": "Retrato de João em preto e branco, metade foto e metade ilustração, dentro de uma moldura circular azul.",
      "en": "Black-and-white portrait of João, half photo and half illustration, inside a round blue frame."
    },
    "about.pill_html": {
      "pt": "<strong>João<\/strong> // Designer gráfico",
      "en": "<strong>João<\/strong> // Graphic designer"
    },
    "about.hello_html": {
      "pt": "Olá<span class=\"dot\">!<\/span>",
      "en": "Hi there<span class=\"dot\">!<\/span>"
    },
    "about.p1": {
      "pt": "Eu sou o João Oliveira, designer gráfico. Estudei Design Gráfico na Anhembi Morumbi (2025–2026) e estudo UX/UI na EBAC.",
      "en": "I’m João Oliveira, a graphic designer. I studied Graphic Design at Anhembi Morumbi (2025–2026) and I’m currently studying UX/UI at EBAC."
    },
    "about.p2": {
      "pt": "No estágio em design na CBT // Cargo Booking Logistics, criei stories, carrosséis, posts e comunicados, artes para eventos internos, projetos e apresentações, gravei vídeos em eventos e planejei conteúdo para diferentes mídias. Esse é o meu foco: design que deixa a comunicação de uma empresa clara, bonita e fácil de ler.",
      "en": "As a design intern at CBT // Cargo Booking Logistics, I created stories, carousels, posts and announcements, artwork for internal events, projects and presentations, shot video at events and planned content across channels. That’s my focus: design that makes a company’s communication clear, beautiful and easy to read."
    },
    "about.p3": {
      "pt": "Antes do design, fui aprendiz administrativo na EPLAN Brasil e na Colgate-Palmolive (pelo CAMP SBC), o que me deu prática com rotinas e ferramentas corporativas.",
      "en": "Before design, I was an administrative apprentice at EPLAN Brasil and Colgate-Palmolive (through CAMP SBC), which gave me hands-on experience with corporate routines and tools."
    },
    "about.p4": {
      "pt": "Também sou ilustrador. No tempo livre, gosto de ver filmes, jogar online, desenhar e mergulhar em uma boa leitura.",
      "en": "I’m also an illustrator. In my free time I watch films, play online games, draw and get lost in a good book."
    },
    "about.exp": {
      "pt": "Experiência",
      "en": "Experience"
    },
    "about.edu": {
      "pt": "Formação",
      "en": "Education"
    },
    "about.tools": {
      "pt": "Ferramentas",
      "en": "Tools"
    },
    "exp1.when": {
      "pt": "2025 — 2026",
      "en": "2025 — 2026"
    },
    "exp1.role": {
      "pt": "Estagiário de Design",
      "en": "Design Intern"
    },
    "exp2.when": {
      "pt": "2024 — 2025",
      "en": "2024 — 2025"
    },
    "exp2.role": {
      "pt": "Aprendiz Administrativo",
      "en": "Administrative Apprentice"
    },
    "exp3.when": {
      "pt": "2021 — 2022",
      "en": "2021 — 2022"
    },
    "exp3.role": {
      "pt": "Aprendiz Administrativo",
      "en": "Administrative Apprentice"
    },
    "edu1.when": {
      "pt": "2025 — 2026",
      "en": "2025 — 2026"
    },
    "edu1.role": {
      "pt": "Design Gráfico",
      "en": "Graphic Design"
    },
    "edu2.when": {
      "pt": "2025 — atual",
      "en": "2025 — present"
    },
    "edu2.role": {
      "pt": "UX/UI Design",
      "en": "UX/UI Design"
    },
    "edu3.when": {
      "pt": "2020 — 2021",
      "en": "2020 — 2021"
    },
    "edu3.role": {
      "pt": "Administração",
      "en": "Business Administration"
    },
    "contact.frame": {
      "pt": "Frame 10 — Contato",
      "en": "Frame 10 — Contact"
    },
    "contact.title_html": {
      "pt": "Quer falar comigo<span class=\"dot\">?<\/span>",
      "en": "Want to talk<span class=\"dot\">?<\/span>"
    },
    "contact.lead": {
      "pt": "Comunicados, apresentações, posts ou uma identidade nova: me conte o que você precisa.",
      "en": "Newsletters, decks, social posts or a brand-new identity: tell me what you need."
    },
    "contact.copy": {
      "pt": "Copiar e-mail",
      "en": "Copy email"
    },
    "contact.copied": {
      "pt": "E-mail copiado!",
      "en": "Email copied!"
    },
    "contact.copy_fail": {
      "pt": "Não deu para copiar. Selecione o e-mail e copie manualmente.",
      "en": "Couldn’t copy. Select the email and copy it manually."
    },
    "contact.subject": {
      "pt": "Contato pelo portfólio",
      "en": "Hello from your portfolio"
    },
    "contact.noscript": {
      "pt": "joaoqueiroz2603 [arroba] gmail.com",
      "en": "joaoqueiroz2603 [at] gmail.com"
    },
    "footer.rights": {
      "pt": "© 2026 João Oliveira · jotafólio. Todos os direitos reservados.",
      "en": "© 2026 João Oliveira · jotafólio. All rights reserved."
    },
    "footer.tm": {
      "pt": "Marcas e logotipos de terceiros pertencem aos seus titulares e aparecem apenas para documentar trabalhos que criei.",
      "en": "Third-party brands and logos belong to their owners and appear only to document work I created."
    },
    "footer.top": {
      "pt": "Voltar ao topo",
      "en": "Back to top"
    },
    "lb.label": {
      "pt": "Visualizador de imagens",
      "en": "Image viewer"
    },
    "lb.close": {
      "pt": "Fechar",
      "en": "Close"
    },
    "lb.prev": {
      "pt": "Imagem anterior",
      "en": "Previous image"
    },
    "lb.next": {
      "pt": "Próxima imagem",
      "en": "Next image"
    }
  };

  /* ---------- funções puras (testáveis) ---------- */
  function pickLangFrom(search, saved, langs) {
    var m = /[?&]lang=(pt|en)(?:&|$)/i.exec(search || '');
    if (m) return m[1].toLowerCase();
    if (saved === 'pt' || saved === 'en') return saved;
    var list = (langs && langs.length) ? langs : ['pt'];
    for (var i = 0; i < list.length; i++) {
      if (/^pt(?:-|$)/i.test(String(list[i]))) return 'pt';
    }
    return 'en';
  }
  function parseAttrSpec(spec) {
    var out = [];
    String(spec || '').split(';').forEach(function (pair) {
      var i = pair.indexOf(':');
      if (i > 0) out.push([pair.slice(0, i).trim(), pair.slice(i + 1).trim()]);
    });
    return out;
  }
  function joinCaption(text) {
    return String(text || '').split(/\n+/).map(function (s) { return s.replace(/\s+/g, ' ').trim(); })
      .filter(Boolean).join(' — ');
  }
  function clampFloat(x, y, w, h, vw, vh) {
    var left = x + 28, top = y - h / 2;
    if (left + w > vw - 12) left = x - w - 28;
    if (top < 12) top = 12;
    if (top + h > vh - 12) top = vh - h - 12;
    return [Math.round(left), Math.round(top)];
  }

  if (typeof document === 'undefined') {
    if (typeof module === 'object' && module.exports) {
      module.exports = { pickLangFrom: pickLangFrom, parseAttrSpec: parseAttrSpec, joinCaption: joinCaption, clampFloat: clampFloat };
    }
    return;
  }

  /* ---------- utilidades ---------- */
  var doc = document, root = doc.documentElement, win = window;
  var LS_LANG = 'jf-lang', LS_SCHEME = 'jf-scheme';
  var EMAIL_USER = 'joaoqueiroz2603', EMAIL_DOMAIN = 'gmail.com';
  function $(s, c) { return (c || doc).querySelector(s); }
  function $$(s, c) { return Array.prototype.slice.call((c || doc).querySelectorAll(s)); }
  function lsGet(k) { try { return win.localStorage.getItem(k); } catch (e) { return null; } }
  function lsSet(k, v) { try { win.localStorage.setItem(k, v); } catch (e) { /* armazenamento bloqueado */ } }
  function mq(q) { return !!(win.matchMedia && win.matchMedia(q).matches); }
  var reduceMotion = mq('(prefers-reduced-motion: reduce)');
  root.classList.add('js');
  if (!root.getAttribute('data-scheme')) {
    var savedScheme = lsGet(LS_SCHEME);
    root.setAttribute('data-scheme', savedScheme === 'dark' || savedScheme === 'light' ? savedScheme : (mq('(prefers-color-scheme: dark)') ? 'dark' : 'light'));
  }

  /* ---------- idioma ---------- */
  var lang = pickLangFrom(win.location.search, lsGet(LS_LANG), navigator.languages || [navigator.language]);
  function t(key) {
    var e = I18N && I18N[key];
    if (!e) return '';
    return e[lang] != null ? e[lang] : (e.pt != null ? e.pt : '');
  }
  function applyLang(next, persist) {
    lang = next === 'en' ? 'en' : 'pt';
    root.setAttribute('lang', lang === 'pt' ? 'pt-BR' : 'en');
    $$('[data-i18n]').forEach(function (el) { el.textContent = t(el.getAttribute('data-i18n')); });
    $$('[data-i18n-html]').forEach(function (el) { el.innerHTML = t(el.getAttribute('data-i18n-html')); });
    $$('[data-i18n-attr]').forEach(function (el) {
      parseAttrSpec(el.getAttribute('data-i18n-attr')).forEach(function (p) { el.setAttribute(p[0], t(p[1])); });
    });
    doc.title = t('meta.title');
    var md = $('meta[name="description"]');
    if (md) md.setAttribute('content', t('meta.desc'));
    $$('[data-set-lang]').forEach(function (b) { b.setAttribute('aria-pressed', String(b.getAttribute('data-set-lang') === lang)); });
    updateThemeUI(); updateMenuUI(); setEmail();
    if (persist) {
      lsSet(LS_LANG, lang);
      try {
        var u = new URL(win.location.href);
        if (lang === 'en') u.searchParams.set('lang', 'en'); else u.searchParams.delete('lang');
        win.history.replaceState(null, '', u.toString());
      } catch (e) { /* URL fixa no ambiente de prévia */ }
    }
  }
  $$('[data-set-lang]').forEach(function (b) {
    b.addEventListener('click', function () { applyLang(b.getAttribute('data-set-lang'), true); });
  });

  /* ---------- modo claro/escuro ---------- */
  var themeBtn = $('#themeBtn');
  function isDark() { return root.getAttribute('data-scheme') === 'dark'; }
  function updateThemeUI() {
    if (!themeBtn) return;
    var label = t(isDark() ? 'ui.theme_to_light' : 'ui.theme_to_dark');
    themeBtn.setAttribute('aria-label', label);
    themeBtn.setAttribute('title', label);
  }
  if (themeBtn) themeBtn.addEventListener('click', function () {
    var next = isDark() ? 'light' : 'dark';
    root.setAttribute('data-scheme', next);
    lsSet(LS_SCHEME, next);
    updateThemeUI();
  });

  /* ---------- grid de layout ---------- */
  var gridBtn = $('#gridBtn');
  if (gridBtn) gridBtn.addEventListener('click', function () {
    var on = !root.classList.contains('show-grid');
    root.classList.toggle('show-grid', on);
    gridBtn.setAttribute('aria-pressed', String(on));
  });

  /* ---------- menu mobile ---------- */
  var menuBtn = $('#menuBtn');
  function menuOpen() { return root.classList.contains('menu-open'); }
  function updateMenuUI() {
    if (!menuBtn) return;
    menuBtn.setAttribute('aria-expanded', String(menuOpen()));
    menuBtn.setAttribute('aria-label', t(menuOpen() ? 'nav.close' : 'nav.menu'));
  }
  function setMenu(open) { root.classList.toggle('menu-open', open); updateMenuUI(); }
  if (menuBtn) menuBtn.addEventListener('click', function () { setMenu(!menuOpen()); });
  $$('.nav a').forEach(function (a) { a.addEventListener('click', function () { setMenu(false); }); });
  doc.addEventListener('keydown', function (e) {
    if (e.key === 'Escape' && menuOpen()) { setMenu(false); if (menuBtn) menuBtn.focus(); }
  });
  win.addEventListener('resize', function () { if (win.innerWidth > 880 && menuOpen()) setMenu(false); });

  /* ---------- cabeçalho ao rolar ---------- */
  var header = $('.site-header'), ticking = false;
  function onScroll() {
    if (ticking) return; ticking = true;
    win.requestAnimationFrame(function () {
      if (header) header.classList.toggle('is-scrolled', win.scrollY > 8);
      ticking = false;
    });
  }
  win.addEventListener('scroll', onScroll, { passive: true });
  onScroll();

  /* ---------- menu ativo, entrada suave e canvas animado ---------- */
  var hasIO = 'IntersectionObserver' in win;
  var navLinks = $$('.nav a[data-nav]');
  function markNav(key) {
    navLinks.forEach(function (a) {
      if (a.getAttribute('data-nav') === key) a.setAttribute('aria-current', 'true'); else a.removeAttribute('aria-current');
    });
  }
  if (hasIO) {
    var spy = new win.IntersectionObserver(function (entries) {
      entries.forEach(function (en) { if (en.isIntersecting) markNav(en.target.getAttribute('data-nav')); });
    }, { rootMargin: '-45% 0px -50% 0px' });
    $$('main [data-nav]').forEach(function (s) { spy.observe(s); });

    var rev = new win.IntersectionObserver(function (entries) {
      entries.forEach(function (en) { if (en.isIntersecting) { en.target.classList.add('in'); rev.unobserve(en.target); } });
    }, { rootMargin: '0px 0px -8% 0px', threshold: 0.08 });
    $$('.reveal').forEach(function (el) { rev.observe(el); });

    var board = $('.board');
    if (board) {
      new win.IntersectionObserver(function (entries) {
        entries.forEach(function (en) { board.classList.toggle('is-live', en.isIntersecting && !reduceMotion); });
      }, { threshold: 0.2 }).observe(board);
    }
  } else {
    $$('.reveal').forEach(function (el) { el.classList.add('in'); });
  }

  /* ---------- imagens reaproveitadas (miniaturas e prévia) ---------- */
  function srcFor(key) {
    var im = $('img[data-key="' + key + '"]');
    return im ? (im.currentSrc || im.getAttribute('src')) : '';
  }
  $$('img[data-src-key]').forEach(function (im) {
    var s = srcFor(im.getAttribute('data-src-key'));
    if (s) im.setAttribute('src', s);
  });

  /* ---------- índice: filtros ---------- */
  var chips = $$('.chip[data-filter]');
  chips.forEach(function (c) {
    c.addEventListener('click', function () {
      var f = c.getAttribute('data-filter');
      chips.forEach(function (x) { x.setAttribute('aria-pressed', String(x === c)); });
      $$('.ix-item').forEach(function (it) {
        var tags = (it.getAttribute('data-tags') || '').split(/\s+/);
        it.classList.toggle('is-dim', f !== 'all' && tags.indexOf(f) < 0);
      });
    });
  });

  /* ---------- índice: prévia que segue o cursor ---------- */
  var fl = $('.ix-float'), flImg = fl ? $('img', fl) : null;
  var canFloat = fl && mq('(hover: hover) and (pointer: fine)');
  if (canFloat) {
    var fx = 0, fy = 0, raf = 0;
    var place = function () {
      raf = 0;
      var p = clampFloat(fx, fy, fl.offsetWidth || 300, fl.offsetHeight || 200, win.innerWidth, win.innerHeight);
      fl.style.transform = 'translate3d(' + p[0] + 'px,' + p[1] + 'px,0)' + (reduceMotion ? '' : ' rotate(-2deg)');
    };
    $$('.ix-link[data-preview]').forEach(function (a) {
      a.addEventListener('pointerenter', function (e) {
        if (win.innerWidth <= 880) return;
        var s = srcFor(a.getAttribute('data-preview'));
        if (!s) return;
        flImg.setAttribute('src', s);
        fx = e.clientX; fy = e.clientY; place();
        fl.classList.add('on');
      });
      a.addEventListener('pointermove', function (e) {
        fx = e.clientX; fy = e.clientY;
        if (!raf) raf = win.requestAnimationFrame(place);
      });
      a.addEventListener('pointerleave', function () { fl.classList.remove('on'); });
    });
    win.addEventListener('scroll', function () { fl.classList.remove('on'); }, { passive: true });
  }

  /* ---------- visualizador de imagens ---------- */
  var lb = $('#lightbox');
  if (lb) {
    var lbImg = $('.lb-img', lb), lbCap = $('.lb-cap', lb), lbCount = $('.lb-count', lb);
    var lbPrev = $('.lb-prev', lb), lbNext = $('.lb-next', lb), lbClose = $('.lb-close', lb);
    var group = [], idx = 0, lastTrigger = null, sx = null;
    var captionFor = function (btn) {
      var fig = btn.closest('figure');
      var cap = fig ? fig.querySelector('figcaption') : null;
      if (cap) {
        var parts = $$('.tag, .ttl', cap).map(function (p) { return p.textContent.replace(/\s+/g, ' ').trim(); }).filter(Boolean);
        return parts.length ? parts.join(' — ') : joinCaption(cap.textContent);
      }
      var im = btn.querySelector('img');
      return im ? im.getAttribute('alt') : '';
    };
    var show = function (i) {
      if (!group.length) return;
      idx = (i + group.length) % group.length;
      var b = group[idx], im = b.querySelector('img');
      lbImg.setAttribute('src', im.currentSrc || im.getAttribute('src'));
      lbImg.setAttribute('alt', im.getAttribute('alt') || '');
      var nat = im.naturalWidth || parseInt(im.getAttribute('width'), 10) || 0;
      lbImg.style.maxWidth = nat ? 'min(100%, ' + Math.round(nat * 1.75) + 'px)' : '';
      lbCap.textContent = captionFor(b);
      lbCount.textContent = group.length > 1 ? (idx + 1) + ' / ' + group.length : '';
      lbPrev.hidden = lbNext.hidden = group.length < 2;
    };
    var openLb = function (btn) {
      var g = btn.getAttribute('data-group');
      group = $$('.zoom[data-group="' + g + '"]');
      lastTrigger = btn;
      show(Math.max(0, group.indexOf(btn)));
      if (typeof lb.showModal === 'function') { try { lb.showModal(); } catch (e) { lb.setAttribute('open', ''); } }
      else lb.setAttribute('open', '');
      root.classList.add('lb-open');
      lbClose.focus();
    };
    var closeLb = function () {
      if (typeof lb.close === 'function' && lb.open) lb.close();
      else { lb.removeAttribute('open'); onClosed(); }
    };
    var onClosed = function () {
      root.classList.remove('lb-open');
      if (lastTrigger) { lastTrigger.focus(); lastTrigger = null; }
    };
    lb.addEventListener('close', onClosed);
    $$('.zoom[data-group]').forEach(function (b) { b.addEventListener('click', function () { openLb(b); }); });
    lbClose.addEventListener('click', closeLb);
    lbPrev.addEventListener('click', function () { show(idx - 1); });
    lbNext.addEventListener('click', function () { show(idx + 1); });
    lb.addEventListener('click', function (e) {
      if (e.target === lb || e.target.classList.contains('lb-inner') || e.target.classList.contains('lb-fig')) closeLb();
    });
    lb.addEventListener('keydown', function (e) {
      if (e.key === 'ArrowLeft') { e.preventDefault(); show(idx - 1); }
      else if (e.key === 'ArrowRight') { e.preventDefault(); show(idx + 1); }
      else if (e.key === 'Escape' && typeof lb.showModal !== 'function') closeLb();
    });
    lb.addEventListener('pointerdown', function (e) { sx = e.clientX; });
    lb.addEventListener('pointerup', function (e) {
      if (sx === null) return;
      var dx = e.clientX - sx; sx = null;
      if (Math.abs(dx) > 50 && group.length > 1) show(idx + (dx < 0 ? 1 : -1));
    });
  }

  /* ---------- e-mail ---------- */
  function address() { return EMAIL_USER + '@' + EMAIL_DOMAIN; }
  function setEmail() {
    $$('[data-email]').forEach(function (a) {
      a.setAttribute('href', 'mailto:' + address() + '?subject=' + encodeURIComponent(t('contact.subject')));
      if (a.hasAttribute('data-email-text')) a.textContent = address();
    });
  }
  var toastEl = $('#toast'), toastTimer = 0;
  function toast(msg) {
    if (!toastEl) return;
    toastEl.textContent = msg;
    toastEl.classList.add('on');
    clearTimeout(toastTimer);
    toastTimer = setTimeout(function () { toastEl.classList.remove('on'); }, 2400);
  }
  function legacyCopy(s) {
    try {
      var ta = doc.createElement('textarea');
      ta.value = s; ta.setAttribute('readonly', '');
      ta.style.position = 'fixed'; ta.style.opacity = '0'; ta.style.top = '0';
      doc.body.appendChild(ta); ta.select();
      var ok = doc.execCommand('copy');
      doc.body.removeChild(ta);
      return ok;
    } catch (e) { return false; }
  }
  var copyBtn = $('#copyMail');
  if (copyBtn) copyBtn.addEventListener('click', function () {
    var s = address();
    var done = function () { toast(t('contact.copied')); };
    var fallback = function () { if (legacyCopy(s)) done(); else toast(t('contact.copy_fail')); };
    if (navigator.clipboard && navigator.clipboard.writeText) navigator.clipboard.writeText(s).then(done, fallback);
    else fallback();
  });

  /* ---------- início ---------- */
  applyLang(lang, false);
})();
