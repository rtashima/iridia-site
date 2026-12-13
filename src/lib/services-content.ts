import type { Locale } from "@/lib/site";
import type { ServiceId } from "@/lib/routes";

type L = Record<Locale, string>;

export type Authority = { name: string; note: string };

export type ServiceContent = {
  id: ServiceId;
  kicker: L;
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
    kicker: { pt: "01", en: "01" },
    title: {
      pt: "Aviação Civil, AVSEC e Representação Nacional",
      en: "Civil Aviation, AVSEC, and National Representation",
    },
    summary: {
      pt: "Assessoria regulatória a operadores aéreos internacionais, atuação como Responsável Nacional AVSEC, gestão de programas de segurança da aviação civil e acompanhamento de fiscalizações, auditorias e ações corretivas.",
      en: "Regulatory advisory for international air carriers, service as designated national aviation security (AVSEC) representative in Brazil, management of aviation security programs, and support during regulatory inspections and audits, including corrective action management.",
    },
    lead: {
      pt: "Uma das quatro frentes: a representação nacional de operadores aéreos. Programas de segurança, controle de qualidade e a interface com a ANAC, a administração aeroportuária e as comissões de segurança — conduzidas dentro da mesma regulação, não como uma especialidade isolada.",
      en: "One of four fronts: national representation of air operators. Security programs, quality control, and the interface with ANAC, the airport administration, and airport security commissions — handled within the same regulatory mandate, not as a standalone specialty.",
    },
    context: {
      pt: [
        "A função de responsável nacional não é um nome em um formulário. É quem mantém o PSOA e o PSESCA coerentes com a operação real, quem sustenta os cadastros na ANAC e quem está na sala quando a fiscalização, uma visita técnica ou um incidente pede resposta no prazo.",
        "O Programa de Controle de Qualidade faz parte desse mandato: auditorias, inspeções, testes AVSEC e planos de ação corretiva. Também entram cibersegurança AVSEC, artigos perigosos, PAV, acessibilidade (PNAE) e a gestão de incidentes críticos. A representação nas Comissões de Segurança Aeroportuária e a preparação para fiscalizações da ANAC, visitas técnicas da TSA e exercícios USAP (ICAO) seguem com a mesma liderança.",
      ],
      en: [
        "The national responsible-person role is not a name on a form. It is who keeps the PSOA and the PSESCA consistent with the real operation, who maintains the ANAC registrations, and who is in the room when an inspection, a technical visit or an incident needs an answer on time.",
        "The quality-control program is part of that mandate: audits, inspections, AVSEC tests and corrective-action plans. AVSEC cybersecurity, dangerous goods, victim assistance (PAV), accessibility (PNAE) and the management of critical incidents sit in the same work. Representation on Airport Security Commissions, and preparation for ANAC inspections, TSA technical visits and USAP exercises (ICAO), stay with the same leadership.",
      ],
    },
    approachTitle: { pt: "Como o mandato é conduzido", en: "How the mandate is run" },
    approach: {
      pt: [
        "Assunção da função de responsável nacional AVSEC, com mandato claro perante a operação e a ANAC.",
        "Elaboração e manutenção de PSOA, PSESCA e dos cadastros correspondentes.",
        "Programa de Controle de Qualidade: auditorias, inspeções, testes e planos de ação.",
        "Presença em CSAs, fiscalizações, visitas técnicas e na resposta a incidentes críticos.",
      ],
      en: [
        "Assumption of the national AVSEC responsible-person role, with a clear mandate toward the operation and ANAC.",
        "Drafting and maintenance of the PSOA, the PSESCA and the corresponding registrations.",
        "Quality-control program: audits, inspections, tests and action plans.",
        "Presence at security commissions, inspections, technical visits and in the response to critical incidents.",
      ],
    },
    deliverables: {
      pt: [
        "Representação nacional AVSEC contínua para o operador aéreo.",
        "Programas de segurança e cadastros na ANAC em ordem.",
        "Controle de qualidade com registro de testes, achados e correções.",
        "Interface com a administração aeroportuária e as comissões de segurança.",
      ],
      en: [
        "Continuous national AVSEC representation for the air operator.",
        "Security programs and ANAC registrations kept in order.",
        "Quality control with a record of tests, findings and corrections.",
        "Interface with the airport administration and the security commissions.",
      ],
    },
    authorities: {
      pt: [
        { name: "ANAC", note: "Programas de segurança, cadastros, fiscalização e a função de responsável nacional." },
        { name: "Administração aeroportuária e CSAs", note: "A interface diária da operação e a comissão de segurança do aeroporto." },
        { name: "TSA e ICAO", note: "Visitas técnicas e preparação no âmbito do USAP, quando a operação as exige." },
      ],
      en: [
        { name: "ANAC", note: "Security programs, registrations, inspection and the national responsible-person role." },
        { name: "Airport administration and security commissions", note: "The daily interface of the operation and the airport security commission." },
        { name: "TSA and ICAO", note: "Technical visits and preparation under USAP, when the operation requires them." },
      ],
    },
  },
  {
    id: "infrastructure",
    kicker: { pt: "02", en: "02" },
    title: {
      pt: "Infraestrutura Aeroportuária e Projetos Regulados",
      en: "Airport Infrastructure and Regulated Projects",
    },
    summary: {
      pt: "Acompanhamento regulatório de projetos, obras e implantação de instalações aeroportuárias e logísticas, incluindo análise de projetos quanto aos requisitos AVSEC e aduaneiros, em coordenação com equipes de engenharia e concessionárias.",
      en: "Regulatory advisory throughout the design, construction, and implementation of airport and logistics facilities, including project reviews against aviation security and customs requirements, in coordination with engineering teams and airport concessionaires.",
    },
    lead: {
      pt: "Um hangar, um terminal ou uma área alfandegada não se regulariza no fim da obra. AVSEC, controle de acesso, CFTV, biometria, raios-X e o perímetro precisam estar na planta, e a interface com Receita Federal, Polícia Federal e a concessionária precisa existir durante a obra e o comissionamento.",
      en: "A hangar, a terminal or a bonded area is not regularised at the end of construction. AVSEC, access control, CCTV, biometrics, X-ray and the perimeter have to be in the drawing, and the interface with the Federal Revenue, the Federal Police and the concessionaire has to exist during the works and commissioning.",
    },
    context: {
      pt: [
        "A IRIDIA acompanha o projeto do ponto de vista regulatório, de AVSEC e aduaneiro. Isso inclui a revisão técnica das plantas de CFTV, controle de acesso, biometria, raios-X e perímetro, junto a projetistas e construtoras.",
        "Quando o contrato é de segurança eletrônica ou de obra, o trabalho regulatório entra ao lado do escritório jurídico do cliente. A IRIDIA não substitui o advogado do contrato. Sustenta a camada técnica que a autoridade e a concessionária vão examinar.",
      ],
      en: [
        "IRIDIA reviews the project from the regulatory, AVSEC, and customs standpoint. That includes drawing reviews — page-turns — of CCTV, access control, biometrics, X-ray, and perimeter with the designers and the contractors.",
        "When the contract is for electronic security or for the works, the regulatory work sits beside the client’s law firm. IRIDIA does not replace counsel on the contract. It carries the technical layer the authority and the concessionaire will examine.",
      ],
    },
    approachTitle: { pt: "Como o mandato é conduzido", en: "How the mandate is run" },
    approach: {
      pt: [
        "Leitura regulatória do projeto: hangar, terminal, área alfandegada ou perímetro.",
        "Page-turns com projetistas e construtoras sobre CFTV, acesso, biometria, raios-X e perímetro.",
        "Interface com Receita Federal, Polícia Federal e a concessionária durante a obra e o comissionamento.",
        "Apoio técnico aos contratos, em conjunto com o escritório jurídico do cliente.",
      ],
      en: [
        "A regulatory reading of the project: hangar, terminal, bonded area or perimeter.",
        "Page-turns with designers and contractors on CCTV, access, biometrics, X-ray and perimeter.",
        "Interface with the Federal Revenue, the Federal Police and the concessionaire during the works and commissioning.",
        "Technical support to the contracts, together with the client’s law firm.",
      ],
    },
    deliverables: {
      pt: [
        "Projeto lido contra AVSEC e contra a exigência aduaneira, antes do concreto.",
        "Plantas de segurança revisadas com quem desenha e com quem constrói.",
        "Comissionamento acompanhado junto às autoridades e à concessionária.",
        "Camada técnica alinhada ao contrato que o jurídico conduz.",
      ],
      en: [
        "The project read against AVSEC and customs requirements before construction locks them in.",
        "Security drawings reviewed with the people who design and the people who build.",
        "Commissioning followed with the authorities and the concessionaire.",
        "A technical layer aligned to the contract counsel is running.",
      ],
    },
    authorities: {
      pt: [
        { name: "Receita Federal", note: "Áreas alfandegadas e o controle que a obra precisa prever." },
        { name: "Polícia Federal", note: "A interface de segurança durante a obra e a operação que ela entrega." },
        { name: "Concessionária aeroportuária", note: "Aprovação de projeto, acesso ao sítio e comissionamento." },
      ],
      en: [
        { name: "Federal Revenue", note: "Bonded areas and the control the works need to provide for." },
        { name: "Federal Police", note: "The security interface during construction and the operation it hands over." },
        { name: "Airport concessionaire", note: "Design approval, site access and commissioning." },
      ],
    },
  },
  {
    id: "customs",
    kicker: { pt: "03", en: "03" },
    title: {
      pt: "Alfandegamento e Operações Aduaneiras",
      en: "Customs-Bonded Facilities and Customs Operations",
    },
    summary: {
      pt: "Condução de processos de alfandegamento de recintos, habilitações perante a Receita Federal (remessa expressa, PRC, Radar/Siscomex), certificação Operador Econômico Autorizado (OEA) e regimes aduaneiros especiais (Depósito Afiançado, Entreposto Aduaneiro, entre outros). Assessoria quanto aos requisitos de controle aduaneiro e à integração com os sistemas exigidos pela Receita Federal.",
      en: "Management of applications to the Brazilian Federal Revenue Service (RFB) for the authorization of customs-bonded facilities, customs authorizations (express courier, Brazil's Remessa Conforme Program — PRC, and Radar/Siscomex registration), Authorized Economic Operator (AEO) certification, and special customs regimes (Depósito Afiançado, Entreposto Aduaneiro, among others). Advisory on customs control requirements and mandatory systems integration.",
    },
    lead: {
      pt: "Habilitar um recinto ou uma operação courier é um ato da Receita Federal, e a conformidade não termina no ADE. A operação precisa da integração que o controle pede, e dos órgãos anuentes que a carga de fato aciona.",
      en: "Licensing a premises or a courier operation is an act of the Federal Revenue, and compliance does not end at the executive declaratory act. The operation needs the integration the control requires, and the intervening authorities the cargo actually triggers.",
    },
    context: {
      pt: [
        "A IRIDIA estrutura a habilitação e a conformidade contínua de recintos alfandegados e de operações courier. A camada técnica — API Recintos, CCT, CFTV e verificação física remota — faz parte do desenho, não de um anexo de TI.",
        "Quando a carga ou o sítio exigem, entra a articulação com Vigiagro, Corpo de Bombeiros (AVCB) e Anvisa. Condomínios logísticos, garantias e seguros aduaneiros são tratados como parte da estrutura, no tamanho que a operação pede. Esta frente é sólida. Não é o centro de tudo o que a IRIDIA faz.",
      ],
      en: [
        "IRIDIA structures the licensing and the ongoing compliance of bonded premises and courier operations. The technical layer — Recintos API, CCT, CCTV and remote physical verification — is part of the design, not an IT annex.",
        "When the cargo or the site requires it, coordination with Vigiagro, the fire service (AVCB) and Anvisa comes in. Logistics condominiums, guarantees and customs bonds are treated as part of the structure, at the scale the operation needs. This front is substantial. It is not the center of everything IRIDIA does.",
      ],
    },
    approachTitle: { pt: "Como o mandato é conduzido", en: "How the mandate is run" },
    approach: {
      pt: [
        "Estruturação da habilitação do recinto ou da operação courier perante a Receita Federal.",
        "Conformidade contínua depois do ADE, com o dossiê que a fiscalização reabre.",
        "Integrações regulatórias: API Recintos, CCT, CFTV e verificação física remota.",
        "Articulação com órgãos anuentes, condomínio logístico, garantias e seguros, quando a operação os exige.",
      ],
      en: [
        "Structuring the licence of the premises or the courier operation before the Federal Revenue.",
        "Ongoing compliance after the authorization, with the file an inspection will reopen.",
        "Regulatory integrations: Recintos API, CCT, CCTV and remote physical verification.",
        "Coordination with intervening authorities, the logistics condominium, guarantees and insurance, when the operation requires them.",
      ],
    },
    deliverables: {
      pt: [
        "Recinto ou operação courier habilitados, com conformidade que se mantém.",
        "Integrações regulatórias desenhadas para o controle real.",
        "Órgãos anuentes identificados e acionados no ponto certo.",
        "Garantias e seguros aduaneiros tratados junto da estrutura, não depois do problema.",
      ],
      en: [
        "A premises or courier operation licensed, with compliance that holds.",
        "Regulatory integrations designed for the actual control.",
        "Intervening authorities identified and engaged at the right point.",
        "Guarantees and customs insurance handled with the structure, not after the problem.",
      ],
    },
    authorities: {
      pt: [
        { name: "Receita Federal", note: "Habilitação, ADE e o controle contínuo do recinto ou da remessa." },
        { name: "Vigiagro, Corpo de Bombeiros e Anvisa", note: "Quando a carga, o sítio ou a atividade os aciona. Não como um pacote genérico." },
      ],
      en: [
        { name: "Federal Revenue", note: "Licensing and the ongoing control of the premises or the consignment." },
        { name: "Vigiagro, the fire service and Anvisa", note: "When the cargo, the site or the activity triggers them. Not as a generic package." },
      ],
    },
  },
  {
    id: "institutional",
    kicker: { pt: "04", en: "04" },
    title: {
      pt: "Assuntos Regulatórios e Relações Institucionais",
      en: "Regulatory Affairs and Institutional Relations",
    },
    summary: {
      pt: "Análise normativa, avaliação de riscos regulatórios, acompanhamento de processos administrativos e interlocução técnica e institucional com ANAC, Receita Federal, Polícia Federal, MAPA e ANVISA, conforme a natureza da operação.",
      en: "Regulatory analysis, risk assessments, support in administrative proceedings, and engagement with Brazil's National Civil Aviation Agency (ANAC), Federal Revenue Service (RFB), Federal Police, Ministry of Agriculture and Livestock (MAPA), and National Health Surveillance Agency (ANVISA), as applicable.",
    },
    lead: {
      pt: "A autorização e o programa não encerram a relação com o órgão. Consulta pública, mudança de norma, exigência e fiscalização voltam para quem já conhece o dossiê — e para quem fala a língua em que a matriz e a autoridade precisam ser traduzidas uma para a outra.",
      en: "The authorization and the program do not end the relationship with the authority. A public consultation, a rule change, a demand, or an inspection comes back to the person who already knows the file — and who can speak for headquarters and for the authority in the same matter.",
    },
    context: {
      pt: [
        "A IRIDIA mantém o relacionamento técnico-regulatório com ANAC, Receita Federal, Polícia Federal (DEAIN), TSA, ICAO e as concessionárias aeroportuárias. O monitoramento normativo e as consultas públicas entram nessa rotina, lidos contra a operação concreta.",
        "O atendimento é em português, inglês e espanhol. A atuação é integrada ao escritório jurídico do cliente e às equipes globais de compliance: a IRIDIA é a presença regulatória no Brasil, não um segundo departamento jurídico.",
      ],
      en: [
        "IRIDIA holds the technical-regulatory relationship with ANAC, the Federal Revenue, the Federal Police (DEAIN), TSA, ICAO and the airport concessionaires. Regulatory monitoring and public consultations sit in that routine, read against the concrete operation.",
        "The work is done in Portuguese, English and Spanish. It is integrated with the client’s law firm and with global compliance teams: IRIDIA is the regulatory presence in Brazil, not a second legal department.",
      ],
    },
    approachTitle: { pt: "Como o mandato é conduzido", en: "How the mandate is run" },
    approach: {
      pt: [
        "Interface contínua com o órgão competente, pela mesma liderança que abriu o mandato.",
        "Monitoramento do que muda na norma e do efeito sobre a operação já autorizada.",
        "Atendimento em português, inglês e espanhol, para a matriz e para a autoridade.",
        "Trabalho ao lado do jurídico e das equipes globais de compliance, sem duplicar o escritório.",
      ],
      en: [
        "A continuous interface with the competent authority, by the same leadership that opened the mandate.",
        "Monitoring of what changes in the rules and of the effect on an operation already authorized.",
        "Work in Portuguese, English and Spanish, for headquarters and for the authority.",
        "Work beside counsel and global compliance teams, without duplicating the law firm.",
      ],
    },
    deliverables: {
      pt: [
        "Uma interlocução estável com as autoridades da aviação civil e da fronteira.",
        "Leitura de consultas públicas e de mudanças normativas contra o dossiê real.",
        "Ponte de idioma entre a operação global e o órgão brasileiro.",
        "Presença que o jurídico do cliente usa, em vez de substituir.",
      ],
      en: [
        "A stable interface with the civil-aviation and border authorities.",
        "A reading of public consultations and regulatory changes against the real dossier.",
        "A language bridge between the global operation and the Brazilian authority.",
        "A presence the client’s counsel uses, rather than replaces.",
      ],
    },
    authorities: {
      pt: [
        { name: "ANAC, Receita Federal e Polícia Federal (DEAIN)", note: "A mesa federal que a operação de aviação e de carga de fato aciona." },
        { name: "TSA, ICAO e concessionárias", note: "Quando o padrão internacional ou o aeroporto entram na mesma questão." },
      ],
      en: [
        { name: "ANAC, the Federal Revenue and the Federal Police (DEAIN)", note: "The federal desk the aviation and cargo operation actually triggers." },
        { name: "TSA, ICAO and concessionaires", note: "When the international standard or the airport enter the same question." },
      ],
    },
  },
];

export function getService(id: ServiceId) {
  const service = services.find((item) => item.id === id);
  if (!service) throw new Error(`Unknown service: ${id}`);
  return service;
}
