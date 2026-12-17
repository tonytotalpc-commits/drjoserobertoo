// Practice areas shown on the home page, in the menu and on /areas-de-atuacao/<slug>.
// Texts explain each legal field in general terms. Never add specializations, results or
// services the lawyer has not confirmed, and never show the OAB number here (footer only).
export type Area = {
  slug: string;
  title: string;
  summary: string;
  seoTitle: string;
  seoDescription: string;
  presentation: string[];
  about: string[];
  situations: string[];
};

const office =
  "O escritório José Roberto Rodrigues Junior — Advocacia tem atuação multidisciplinar e atende pessoas físicas e jurídicas, em Mogi das Cruzes e em todo o território nacional.";

export const areas: Area[] = [
  {
    slug: "direito-criminal",
    title: "Direito Criminal",
    summary:
      "Atuação na defesa criminal, com acompanhamento de investigações, procedimentos e processos, observando os direitos e garantias fundamentais.",
    seoTitle: "Advogado Criminalista em Mogi das Cruzes | José Roberto Rodrigues Junior",
    seoDescription:
      "Direito Criminal em Mogi das Cruzes: acompanhamento de investigações, procedimentos e processos criminais. José Roberto Rodrigues Junior — Advocacia.",
    presentation: [
      office,
      "No Direito Criminal, o trabalho é direcionado ao acompanhamento de investigações, procedimentos e processos, com atenção aos direitos e garantias fundamentais de cada pessoa.",
    ],
    about: [
      "O Direito Criminal reúne as normas que definem quais condutas são consideradas crimes ou contravenções, as consequências previstas em lei e as regras do processo em que esses fatos são apurados.",
      "Na prática da advocacia, a área envolve o acompanhamento das etapas do procedimento — como o inquérito policial, as audiências e a ação penal — e a observância das regras do processo penal.",
      "A Constituição Federal assegura a toda pessoa o direito ao contraditório, à ampla defesa e à assistência de um advogado.",
    ],
    situations: [
      "Prisão em flagrante de um familiar ou de uma pessoa próxima.",
      "Intimação para prestar esclarecimentos em delegacia ou em juízo.",
      "Conhecimento de uma investigação ou de um inquérito policial em andamento.",
      "Existência de um processo criminal em curso.",
    ],
  },
  {
    slug: "direito-civil",
    title: "Direito Civil",
    summary:
      "Atuação em questões da esfera civil, envolvendo relações entre pessoas físicas e jurídicas, direitos, obrigações e conflitos civis.",
    seoTitle: "Advogado de Direito Civil em Mogi das Cruzes | José Roberto Rodrigues Junior",
    seoDescription:
      "Direito Civil em Mogi das Cruzes: relações entre pessoas físicas e jurídicas, direitos, obrigações e conflitos civis. José Roberto Rodrigues Junior — Advocacia.",
    presentation: [
      office,
      "No Direito Civil, a atuação considera as relações entre pessoas físicas e jurídicas, os direitos e as obrigações envolvidos e as particularidades de cada conflito.",
    ],
    about: [
      "O Direito Civil regula as relações entre particulares — pessoas físicas e jurídicas — no dia a dia: direitos, deveres, bens e obrigações.",
      "Suas normas estão reunidas principalmente no Código Civil e tratam de temas como obrigações, responsabilidade por danos e direitos sobre bens.",
      "Quando surge um conflito nessas relações, a análise jurídica busca identificar os direitos envolvidos e os caminhos previstos em lei para a situação.",
    ],
    situations: [
      "Dúvidas sobre direitos e obrigações em uma relação civil.",
      "Descumprimento de uma obrigação por uma das partes.",
      "Danos sofridos ou atribuídos a alguém.",
      "Conflitos entre pessoas físicas ou jurídicas que demandam análise jurídica.",
    ],
  },
  {
    slug: "direito-de-familia",
    title: "Direito de Família",
    summary:
      "Atuação em questões jurídicas das relações familiares, como casamento, união estável, divórcio, guarda, convivência e alimentos.",
    seoTitle: "Advogado de Direito de Família em Mogi das Cruzes | José Roberto Rodrigues Junior",
    seoDescription:
      "Direito de Família em Mogi das Cruzes: casamento, união estável, divórcio, guarda, convivência e alimentos. José Roberto Rodrigues Junior — Advocacia.",
    presentation: [
      office,
      "No Direito de Família, cada situação é tratada com discrição e atenção às particularidades das relações e das pessoas envolvidas.",
    ],
    about: [
      "O Direito de Família é o ramo do Direito Civil que trata das relações familiares e de seus efeitos jurídicos.",
      "Suas normas, reunidas principalmente no Código Civil, abrangem temas como casamento, união estável, regime de bens, divórcio, guarda e convivência com os filhos e pensão alimentícia.",
      "Por envolver vínculos pessoais, a análise jurídica nessa área considera as circunstâncias de cada família e os interesses de crianças e adolescentes, quando houver.",
    ],
    situations: [
      "Dúvidas sobre divórcio ou dissolução de união estável.",
      "Definição ou revisão de guarda e de convivência com os filhos.",
      "Fixação, revisão ou cobrança de pensão alimentícia.",
      "Questões sobre regime de bens e partilha.",
    ],
  },
  {
    slug: "direito-do-trabalho",
    title: "Direito do Trabalho",
    summary:
      "Atuação em questões das relações de trabalho, envolvendo direitos e deveres de empregados e empregadores.",
    seoTitle: "Advogado Trabalhista em Mogi das Cruzes | José Roberto Rodrigues Junior",
    seoDescription:
      "Direito do Trabalho em Mogi das Cruzes: direitos e deveres nas relações entre empregados e empregadores. José Roberto Rodrigues Junior — Advocacia.",
    presentation: [
      office,
      "No Direito do Trabalho, a atuação considera os direitos e os deveres de empregados e empregadores e as circunstâncias de cada relação de trabalho.",
    ],
    about: [
      "O Direito do Trabalho regula as relações entre quem presta um trabalho e quem o contrata.",
      "Suas regras estão reunidas principalmente na Consolidação das Leis do Trabalho (CLT) e na Constituição Federal, e tratam de temas como contrato de trabalho, jornada, remuneração, férias e rescisão.",
      "A análise jurídica busca identificar como a legislação se aplica à situação concreta, seja do ponto de vista do trabalhador, seja do ponto de vista da empresa.",
    ],
    situations: [
      "Dúvidas sobre verbas devidas no encerramento do contrato de trabalho.",
      "Questões relacionadas a jornada, horas extras ou remuneração.",
      "Dúvidas sobre o reconhecimento de vínculo de emprego.",
      "Necessidade de orientação para empregadores sobre obrigações trabalhistas.",
    ],
  },
  {
    slug: "direito-imobiliario",
    title: "Direito Imobiliário",
    summary:
      "Atuação em questões jurídicas envolvendo imóveis, como compra e venda, locação, posse, propriedade e regularização.",
    seoTitle: "Advogado de Direito Imobiliário em Mogi das Cruzes | José Roberto Rodrigues Junior",
    seoDescription:
      "Direito Imobiliário em Mogi das Cruzes: compra e venda, locação, posse, propriedade e regularização de imóveis. José Roberto Rodrigues Junior — Advocacia.",
    presentation: [
      office,
      "No Direito Imobiliário, a atuação envolve a análise de documentos e das circunstâncias de cada negócio ou conflito relacionado a imóveis.",
    ],
    about: [
      "O Direito Imobiliário trata das relações jurídicas que têm por objeto bens imóveis.",
      "A área abrange temas como compra e venda, locação, posse, propriedade, condomínio e registro de imóveis, disciplinados pelo Código Civil e por leis específicas, como a Lei do Inquilinato (Lei nº 8.245/1991).",
      "A análise da documentação e das condições do negócio é parte importante da orientação jurídica nessa área.",
    ],
    situations: [
      "Compra ou venda de um imóvel e análise da documentação.",
      "Dúvidas sobre direitos e deveres em um contrato de locação.",
      "Conflitos envolvendo posse ou propriedade.",
      "Necessidade de regularizar a situação de um imóvel.",
    ],
  },
  {
    slug: "direito-das-sucessoes",
    title: "Direito das Sucessões",
    summary:
      "Atuação em questões relacionadas à transmissão de bens após o falecimento, como inventário, partilha e testamento.",
    seoTitle: "Advogado de Direito das Sucessões em Mogi das Cruzes | José Roberto Rodrigues Junior",
    seoDescription:
      "Direito das Sucessões em Mogi das Cruzes: inventário, partilha de bens e testamento. José Roberto Rodrigues Junior — Advocacia.",
    presentation: [
      office,
      "No Direito das Sucessões, cada situação é examinada com cuidado, considerando a composição da família, os bens envolvidos e as regras legais aplicáveis.",
    ],
    about: [
      "O Direito das Sucessões é o ramo do Direito Civil que disciplina a transmissão do patrimônio de uma pessoa após o seu falecimento.",
      "Suas normas, previstas no Código Civil, tratam de temas como herança, herdeiros, inventário, partilha de bens e testamento.",
      "O inventário pode ser judicial ou, em determinadas hipóteses previstas em lei, realizado em cartório; a forma adequada depende das circunstâncias de cada caso.",
    ],
    situations: [
      "Falecimento de um familiar e necessidade de abrir o inventário.",
      "Dúvidas sobre quem são os herdeiros e como ocorre a partilha.",
      "Interesse em elaborar um testamento.",
      "Divergências entre herdeiros sobre os bens deixados.",
    ],
  },
  {
    slug: "direito-empresarial-e-contratual",
    title: "Direito Empresarial e Contratual",
    summary:
      "Atuação em questões jurídicas da atividade empresarial e na elaboração, análise e revisão de contratos.",
    seoTitle: "Advogado Empresarial e de Contratos em Mogi das Cruzes | José Roberto Rodrigues Junior",
    seoDescription:
      "Direito Empresarial e Contratual em Mogi das Cruzes: questões da atividade empresarial e elaboração, análise e revisão de contratos. José Roberto Rodrigues Junior — Advocacia.",
    presentation: [
      office,
      "No Direito Empresarial e Contratual, a atuação envolve assessoria e consultoria a empresas e a pessoas físicas, a partir da análise de cada negócio e de cada contrato.",
    ],
    about: [
      "O Direito Empresarial reúne as normas que disciplinam a atividade das empresas, como a constituição de sociedades, as relações entre sócios e as obrigações do empresário.",
      "O Direito Contratual trata da formação, da interpretação, do cumprimento e da extinção dos contratos, com base principalmente no Código Civil.",
      "A análise prévia de um contrato permite compreender os direitos e as obrigações assumidos por cada parte.",
    ],
    situations: [
      "Elaboração ou análise de um contrato antes da assinatura.",
      "Descumprimento de cláusulas contratuais por uma das partes.",
      "Dúvidas sobre a constituição ou a alteração de uma sociedade.",
      "Questões entre sócios ou nas relações comerciais da empresa.",
    ],
  },
  {
    slug: "direito-do-consumidor",
    title: "Direito do Consumidor",
    summary:
      "Atuação em questões das relações de consumo, envolvendo direitos e deveres de consumidores e fornecedores de produtos e serviços.",
    seoTitle: "Advogado de Direito do Consumidor em Mogi das Cruzes | José Roberto Rodrigues Junior",
    seoDescription:
      "Direito do Consumidor em Mogi das Cruzes: direitos e deveres nas relações entre consumidores e fornecedores. José Roberto Rodrigues Junior — Advocacia.",
    presentation: [
      office,
      "No Direito do Consumidor, a atuação considera os direitos e os deveres de consumidores e fornecedores e as circunstâncias de cada relação de consumo.",
    ],
    about: [
      "O Direito do Consumidor regula as relações entre quem adquire produtos ou serviços e quem os fornece.",
      "Suas regras estão reunidas principalmente no Código de Defesa do Consumidor (Lei nº 8.078/1990) e tratam de temas como informação, qualidade de produtos e serviços, publicidade, cobranças e contratos.",
      "A análise jurídica busca identificar como essas regras se aplicam à situação apresentada.",
    ],
    situations: [
      "Problemas com um produto ou serviço adquirido.",
      "Cobranças que o consumidor considera indevidas.",
      "Dúvidas sobre cláusulas de um contrato de consumo.",
      "Necessidade de orientação para fornecedores sobre suas obrigações.",
    ],
  },
];

/** Former area pages, folded into Direito Criminal; kept so old links still open. */
export const areaRedirects: Record<string, string> = {
  "direito-penal": "direito-criminal",
  "crimes-financeiros": "direito-criminal",
};

export function getArea(slug: string): Area | undefined {
  return areas.find((area) => area.slug === slug);
}

export const attendanceSteps = [
  { title: "Primeiro contato", text: "O interessado entra em contato pelos canais oficiais." },
  {
    title: "Compreensão da situação",
    text: "As informações iniciais são apresentadas para compreensão da demanda.",
  },
  {
    title: "Análise jurídica",
    text: "O advogado avalia as particularidades e os aspectos jurídicos do caso.",
  },
  {
    title: "Orientação profissional",
    text: "São apresentadas as orientações jurídicas pertinentes à situação analisada.",
  },
];
