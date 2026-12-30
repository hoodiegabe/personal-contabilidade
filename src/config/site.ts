/**
 * Dados institucionais em um único lugar.
 * Campos com `null` ainda estão pendentes: o elemento correspondente
 * não aparece no site até que o valor seja preenchido.
 */
type Site = {
  name: string;
  url: string;
  description: string;
  cnpj: string;
  foundedIn: number;
  /** Responsáveis técnicos. O primeiro assina os artigos. */
  accountants: { name: string; crc: string }[];
  /** Registro do escritório (pessoa jurídica) no CRC/RS. */
  firmCrc: string | null;
  address: {
    street: string;
    complement: string;
    district: string;
    city: string;
    state: string;
    zip: string;
  };
  whatsapp: { display: string; number: string };
  landline: { display: string; number: string };
  email: string | null;
  openingHours: { label: string; days: string[]; periods: [string, string][] }[];
  clientPortalUrl: string | null;
  social: {
    instagram: string | null;
    linkedin: string | null;
    facebook: string | null;
  };
  team: string;
  stats: { value: string; label: string }[];
};

export const site: Site = {
  name: "Personal Contabilidade",
  url: "https://personalcontabilidade.com.br",
  description:
    "Escritório de contabilidade em Estrela/RS, no Vale do Taquari, desde 1980: contábil, fiscal, folha, abertura de empresa, troca de contador e planejamento tributário.",
  cnpj: "02.616.333/0001-75",
  foundedIn: 1980,
  accountants: [
    { name: "Gabriel Cardias", crc: "CRC/RS 105.496" },
    { name: "Marli Etgeton", crc: "CRC/RS 60.185" },
  ],
  firmCrc: null,
  address: {
    // PENDENTE: confirmar a grafia oficial ("Abott" ou "Abbott").
    street: "Rua Fernando Abott, 582",
    complement: "Sala 403",
    district: "Centro",
    city: "Estrela",
    state: "RS",
    zip: "95880-000",
  },
  whatsapp: { display: "(51) 98151-9363", number: "5551981519363" },
  landline: { display: "(51) 3712-2021", number: "+555137122021" },
  // PENDENTE: e-mail institucional.
  email: null,
  openingHours: [
    {
      label: "Segunda a quinta",
      days: ["Monday", "Tuesday", "Wednesday", "Thursday"],
      periods: [["07:45", "11:45"], ["13:00", "17:30"]],
    },
    {
      label: "Sexta",
      days: ["Friday"],
      periods: [["07:45", "11:45"], ["13:00", "17:00"]],
    },
  ],
  // Entrada fixa do Onvio. Não use o endereço da tela de login (auth.thomsonreuters.com):
  // ele contém um código temporário que expira.
  clientPortalUrl: "https://www.onvio.com.br",
  // PENDENTE: perfis oficiais.
  social: { instagram: null, linkedin: null, facebook: null },
  team: "3 sócios e 6 colaboradores nas áreas contábil, fiscal e de departamento pessoal.",
  stats: [
    { value: "Desde 1980", label: "com empresas da região" },
    { value: "+140", label: "clientes atendidos" },
    { value: "+560", label: "vidas em folha por mês" },
    { value: "+R$ 150 mi", label: "de faturamento anual apurado" },
  ],
};

/** "07:45" vira "7h45" e "13:00" vira "13h". */
const formatHour = (time: string) => {
  const [hour, minute] = time.split(":");
  return `${Number(hour)}h${minute === "00" ? "" : minute}`;
};

export const openingHours = site.openingHours.map(({ label, periods }) => ({
  label,
  periods: periods.map(([start, end]) => `${formatHour(start)} às ${formatHour(end)}`),
}));

export const fullAddress = `${site.address.street}, ${site.address.complement.toLowerCase()}, ${site.address.district}, ${site.address.city} - ${site.address.state}, CEP ${site.address.zip}`;

export const mapsUrl = `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(
  `${site.name}, ${site.address.street}, ${site.address.city} - ${site.address.state}, ${site.address.zip}`,
)}`;
