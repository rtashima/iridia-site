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
  backServices: { pt: "Serviços", en: "Services" },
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
  { key: "services" as const, label: { pt: "Serviços", en: "Services" } },
  { key: "sectors" as const, label: { pt: "Setores", en: "Sectors" } },
  { key: "insights" as const, label: { pt: "Insights", en: "Insights" } },
  { key: "about" as const, label: { pt: "Sobre", en: "About" } },
];

export const topics: { id: TopicId; label: L }[] = [
  { id: "avsec", label: { pt: "Aviação e AVSEC", en: "Aviation and AVSEC" } },
  {
    id: "customs",
    label: { pt: "Comércio exterior e aduana", en: "Foreign trade and customs" },
  },
  {
    id: "sanitary",
    label: {
      pt: "Licenciamento sanitário e cargas controladas",
      en: "Sanitary licensing and controlled cargo",
    },
  },
  {
    id: "representation",
    label: {
      pt: "Representação regulatória contínua",
      en: "Continuous regulatory representation",
    },
  },
  {
    id: "corporate",
    label: {
      pt: "Estruturação societária e representação legal",
      en: "Corporate structuring and legal representation",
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
    en: "IRIDIA Consulting — Regulatory consulting for complex operations in Brazil",
  },
  description: {
    pt: "Consultoria regulatória especializada para operações complexas em ambientes altamente regulados no Brasil. ANAC e AVSEC, Receita Federal, Anvisa, Vigiagro e Polícia Federal.",
    en: "Specialist regulatory consulting for complex operations in highly regulated environments in Brazil. ANAC and AVSEC, the Federal Revenue, Anvisa, Vigiagro and the Federal Police.",
  },
  h1: {
    pt: "Consultoria regulatória especializada para operações complexas em ambientes altamente regulados no Brasil.",
    en: "Specialist regulatory consulting for complex operations in highly regulated environments in Brazil.",
  },
  lead: {
    pt: "A IRIDIA estrutura e conduz a conformidade de empresas que operam sob a interface da ANAC, da Receita Federal, da Anvisa, do Vigiagro e da Polícia Federal. A mesma equipe sênior permanece do diagnóstico à representação contínua.",
    en: "IRIDIA structures and runs compliance for companies that operate on the interface with ANAC, the Federal Revenue, Anvisa, Vigiagro and the Federal Police. The same senior team stays from diagnosis through continuous representation.",
  },
  secondary: { pt: "Áreas de atuação", en: "Areas of work" },
  domainsLabel: { pt: "Onde a IRIDIA atua", en: "Where IRIDIA works" },
  deliverablesLabel: { pt: "O que entregamos", en: "What we deliver" },
  deliverablesTitle: {
    pt: "Quatro resultados concretos.",
    en: "Four concrete outcomes.",
  },
  deliverables: {
    pt: [
      "Habilitação e alfandegamento de recintos junto à Receita Federal.",
      "Representação AVSEC contínua perante a ANAC e a administração aeroportuária.",
      "Estruturação de AFE e licenciamento Anvisa para armazenagem e movimentação de produtos regulados.",
      "Interface direta com órgãos federais, do protocolo à manutenção da autorização.",
    ],
    en: [
      "Licensing and bonding of premises with the Federal Revenue.",
      "Continuous AVSEC representation before ANAC and the airport administration.",
      "Structuring of AFE and Anvisa licensing for storage and movement of regulated products.",
      "A direct interface with federal authorities, from filing through maintenance of the authorisation.",
    ],
  },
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
  founderLink: { pt: "Sobre a IRIDIA", en: "About IRIDIA" },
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
      pt: "Companhias aéreas internacionais",
      en: "International airlines",
    },
    body: {
      pt: "Operações regulares e novas rotas no Brasil, em que AVSEC, a interface com a ANAC e a relação com o operador aeroportuário precisam estar resolvidas antes de a malha pressionar o prazo.",
      en: "Scheduled operations and new routes in Brazil, where AVSEC, the interface with ANAC and the relationship with the airport operator need to be settled before the network presses the deadline.",
    },
  },
  {
    title: {
      pt: "Operadores logísticos e ground handling",
      en: "Logistics operators and ground handling",
    },
    body: {
      pt: "Operadores que executam serviço em ambiente aeroportuário e precisam de conformidade AVSEC, de procedimentos coerentes com a regulação e de interface com a administração aeroportuária.",
      en: "Operators that perform services in an airport environment and need AVSEC compliance, procedures consistent with the regulation, and an interface with the airport administration.",
    },
  },
  {
    title: {
      pt: "E-commerce cross-border e courier",
      en: "Cross-border e-commerce and courier",
    },
    body: {
      pt: "Redes de remessa expressa e operações de comércio transfronteiriço que precisam de conformidade aduaneira e de um modelo compatível com as regras da Receita Federal para esse fluxo.",
      en: "Express-consignment networks and cross-border commerce operations that need customs compliance and a model compatible with the Federal Revenue rules for that flow.",
    },
  },
  {
    title: {
      pt: "Importadores de cargas reguladas",
      en: "Importers of regulated cargo",
    },
    body: {
      pt: "Empresas que armazenam ou movimentam cosméticos, produtos de higiene, produtos regulados e cargas sensíveis, e que precisam saber qual autorização cada atividade dispara.",
      en: "Companies that store or move cosmetics, hygiene products, regulated goods and sensitive cargo, and that need to know which authorisation each activity triggers.",
    },
  },
];

export const pages = {
  services: {
    label: { pt: "Serviços", en: "Services" },
    title: { pt: "Áreas de atuação", en: "Areas of work" },
    description: {
      pt: "Quatro frentes regulatórias: aviação e AVSEC, comércio exterior e aduana, licenciamento sanitário e representação contínua. A estruturação societária entra quando a operação a exige.",
      en: "Four regulatory fronts: aviation and AVSEC, foreign trade and customs, sanitary licensing and continuous representation. Corporate structuring comes in when the operation requires it.",
    },
    lead: {
      pt: "Quatro frentes. A estruturação societária e a representação legal entram quando a operação as exige — não como anúncio de entrada.",
      en: "Four fronts. Corporate structuring and legal representation come in when the operation requires them — not as the way in.",
    },
  },
  sectors: {
    label: { pt: "Setores", en: "Sectors" },
    title: {
      pt: "Quem procura a IRIDIA",
      en: "Who comes to IRIDIA",
    },
    description: {
      pt: "Companhias aéreas internacionais, operadores logísticos e de ground handling, e-commerce cross-border e courier, e importadores de cargas reguladas.",
      en: "International airlines, logistics and ground-handling operators, cross-border e-commerce and courier, and importers of regulated cargo.",
    },
    lead: {
      pt: "O que essas operações têm em comum não é um setor genérico. É a dependência de uma autoridade federal para funcionar no Brasil.",
      en: "What these operations share is not a generic sector. It is dependence on a federal authority in order to function in Brazil.",
    },
  },
  insights: {
    label: { pt: "Insights", en: "Insights" },
    title: {
      pt: "Notas da prática",
      en: "Notes from the practice",
    },
    description: {
      pt: "Textos da IRIDIA sobre AVSEC e ANAC, habilitação de recintos, licenciamento Anvisa e representação regulatória contínua.",
      en: "Notes from IRIDIA on AVSEC and ANAC, bonded premises, Anvisa licensing and continuous regulatory representation.",
    },
    lead: {
      pt: "Publicamos quando a interface com o órgão merece uma nota clara. Os textos abaixo são a base editorial do site e podem ser substituídos por novos arquivos em Markdown.",
      en: "We publish when the interface with the authority deserves a clear note. The pieces below are the site’s editorial base and can be replaced by new Markdown files.",
    },
  },
  about: {
    label: { pt: "A firma", en: "The firm" },
    title: {
      pt: "Quem conduz o mandato",
      en: "Who conducts the mandate",
    },
    description: {
      pt: "Rafaela Mayumi Takaoka Tashima, fundadora e head de assuntos regulatórios da IRIDIA Consulting. OAB/SP, Ibmec, PUC-SP e FGV. São Paulo e Guarulhos.",
      en: "Rafaela Mayumi Takaoka Tashima, founder and head of regulatory affairs at IRIDIA Consulting. OAB/SP, Ibmec, PUC-SP and FGV. São Paulo and Guarulhos.",
    },
    lead: {
      pt: "A IRIDIA é uma consultoria regulatória. O trabalho fica com a equipe que abre o mandato — não é transferido depois do diagnóstico.",
      en: "IRIDIA is a regulatory consultancy. The work stays with the team that opens the mandate — it is not handed on after the diagnosis.",
    },
    role: home.founderRole,
    name: "Rafaela Mayumi Takaoka Tashima",
    portraitAlt: {
      pt: "Retrato de Rafaela Mayumi Takaoka Tashima, fundadora e head de assuntos regulatórios da IRIDIA Consulting",
      en: "Portrait of Rafaela Mayumi Takaoka Tashima, founder and head of regulatory affairs at IRIDIA Consulting",
    },
    bio: {
      pt: [
        "Advogada inscrita na OAB/SP. Bacharel em Direito pelo Ibmec, com LLM em Direito Tributário pela PUC-SP, LLM em Direito Bancário e Finanças pela FGV e MBA Executivo em Direito Internacional pela FGV.",
        "Experiência executiva liderando assuntos regulatórios em operações aeroportuárias e logísticas internacionais de grande porte no Brasil. Mais de dez anos de atuação em ambientes de alta complexidade — aviação civil, comércio exterior e relações com autoridades brasileiras.",
        "Na IRIDIA, conduz mandatos em que a mesma equipe sênior permanece da estruturação à representação contínua, com presença em São Paulo e Guarulhos e interface direta com os órgãos federais competentes.",
      ],
      en: [
        "A lawyer admitted to the OAB/SP. She holds a law degree from Ibmec, an LLM in Tax Law from PUC-SP, an LLM in Banking Law and Finance from FGV, and an Executive MBA in International Law from FGV.",
        "Executive experience leading regulatory affairs in large-scale international airport and logistics operations in Brazil. More than ten years in high-complexity environments — civil aviation, foreign trade and relations with Brazilian authorities.",
        "At IRIDIA she conducts mandates in which the same senior team stays from structuring through continuous representation, with a presence in São Paulo and Guarulhos and a direct interface with the competent federal authorities.",
      ],
    },
    credentials: {
      pt: [
        "OAB/SP",
        "Ibmec — Bacharel em Direito",
        "PUC-SP — LLM em Direito Tributário",
        "FGV — LLM em Direito Bancário e Finanças",
        "FGV — MBA Executivo em Direito Internacional",
      ],
      en: [
        "OAB/SP",
        "Ibmec — Bachelor of Laws",
        "PUC-SP — LLM in Tax Law",
        "FGV — LLM in Banking Law and Finance",
        "FGV — Executive MBA in International Law",
      ],
    },
    practiceLabel: { pt: "Como o mandato funciona", en: "How a mandate works" },
    practice: {
      pt: [
        {
          title: "A mesma equipe",
          body: "Quem estrutura o mandato é quem o sustenta. Não há transferência entre um time de diagnóstico e um time de protocolo.",
        },
        {
          title: "São Paulo e Guarulhos",
          body: "Presença nas duas praças, e interface com órgãos federais onde a operação exigir atuação fora delas.",
        },
        {
          title: "O órgão competente",
          body: "ANAC, Receita Federal, Anvisa, Vigiagro ou Polícia Federal — a mesa certa, não um contato genérico.",
        },
        {
          title: "Depois da autorização",
          body: "Exigência, renovação, alteração e fiscalização continuam com quem conhece o dossiê.",
        },
      ],
      en: [
        {
          title: "The same team",
          body: "The people who structure the mandate are the people who carry it. There is no handoff between a diagnosis team and a filing team.",
        },
        {
          title: "São Paulo and Guarulhos",
          body: "A presence in both places, and an interface with federal authorities wherever the operation requires work beyond them.",
        },
        {
          title: "The competent authority",
          body: "ANAC, the Federal Revenue, Anvisa, Vigiagro or the Federal Police — the right desk, not a generic contact.",
        },
        {
          title: "After the authorisation",
          body: "Demands, renewal, amendment and inspection stay with the people who know the dossier.",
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
      pt: "Descreva a operação e a autoridade envolvida. A resposta vem da equipe que conduz o mandato.",
      en: "Describe the operation and the authority involved. The reply comes from the team that conducts the mandate.",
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
  organization: { pt: "Organização", en: "Organisation" },
  phone: { pt: "Telefone", en: "Telephone" },
  topic: { pt: "Assunto", en: "Subject" },
  topicPlaceholder: { pt: "Selecione", en: "Select" },
  message: { pt: "Mensagem", en: "Message" },
  consent: {
    pt: "Autorizo o uso destes dados para responder a este contato, nos termos da",
    en: "I authorise the use of this information to reply to this enquiry, as described in the",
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
    pt: "Consultoria regulatória para operações complexas em ambientes altamente regulados no Brasil.",
    en: "Regulatory consulting for complex operations in highly regulated environments in Brazil.",
  },
  practice: { pt: "Atuação", en: "Practice" },
  firm: { pt: "Firma", en: "Firm" },
  rights: { pt: "Todos os direitos reservados.", en: "All rights reserved." },
  privacy: { pt: "Privacidade", en: "Privacy" },
  terms: { pt: "Termos de uso", en: "Terms of use" },
};
