"use client";

import { useState, type FormEvent } from "react";
import { services } from "@/content/services";
import { whatsappUrl } from "@/lib/whatsapp";

type Field = "nome" | "empresa" | "telefone" | "assunto";

const labels: Record<Field, string> = {
  nome: "Seu nome",
  empresa: "Empresa",
  telefone: "Telefone com DDD",
  assunto: "Assunto",
};

const control =
  "mt-1.5 block min-h-12 w-full rounded-md border border-logo-gray bg-white px-3.5 text-base text-ink aria-invalid:border-danger";

function validate(values: Record<Field, string>) {
  const errors: Partial<Record<Field, string>> = {};
  if (values.nome.length < 2) errors.nome = "Informe o seu nome.";
  if (values.empresa.length < 2) errors.empresa = "Informe o nome da empresa ou do negócio.";
  const digits = values.telefone.replace(/\D/g, "").replace(/^55(?=\d{10,11}$)/, "");
  if (!/^[1-9]\d(9\d{8}|[2-5]\d{7})$/.test(digits)) errors.telefone = "Informe um telefone válido, com DDD.";
  if (!values.assunto) errors.assunto = "Escolha um assunto.";
  return errors;
}

export function ContactForm() {
  const [errors, setErrors] = useState<Partial<Record<Field, string>>>({});
  const [sentUrl, setSentUrl] = useState<string | null>(null);

  function onSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const form = event.currentTarget;
    const data = new FormData(form);
    const value = (name: Field) => String(data.get(name) ?? "").trim();
    const values = {
      nome: value("nome"),
      empresa: value("empresa"),
      telefone: value("telefone"),
      assunto: value("assunto"),
    };
    const found = validate(values);
    setErrors(found);
    const first = (Object.keys(labels) as Field[]).find((name) => found[name]);
    if (first) {
      setSentUrl(null);
      const field = form.elements.namedItem(first) as HTMLElement;
      // Centraliza o campo para não ficar atrás do header fixo.
      field.focus({ preventScroll: true });
      field.scrollIntoView({ block: "center" });
      return;
    }
    const url = whatsappUrl(
      `Olá! Vim pelo site.\nNome: ${values.nome}\nEmpresa: ${values.empresa}\nTelefone: ${values.telefone}\nAssunto: ${values.assunto}`,
    );
    setSentUrl(url);
    window.open(url, "_blank", "noopener,noreferrer");
  }

  const props = (name: Field) => ({
    id: name,
    name,
    required: true,
    "aria-invalid": errors[name] ? true : undefined,
    "aria-describedby": errors[name] ? `${name}-erro` : undefined,
    className: control,
  });
  const error = (name: Field) =>
    errors[name] && (
      <p id={`${name}-erro`} className="mt-1.5 text-sm font-medium text-danger">
        {errors[name]}
      </p>
    );

  return (
    <form noValidate onSubmit={onSubmit} className="rounded-md border border-line bg-white p-6 sm:p-8">
      <h2 className="text-2xl font-bold text-brand">Envie os dados pelo WhatsApp</h2>
      <p className="mt-2 text-muted">Preencha os campos e abriremos uma conversa com a mensagem pronta.</p>
      <div className="mt-6 grid gap-5 sm:grid-cols-2">
        <div>
          <label htmlFor="nome" className="font-medium">{labels.nome}</label>
          <input {...props("nome")} autoComplete="name" />
          {error("nome")}
        </div>
        <div>
          <label htmlFor="empresa" className="font-medium">{labels.empresa}</label>
          <input {...props("empresa")} autoComplete="organization" />
          {error("empresa")}
        </div>
        <div>
          <label htmlFor="telefone" className="font-medium">{labels.telefone}</label>
          <input {...props("telefone")} type="tel" inputMode="tel" autoComplete="tel-national" />
          {error("telefone")}
        </div>
        <div>
          <label htmlFor="assunto" className="font-medium">{labels.assunto}</label>
          <select {...props("assunto")} defaultValue="">
            <option value="" disabled>Selecione</option>
            {services.map((service) => (
              <option key={service.slug}>{service.title}</option>
            ))}
            <option>Reforma Tributária</option>
            <option>Outro assunto</option>
          </select>
          {error("assunto")}
        </div>
      </div>
      <button
        type="submit"
        className="mt-6 min-h-12 w-full rounded-md bg-brand px-5 font-semibold text-white transition-colors hover:bg-accent-strong sm:w-auto"
      >
        Continuar no WhatsApp
      </button>
      <p className="mt-4 text-sm text-muted">
        O site não armazena estes dados. Eles seguem apenas na mensagem que você enviar.
      </p>
      <div role="status">
        {sentUrl && (
          <p className="mt-4 rounded-md bg-surface p-4">
            Mensagem pronta. Se o WhatsApp não abriu,{" "}
            <a href={sentUrl} target="_blank" rel="noopener noreferrer" className="font-semibold text-accent-strong underline">
              abra a conversa por este link
            </a>
            .
          </p>
        )}
      </div>
    </form>
  );
}
