import type { Locale } from "@/lib/site";
import type { ServiceId } from "@/lib/routes";

type L = Record<Locale, string>;

export type Authority = { name: string; note: string };

export type ServiceContent = {
  id: ServiceId;
  agency: L;
  title: L;
  summary: L;
  lead: L;
  context: Record<Locale, string[]>;
  approachTitle: L;
  approach: Record<Locale, string[]>;
  deliverables: Record<Locale, string[]>;
  authorities: Record<Locale, Authority[]>;
};

export const services: ServiceContent[] = [
  {
    id: "avsec",
    agency: { pt: "ANAC", en: "ANAC" },
    title: { pt: "Aviação e AVSEC", en: "Aviation and AVSEC" },
    summary: {
      pt: "Conformidade AVSEC, interface com a ANAC e com operadores aeroportuários, e representação contínua para companhias aéreas internacionais e operadores logísticos.",
      en: "AVSEC compliance, the interface with ANAC and airport operators, and continuous representation for international airlines and logistics operators.",
    },
    lead: {
      pt: "Para uma companhia aérea internacional ou um operador logístico, a segurança da aviação civil não é um anexo do contrato de handling. A conformidade AVSEC e a interface com a ANAC e com a administração aeroportuária são condição de operação.",
      en: "For an international airline or a logistics operator, civil aviation security is not an annex to the handling contract. AVSEC compliance and the interface with ANAC and the airport administration are a condition of operating.",
    },
    context: {
      pt: [
        "A operação chega ao Brasil com um padrão global de segurança e encontra um aeroporto, um modelo de ground handling e um regulamento que não reproduzem o manual da matriz. O ponto de falha costuma estar nessa distância: um procedimento que a matriz aprovou e o aeroporto não reconhece, um responsável sem mandato claro, ou uma conversa com a ANAC que começa quando a malha, a troca de operador ou uma ocorrência já pressionam o prazo.",
        "A IRIDIA conduz essa frente como mandato regulatório. O trabalho cobre o enquadramento AVSEC da operação, a coerência entre o procedimento escrito e a operação real, e a representação contínua perante a ANAC e os operadores aeroportuários — com a mesma equipe do primeiro protocolo à manutenção.",
      ],
      en: [
        "The operation arrives in Brazil with a global security standard and meets an airport, a ground-handling model and a regulation that do not reproduce the headquarters manual. The failure usually sits in that gap: a procedure headquarters approved and the airport does not recognise, a responsible person without a clear mandate, or a conversation with ANAC that starts only when the network, a change of handler or an occurrence is already pressing the deadline.",
        "IRIDIA runs this as a regulatory mandate. The work covers the AVSEC framing of the operation, the fit between the written procedure and the operation as it actually runs, and continuous representation before ANAC and airport operators — with the same team from the first filing through to maintenance.",
      ],
    },
    approachTitle: { pt: "Como conduzimos", en: "How the mandate is run" },
    approach: {
      pt: [
        "Enquadramento AVSEC da operação, inclusive na relação com o operador aeroportuário em que ela de fato acontece.",
        "Organização do dossiê e dos procedimentos que a autoridade e o aeroporto examinam, alinhados à operação real.",
        "Interface técnica com a ANAC e com a administração aeroportuária.",
        "Representação contínua: alteração de malha, troca de operador, auditoria e ocorrência, sem troca de equipe.",
      ],
      en: [
        "AVSEC framing of the operation, including the relationship with the airport operator where it actually takes place.",
        "A dossier and procedures that the authority and the airport examine, aligned to the real operation.",
        "Technical interface with ANAC and the airport administration.",
        "Continuous representation: network changes, a change of handler, audit and occurrence, without a change of team.",
      ],
    },
    deliverables: {
      pt: [
        "Diagnóstico de conformidade AVSEC da operação no Brasil.",
        "Procedimentos coerentes com a operação real e com a interface aeroportuária.",
        "Condução de protocolos e respostas junto à ANAC.",
        "Presença contínua no mandato, do aceite inicial à manutenção.",
      ],
      en: [
        "An AVSEC compliance diagnosis of the operation in Brazil.",
        "Procedures consistent with the real operation and the airport interface.",
        "Conduct of filings and responses with ANAC.",
        "A continuous presence on the mandate, from initial acceptance through maintenance.",
      ],
    },
    authorities: {
      pt: [
        {
          name: "ANAC",
          note: "Autoridade de aviação civil. Conformidade AVSEC e interface regulatória da operação.",
        },
        {
          name: "Operadores aeroportuários",
          note: "Interface diária de acesso, inspeção e procedimento no aeroporto em que a operação ocorre.",
        },
      ],
      en: [
        {
          name: "ANAC",
          note: "The civil aviation authority. AVSEC compliance and the regulatory interface of the operation.",
        },
        {
          name: "Airport operators",
          note: "The daily interface for access, screening and procedure at the airport where the operation runs.",
        },
      ],
    },
  },
  {
    id: "customs",
    agency: { pt: "Receita Federal", en: "Federal Revenue" },
    title: {
      pt: "Comércio exterior e regimes aduaneiros",
      en: "Foreign trade and customs regimes",
    },
    summary: {
      pt: "Alfandegamento e habilitação de recintos, conformidade aduaneira e operações de courier e e-commerce cross-border.",
      en: "Bonded premises and customs licensing, customs compliance, and courier and cross-border e-commerce operations.",
    },
    lead: {
      pt: "Habilitar um recinto e alfandegá-lo é um ato da Receita Federal, não uma etiqueta sobre um galpão. No courier e no e-commerce cross-border, a lógica de conformidade é outra — e misturar as duas é uma causa frequente de atraso.",
      en: "Licensing a premises and bringing it under customs control is an act of the Federal Revenue, not a label on a warehouse. Courier and cross-border e-commerce follow a different compliance logic — and mixing the two is a frequent cause of delay.",
    },
    context: {
      pt: [
        "O recinto alfandegado existe para que o controle aduaneiro aconteça dentro da instalação, com responsabilidade do permissionário sobre acesso, sistemas, guarda e movimentação. A habilitação examina condição física, segurança, controle e capacidade de responder à Receita Federal. Tratar isso como um registro formal, desligado da operação que vai ocupar o recinto, é o caminho mais curto para uma exigência no meio do processo.",
        "Courier e e-commerce cross-border acrescentam outro desenho: volume alto, valor unitário baixo e um modelo de conformidade próprio, distinto do despacho de uma importação clássica. A IRIDIA separa essas frentes, estrutura a que a operação de fato precisa e conduz a interface com a Receita Federal até a habilitação e, depois dela, na manutenção.",
      ],
      en: [
        "A bonded premises exists so that customs control happens inside the facility, with the authorised operator responsible for access, systems, custody and movement. The licence looks at physical condition, security, control and the ability to answer the Federal Revenue. Treating it as a formal registration, detached from the operation that will occupy the site, is the shortest path to a demand in the middle of the process.",
        "Courier and cross-border e-commerce add another design: high volume, low unit value and a compliance model of their own, distinct from a classic import clearance. IRIDIA separates those fronts, structures the one the operation actually needs, and runs the interface with the Federal Revenue through to the licence and, after it, through maintenance.",
      ],
    },
    approachTitle: { pt: "Como conduzimos", en: "How the mandate is run" },
    approach: {
      pt: [
        "Leitura da operação: recinto, fluxo aduaneiro, courier ou e-commerce cross-border — e o que cada um exige da Receita Federal.",
        "Preparação do pedido de habilitação e de alfandegamento com o dossiê que o processo de fato pede.",
        "Conformidade aduaneira da rotina: controle, responsabilidade do permissionário e resposta a exigência.",
        "Interface direta com a Receita Federal, do protocolo à manutenção da autorização.",
      ],
      en: [
        "A reading of the operation: bonded premises, a customs flow, courier or cross-border e-commerce — and what each one requires of the Federal Revenue.",
        "Preparation of the licensing and bonding application with the dossier the process actually asks for.",
        "Customs compliance of the routine: control, the authorised operator’s responsibility and answers to demands.",
        "A direct interface with the Federal Revenue, from filing through maintenance of the authorisation.",
      ],
    },
    deliverables: {
      pt: [
        "Habilitação e alfandegamento de recintos.",
        "Conformidade aduaneira desenhada para a operação real.",
        "Estruturação de fluxos de courier e de e-commerce cross-border.",
        "Interface direta com a Receita Federal.",
      ],
      en: [
        "Licensing and bonding of premises.",
        "Customs compliance designed for the real operation.",
        "Structuring of courier and cross-border e-commerce flows.",
        "A direct interface with the Federal Revenue.",
      ],
    },
    authorities: {
      pt: [
        {
          name: "Receita Federal do Brasil",
          note: "Habilitação de recintos, alfandegamento, controle aduaneiro e regimes aplicáveis à operação.",
        },
      ],
      en: [
        {
          name: "Federal Revenue of Brazil",
          note: "Premises licensing, bonding, customs control and the regimes that apply to the operation.",
        },
      ],
    },
  },
  {
    id: "sanitary",
    agency: {
      pt: "Anvisa, Vigiagro e Polícia Federal",
      en: "Anvisa, Vigiagro and the Federal Police",
    },
    title: {
      pt: "Licenciamento sanitário e cargas controladas",
      en: "Sanitary licensing and controlled cargo",
    },
    summary: {
      pt: "Autorizações de funcionamento, e licenciamento para armazenagem e movimentação de cosméticos, higiene, produtos regulados e cargas sensíveis.",
      en: "Operating authorisations, and licensing for the storage and movement of cosmetics, hygiene products, regulated goods and sensitive cargo.",
    },
    lead: {
      pt: "Armazenar cosmético, produto de higiene ou carga sensível não é, por si, uma atividade indiferente ao regulador. A pergunta certa é qual atividade dispara qual autorização — Anvisa, Vigiagro ou Polícia Federal — e não qual pacote genérico protocolar em algum órgão.",
      en: "Storing a cosmetic, a hygiene product or sensitive cargo is not, by itself, an activity the regulator can ignore. The right question is which activity triggers which authorisation — Anvisa, Vigiagro or the Federal Police — rather than which generic package to file with some agency.",
    },
    context: {
      pt: [
        "A Autorização de Funcionamento de Empresa (AFE) entra quando a atividade exercida está no campo da Anvisa: armazenar, distribuir ou movimentar cosméticos, produtos de higiene e outros produtos regulados, conforme o enquadramento daquela atividade. Um operador logístico deixa de ser “apenas um galpão” no momento em que a atividade praticada cai nesse campo. O licenciamento acompanha a atividade, não o rótulo comercial da empresa.",
        "Vigiagro, do Ministério da Agricultura, entra na carga de interesse agropecuário na fronteira. A Polícia Federal entra nos produtos e cargas sujeitos ao seu controle. Uma mesma instalação, e às vezes uma mesma remessa, pode tocar mais de uma dessas autoridades. A IRIDIA mapeia o gatilho de cada uma, estrutura a AFE e os licenciamentos cabíveis e conduz a interface com o órgão competente — sem tratar três controles distintos como um único carimbo.",
      ],
      en: [
        "The company operating authorisation (AFE) applies when the activity sits in Anvisa’s field: storing, distributing or moving cosmetics, hygiene products and other regulated goods, according to how that activity is classified. A logistics operator stops being “just a warehouse” the moment the activity it actually performs falls in that field. The licence follows the activity, not the company’s commercial label.",
        "Vigiagro, within the Ministry of Agriculture, comes in for cargo of agricultural interest at the border. The Federal Police comes in for products and cargo under its control. One facility, and sometimes one shipment, can touch more than one of these authorities. IRIDIA maps the trigger for each, structures the AFE and the licences that apply, and runs the interface with the competent authority — without treating three distinct controls as a single stamp.",
      ],
    },
    approachTitle: { pt: "Como conduzimos", en: "How the mandate is run" },
    approach: {
      pt: [
        "Enquadramento da atividade: o que se armazena, o que se movimenta e qual autoridade essa atividade aciona.",
        "Estruturação de AFE e do licenciamento Anvisa para armazenagem e movimentação de produtos regulados.",
        "Separação objetiva do que cabe à Anvisa, ao Vigiagro e à Polícia Federal.",
        "Interface com o órgão competente até a autorização e na manutenção dela.",
      ],
      en: [
        "Framing of the activity: what is stored, what is moved, and which authority that activity triggers.",
        "Structuring of the AFE and Anvisa licensing for storage and movement of regulated products.",
        "A clear separation of what belongs to Anvisa, to Vigiagro and to the Federal Police.",
        "Interface with the competent authority through to the authorisation and its maintenance.",
      ],
    },
    deliverables: {
      pt: [
        "Estruturação de AFE e do licenciamento sanitário aplicável.",
        "Licenciamento para armazenagem e movimentação de cosméticos, higiene e produtos regulados.",
        "Mapa de cargas sensíveis e da autoridade que controla cada uma.",
        "Interface direta com Anvisa, Vigiagro e Polícia Federal, conforme o caso.",
      ],
      en: [
        "Structuring of the AFE and the applicable sanitary licence.",
        "Licensing for storage and movement of cosmetics, hygiene products and regulated goods.",
        "A map of sensitive cargo and of the authority that controls each kind.",
        "A direct interface with Anvisa, Vigiagro and the Federal Police, as the case requires.",
      ],
    },
    authorities: {
      pt: [
        {
          name: "Anvisa",
          note: "Autorização de funcionamento e licenciamento para atividades com produtos regulados, inclusive cosméticos e higiene.",
        },
        {
          name: "Vigiagro",
          note: "Controle de cargas de interesse agropecuário na fronteira, no âmbito do Ministério da Agricultura.",
        },
        {
          name: "Polícia Federal",
          note: "Produtos e cargas sujeitos ao controle da Polícia Federal.",
        },
      ],
      en: [
        {
          name: "Anvisa",
          note: "Operating authorisation and licensing for activities with regulated products, including cosmetics and hygiene products.",
        },
        {
          name: "Vigiagro",
          note: "Control of cargo of agricultural interest at the border, within the Ministry of Agriculture.",
        },
        {
          name: "Federal Police",
          note: "Products and cargo subject to Federal Police control.",
        },
      ],
    },
  },
  {
    id: "representation",
    agency: { pt: "Órgãos reguladores", en: "Regulatory authorities" },
    title: {
      pt: "Representação regulatória contínua",
      en: "Continuous regulatory representation",
    },
    summary: {
      pt: "Presença técnica contínua junto aos órgãos reguladores, para empresas internacionais e nacionais, com a mesma equipe sênior do início ao fim.",
      en: "A continuous technical presence with the regulatory authorities, for international and Brazilian companies, with the same senior team from start to finish.",
    },
    lead: {
      pt: "A autorização não encerra a relação com o órgão. Ela abre uma rotina de manutenção, exigência, renovação e fiscalização. Quem protocolou o pedido inicial raramente é, em outras firmas, quem recebe a fiscalização dois anos depois. O mandato da IRIDIA é o inverso disso.",
      en: "The authorisation does not end the relationship with the authority. It opens a routine of maintenance, demands, renewal and inspection. In many firms, the person who filed the first application is rarely the person who receives the inspection two years later. An IRIDIA mandate is the opposite of that.",
    },
    context: {
      pt: [
        "Empresas internacionais e nacionais que operam em ambiente regulado precisam de alguém que já conhece o dossiê quando o órgão volta a falar. Relação institucional, aqui, não é um evento e não é um cartão. É presença técnica: a mesma equipe sênior que estruturou o mandato responde, acompanha e sustenta a interface.",
        "Essa frente atravessa as outras três. AVSEC, recinto alfandegado e licenciamento sanitário pedem, todos, uma representação que continue depois da primeira autorização. A IRIDIA a conduz como parte do mandato, não como um relatório entregue na saída.",
      ],
      en: [
        "International and Brazilian companies that operate in a regulated environment need someone who already knows the dossier when the authority speaks again. Institutional relations, here, are not an event and not a calling card. They are a technical presence: the same senior team that structured the mandate answers, follows and holds the interface.",
        "This front runs through the other three. AVSEC, a bonded premises and sanitary licensing all require representation that continues after the first authorisation. IRIDIA runs it as part of the mandate, not as a report handed over on the way out.",
      ],
    },
    approachTitle: { pt: "Como conduzimos", en: "How the mandate is run" },
    approach: {
      pt: [
        "Uma equipe sênior permanece do diagnóstico à manutenção. Não há passagem de bastão depois do protocolo.",
        "Presença técnica junto ao órgão competente, em São Paulo, em Guarulhos e na interface federal que a operação exigir.",
        "Acompanhamento de exigência, renovação, alteração de operação e fiscalização com o histórico do mandato intacto.",
        "Leitura do que muda na norma e do que isso faz, em concreto, com a autorização já obtida.",
      ],
      en: [
        "One senior team stays from diagnosis through maintenance. There is no handover after the filing.",
        "A technical presence with the competent authority, in São Paulo, in Guarulhos and on the federal interface the operation requires.",
        "Follow-up of demands, renewal, changes to the operation and inspection, with the mandate’s history intact.",
        "A reading of what changes in the rules and of what that does, in practice, to an authorisation already held.",
      ],
    },
    deliverables: {
      pt: [
        "Representação regulatória contínua, com a equipe que iniciou o mandato.",
        "Interface direta com os órgãos federais competentes.",
        "Resposta a exigência e condução de renovação e de alteração.",
        "Memória do mandato preservada — o dossiê não recomeça a cada contato.",
      ],
      en: [
        "Continuous regulatory representation, with the team that opened the mandate.",
        "A direct interface with the competent federal authorities.",
        "Answers to demands and the conduct of renewal and amendment.",
        "The memory of the mandate kept intact — the dossier does not restart at every contact.",
      ],
    },
    authorities: {
      pt: [
        {
          name: "ANAC, Receita Federal, Anvisa, Vigiagro e Polícia Federal",
          note: "A representação segue o órgão que a operação de fato aciona. A equipe não muda quando o assunto muda de mesa.",
        },
      ],
      en: [
        {
          name: "ANAC, the Federal Revenue, Anvisa, Vigiagro and the Federal Police",
          note: "Representation follows the authority the operation actually triggers. The team does not change when the matter changes desks.",
        },
      ],
    },
  },
];

export function getService(id: ServiceId) {
  const service = services.find((item) => item.id === id);
  if (!service) throw new Error(`Unknown service: ${id}`);
  return service;
}

export const corporate = {
  kicker: { pt: "Quando a operação exige", en: "When the operation requires it" },
  title: {
    pt: "Estruturação societária e representação legal",
    en: "Corporate structuring and legal representation",
  },
  body: {
    pt: "Há operações em que a frente regulatória depende de uma estrutura no Brasil e de quem responda perante as autoridades. Quando esse é o caso, a IRIDIA conduz a estruturação societária e a representação legal como capacidade complementar — a serviço do mandato regulatório, nunca como ponto de partida.",
    en: "Some operations need a structure in Brazil, and someone who answers to the authorities, before the regulatory work can stand. When that is the case, IRIDIA handles corporate structuring and legal representation as a complementary capability — in the service of the regulatory mandate, never as its starting point.",
  },
  points: {
    pt: [
      "Estrutura societária exigida pela operação no Brasil.",
      "Representação perante as autoridades, quando o mandato regulatório depende dela.",
      "Manutenção das obrigações que sustentam essa estrutura.",
    ],
    en: [
      "The corporate structure the operation in Brazil requires.",
      "Representation before the authorities, when the regulatory mandate depends on it.",
      "Maintenance of the obligations that keep that structure standing.",
    ],
  },
};
