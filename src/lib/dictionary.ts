import type { Locale } from "@/lib/site";
import type { TopicId } from "@/lib/contact-schema";

type L = Record<Locale, string>;

export const ui = {
  skip: { pt: "Ir para o conteúdo", en: "Skip to content" },
  cta: { pt: "Entrar em contato", en: "Contact us" },
  ctaShort: { pt: "Entrar em contato", en: "Contact us" },
  menu: { pt: "Abrir menu", en: "Open menu" },
  close: { pt: "Fechar menu", en: "Close menu" },
  language: { pt: "Idioma", en: "Language" },
  read: { pt: "Ler o texto", en: "Read the note" },
  allInsights: { pt: "Todos os textos", en: "All notes" },
  backInsights: { pt: "Insights", en: "Insights" },
  backServices: { pt: "Áreas de atuação", en: "Practice areas" },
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
  { key: "about" as const, label: { pt: "Sobre a IRIDIA", en: "About IRIDIA" } },
  { key: "services" as const, label: { pt: "Áreas de atuação", en: "Practice Areas" } },
  { key: "insights" as const, label: { pt: "Insights", en: "Insights" } },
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
    pt: "Aviação civil e AVSEC, infraestrutura aeroportuária, recintos alfandegados, habilitações aduaneiras e regimes especiais.",
    en: "Civil aviation and aviation security (AVSEC), airport infrastructure, customs-bonded facilities, customs authorizations, and special customs regimes.",
  },
  h1: {
    pt: "Consultoria regulatória para operações complexas no Brasil",
    en: "Regulatory advisory for complex operations in Brazil",
  },
  lead: {
    pt: "Aviação civil e AVSEC, infraestrutura aeroportuária, recintos alfandegados, habilitações aduaneiras e regimes especiais.",
    en: "Civil aviation and aviation security (AVSEC), airport infrastructure, customs-bonded facilities, customs authorizations, and special customs regimes.",
  },
  heroCta: { pt: "Áreas de atuação", en: "Practice areas" },
  integratedTitle: { pt: "Atuação regulatória integrada", en: "Integrated regulatory advisory" },
  integrated: {
    pt: [
      "A IRIDIA Consulting assessora empresas nacionais e estrangeiras na estruturação e implantação de operações no Brasil e na gestão de suas obrigações regulatórias.",
      "A atuação compreende a análise normativa, a avaliação de requisitos técnicos e operacionais e a interlocução com as autoridades competentes.",
    ],
    en: [
      "IRIDIA Consulting advises Brazilian and international companies on establishing operations in Brazil and managing their ongoing regulatory obligations.",
      "Its practice encompasses regulatory analysis, assessment of technical and operational requirements, and engagement with the relevant authorities.",
    ],
  },
  areasTitle: { pt: "Áreas de atuação", en: "Practice areas" },
  areas: {
    pt: [
      {
        title: "Aviação Civil, AVSEC e Representação Nacional",
        body: "Assessoria regulatória a operadores aéreos internacionais, atuação como Responsável Nacional AVSEC, gestão de programas de segurança da aviação civil e acompanhamento de fiscalizações, auditorias e ações corretivas.",
      },
      {
        title: "Infraestrutura Aeroportuária e Projetos Regulados",
        body: "Acompanhamento regulatório de projetos, obras e implantação de instalações aeroportuárias e logísticas, incluindo análise de projetos quanto aos requisitos AVSEC e aduaneiros, em coordenação com equipes de engenharia e concessionárias.",
      },
      {
        title: "Alfandegamento e Operações Aduaneiras",
        body: "Condução de processos de alfandegamento de recintos, habilitações perante a Receita Federal (remessa expressa, PRC, Radar/Siscomex), certificação Operador Econômico Autorizado (OEA) e regimes aduaneiros especiais (Depósito Afiançado, Entreposto Aduaneiro, entre outros). Assessoria quanto aos requisitos de controle aduaneiro e à integração com os sistemas exigidos pela Receita Federal.",
      },
      {
        title: "Assuntos Regulatórios e Relações Institucionais",
        body: "Análise normativa, avaliação de riscos regulatórios, acompanhamento de processos administrativos e interlocução técnica e institucional com ANAC, Receita Federal, Polícia Federal, MAPA e ANVISA, conforme a natureza da operação.",
      },
    ],
    en: [
      {
        title: "Civil Aviation, AVSEC, and National Representation",
        body: "Regulatory advisory for international air carriers, service as designated national aviation security (AVSEC) representative in Brazil, management of aviation security programs, and support during regulatory inspections and audits, including corrective action management.",
      },
      {
        title: "Airport Infrastructure and Regulated Projects",
        body: "Regulatory advisory throughout the design, construction, and implementation of airport and logistics facilities, including project reviews against aviation security and customs requirements, in coordination with engineering teams and airport concessionaires.",
      },
      {
        title: "Customs-Bonded Facilities and Customs Operations",
        body: "Management of applications to the Brazilian Federal Revenue Service (RFB) for the authorization of customs-bonded facilities, customs authorizations (express courier, Brazil's Remessa Conforme Program — PRC, and Radar/Siscomex registration), Authorized Economic Operator (AEO) certification, and special customs regimes (Depósito Afiançado, Entreposto Aduaneiro, among others). Advisory on customs control requirements and mandatory systems integration.",
      },
      {
        title: "Regulatory Affairs and Institutional Relations",
        body: "Regulatory analysis, risk assessments, support in administrative proceedings, and engagement with Brazil's National Civil Aviation Agency (ANAC), Federal Revenue Service (RFB), Federal Police, Ministry of Agriculture and Livestock (MAPA), and National Health Surveillance Agency (ANVISA), as applicable.",
      },
    ],
  },
  leadershipLabel: { pt: "Liderança", en: "Leadership" },
  leadershipName: { pt: "Rafaela Tashima", en: "Rafaela Tashima" },
  leadershipRole: {
    pt: "Fundadora e Head de Assuntos Regulatórios",
    en: "Founder & Head of Regulatory Affairs",
  },
  leadershipBio: {
    pt: "Advogada inscrita na OAB/SP (459.079), com formação pelo Ibmec e pela FGV Direito SP. Responsável pela direção técnica da IRIDIA Consulting, atua na condução de projetos regulatórios e na representação institucional perante autoridades competentes.",
    en: "Brazilian attorney admitted to the São Paulo Bar (OAB/SP 459.079), with academic credentials from Ibmec and FGV Direito SP. She leads IRIDIA Consulting's technical direction and oversees regulatory projects and institutional representation before the relevant authorities.",
  },
  leadershipLink: { pt: "Perfil profissional", en: "Professional profile" },
  presenceLabel: { pt: "Presença nacional", en: "Nationwide presence" },
  presence: {
    pt: "Sede em São Paulo, atuação em todo o território nacional.",
    en: "Headquartered in São Paulo, with nationwide coverage across Brazil.",
  },
  languagesLabel: { pt: "Idiomas de atendimento", en: "Working languages" },
  languages: { pt: "Português · Inglês · Espanhol", en: "Portuguese · English · Spanish" },
  contactTitle: { pt: "Contato", en: "Contact" },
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
    title: { pt: "Áreas de atuação", en: "Practice areas" },
    description: {
      pt: "Aviação civil e AVSEC, infraestrutura aeroportuária, alfandegamento e operações aduaneiras, assuntos regulatórios e relações institucionais.",
      en: "Civil aviation and AVSEC, airport infrastructure, customs-bonded facilities and customs operations, regulatory affairs and institutional relations.",
    },
    lead: {
      pt: "A IRIDIA Consulting assessora empresas nacionais e estrangeiras na estruturação e implantação de operações no Brasil e na gestão de suas obrigações regulatórias.",
      en: "IRIDIA Consulting advises Brazilian and international companies on establishing operations in Brazil and managing their ongoing regulatory obligations.",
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
    title: { pt: "Sobre a IRIDIA", en: "About IRIDIA" },
    description: {
      pt: "Rafaela Tashima, fundadora e head de assuntos regulatórios da IRIDIA Consulting. Advogada inscrita na OAB/SP (459.079), com formação pelo Ibmec e pela FGV Direito SP.",
      en: "Rafaela Tashima, founder and head of regulatory affairs at IRIDIA Consulting. Brazilian attorney admitted to the São Paulo Bar (OAB/SP 459.079), with academic credentials from Ibmec and FGV Direito SP.",
    },
    role: home.leadershipRole,
    name: "Rafaela Tashima",
    portraitAlt: {
      pt: "Rafaela Tashima, fundadora e head de assuntos regulatórios da IRIDIA Consulting",
      en: "Rafaela Tashima, founder and head of regulatory affairs at IRIDIA Consulting",
    },
    paragraphs: {
      pt: [
        "Advogada inscrita na OAB/SP (459.079), Rafaela Tashima é fundadora da IRIDIA Consulting e responsável pela direção técnica de sua atuação regulatória e institucional.",
        "Sua prática concentra-se na regulação da aviação civil, na segurança da aviação civil (AVSEC), na infraestrutura aeroportuária e nas operações aduaneiras. Atua na representação nacional AVSEC de operadores aéreos internacionais, no acompanhamento regulatório de projetos de infraestrutura e na condução de processos de alfandegamento, habilitações aduaneiras e aplicação de regimes aduaneiros especiais.",
        "Assessora empresas nacionais e estrangeiras na interpretação e aplicação da legislação brasileira, na avaliação de riscos regulatórios e na condução de processos administrativos perante autoridades competentes, em coordenação com equipes jurídicas, operacionais e de compliance.",
      ],
      en: [
        "A Brazilian attorney admitted to the São Paulo Bar (OAB/SP 459.079), Rafaela Tashima is the founder of IRIDIA Consulting and leads its regulatory and institutional advisory practice.",
        "Her practice focuses on civil aviation regulation, aviation security (AVSEC), airport infrastructure, and customs operations. Her work includes national AVSEC representation for international air carriers, regulatory advisory on infrastructure projects, and the management of applications for customs-bonded facilities and other customs authorizations, as well as advisory on special customs regimes.",
        "She advises Brazilian and international companies on the interpretation and application of Brazilian law, regulatory risk assessments, and administrative proceedings before the relevant authorities, working in coordination with legal, operational, and compliance teams.",
      ],
    },
    educationLabel: { pt: "Formação acadêmica", en: "Education" },
    education: {
      pt: [
        "Graduação em Direito — Ibmec",
        "LL.M. em Direito Societário, Bancário, Financeiro e Mercado de Capitais — FGV Direito SP",
        "Executive MBA em Direito Internacional — FGV Direito SP",
      ],
      en: [
        "Bachelor of Laws (LL.B.) — Ibmec",
        "LL.M. in Banking, Corporate, Finance, and Securities Law — FGV Direito SP",
        "Executive MBA in International Law — FGV Direito SP",
      ],
    },
    ongoingLabel: { pt: "Formação em curso", en: "Ongoing postgraduate studies" },
    ongoing: {
      pt: [
        "LL.M. em Direito Tributário — Ibmec",
        "LL.M. em Direito Digital, Inovação e Novas Tecnologias — Ibmec",
      ],
      en: [
        "LL.M. in Tax Law — Ibmec",
        "LL.M. in Digital Law, Innovation, and New Technologies — Ibmec",
      ],
    },
    barLabel: { pt: "Inscrição profissional", en: "Bar admission" },
    bar: {
      pt: ["Ordem dos Advogados do Brasil — Seção São Paulo (OAB/SP 459.079)"],
      en: ["Brazilian Bar Association, São Paulo Section (OAB/SP 459.079)"],
    },
  },
  contact: {
    label: { pt: "Contato", en: "Contact" },
    title: { pt: "Contato", en: "Contact" },
    description: {
      pt: "Contato da IRIDIA Consulting: business@iridiaconsulting.com.br, +55 11 3428-4267. Sede em São Paulo, atuação em todo o território nacional.",
      en: "Contact IRIDIA Consulting: business@iridiaconsulting.com.br, +55 11 3428-4267. Headquartered in São Paulo, with nationwide coverage across Brazil.",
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
      pt: "Sede em São Paulo, atuação em todo o território nacional.",
      en: "Headquartered in São Paulo, with nationwide coverage across Brazil.",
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
    pt: "Português · Inglês · Espanhol",
    en: "Portuguese · English · Spanish",
  },
  rights: { pt: "Todos os direitos reservados.", en: "All rights reserved." },
  privacy: { pt: "Privacidade", en: "Privacy" },
  terms: { pt: "Termos de uso", en: "Terms of use" },
};
