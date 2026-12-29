/** Texto legal conferido em 29/12/2026. Revisar quando houver mudança na legislação. */
export const taxReformCheckedOn = "29/12/2026";

export type Stage = {
  from: number;
  to: number;
  period: string;
  title: string;
  short: string;
  text: string;
  basis: string;
};

export const stages: Stage[] = [
  {
    from: 2026,
    to: 2026,
    period: "2026",
    title: "Ano de teste",
    short: "CBS e IBS com alíquotas de teste",
    text: "CBS de 0,9% e IBS de 0,1%. O recolhimento é dispensado para quem cumpre as obrigações acessórias, e essas alíquotas não se aplicam às operações de optantes pelo Simples Nacional.",
    basis: "ADCT, art. 125; LC 214/2025, art. 348",
  },
  {
    from: 2027,
    to: 2028,
    period: "2027 e 2028",
    title: "Entra a CBS, saem PIS e Cofins",
    short: "A CBS substitui PIS e Cofins",
    text: "A CBS passa a ser cobrada e PIS e Cofins são extintos. As alíquotas do IPI são zeradas, com exceções. O IBS segue em 0,1%, metade estadual e metade municipal.",
    basis: "ADCT, arts. 126 e 127",
  },
  {
    from: 2029,
    to: 2032,
    period: "2029 a 2032",
    title: "ICMS e ISS diminuem",
    short: "ICMS e ISS reduzidos ano a ano",
    text: "As alíquotas de ICMS e ISS caem para 90%, 80%, 70% e 60% do valor original, um degrau por ano, enquanto o IBS ganha espaço.",
    basis: "ADCT, art. 128",
  },
  {
    from: 2033,
    to: 9999,
    period: "2033",
    title: "Novo modelo completo",
    short: "Extinção de ICMS e ISS",
    text: "ICMS e ISS são extintos. CBS e IBS passam a ser os tributos sobre o consumo de bens e serviços, ao lado do Imposto Seletivo.",
    basis: "ADCT, art. 129",
  },
];
