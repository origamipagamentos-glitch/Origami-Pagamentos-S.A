/**
 * Textos do site. Edite aqui para alterar a página sem mexer nos componentes.
 * Títulos em dois tons: [parte a branco, parte a cinzento].
 */

export const site = {
  name: "Origami Pagamentos S.A.",
  slogan: "Pagamentos simples. Operação precisa.",
  location: "Luanda, Angola",
  cta: "Falar com a Origami",
  title: "Origami Pagamentos | Pagamentos e cartões em Angola",
  description:
    "A Origami apoia empresas, comerciantes e instituições financeiras em Angola na aceitação e conciliação de pagamentos e na emissão e gestão de cartões.",
  nav: [
    { href: "#pagamentos", label: "Pagamentos" },
    { href: "#cartoes", label: "Cartões" },
    { href: "#sobre", label: "Sobre a Origami" },
  ],
};

export const hero = {
  tag: "Origami Pagamentos S.A.",
  title: ["Pagamentos simples.", "Operação precisa."] as const,
  sub: "Da aceitação de pagamentos à emissão de cartões, a Origami dá às empresas e instituições financeiras em Angola a infraestrutura para operar e a visibilidade para acompanhar cada transacção.",
  emailPlaceholder: "O seu e-mail profissional",
  note: "Demonstração com dados ilustrativos.",
};

export type DotKind = "proc" | "prox" | "conc";

export const payments = {
  label: "Pagamentos",
  title: ["Aceite em vários canais.", "Concilie numa só operação."] as const,
  intro:
    "Uma venda pode começar no balcão, numa loja online ou no telemóvel. A Origami reúne a aceitação, o processamento e a conciliação desses pagamentos numa operação integrada.",
  items: [
    {
      kind: "proc" as DotKind,
      label: "Processar",
      title: "Aceitação multicanal.",
      text: "Receba pagamentos presenciais, online e móveis e acompanhe os diferentes canais na mesma operação.",
    },
    {
      kind: "prox" as DotKind,
      label: "Aproximar",
      title: "Pagamentos por aproximação.",
      text: "Permita que os clientes paguem no terminal com um cartão compatível ou uma carteira móvel.",
    },
    {
      kind: "conc" as DotKind,
      label: "Conciliar",
      title: "Conciliação de pagamentos.",
      text: "Consulte os pagamentos processados e compare os registos das transacções com os valores recebidos.",
    },
  ],
};

export type FlowIcon = "card" | "phone" | "globe" | "store" | "building" | "bank";

export const interop = {
  label: "Interoperabilidade",
  title: ["Ligue os canais de pagamento", "à sua operação."] as const,
  intro:
    "A interoperabilidade permite que terminais, lojas online e carteiras móveis comuniquem com a infraestrutura de pagamentos. A Origami integra os canais e meios compatíveis na operação de cada organização.",
  core: { title: "Origami", sub: "Processamento de pagamentos" },
  // Meios de pagamento (clicáveis). "status" e "amount" aparecem na barra de estado (valores ilustrativos).
  methods: [
    { icon: "card" as FlowIcon, title: "Cartão", sub: "Pagamento por aproximação", status: "Cartão · por aproximação · aprovado", amount: "Kz 8 500,00" },
    { icon: "phone" as FlowIcon, title: "Telemóvel", sub: "Carteira móvel", status: "Telemóvel · carteira móvel · aprovado", amount: "Kz 4 250,00" },
    { icon: "globe" as FlowIcon, title: "Loja online", sub: "Pagamento digital", status: "Loja online · pagamento digital · aprovado", amount: "Kz 21 900,00" },
  ],
  destinations: [
    { icon: "store" as FlowIcon, title: "Comércio", sub: "Aceitação de pagamentos" },
    { icon: "building" as FlowIcon, title: "Organizações", sub: "Cobranças" },
    { icon: "bank" as FlowIcon, title: "Instituições financeiras", sub: "Conciliação" },
  ],
};

export type SmallIcon = "shield" | "panel" | "sliders";

export const cards = {
  label: "Cartões",
  title: ["Emita cartões.", "Acompanhe todo o seu ciclo de vida."] as const,
  intro:
    "A Origami apoia a emissão e a gestão de cartões físicos e virtuais, com regras de utilização e controlos definidos para cada programa.",
  physical: {
    title: "Cartões físicos e virtuais.",
    text: "Escolha os formatos que fazem sentido para o seu programa e para a forma como os seus clientes ou equipas fazem pagamentos.",
  },
  wallet: {
    title: "Integração com carteiras móveis.",
    text: "Os cartões podem ser integrados em carteiras móveis compatíveis, permitindo pagamentos por aproximação com o telemóvel.",
  },
  small: [
    {
      icon: "shield" as SmallIcon,
      title: "Segurança e governação.",
      text: "Defina controlos de segurança e regras para a emissão e a utilização dos cartões.",
    },
    {
      icon: "panel" as SmallIcon,
      title: "Gestão centralizada.",
      text: "Acompanhe os cartões emitidos e a sua utilização diária num só lugar.",
    },
    {
      icon: "sliders" as SmallIcon,
      title: "Programas à medida.",
      text: "Configure o programa de cartões de acordo com as necessidades da organização e o perfil dos utilizadores.",
    },
  ],
};

export const about = {
  label: "Sobre a Origami",
  title: ["Tecnologia de pagamentos", "pensada para operar em Angola."] as const,
  mission:
    "Simplificar a forma como as organizações emitem e gerem cartões, aceitam pagamentos e acompanham as transacções, com tecnologia segura e adaptada à realidade angolana.",
  vision:
    "Ser uma referência na modernização dos pagamentos digitais e dos programas de cartões em Angola, aplicando padrões internacionais à realidade do mercado local.",
  pillars: [
    { n: "01", title: "Confiança", text: "Incorporamos controlos de segurança e regras de governação na operação de pagamentos e cartões." },
    { n: "02", title: "Precisão", text: "Damos visibilidade sobre as transacções para que as equipas possam acompanhar e conciliar os pagamentos." },
    { n: "03", title: "Clareza", text: "Simplificamos a experiência de quem paga e o trabalho das equipas que gerem a operação." },
  ],
};

export const founder = {
  label: "Fundador e Director-Geral",
  name: "Walcyr Emanuel de Almeida Tunguno",
  role: "Fundador e Director-Geral, Origami Pagamentos S.A.",
  // Rascunho para validar.
  quote:
    "Criámos a Origami para simplificar a operação de pagamentos e cartões das organizações em Angola, com tecnologia segura, clara e pensada para a realidade local. Cada decisão procura o mesmo resultado: pagamentos simples e uma operação precisa.",
  photo: { src: "/fundador.jpg", width: 1040, height: 1300, alt: "Retrato de Walcyr Emanuel de Almeida Tunguno, Fundador e Director-Geral da Origami Pagamentos S.A." },
};

export const contact = {
  label: "Contacto",
  title: ["O que precisa de resolver", "na sua operação?"] as const,
  text: "Conte-nos como recebe pagamentos hoje, que programa de cartões pretende lançar ou onde precisa de ganhar controlo. A nossa equipa entrará em contacto para perceber o contexto do seu pedido.",
  messagePlaceholder: "Indique o que pretende implementar ou melhorar",
  confirmation: "Recebemos o seu pedido. A equipa Origami entrará em contacto consigo.",
  subjects: ["Pagamentos", "Cartões", "Parceria institucional", "Outro assunto"],
  submit: "Enviar pedido de contacto",
};

export const footer = {
  description:
    "Aceitação e conciliação de pagamentos, emissão e gestão de cartões para empresas e instituições financeiras em Angola.",
};
