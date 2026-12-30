export type Service = {
  /** Endereço da página: /servicos/[slug]. */
  slug: string;
  /** Nome curto, usado no menu, nos cards e no formulário. */
  title: string;
  /** Uma linha para os cards. */
  summary: string;
  /** Título da página e descrição para o Google, com os termos de busca do serviço. */
  heading: string;
  description: string;
  detail: string;
  /** `separate`: serviço contratado à parte, fora da mensalidade. */
  scope: { title: string; text: string; separate?: boolean }[];
  message: string;
};

export const services: Service[] = [
  {
    slug: "contabilidade-fiscal-folha",
    title: "Contabilidade, Fiscal e Folha",
    summary: "A rotina em dia, com avisos de vencimento e relatórios para decidir.",
    heading: "Contabilidade, fiscal e folha de pagamento em Estrela/RS",
    description:
      "Escrituração, apuração de impostos, folha de pagamento, departamento pessoal, certidões negativas (CND) e consignado para empresas de Estrela/RS e região.",
    detail:
      "As três áreas trabalham com as mesmas informações. Assim, o que acontece na folha ou no fiscal aparece corretamente na contabilidade, e os relatórios mostram a situação real da empresa.",
    scope: [
      {
        title: "Contábil",
        text: "Escrituração, balancetes, balanço patrimonial, demonstração do resultado e relatórios para decisão.",
      },
      {
        title: "Fiscal",
        text: "Apuração de impostos, declarações, avisos de vencimento e escolha do regime tributário.",
      },
      {
        title: "Departamento Pessoal",
        text: "Folha de pagamento, pró-labore, férias, admissões, rescisões, encargos e eSocial.",
      },
      {
        title: "Certidões negativas (CND)",
        text: "Controle de validade das certidões, com aviso e orientação quando há pendência.",
      },
      {
        title: "Controle de consignados",
        separate: true,
        text: "Conferência dos contratos informados à empresa, desconto em folha e controle das parcelas.",
      },
    ],
    message: "Olá! Vim pelo site e quero falar sobre contabilidade, fiscal e folha.",
  },
  {
    slug: "abertura-de-empresa",
    title: "Abertura e Regularização",
    summary: "Registros, regime tributário e pendências resolvidas com organização.",
    heading: "Abrir ou regularizar empresa em Estrela/RS",
    description:
      "Abertura de empresa em Estrela/RS, escolha do regime tributário, regularização de CNPJ, CNO e CND de obra.",
    detail:
      "Cuidamos dos registros e licenças e do levantamento de pendências, com uma lista clara do que depende de você e do que depende de nós.",
    scope: [
      { title: "Abertura", text: "Tipo societário, atividades, regime tributário, registros e inscrições." },
      { title: "Regularização de CNPJ", text: "Pendências cadastrais e fiscais e emissão de certidões." },
      { title: "CNO e CND de obra", separate: true, text: "Abertura, regularização e certidões de obras." },
    ],
    message: "Olá! Vim pelo site e quero abrir ou regularizar a minha empresa.",
  },
  {
    slug: "trocar-de-contador",
    title: "Trocar de Contador",
    summary: "Solicitamos os documentos e conversamos com o seu contador atual.",
    heading: "Trocar de contador: facilitamos a sua migração",
    description:
      "Como trocar de contador em três passos: solicitamos os documentos, conversamos com o seu contador atual e damos continuidade às rotinas.",
    detail:
      "Cuidamos da migração para a nossa contabilidade, em um processo cordial e com respeito ao trabalho do colega que atende você hoje.",
    // Esta página mostra os três passos de StepList.
    scope: [],
    message: "Olá! Vim pelo site e quero trocar de contador.",
  },
  {
    slug: "planejamento-tributario",
    title: "Planejamento Tributário",
    summary: "Comparação de regimes com os números da sua empresa.",
    heading: "Planejamento tributário com os números da sua empresa",
    description:
      "Planejamento tributário em Estrela/RS: comparação entre Simples Nacional, Lucro Presumido e Lucro Real com os dados da sua empresa.",
    detail:
      "Comparamos os regimes para reduzir a carga dentro da lei, com dados reais de faturamento, compras, folha e margem.",
    scope: [
      { title: "Comparação de regimes", text: "Simples Nacional, Lucro Presumido e Lucro Real, lado a lado." },
      {
        title: "Reforma Tributária",
        text: "Simples Nacional ou Simples Híbrido e o efeito da CBS e do IBS em preço e margem.",
      },
    ],
    message: "Olá! Vim pelo site e quero falar sobre planejamento tributário.",
  },
  {
    slug: "societario-holding",
    title: "Societário e Holding",
    summary: "Sociedade, sucessão e distribuição de lucros bem organizadas.",
    heading: "Societário, holding patrimonial e distribuição de lucros",
    description:
      "Alterações societárias, holding patrimonial, planejamento sucessório, pró-labore e distribuição de lucros para empresas de Estrela/RS e região.",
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
    summary: "Quanto cobrar, quanto sobra e quanto vale a empresa.",
    heading: "Preço de venda, orçamento e valuation da empresa",
    description:
      "Formação de preço de venda, markup, margem de contribuição, ponto de equilíbrio, orçamento anual e valuation de empresa.",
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
      { title: "Valuation", text: "Estimativa do valor da empresa para venda, entrada de sócio ou sucessão." },
      { title: "Planejamento estratégico", text: "Direção clara para alcançar os objetivos da empresa." },
    ],
    message: "Olá! Vim pelo site e quero falar sobre precificação ou valuation.",
  },
];
