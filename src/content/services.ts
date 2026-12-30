export type Service = {
  slug: string;
  title: string;
  summary: string;
  items: string[];
  detail: string;
  scope: { title: string; text: string }[];
  message: string;
};

export const services: Service[] = [
  {
    slug: "contabilidade-fiscal-folha",
    title: "Contabilidade, Fiscal e Departamento Pessoal",
    summary: "A rotina da empresa em dia, com relatórios que ajudam a decidir.",
    items: [
      "Escrituração, balanço e demonstrações",
      "Apuração de impostos e obrigações acessórias",
      "Folha, admissões, rescisões e eSocial",
      "Avisos de vencimento e acompanhamento de certidões",
    ],
    detail:
      "As três áreas trabalham com as mesmas informações. Assim, o que acontece na folha ou no fiscal aparece corretamente na contabilidade, e os relatórios mostram a situação real da empresa.",
    scope: [
      {
        title: "Contábil",
        text: "Escrituração, balancetes, balanço patrimonial, demonstração do resultado e relatórios para decisão.",
      },
      {
        title: "Fiscal",
        text: "Apuração de impostos, declarações, escolha do regime tributário e controle de certidões negativas.",
      },
      {
        title: "Departamento Pessoal",
        text: "Folha de pagamento, pró-labore, férias, admissões, rescisões, encargos, eSocial e consignado.",
      },
    ],
    message: "Olá! Vim pelo site e quero falar sobre contabilidade, fiscal e folha.",
  },
  {
    slug: "reforma-tributaria",
    title: "Reforma Tributária",
    summary:
      "Simulações com os dados da sua empresa, para ajustar preço e regime com antecedência.",
    items: [
      "Transição para CBS, IBS e Imposto Seletivo",
      "Simples Nacional ou Simples Híbrido",
      "Revisão de preços e contratos",
      "Créditos sobre o estoque",
    ],
    detail:
      "Partimos do que a empresa compra, vende e para quem vende. Com esses dados, comparamos cenários e indicamos o que precisa mudar em cada etapa da transição.",
    scope: [
      {
        title: "Diagnóstico",
        text: "Levantamento de compras, vendas, perfil dos clientes e regime atual.",
      },
      {
        title: "Comparativo de regimes",
        text: "Simples Nacional, Simples Híbrido, Lucro Presumido e Lucro Real, com os números da empresa.",
      },
      {
        title: "Preços e estoque",
        text: "Revisão da formação de preço e análise do direito a crédito sobre o estoque.",
      },
    ],
    message: "Olá! Vim pelo site e quero conversar sobre a Reforma Tributária.",
  },
  {
    slug: "societario-holdings",
    title: "Societário, Holdings e Distribuição de Lucros",
    summary:
      "Estrutura societária organizada para proteger o patrimônio e planejar a sucessão.",
    items: [
      "Acordos e alterações societárias",
      "Holding patrimonial e planejamento sucessório",
      "Pró-labore e distribuição de lucros",
    ],
    detail:
      "Desde 2026, lucros acima de R$ 50 mil pagos no mês por uma empresa à mesma pessoa física residente no Brasil têm retenção de 10% na fonte, com exceções previstas na Lei 15.270/2025. Isso tornou o planejamento das retiradas parte da rotina dos sócios.",
    scope: [
      {
        title: "Estrutura societária",
        text: "Entrada e saída de sócios, alterações contratuais e organização das participações.",
      },
      {
        title: "Holding e sucessão",
        text: "Avaliação de quando a holding faz sentido e apoio contábil e tributário na implantação.",
      },
      {
        title: "Remuneração dos sócios",
        text: "Equilíbrio entre pró-labore e lucros, com base em resultado contábil apurado.",
      },
    ],
    message: "Olá! Vim pelo site e quero falar sobre societário, holding ou distribuição de lucros.",
  },
  {
    slug: "precificacao-valuation",
    title: "Precificação e Valuation",
    summary: "Saiba quanto cobrar, quanto sobra e quanto vale a sua empresa.",
    items: [
      "Markup e margem de contribuição",
      "Ponto de equilíbrio",
      "Orçamento anual e análise trimestral",
      "Valuation contábil",
    ],
    detail:
      "Preço definido só pela concorrência pode esconder prejuízo. Calculamos custos, impostos e margem para mostrar o preço mínimo, o ponto de equilíbrio e o resultado de cada linha de produto ou serviço.",
    scope: [
      {
        title: "Formação de preço",
        text: "Markup, margem de contribuição e ponto de equilíbrio por produto ou serviço.",
      },
      {
        title: "Orçamento e desempenho",
        text: "Orçamento anual e análise trimestral do resultado, comparando o previsto com o realizado.",
      },
      {
        title: "Valuation",
        text: "Estimativa do valor da empresa para venda, entrada de sócio ou sucessão.",
      },
    ],
    message: "Olá! Vim pelo site e quero falar sobre precificação ou valuation.",
  },
  {
    slug: "abertura-regularizacao",
    title: "Abertura, Regularização e Migração",
    summary:
      "Para começar certo, resolver pendências ou trocar de contador com organização.",
    items: [
      "Abertura de empresa e escolha do regime",
      "Regularização cadastral e fiscal",
      "Troca de contador facilitada, com contato entre os escritórios",
    ],
    detail:
      "Cuidamos dos registros e licenças, do levantamento de pendências e da transferência de documentos entre escritórios, com uma lista clara do que depende de você e do que depende de nós.",
    scope: [
      {
        title: "Abertura",
        text: "Tipo societário, atividades, regime tributário, registros e inscrições.",
      },
      {
        title: "Regularização",
        text: "Pendências cadastrais e fiscais, certidões, CNO e CND de obras.",
      },
      {
        title: "Troca de contador",
        text: "Facilitamos a sua migração: solicitamos os documentos, conversamos com o seu contador atual e damos continuidade às rotinas.",
      },
    ],
    message: "Olá! Vim pelo site e quero abrir, regularizar ou migrar a minha empresa.",
  },
  {
    slug: "cnd-consignados",
    title: "Gestão de CND e Consignados",
    summary: "Certidões acompanhadas e descontos de empréstimos conferidos na folha.",
    items: [
      "Acompanhamento das certidões negativas",
      "Aviso e tratamento de pendências",
      "Consignados dos empregados na folha",
    ],
    detail:
      "Certidão vencida pode travar crédito, licitação ou contrato, e um consignado sem desconto gera problema para a empresa e para o empregado. Acompanhamos os dois controles na rotina.",
    scope: [
      {
        title: "Certidões (CND)",
        text: "Consulta e controle de validade das certidões federais, estaduais, municipais, trabalhistas e do FGTS.",
      },
      {
        title: "Pendências",
        text: "Identificação do que impede a emissão e orientação para regularizar.",
      },
      {
        title: "Consignados",
        text: "Conferência dos contratos informados à empresa, desconto em folha e guia para o repasse.",
      },
    ],
    message: "Olá! Vim pelo site e quero falar sobre gestão de CND e consignados.",
  },
  {
    slug: "marcas-patentes",
    title: "Registro de Marcas e Patentes",
    summary: "Apoio para proteger o nome e as criações da sua empresa no INPI.",
    items: ["Pesquisa prévia da marca", "Pedido de registro no INPI", "Acompanhamento do processo"],
    detail:
      "Abrir a empresa com um nome não garante a exclusividade da marca. Essa proteção depende de registro no INPI, que analisa cada pedido.",
    scope: [
      {
        title: "Marcas",
        text: "Pesquisa de marcas parecidas, escolha das classes e pedido de registro.",
      },
      {
        title: "Patentes",
        text: "Orientação inicial e encaminhamento do pedido para invenções e modelos de utilidade.",
      },
      {
        title: "Acompanhamento",
        text: "Controle das publicações e dos prazos até a decisão do INPI.",
      },
    ],
    message: "Olá! Vim pelo site e quero falar sobre registro de marca ou patente.",
  },
];
