import type { Locale } from "@/lib/site";

export type LegalSection = { heading: string; paragraphs: string[] };

export const legal = {
  privacy: {
    path: { pt: "/privacidade", en: "/en/privacy" },
    title: { pt: "Política de Privacidade", en: "Privacy Policy" },
    description: {
      pt: "Política de Privacidade da IRIDIA Consulting, em conformidade com a Lei Geral de Proteção de Dados (Lei nº 13.709/2018).",
      en: "Privacy Policy of IRIDIA Consulting, in line with Brazil’s General Data Protection Law (Law no. 13,709/2018).",
    },
    updatedLabel: { pt: "Atualizada em 13 de dezembro de 2026.", en: "Updated on 13 December 2026." },
    intro: {
      pt: "Esta política descreve como a IRIDIA Consulting trata dados pessoais coletados neste site. Ela foi escrita para o visitante e para quem envia um contato, nos termos da Lei nº 13.709/2018 (Lei Geral de Proteção de Dados Pessoais).",
      en: "This policy describes how IRIDIA Consulting handles personal data collected on this website. It is written for visitors and for anyone who sends an inquiry, under Law no. 13,709/2018 (the Brazilian General Data Protection Law).",
    },
    sections: {
      pt: [
        {
          heading: "Quem é o controlador",
          paragraphs: [
            "O controlador dos dados pessoais tratados por meio deste site é a IRIDIA Consulting, com sede em São Paulo, Brasil, e atuação em todo o território nacional.",
            "O canal para assuntos de privacidade, inclusive para o exercício de direitos de titular, é business@iridiaconsulting.com.br. Esse é também o canal de contato do encarregado pelo tratamento de dados pessoais.",
          ],
        },
        {
          heading: "Quais dados são tratados",
          paragraphs: [
            "Se você envia o formulário de contato, tratamos os dados que você informa: nome, e-mail, organização, telefone, assunto e mensagem, além do registro de que você autorizou o uso desses dados para resposta.",
            "O site não pede cadastro, não mantém conta de usuário e não usa cookies de publicidade ou de rastreamento. A preferência de idioma, quando você dispensa o aviso de idioma, fica apenas no seu navegador (armazenamento local) e não é enviada à IRIDIA.",
            "A hospedagem pode gerar registros técnicos de acesso — como endereço IP, data, hora e página solicitada — para segurança e operação do site. Esses registros não são usados para perfil comercial.",
          ],
        },
        {
          heading: "Para que os dados são usados",
          paragraphs: [
            "Os dados do formulário são usados para ler o contato, responder e, se for o caso, dar seguimento a uma conversa sobre um mandato. Não usamos esses dados para mala direta nem os vendemos.",
            "Os registros técnicos são usados para manter o site disponível e seguro.",
          ],
        },
        {
          heading: "Base legal",
          paragraphs: [
            "A resposta a um contato que você inicia se apoia no art. 7º, V, da LGPD (procedimentos preliminares relacionados a contrato, a pedido do titular) e, quando você marca a autorização no formulário, no art. 7º, I (consentimento).",
            "A manutenção de registros técnicos de segurança se apoia no legítimo interesse do controlador (art. 7º, IX), limitado à operação e à proteção do site.",
          ],
        },
        {
          heading: "Com quem os dados são compartilhados",
          paragraphs: [
            "O envio do formulário depende de um provedor de e-mail (Resend ou o servidor SMTP configurado para o site), que atua como operador para entregar a mensagem à caixa business@iridiaconsulting.com.br. O site é hospedado na Vercel.",
            "Não há venda de dados, não há compartilhamento com anunciantes e não há ferramenta de análise de terceiros instalada nesta versão do site.",
            "Esses operadores podem tratar dados em servidores fora do Brasil. Quando isso ocorre, a IRIDIA adota o canal contratado com o provedor e limita o envio ao que é necessário para entregar a mensagem e hospedar o site.",
          ],
        },
        {
          heading: "Por quanto tempo os dados ficam guardados",
          paragraphs: [
            "A mensagem de contato é guardada pelo tempo necessário para responder e para documentar a tratativa, e pelo prazo em que a lei exigir conservação. Encerrada a finalidade, os dados são eliminados ou anonimizados.",
            "Registros técnicos de hospedagem seguem o prazo de retenção do provedor de infraestrutura, restrito a segurança e operação.",
          ],
        },
        {
          heading: "Seus direitos",
          paragraphs: [
            "Você pode pedir confirmação de tratamento, acesso, correção, anonimização, bloqueio ou eliminação de dados desnecessários, portabilidade, informação sobre compartilhamento e revogação do consentimento, nos termos dos arts. 18 e 19 da LGPD.",
            "O pedido deve ser enviado a business@iridiaconsulting.com.br, com informação suficiente para localizar o contato. A resposta será dada nos prazos da lei. Você também pode apresentar reclamação à Autoridade Nacional de Proteção de Dados (ANPD).",
          ],
        },
        {
          heading: "Segurança",
          paragraphs: [
            "O site é servido com criptografia em trânsito (HTTPS). O acesso à caixa de entrada é restrito à equipe que responde aos contatos. Nenhum método de transmissão ou armazenamento é isento de risco; o desenho deste site evita coletar o que não serve para responder.",
          ],
        },
        {
          heading: "Crianças e adolescentes",
          paragraphs: [
            "Este site não é dirigido a crianças ou adolescentes e não coleta intencionalmente dados de menores de 18 anos. Um contato enviado em nome de uma empresa deve ser feito por quem tenha capacidade para isso.",
          ],
        },
        {
          heading: "Alterações",
          paragraphs: [
            "Se esta política mudar, a versão nova será publicada nesta página com a data de atualização. O uso do site depois da publicação indica ciência da versão vigente. Um contato já enviado continua regido pela política aceita no momento do envio, sem prejuízo dos direitos previstos em lei.",
          ],
        },
      ],
      en: [
        {
          heading: "Who the controller is",
          paragraphs: [
            "The controller of personal data processed through this website is IRIDIA Consulting, headquartered in São Paulo, Brazil, with nationwide coverage.",
            "The channel for privacy matters, including data-subject requests, is business@iridiaconsulting.com.br. That is also the contact channel of the person in charge of personal-data processing.",
          ],
        },
        {
          heading: "What data is processed",
          paragraphs: [
            "If you send the contact form, we process the information you provide: name, email, organization, telephone, subject and message, together with the record that you authorized the use of that information for a reply.",
            "The site does not ask you to register, does not keep a user account and does not use advertising or tracking cookies. If you dismiss the language notice, that preference stays in your browser (local storage) and is not sent to IRIDIA.",
            "Hosting may generate technical access logs — such as IP address, date, time and the page requested — for security and operation of the site. Those logs are not used to build a commercial profile.",
          ],
        },
        {
          heading: "Why the data is used",
          paragraphs: [
            "Form data is used to read the inquiry, reply, and, where appropriate, continue a conversation about a mandate. We do not use it for mailing lists and we do not sell it.",
            "Technical logs are used to keep the site available and secure.",
          ],
        },
        {
          heading: "Legal basis",
          paragraphs: [
            "Replying to an inquiry you start relies on article 7, V, of the LGPD (preliminary procedures related to a contract, at the data subject’s request) and, when you check the consent box on the form, on article 7, I (consent).",
            "Keeping technical security logs relies on the controller’s legitimate interest (article 7, IX), limited to operation and protection of the site.",
          ],
        },
        {
          heading: "Who the data is shared with",
          paragraphs: [
            "Sending the form depends on an email provider (Resend, or the SMTP server configured for the site), which acts as a processor to deliver the message to business@iridiaconsulting.com.br. The site is hosted on Vercel.",
            "There is no sale of data, no sharing with advertisers and no third-party analytics tool installed on this version of the site.",
            "Those processors may handle data on servers outside Brazil. When that happens, IRIDIA uses the channel contracted with the provider and limits what is sent to what is needed to deliver the message and host the site.",
          ],
        },
        {
          heading: "How long the data is kept",
          paragraphs: [
            "A contact message is kept for as long as needed to reply and to document the exchange, and for as long as the law requires retention. Once the purpose ends, the data is deleted or anonymised.",
            "Technical hosting logs follow the infrastructure provider’s retention period, limited to security and operation.",
          ],
        },
        {
          heading: "Your rights",
          paragraphs: [
            "You may request confirmation of processing, access, correction, anonymisation, blocking or deletion of unnecessary data, portability, information about sharing, and withdrawal of consent, under articles 18 and 19 of the LGPD.",
            "The request should be sent to business@iridiaconsulting.com.br, with enough detail to locate the inquiry. A reply will be given within the statutory periods. You may also lodge a complaint with the Brazilian National Data Protection Authority (ANPD).",
          ],
        },
        {
          heading: "Security",
          paragraphs: [
            "The site is served with encryption in transit (HTTPS). Access to the inbox is limited to the team that answers enquiries. No method of transmission or storage is free of risk; this site is designed not to collect what is not needed for a reply.",
          ],
        },
        {
          heading: "Children and adolescents",
          paragraphs: [
            "This site is not directed at children or adolescents and does not knowingly collect data of anyone under 18. An inquiry sent on behalf of a company should be sent by someone with capacity to do so.",
          ],
        },
        {
          heading: "Changes",
          paragraphs: [
            "If this policy changes, the new version will be published on this page with the update date. Use of the site after publication indicates awareness of the current version. An inquiry already sent remains governed by the policy accepted at the time of sending, without prejudice to rights provided by law.",
          ],
        },
      ],
    } satisfies Record<Locale, LegalSection[]>,
  },
  terms: {
    path: { pt: "/termos", en: "/en/terms" },
    title: { pt: "Termos de uso", en: "Terms of use" },
    description: {
      pt: "Termos de uso do site da IRIDIA Consulting. O conteúdo é informativo e não constitui parecer jurídico nem relação profissional até a contratação formal.",
      en: "Terms of use of the IRIDIA Consulting website. The content is informational and is not a legal opinion or a professional engagement until formally retained.",
    },
    updatedLabel: { pt: "Atualizados em 13 de dezembro de 2026.", en: "Updated on 13 December 2026." },
    intro: {
      pt: "Estes termos regem o uso do site da IRIDIA Consulting. Ao usar o site, você concorda com eles. Se não concordar, não utilize o site.",
      en: "These terms govern use of the IRIDIA Consulting website. By using the site, you agree to them. If you do not agree, do not use the site.",
    },
    sections: {
      pt: [
        {
          heading: "O que este site é",
          paragraphs: [
            "O site apresenta a IRIDIA Consulting, consultoria regulatória com sede em São Paulo e atuação em todo o território nacional. As páginas descrevem áreas de atuação, setores e notas de orientação.",
            "Nada neste site é oferta pública de serviço, parecer jurídico, opinião formal sobre um caso ou promessa de resultado perante qualquer autoridade. A descrição de uma frente regulatória não significa que ela se aplique à sua operação.",
          ],
        },
        {
          heading: "Relação profissional",
          paragraphs: [
            "O envio do formulário, um e-mail ou uma mensagem de WhatsApp não cria, por si, relação profissional, mandato ou dever de sigilo além do que a lei já impõe ao tratamento da mensagem recebida.",
            "Uma relação de trabalho começa somente com contratação formal, em instrumento próprio, que define escopo, responsáveis e condições. Até lá, qualquer troca é preparatória.",
          ],
        },
        {
          heading: "Uso do site",
          paragraphs: [
            "Você pode consultar as páginas para informar-se sobre a firma. Não é permitido usar o site para enviar malware, tentar acessar áreas não públicas, sobrecarregar a infraestrutura ou coletar dados de forma automatizada abusiva.",
            "As informações do formulário devem ser verdadeiras e pertinentes a um contato profissional. Não envie dados pessoais de terceiros sem base para isso, nem documentos sigilosos de uma operação antes de haver um mandato.",
          ],
        },
        {
          heading: "Propriedade intelectual",
          paragraphs: [
            "Textos, marca, logotipo e organização das páginas pertencem à IRIDIA Consulting ou são usados com autorização. É permitido citar um trecho curto com indicação da fonte e do endereço da página. Reprodução integral, uso da marca ou reaproveitamento comercial do conteúdo dependem de autorização prévia.",
          ],
        },
        {
          heading: "Conteúdo de terceiros e disponibilidade",
          paragraphs: [
            "Links para órgãos públicos ou outras fontes são informativos. A IRIDIA não controla esses sites e não responde pelo conteúdo deles.",
            "O site pode ficar indisponível para manutenção ou por falha de infraestrutura. Não há garantia de acesso ininterrupto.",
          ],
        },
        {
          heading: "Limitação",
          paragraphs: [
            "Na medida permitida pela lei brasileira, a IRIDIA não responde por decisão tomada apenas com base no texto do site, nem por dano decorrente de uso indevido das páginas ou de indisponibilidade temporária.",
            "Nada nestes termos afasta direito do consumidor ou dever legal que não possa ser limitado.",
          ],
        },
        {
          heading: "Lei e foro",
          paragraphs: [
            "Estes termos são regidos pelas leis da República Federativa do Brasil. Fica eleito o foro da Comarca de São Paulo, Estado de São Paulo, para disputas decorrentes deste site, salvo foro obrigatório previsto em lei.",
          ],
        },
        {
          heading: "Contato",
          paragraphs: [
            "Dúvidas sobre estes termos: business@iridiaconsulting.com.br. Telefone: +55 11 3428-4267.",
          ],
        },
      ],
      en: [
        {
          heading: "What this site is",
          paragraphs: [
            "The site presents IRIDIA Consulting, a regulatory consultancy headquartered in São Paulo, with nationwide coverage. The pages describe areas of work, sectors and orientation notes.",
            "Nothing on this site is a public offer of services, a legal opinion, a formal view on a matter, or a promise of a result before any authority. A description of a regulatory front does not mean that it applies to your operation.",
          ],
        },
        {
          heading: "A professional relationship",
          paragraphs: [
            "Sending the form, an email or a WhatsApp message does not, by itself, create a professional relationship, a mandate, or a duty of confidentiality beyond what the law already imposes on the handling of a message received.",
            "A working relationship begins only with a formal engagement, in its own instrument, which defines scope, the people responsible and the terms. Until then, any exchange is preparatory.",
          ],
        },
        {
          heading: "Use of the site",
          paragraphs: [
            "You may read the pages to inform yourself about the firm. You may not use the site to send malware, attempt to reach non-public areas, overload the infrastructure, or collect data by abusive automated means.",
            "Information in the form must be accurate and relevant to a professional inquiry. Do not send other people’s personal data without a basis for doing so, and do not send confidential documents of an operation before there is a mandate.",
          ],
        },
        {
          heading: "Intellectual property",
          paragraphs: [
            "The text, the mark, the logo and the organization of the pages belong to IRIDIA Consulting or are used with permission. A short quotation is permitted with credit and the address of the page. Full reproduction, use of the mark or commercial reuse of the content requires prior permission.",
          ],
        },
        {
          heading: "Third-party content and availability",
          paragraphs: [
            "Links to public authorities or other sources are informational. IRIDIA does not control those sites and is not responsible for their content.",
            "The site may be unavailable for maintenance or because of an infrastructure failure. Uninterrupted access is not guaranteed.",
          ],
        },
        {
          heading: "Limitation",
          paragraphs: [
            "To the extent Brazilian law allows, IRIDIA is not liable for a decision taken solely on the basis of text on the site, or for loss arising from misuse of the pages or from temporary unavailability.",
            "Nothing in these terms sets aside a consumer right or a legal duty that cannot be limited.",
          ],
        },
        {
          heading: "Law and venue",
          paragraphs: [
            "These terms are governed by the laws of the Federative Republic of Brazil. The courts of the district of São Paulo, State of São Paulo, are chosen for disputes arising from this site, except where a statute requires another venue.",
          ],
        },
        {
          heading: "Contact",
          paragraphs: [
            "Questions about these terms: business@iridiaconsulting.com.br. Telephone: +55 11 3428-4267.",
          ],
        },
      ],
    } satisfies Record<Locale, LegalSection[]>,
  },
} as const;
