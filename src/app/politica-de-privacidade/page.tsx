import { fullAddress, site } from "@/config/site";
import { pageMetadata } from "@/lib/metadata";
import { PageHeader } from "@/components/ui/Section";

export const metadata = pageMetadata(
  "Política de Privacidade",
  "Como a Personal Contabilidade trata dados pessoais no site, conforme a LGPD.",
  "/politica-de-privacidade",
);

const contact = site.email
  ? `pelo e-mail ${site.email} ou pelo telefone ${site.landline.display}`
  : `pelo telefone ${site.landline.display} ou pelo WhatsApp ${site.whatsapp.display}`;

const sections: { title: string; paragraphs: string[] }[] = [
  {
    title: "Quem é responsável pelos dados",
    paragraphs: [`${site.name}, CNPJ ${site.cnpj}, com sede na ${fullAddress}, é a controladora dos dados tratados neste site.`],
  },
  {
    title: "Formulário de contato",
    paragraphs: [
      "O formulário pede nome, empresa, telefone e assunto. Esses dados não são gravados no site: eles preenchem uma mensagem no WhatsApp, que só é enviada se você confirmar.",
      "Depois do envio, usamos as informações para responder ao seu pedido e, se for o caso, preparar uma proposta. A base legal é a realização de procedimentos preliminares a um contrato, a pedido do titular.",
    ],
  },
  {
    title: "WhatsApp e outros serviços",
    paragraphs: [
      "As conversas ocorrem no WhatsApp, serviço da Meta, sujeito às políticas da própria empresa. Links para mapas, redes sociais e portal do cliente também levam a serviços de terceiros, com regras próprias.",
    ],
  },
  {
    title: "Cookies e registros de acesso",
    paragraphs: [
      "Este site não usa cookies de publicidade nem ferramentas de análise de audiência. O provedor de hospedagem pode registrar dados técnicos, como endereço IP, data e hora do acesso, para segurança e funcionamento.",
    ],
  },
  {
    title: "Por quanto tempo guardamos",
    paragraphs: [
      "Mantemos os contatos pelo tempo necessário para o atendimento. Se você se tornar cliente, os dados seguem os prazos exigidos pela legislação contábil, fiscal e trabalhista.",
    ],
  },
  {
    title: "Seus direitos",
    paragraphs: [
      `Você pode pedir confirmação do tratamento, acesso, correção, eliminação e outras medidas previstas na Lei Geral de Proteção de Dados (Lei 13.709/2018). Faça o pedido ${contact}.`,
      "Você também pode apresentar reclamação à Autoridade Nacional de Proteção de Dados (ANPD).",
    ],
  },
];

export default function PrivacyPage() {
  return (
    <>
      <PageHeader title="Política de Privacidade" intro="Como tratamos dados pessoais neste site, de acordo com a LGPD." />
      <div className="mx-auto max-w-3xl px-5 py-12 text-lg sm:px-8">
        {sections.map((section) => (
          <section key={section.title} className="mb-10">
            <h2 className="text-2xl font-bold text-brand">{section.title}</h2>
            {section.paragraphs.map((paragraph) => (
              <p key={paragraph} className="mt-3 text-muted">{paragraph}</p>
            ))}
          </section>
        ))}
        <p className="text-sm text-muted">Última atualização: 29 de dezembro de 2026.</p>
      </div>
    </>
  );
}
