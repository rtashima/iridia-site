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
      pt: "AVSEC e representação de operadores aéreos",
      en: "AVSEC and air-operator representation",
    },
  },
  {
    id: "infrastructure",
    label: {
      pt: "Projetos e infraestrutura aeroportuária",
      en: "Airport projects and infrastructure",
    },
  },
  {
    id: "customs",
    label: {
      pt: "Alfandegamento, recintos e courier",
      en: "Bonding, premises and courier",
    },
  },
  {
    id: "institutional",
    label: {
      pt: "Assuntos regulatórios e interlocução",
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
    pt: "IRIDIA Consulting — Representação AVSEC e assuntos regulatórios da aviação no Brasil",
    en: "IRIDIA Consulting — AVSEC representation and aviation regulatory affairs in Brazil",
  },
  description: {
    pt: "Representação nacional AVSEC, controle de qualidade e assuntos regulatórios para operadores aéreos e projetos aeroportuários no Brasil. ANAC, Receita Federal, Polícia Federal e concessionárias.",
    en: "National AVSEC representation, quality control and regulatory affairs for air operators and airport projects in Brazil. ANAC, the Federal Revenue, the Federal Police and concessionaires.",
  },
  h1: {
    pt: "A representação AVSEC que operadores aéreos internacionais precisam no Brasil.",
    en: "The AVSEC representation international air operators need in Brazil.",
  },
  lead: {
    pt: "Controle de qualidade, programas de segurança e a interface com ANAC, Receita Federal, Polícia Federal e concessionárias. Liderança sênior, do diagnóstico à autoridade.",
    en: "Quality control, security programmes and the interface with ANAC, the Federal Revenue, the Federal Police and concessionaires. Senior leadership, from diagnosis to the authority.",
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
      pt: "Operadores aéreos internacionais",
      en: "International air operators",
    },
    body: {
      pt: "Operações regulares e novas rotas que precisam de responsável nacional AVSEC, programas de segurança e uma interface estável com a ANAC e o aeroporto.",
      en: "Scheduled operations and new routes that need a national AVSEC representative, security programmes and a stable interface with ANAC and the airport.",
    },
  },
  {
    title: {
      pt: "Projetos, hangares e infraestrutura",
      en: "Projects, hangars and infrastructure",
    },
    body: {
      pt: "Obras em ambiente aeroportuário — hangares de manutenção, terminais e áreas alfandegadas — em que a planta e a autoridade precisam andar juntas.",
      en: "Works in an airport environment — maintenance hangars, terminals and bonded areas — where the drawing and the authority have to move together.",
    },
  },
  {
    title: {
      pt: "Recintos alfandegados e courier",
      en: "Bonded premises and courier",
    },
    body: {
      pt: "Recintos especiais e operações de remessa que dependem de habilitação, integração regulatória e conformidade contínua perante a Receita Federal.",
      en: "Special premises and consignment operations that depend on licensing, regulatory integration and ongoing compliance before the Federal Revenue.",
    },
  },
  {
    title: {
      pt: "Concessionárias e comissões de segurança",
      en: "Concessionaires and security commissions",
    },
    body: {
      pt: "A relação com a administração aeroportuária e as Comissões de Segurança Aeroportuária, quando a operação vive dentro do aeroporto.",
      en: "The relationship with the airport administration and the Airport Security Commissions, when the operation lives inside the airport.",
    },
  },
];

export const pages = {
  services: {
    label: { pt: "Atuação", en: "Practice" },
    title: { pt: "Quatro frentes. Uma liderança.", en: "Four fronts. One leadership." },
    description: {
      pt: "AVSEC e representação de operadores aéreos, projetos e infraestrutura aeroportuária, alfandegamento e courier, e interlocução institucional com as autoridades da aviação civil.",
      en: "AVSEC and air-operator representation, airport projects and infrastructure, bonding and courier, and the institutional interface with the civil aviation authorities.",
    },
    lead: {
      pt: "A frente principal é AVSEC e a representação nacional de operadores aéreos. As outras três existem porque a operação aeroportuária as puxa — projeto, recinto e a relação contínua com o órgão.",
      en: "The lead front is AVSEC and national representation of air operators. The other three exist because an airport operation pulls them in — the project, the premises and the continuous relationship with the authority.",
    },
  },
  sectors: {
    label: { pt: "Setores", en: "Sectors" },
    title: { pt: "Onde a operação acontece.", en: "Where the operation happens." },
    description: {
      pt: "Operadores aéreos internacionais, projetos e hangares, recintos alfandegados e courier, concessionárias e comissões de segurança aeroportuária.",
      en: "International air operators, projects and hangars, bonded premises and courier, concessionaires and airport security commissions.",
    },
    lead: {
      pt: "O ponto em comum é o aeroporto e a autoridade que o regula. Não é um setor genérico de comércio.",
      en: "What they share is the airport and the authority that regulates it. Not a generic trade sector.",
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
      pt: "Rafaela Mayumi Takaoka Tashima, fundadora e head de assuntos regulatórios da IRIDIA Consulting. OAB/SP, Ibmec, PUC-SP e FGV. São Paulo e Guarulhos.",
      en: "Rafaela Mayumi Takaoka Tashima, founder and head of regulatory affairs at IRIDIA Consulting. OAB/SP, Ibmec, PUC-SP and FGV. São Paulo and Guarulhos.",
    },
    lead: {
      pt: "A IRIDIA é uma prática de uma fundadora. Rafaela Tashima permanece do diagnóstico à interface com a autoridade, ao lado do jurídico e das equipes técnicas do cliente.",
      en: "IRIDIA is a founder’s practice. Rafaela Tashima stays from diagnosis through the interface with the authority, beside counsel and the client’s technical teams.",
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
        "Na IRIDIA, o mandato não muda de mãos. A fundadora conduz a interface com as autoridades, em português, inglês e espanhol, com presença em São Paulo e Guarulhos, trabalhando com o escritório jurídico, os projetistas e as equipes técnicas de cada cliente.",
      ],
      en: [
        "A lawyer admitted to the OAB/SP. She holds a law degree from Ibmec, an LLM in Tax Law from PUC-SP, an LLM in Banking Law and Finance from FGV, and an Executive MBA in International Law from FGV.",
        "Executive experience leading regulatory affairs in large-scale international airport and logistics operations in Brazil. More than ten years in high-complexity environments — civil aviation, foreign trade and relations with Brazilian authorities.",
        "At IRIDIA the mandate does not change hands. The founder conducts the interface with the authorities, in Portuguese, English and Spanish, from São Paulo and Guarulhos, working with each client’s law firm, designers and technical teams.",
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
    pt: "Representação AVSEC e assuntos regulatórios da aviação civil no Brasil.",
    en: "AVSEC representation and civil aviation regulatory affairs in Brazil.",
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
