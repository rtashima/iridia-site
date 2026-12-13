import type { Locale } from "@/lib/site";
import type { TopicId } from "@/lib/contact-schema";

type L = Record<Locale, string>;

export const ui = {
  skip: { pt: "Ir para o conteúdo", en: "Skip to content" },
  cta: { pt: "Fale com a IRIDIA", en: "Talk to IRIDIA" },
  ctaShort: { pt: "Fale com a IRIDIA", en: "Talk to IRIDIA" },
  menu: { pt: "Abrir menu", en: "Open menu" },
  close: { pt: "Fechar menu", en: "Close menu" },
  language: { pt: "Idioma", en: "Language" },
  read: { pt: "Ler o texto", en: "Read the note" },
  allInsights: { pt: "Todos os textos", en: "All notes" },
  backInsights: { pt: "Insights", en: "Insights" },
  backServices: { pt: "Atuação", en: "Practice" },
  context: { pt: "O contexto", en: "The context" },
  deliverables: { pt: "O que entregamos", en: "What we deliver" },
  authorities: { pt: "Órgãos e interfaces", en: "Authorities and interfaces" },
  related: { pt: "Outras frentes", en: "Other fronts" },
  minutes: { pt: "min de leitura", en: "min read" },
  disclaimer: {
    pt: "Texto de orientação. Não descreve um caso concreto e não substitui a análise do mandato.",
    en: "An orientation note. It does not describe a specific matter and does not replace analysis of a mandate.",
  },
  notFoundTitle: { pt: "Esta página não existe.", en: "This page does not exist." },
  notFoundBody: {
    pt: "O endereço não corresponde a uma página da IRIDIA. Volte ao início ou fale com a equipe.",
    en: "This address does not match a page on the IRIDIA site. Return home or write to the team.",
  },
  homeLink: { pt: "Ir para o início", en: "Back to the home page" },
  banner: {
    pt: {
      text: "This site is also available in English.",
      go: "Continue in English",
      stay: "Manter em português",
    },
    en: {
      text: "Este site também está disponível em português.",
      go: "Continuar em português",
      stay: "Stay in English",
    },
  },
} as const;

export const nav = [
  { key: "services" as const, label: { pt: "Atuação", en: "Practice" } },
  { key: "sectors" as const, label: { pt: "Setores", en: "Sectors" } },
  { key: "insights" as const, label: { pt: "Insights", en: "Insights" } },
  { key: "about" as const, label: { pt: "Liderança", en: "Leadership" } },
];

export const topics: { id: TopicId; label: L }[] = [
  {
    id: "avsec",
    label: {
      pt: "Operações aeronáuticas, AVSEC e representação nacional",
      en: "Aeronautical operations, AVSEC and national representation",
    },
  },
  {
    id: "infrastructure",
    label: {
      pt: "Projetos e infraestrutura em ambientes regulados",
      en: "Projects and infrastructure in regulated environments",
    },
  },
  {
    id: "customs",
    label: {
      pt: "Alfandegamento, recintos e cross-border",
      en: "Bonding, special premises and cross-border",
    },
  },
  {
    id: "institutional",
    label: {
      pt: "Assuntos regulatórios e interlocução institucional",
      en: "Regulatory affairs and institutional interface",
    },
  },
  { id: "other", label: { pt: "Outro assunto", en: "Another matter" } },
];

export function topicLabel(id: TopicId, locale: Locale) {
  return topics.find((topic) => topic.id === id)?.label[locale] ?? id;
}

export const home = {
  title: {
    pt: "IRIDIA Consulting — Consultoria regulatória para operações complexas no Brasil",
    en: "IRIDIA Consulting — Regulatory advisory for complex operations in Brazil",
  },
  description: {
    pt: "Regulação integrada para operações complexas e altamente reguladas no Brasil: aviação civil, infraestrutura, operações alfandegadas e interlocução contínua com autoridades federais.",
    en: "Integrated regulatory advisory for complex, highly regulated operations in Brazil: civil aviation, infrastructure, bonded operations and a continuous interface with federal authorities.",
  },
  h1: {
    pt: "Regulação integrada para operações complexas no Brasil.",
    en: "Integrated regulatory advisory for complex operations in Brazil.",
  },
  lead: {
    pt: "Enquanto consultorias tradicionais atuam em silos técnicos, a IRIDIA conduz a regulação de ponta a ponta — integrando aviação civil, infraestrutura aeroportuária, operações alfandegadas e interlocução contínua com autoridades federais.",
    en: "Where traditional consultancies work in technical silos, IRIDIA runs regulation end to end — joining civil aviation, airport infrastructure, bonded operations and a continuous interface with federal authorities.",
  },
  secondary: { pt: "Ver a atuação", en: "See the practice" },
  domainsLabel: { pt: "Atuação", en: "Practice" },
  sectorsLabel: { pt: "Setores", en: "Sectors" },
  sectorsTitle: {
    pt: "Empresas cuja operação não anda sem a autoridade competente.",
    en: "Companies whose operation does not move without the competent authority.",
  },
  sectorsLink: { pt: "Ver os setores", en: "See the sectors" },
  founderLabel: { pt: "Quem conduz", en: "Who leads the work" },
  founderRole: {
    pt: "Fundadora e Head de Assuntos Regulatórios",
    en: "Founder & Head of Regulatory Affairs",
  },
  founderLink: { pt: "Liderança", en: "Leadership" },
  statement: {
    pt: "Uma fundadora. O mandato inteiro.",
    en: "One founder. The whole mandate.",
  },
  statementBody: {
    pt: "A IRIDIA é uma prática fundada e conduzida por Rafaela Tashima. O trabalho permanece com quem o abre, ao lado do jurídico, dos projetistas e das equipes técnicas do cliente — sem um segundo time para o protocolo.",
    en: "IRIDIA is a practice founded and led by Rafaela Tashima. The work stays with the person who opens it, beside counsel, the designers and the client’s technical teams — without a second team for the filing.",
  },
  insightsLabel: { pt: "Insights", en: "Insights" },
  insightsTitle: {
    pt: "Notas sobre a interface com o órgão — quando há o que dizer.",
    en: "Notes on the interface with the authority — when there is something to say.",
  },
  ctaTitle: {
    pt: "Se a operação depende de uma autoridade federal, o mandato começa por uma conversa.",
    en: "If the operation depends on a federal authority, the mandate starts with a conversation.",
  },
  ctaBody: {
    pt: "Escreva para business@iridiaconsulting.com.br ou use o formulário. A resposta sai da equipe que conduz o trabalho.",
    en: "Write to business@iridiaconsulting.com.br or use the form. The reply comes from the team that does the work.",
  },
};

export const sectors = [
  {
    title: {
      pt: "Operações aeronáuticas",
      en: "Aeronautical operations",
    },
    body: {
      pt: "Operadores aéreos cuja presença no Brasil pede representação nacional, programas de segurança e interface com a ANAC — uma frente da regulação, conduzida junto com as outras.",
      en: "Air operators whose presence in Brazil requires national representation, security programs, and an interface with ANAC — one regulatory front, handled together with the others.",
    },
  },
  {
    title: {
      pt: "Projetos e infraestrutura regulada",
      en: "Projects and regulated infrastructure",
    },
    body: {
      pt: "Aeroportos, hangares, terminais e áreas alfandegadas, em que a planta, a obra e a autoridade precisam andar juntas.",
      en: "Airports, hangars, terminals and bonded areas, where the drawing, the works and the authority have to move together.",
    },
  },
  {
    title: {
      pt: "Alfandegamento e cross-border",
      en: "Bonding and cross-border",
    },
    body: {
      pt: "Recintos especiais e operações transfronteiriças que dependem de habilitação, integração regulatória e conformidade contínua perante a Receita Federal.",
      en: "Special premises and cross-border operations that depend on licensing, regulatory integration and ongoing compliance before the Federal Revenue.",
    },
  },
  {
    title: {
      pt: "Interlocução institucional",
      en: "Institutional interface",
    },
    body: {
      pt: "A relação contínua com ANAC, Receita Federal, Polícia Federal, TSA, ICAO e concessionárias, ao lado do jurídico do cliente.",
      en: "The continuous relationship with ANAC, the Federal Revenue, the Federal Police, TSA, ICAO and concessionaires, beside the client’s counsel.",
    },
  },
];

export const pages = {
  services: {
    label: { pt: "Atuação", en: "Practice" },
    title: { pt: "Quatro frentes. Uma regulação.", en: "Four fronts. One regulation." },
    description: {
      pt: "Operações aeronáuticas e AVSEC, projetos e infraestrutura regulada, alfandegamento e cross-border, e interlocução institucional. Conduzidas juntas, pela mesma liderança.",
      en: "Aeronautical operations and AVSEC, regulated infrastructure projects, bonding and cross-border, and the institutional interface. Run together, by the same leadership.",
    },
    lead: {
      pt: "Nenhuma frente esgota a IRIDIA. Aviação civil, infraestrutura, alfândega e a relação com o órgão são conduzidas como uma regulação só — não como especialidades isoladas.",
      en: "No single front defines IRIDIA. Civil aviation, infrastructure, customs, and the relationship with the authority are handled as one regulatory mandate — not as standalone specialties.",
    },
  },
  sectors: {
    label: { pt: "Setores", en: "Sectors" },
    title: { pt: "Onde a operação acontece.", en: "Where the operation happens." },
    description: {
      pt: "Operações aeronáuticas, projetos e infraestrutura regulada, alfandegamento e cross-border, e a interlocução com autoridades federais.",
      en: "Aeronautical operations, regulated infrastructure projects, bonding and cross-border, and the interface with federal authorities.",
    },
    lead: {
      pt: "O que essas operações têm em comum é a regulação que atravessa mais de uma autoridade. A IRIDIA as conduz juntas.",
      en: "What these operations share is regulation that crosses more than one authority. IRIDIA runs them together.",
    },
  },
  insights: {
    label: { pt: "Insights", en: "Insights" },
    title: { pt: "Notas da prática", en: "Notes from the practice" },
    description: {
      pt: "Notas da IRIDIA sobre representação AVSEC, projetos aeroportuários, recintos e a interlocução com as autoridades.",
      en: "Notes from IRIDIA on AVSEC representation, airport projects, bonded premises and the interface with the authorities.",
    },
    lead: {
      pt: "Publicamos quando a interface com o órgão merece uma nota clara. Os textos podem ser substituídos por novos arquivos em Markdown.",
      en: "We publish when the interface with the authority deserves a clear note. The pieces can be replaced by new Markdown files.",
    },
  },
  about: {
    label: { pt: "Liderança", en: "Leadership" },
    title: {
      pt: "Quem conduz o mandato.",
      en: "Who conducts the mandate.",
    },
    description: {
      pt: "Rafaela Mayumi Takaoka Tashima, fundadora e head de assuntos regulatórios da IRIDIA Consulting. OAB/SP 459.079. Ibmec e FGV Direito SP. São Paulo e Guarulhos.",
      en: "Rafaela Mayumi Takaoka Tashima, founder and head of regulatory affairs at IRIDIA Consulting. Brazilian attorney admitted to the São Paulo Bar (OAB/SP 459.079). Ibmec and FGV Direito SP. São Paulo and Guarulhos.",
    },
    lead: {
      pt: "A IRIDIA conduz a regulação de operações complexas de ponta a ponta. Rafaela Tashima permanece do diagnóstico à interface com a autoridade, ao lado do jurídico e das equipes técnicas do cliente.",
      en: "IRIDIA runs regulation of complex operations end to end. Rafaela Tashima stays from diagnosis through the interface with the authority, beside counsel and the client’s technical teams.",
    },
    role: home.founderRole,
    name: "Rafaela Mayumi Takaoka Tashima",
    portraitAlt: {
      pt: "Retrato de Rafaela Mayumi Takaoka Tashima, fundadora e head de assuntos regulatórios da IRIDIA Consulting",
      en: "Portrait of Rafaela Mayumi Takaoka Tashima, founder and head of regulatory affairs at IRIDIA Consulting",
    },
    bio: {
      pt: [
        "Advogada inscrita na OAB/SP (459.079), graduada em Direito pelo Ibmec. Possui LL.M. em Direito Bancário, Societário, Financeiro e Mercado de Capitais e Executive MBA em Direito Internacional pela FGV Direito SP, e cursa atualmente dois LL.M.s pelo Ibmec — em Direito Tributário e em Direito Digital, Inovação e Novas Tecnologias.",
        "Experiência executiva na liderança de assuntos regulatórios de operações aeroportuárias e logísticas internacionais de grande porte no Brasil. Mais de dez anos em ambientes de alta complexidade — aviação civil, comércio exterior e relação com autoridades brasileiras.",
        "Na IRIDIA, o mandato não muda de mãos. A fundadora conduz a interface com as autoridades, em português, inglês e espanhol, a partir de São Paulo e Guarulhos, ao lado do escritório de advocacia, dos projetistas e das equipes técnicas de cada cliente.",
      ],
      en: [
        "Brazilian attorney admitted to the São Paulo Bar (OAB/SP 459.079), holding an LL.B. from Ibmec. She earned an LL.M. in Banking, Corporate, Finance, and Securities Law and an Executive MBA in International Law from FGV Direito SP, and is currently pursuing two LL.M. degrees at Ibmec — in Tax Law and in Digital Law, Innovation, and New Technologies.",
        "She has led regulatory affairs for large-scale international airport and logistics operations in Brazil, with more than ten years in high-complexity settings — civil aviation, foreign trade, and engagement with Brazilian authorities.",
        "At IRIDIA, the mandate does not change hands. The founder handles the interface with the authorities, in Portuguese, English, and Spanish, from São Paulo and Guarulhos, alongside each client’s law firm, designers, and technical teams.",
      ],
    },
    credentials: {
      pt: [
        "OAB/SP 459.079",
        "Ibmec — Graduação em Direito",
        "FGV Direito SP — LL.M. em Direito Bancário, Societário, Financeiro e Mercado de Capitais",
        "FGV Direito SP — Executive MBA em Direito Internacional",
        "Ibmec — LL.M. em Direito Tributário (em curso)",
        "Ibmec — LL.M. em Direito Digital, Inovação e Novas Tecnologias (em curso)",
      ],
      en: [
        "São Paulo Bar (OAB/SP) 459.079",
        "Ibmec — LL.B.",
        "FGV Direito SP — LL.M. in Banking, Corporate, Finance, and Securities Law",
        "FGV Direito SP — Executive MBA in International Law and Legal Studies",
        "Ibmec — LL.M. in Tax Law (in progress)",
        "Ibmec — LL.M. in Digital Law, Innovation, and New Technologies (in progress)",
      ],
    },
    practiceLabel: { pt: "Como o mandato funciona", en: "How a mandate works" },
    practice: {
      pt: [
        {
          title: "A mesma pessoa",
          body: "Quem abre o mandato é quem fala com a autoridade seis meses depois. Não há um time de diagnóstico e outro de protocolo.",
        },
        {
          title: "Ao lado de quem já está no caso",
          body: "O jurídico do cliente, os projetistas, as construtoras e as equipes técnicas globais continuam no lugar deles. A IRIDIA entra na camada regulatória.",
        },
        {
          title: "São Paulo e Guarulhos",
          body: "Presença nas duas praças, e interface federal onde a operação exigir.",
        },
        {
          title: "Três idiomas",
          body: "Português, inglês e espanhol, para a matriz e para o órgão.",
        },
      ],
      en: [
        {
          title: "The same person",
          body: "The person who opens the mandate is the person who speaks to the authority six months later. There is no diagnosis team and a separate filing team.",
        },
        {
          title: "Beside the people already on the matter",
          body: "The client’s counsel, the designers, the contractors and the global technical teams stay in their place. IRIDIA takes the regulatory layer.",
        },
        {
          title: "São Paulo and Guarulhos",
          body: "A presence in both places, and a federal interface wherever the operation requires it.",
        },
        {
          title: "Three languages",
          body: "Portuguese, English and Spanish, for headquarters and for the authority.",
        },
      ],
    },
  },
  contact: {
    label: { pt: "Contato", en: "Contact" },
    title: { pt: "Fale com a IRIDIA", en: "Talk to IRIDIA" },
    description: {
      pt: "Contato da IRIDIA Consulting: business@iridiaconsulting.com.br, +55 11 3428-4267, São Paulo e Guarulhos.",
      en: "Contact IRIDIA Consulting: business@iridiaconsulting.com.br, +55 11 3428-4267, São Paulo and Guarulhos.",
    },
    lead: {
      pt: "Descreva a operação e a autoridade. A resposta sai de quem conduz o mandato.",
      en: "Describe the operation and the authority. The reply comes from the person who conducts the mandate.",
    },
    channels: { pt: "Canais diretos", en: "Direct channels" },
    email: { pt: "E-mail", en: "Email" },
    phone: { pt: "Telefone", en: "Telephone" },
    whatsapp: { pt: "WhatsApp", en: "WhatsApp" },
    where: { pt: "Presença", en: "Presence" },
    whereValue: {
      pt: "São Paulo e Guarulhos. Interface com órgãos federais em todo o território nacional.",
      en: "São Paulo and Guarulhos. Interface with federal authorities throughout Brazil.",
    },
  },
};

export const formCopy = {
  name: { pt: "Nome", en: "Name" },
  email: { pt: "E-mail", en: "Email" },
  organization: { pt: "Organização", en: "Organization" },
  phone: { pt: "Telefone", en: "Telephone" },
  topic: { pt: "Assunto", en: "Subject" },
  topicPlaceholder: { pt: "Selecione", en: "Select" },
  message: { pt: "Mensagem", en: "Message" },
  consent: {
    pt: "Autorizo o uso destes dados para responder a este contato, nos termos da",
    en: "I authorize the use of this information to reply to this inquiry, as described in the",
  },
  submit: { pt: "Enviar mensagem", en: "Send message" },
  sending: { pt: "Enviando…", en: "Sending…" },
  successTitle: { pt: "Mensagem enviada.", en: "Message sent." },
  successBody: {
    pt: "Recebemos o contato. Se preferir um canal direto, escreva para business@iridiaconsulting.com.br.",
    en: "We have received the message. If you prefer a direct channel, write to business@iridiaconsulting.com.br.",
  },
  another: { pt: "Enviar outra mensagem", en: "Send another message" },
  errors: {
    required: { pt: "Preencha este campo.", en: "Please complete this field." },
    invalid: { pt: "Revise este campo.", en: "Please check this field." },
    short: {
      pt: "A mensagem precisa de ao menos um parágrafo curto.",
      en: "The message needs at least a short paragraph.",
    },
    long: { pt: "Texto longo demais.", en: "This text is too long." },
    summary: {
      pt: "A mensagem não foi enviada. Revise os campos indicados.",
      en: "The message was not sent. Please check the fields marked below.",
    },
    delivery: {
      pt: "A mensagem não foi enviada. O canal de e-mail falhou. Escreva diretamente para business@iridiaconsulting.com.br.",
      en: "The message was not sent. The email channel failed. Please write directly to business@iridiaconsulting.com.br.",
    },
    unavailable: {
      pt: "A mensagem não foi enviada: o envio por e-mail ainda não está configurado neste ambiente. Escreva para business@iridiaconsulting.com.br.",
      en: "The message was not sent: email delivery is not configured in this environment yet. Please write to business@iridiaconsulting.com.br.",
    },
    rejected: {
      pt: "A mensagem não foi enviada.",
      en: "The message was not sent.",
    },
    network: {
      pt: "A mensagem não foi enviada. Verifique a conexão e tente de novo, ou escreva para business@iridiaconsulting.com.br.",
      en: "The message was not sent. Check the connection and try again, or write to business@iridiaconsulting.com.br.",
    },
  },
  honeypot: { pt: "Site", en: "Website" },
};

export const footer = {
  blurb: {
    pt: "Consultoria regulatória para operações complexas no Brasil.",
    en: "Regulatory advisory for complex operations in Brazil.",
  },
  practice: { pt: "Atuação", en: "Practice" },
  firm: { pt: "Firma", en: "Firm" },
  languages: {
    pt: "Atuação em português, inglês e espanhol.",
    en: "The work is conducted in Portuguese, English and Spanish.",
  },
  rights: { pt: "Todos os direitos reservados.", en: "All rights reserved." },
  privacy: { pt: "Privacidade", en: "Privacy" },
  terms: { pt: "Termos de uso", en: "Terms of use" },
};
