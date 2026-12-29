const items = [
  { title: "Contato direto com os sócios", text: "Você fala com quem conhece a sua empresa e responde pelo trabalho." },
  { title: "Prazos acompanhados", text: "Avisos de vencimento de impostos e declarações, para evitar multas e juros." },
  { title: "Processos digitais", text: "Guias e documentos disponíveis em um portal protegido." },
  { title: "Três áreas integradas", text: "Contábil, Fiscal e Pessoal trabalham com as mesmas informações." },
];

export function Differentials() {
  return (
    <dl className="grid gap-x-10 sm:grid-cols-2">
      {items.map((item) => (
        <div key={item.title} className="border-t border-line py-6">
          <dt className="font-display text-lg font-bold text-brand">{item.title}</dt>
          <dd className="mt-1.5 text-muted">{item.text}</dd>
        </div>
      ))}
    </dl>
  );
}
