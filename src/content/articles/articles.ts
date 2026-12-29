import type { Article } from "./index";

const LC214 = "https://www.planalto.gov.br/ccivil_03/leis/lcp/lcp214.htm";
const CF = "https://www.planalto.gov.br/ccivil_03/constituicao/constituicao.htm";

export const articles: Article[] = [
  {
    slug: "preco-de-venda-com-a-cbs",
    title: "Preço de venda em 2027: por que revisar o markup com a chegada da CBS",
    summary:
      "PIS e Cofins saem da conta e a CBS entra com outra lógica de cálculo e de crédito. Veja o que revisar na sua formação de preço.",
    category: "Precificação",
    date: "2026-12-29",
    approved: false,
    sections: [
      {
        paragraphs: [
          "A partir de 2027, a CBS passa a ser cobrada e PIS e Cofins deixam de existir. Para quem calcula preço com markup, a mudança vai além de trocar um percentual por outro na planilha.",
        ],
      },
      {
        heading: "O imposto deixa de fazer parte da própria base",
        paragraphs: [
          "No markup tradicional, os tributos sobre a venda entram como percentual do preço final. A CBS segue outro caminho: a lei determina que o valor da CBS e do IBS não integra a base de cálculo desses tributos.",
          "Na prática, a empresa no regime regular precisa separar o preço do produto ou serviço do tributo destacado sobre ele. Manter a CBS dentro do markup antigo distorce o preço.",
        ],
      },
      {
        heading: "Os créditos mudam o custo",
        paragraphs: [
          "No regime regular, a CBS paga nas compras pode gerar crédito, observadas as regras da lei. Isso altera o custo real de mercadorias, insumos e serviços contratados.",
          "Duas empresas com o mesmo faturamento podem ter resultados bem diferentes. Quem compra muito de fornecedores que geram crédito tende a sentir menos do que quem tem a folha de pagamento como principal custo.",
        ],
      },
      {
        heading: "O que levantar antes de mudar a tabela",
        paragraphs: ["Reúna estas informações por produto, serviço ou linha:"],
        list: [
          "Custo de compra e tributos destacados nas notas",
          "Despesas variáveis, como comissões e frete",
          "Margem de contribuição desejada",
          "Perfil do cliente: consumidor final ou empresa que aproveita crédito",
          "Contratos com preço fechado que continuam em 2027",
        ],
      },
      {
        heading: "Por onde começar",
        paragraphs: [
          "Comece pelos itens que mais pesam no faturamento e pelos contratos de longo prazo. Simule o preço atual e o novo com a mesma margem e veja a diferença antes de repassar qualquer valor ao cliente.",
        ],
      },
    ],
    sources: [
      { label: "Constituição Federal, ADCT, art. 126", url: CF },
      { label: "Lei Complementar 214/2025, arts. 12 e 47", url: LC214 },
    ],
  },
  {
    slug: "simples-nacional-ou-simples-hibrido",
    title: "Simples Nacional ou Simples Híbrido: como comparar",
    summary:
      "O optante do Simples pode recolher CBS e IBS por fora do DAS. A escolha depende principalmente de quem são os seus clientes.",
    category: "Legislação tributária",
    date: "2026-12-29",
    approved: false,
    sections: [
      {
        paragraphs: [
          "“Simples Híbrido” é um nome de mercado; a lei não usa essa expressão. Ele descreve a empresa que continua no Simples Nacional, mas apura e recolhe CBS e IBS pelo regime regular.",
        ],
      },
      {
        heading: "O que muda para o seu cliente",
        paragraphs: [
          "No Simples tradicional, o cliente que está no regime regular pode aproveitar crédito de CBS e IBS limitado ao valor devido por meio do Simples.",
          "Com a opção pelo regime regular, a empresa destaca CBS e IBS conforme as regras gerais e também passa a apurar créditos nas próprias compras.",
        ],
      },
      {
        heading: "Quando vale fazer a conta",
        paragraphs: ["A comparação costuma ser mais relevante para quem:"],
        list: [
          "Vende principalmente para empresas do Lucro Real ou Presumido",
          "Compra volume relevante de fornecedores que geram crédito",
          "Disputa contratos em que o crédito do comprador pesa na negociação",
        ],
      },
      {
        heading: "Quando o Simples tradicional tende a continuar competitivo",
        paragraphs: [
          "Quem vende para o consumidor final normalmente não ganha com o crédito, porque esse cliente não o aproveita. A apuração separada também aumenta os controles exigidos da empresa.",
        ],
      },
      {
        heading: "Cuidado antes de optar",
        paragraphs: [
          "A opção segue os prazos e as condições das normas do Simples Nacional. Além disso, a empresa que recebeu ressarcimento de créditos no ano corrente ou no anterior não pode sair do regime regular. Faça a simulação antes, com dados reais de compras e vendas.",
        ],
      },
    ],
    sources: [
      { label: "Lei Complementar 214/2025, art. 41, §§ 3º a 5º, e art. 47, § 9º", url: LC214 },
    ],
  },
  {
    slug: "credito-sobre-estoque-em-2027",
    title: "Estoque em 1º de janeiro de 2027: quem pode ter crédito de CBS",
    summary:
      "A lei prevê um crédito presumido sobre o estoque na virada do ano, mas só em situações específicas e com prazo para apropriar.",
    category: "Legislação tributária",
    date: "2026-12-29",
    approved: false,
    sections: [
      {
        paragraphs: [
          "Com a troca de PIS e Cofins pela CBS, a lei criou um crédito presumido sobre bens que já estavam em estoque em 1º de janeiro de 2027. O benefício não vale para todas as empresas nem para todos os produtos.",
        ],
      },
      {
        heading: "Quem pode ter direito",
        paragraphs: ["A empresa precisa estar no regime regular da CBS e se enquadrar em uma destas hipóteses:"],
        list: [
          "Estar no regime cumulativo de PIS e Cofins em 31 de dezembro de 2026, para bens sem crédito apurado",
          "Ter em estoque bens comprados com substituição tributária ou incidência monofásica, nos casos listados na lei",
          "Ter bens sujeitos à vedação parcial de crédito no regime não cumulativo",
        ],
      },
      {
        heading: "O que fica de fora",
        paragraphs: ["Entre outras restrições, o crédito não alcança:"],
        list: [
          "Bens usados",
          "Produtos comprados com alíquota zero, isenção, suspensão ou sem incidência de PIS e Cofins",
          "Bens de uso e consumo pessoal",
          "Bens do ativo imobilizado e imóveis",
        ],
      },
      {
        heading: "Percentual, prazo e uso",
        paragraphs: [
          "Para bens adquiridos no País, o crédito é de 9,25% sobre o valor do estoque. Para importados, a referência é o PIS e a Cofins efetivamente pagos na importação.",
          "O crédito deve ser apurado e apropriado até o último dia de junho de 2027 e usado em 12 parcelas mensais iguais. Ele só compensa CBS: não pode ser ressarcido nem usado contra outros tributos.",
        ],
      },
      {
        heading: "O que fazer agora",
        paragraphs: [
          "Faça o inventário da virada com quantidades, valores e notas de compra. A forma de verificação do estoque depende de regulamentação, e um inventário bem documentado é o ponto de partida em qualquer cenário.",
        ],
      },
    ],
    sources: [{ label: "Lei Complementar 214/2025, art. 381", url: LC214 }],
  },
];
