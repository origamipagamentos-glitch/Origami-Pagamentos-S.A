"use client";

import { useRef, useState, type FocusEvent, type FormEvent } from "react";
import { contact, site } from "@/lib/content";
import { Footer } from "./Footer";
import { Halftone } from "./Halftone";
import { ScrambleText } from "./Scramble";
import { BtnArrow, Icon } from "./Sprite";

type Field = "nome" | "organizacao" | "email" | "telefone" | "assunto" | "mensagem";
const FIELDS: Field[] = ["nome", "organizacao", "email", "telefone", "assunto", "mensagem"];
const MESSAGES: Record<Field, string> = {
  nome: "Indique o seu nome.",
  organizacao: "Indique o nome da sua organização.",
  email: "Indique um e-mail válido.",
  telefone: "Indique um número de telefone válido.",
  assunto: "Escolha o assunto do pedido.",
  mensagem: "Escreva uma breve mensagem.",
};

function validate(name: Field, raw: string): string {
  const v = raw.trim();
  if (!v) return MESSAGES[name];
  if (name === "email" && !/^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(v)) return MESSAGES.email;
  if (name === "telefone" && v.replace(/\D/g, "").length < 9) return MESSAGES.telefone;
  return "";
}

type Status = "idle" | "sending" | "done";

export function Contact() {
  const form = useRef<HTMLFormElement>(null);
  const doneRef = useRef<HTMLDivElement>(null);
  const [errors, setErrors] = useState<Partial<Record<Field, string>>>({});
  const [status, setStatus] = useState<Status>("idle");
  const [formError, setFormError] = useState("");
  const [result, setResult] = useState({ title: "", text: "" });

  const onBlur = (e: FocusEvent<HTMLInputElement | HTMLSelectElement | HTMLTextAreaElement>) => {
    const name = e.target.name as Field;
    if (e.target.value.trim()) setErrors((er) => ({ ...er, [name]: validate(name, e.target.value) }));
  };
  const onEdit = (e: { target: { name: string; value: string } }) => {
    const name = e.target.name as Field;
    if (errors[name]) setErrors((er) => ({ ...er, [name]: validate(name, e.target.value) }));
  };

  const onSubmit = async (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    setFormError("");
    const el = e.currentTarget;
    const data = new FormData(el);
    if (data.get("bot-field")) return;

    const next: Partial<Record<Field, string>> = {};
    for (const f of FIELDS) next[f] = validate(f, String(data.get(f) ?? ""));
    setErrors(next);
    const firstInvalid = FIELDS.find((f) => next[f]);
    if (firstInvalid) {
      (el.elements.namedItem(firstInvalid) as HTMLElement | null)?.focus();
      return;
    }

    const name = String(data.get("nome")).trim().split(/\s+/)[0];
    setStatus("sending");

    // Em produção (Netlify) o pedido é enviado para o Netlify Forms.
    // Em local ou na pré-visualização, não há para onde enviar: mostramos isso ao utilizador.
    const local = ["localhost", "127.0.0.1", ""].includes(window.location.hostname) || /claude/i.test(window.location.hostname);
    let state: "sent" | "preview" | "error" = "preview";
    if (!local) {
      try {
        const res = await fetch("/", {
          method: "POST",
          headers: { "Content-Type": "application/x-www-form-urlencoded" },
          body: new URLSearchParams(data as unknown as Record<string, string>).toString(),
        });
        state = res.ok ? "sent" : "error";
      } catch {
        state = "error";
      }
    }

    if (state === "error") {
      setStatus("idle");
      setFormError("Não foi possível enviar o pedido. Tente novamente dentro de instantes.");
      return;
    }
    setResult({
      title: `Obrigado, ${name}.`,
      text:
        state === "sent"
          ? contact.confirmation
          : "Ambiente local: o pedido não foi enviado. Com o site publicado no Netlify, este formulário entrega os pedidos à equipa Origami.",
    });
    setStatus("done");
    window.setTimeout(() => doneRef.current?.focus(), 0);
  };

  const reset = () => {
    form.current?.reset();
    setErrors({});
    setStatus("idle");
    window.setTimeout(() => document.getElementById("f-nome")?.focus(), 0);
  };

  const fieldProps = (name: Field, id: string) => ({
    id,
    name,
    onBlur,
    onChange: onEdit,
    "aria-invalid": errors[name] ? true : undefined,
    "aria-describedby": `${id}-e`,
  });
  const err = (name: Field, id: string) => (
    <span className="err" id={`${id}-e`}>
      {errors[name] ?? ""}
    </span>
  );

  return (
    <section className="contact" id="contacto">
      <div className="wrap cg">
        <div>
          <p className="lbl">
            <ScrambleText text={contact.label} />
          </p>
          <h2>
            {contact.title[0]} <span className="m">{contact.title[1]}</span>
          </h2>
          <p className="cx">{contact.text}</p>
          <p className="loc">
            <b>
              <Icon name="pin" />
            </b>
            {site.location}
          </p>
        </div>

        <div className="fp">
          <div className="fpb" aria-hidden="true">
            <i />
            <i />
            <i />
            <span>Pedido de contacto</span>
          </div>
          <div className="fpi">
            <form
              ref={form}
              name="contacto"
              method="POST"
              data-netlify="true"
              netlify-honeypot="bot-field"
              noValidate
              onSubmit={onSubmit}
              hidden={status === "done"}
            >
              <input type="hidden" name="form-name" value="contacto" />
              <p hidden>
                <label>
                  Não preencher <input name="bot-field" tabIndex={-1} autoComplete="off" />
                </label>
              </p>
              <div className="fg">
                <div className="f">
                  <label htmlFor="f-nome">Nome</label>
                  <input type="text" autoComplete="name" placeholder="O seu nome" {...fieldProps("nome", "f-nome")} />
                  {err("nome", "f-nome")}
                </div>
                <div className="f">
                  <label htmlFor="f-org">Organização</label>
                  <input type="text" autoComplete="organization" placeholder="Nome da organização" {...fieldProps("organizacao", "f-org")} />
                  {err("organizacao", "f-org")}
                </div>
                <div className="f">
                  <label htmlFor="f-email">E-mail</label>
                  <input type="email" inputMode="email" autoComplete="email" placeholder="nome@organizacao.ao" {...fieldProps("email", "f-email")} />
                  {err("email", "f-email")}
                </div>
                <div className="f">
                  <label htmlFor="f-tel">Telefone</label>
                  <input type="tel" inputMode="tel" autoComplete="tel" placeholder="+244 900 000 000" {...fieldProps("telefone", "f-tel")} />
                  {err("telefone", "f-tel")}
                </div>
                <div className="f full">
                  <label htmlFor="f-assunto">Assunto</label>
                  <div className="sel">
                    <select defaultValue="" {...fieldProps("assunto", "f-assunto")}>
                      <option value="">Escolha um assunto</option>
                      {contact.subjects.map((s) => (
                        <option key={s}>{s}</option>
                      ))}
                    </select>
                    <svg className="ic" viewBox="0 0 24 24" aria-hidden="true">
                      <path d="M6 9l6 6 6-6" />
                    </svg>
                  </div>
                  {err("assunto", "f-assunto")}
                </div>
                <div className="f full">
                  <label htmlFor="f-msg">Mensagem</label>
                  <textarea rows={4} placeholder={contact.messagePlaceholder} {...fieldProps("mensagem", "f-msg")} />
                  {err("mensagem", "f-msg")}
                </div>
                <p className="ferr" role="alert">
                  {formError}
                </p>
                <div className="fend">
                  <small>Todos os campos são obrigatórios.</small>
                  <button className="btn o" type="submit" disabled={status === "sending"}>
                    <span>{status === "sending" ? "A enviar…" : contact.submit}</span>
                    <BtnArrow />
                  </button>
                </div>
              </div>
            </form>

            <div className="done" ref={doneRef} tabIndex={-1} hidden={status !== "done"} aria-live="polite">
              <span className="ck">
                <Icon name="chk" />
              </span>
              <h3>{result.title}</h3>
              <p>{result.text}</p>
              <button className="btn dk" type="button" onClick={reset}>
                Enviar novo pedido
                <BtnArrow />
              </button>
            </div>
          </div>
        </div>
      </div>

      <div className="land" aria-hidden="true">
        <Halftone field="land" gap={9} k={0.84} interactive />
      </div>
      <Footer />
    </section>
  );
}
