"use client";

import { FormEvent, useState } from "react";
import { site } from "@/lib/site";

function mailtoHref(data: FormData) {
  const subject = String(data.get("subject") || "Вопрос с сайта");
  const body = [
    `Имя: ${data.get("name") || ""}`,
    `Email: ${data.get("email") || ""}`,
    "",
    String(data.get("message") || ""),
  ].join("\n");
  return `mailto:${site.email}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;
}

export function ContactForm() {
  const [status, setStatus] = useState<"idle" | "ok">("idle");
  const [mailHref, setMailHref] = useState(`mailto:${site.email}`);

  function onSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const form = event.currentTarget;
    const data = new FormData(form);
    if (String(data.get("company") || "").trim()) {
      form.reset();
      setStatus("ok");
      return;
    }
    const href = mailtoHref(data);
    setMailHref(href);
    form.reset();
    setStatus("ok");
    window.location.href = href;
  }

  return (
    <form className="form" onSubmit={onSubmit}>
      <label className="hp">
        Компания
        <input name="company" tabIndex={-1} autoComplete="off" />
      </label>
      <input name="name" placeholder="Имя *" required maxLength={100} autoComplete="name" />
      <input name="email" type="email" placeholder="Email *" required maxLength={250} autoComplete="email" />
      <input name="subject" placeholder="Тема" maxLength={200} />
      <textarea name="message" placeholder="Сообщение" maxLength={4000} />
      <button type="submit">Отправить</button>
      {status === "ok" ? (
        <p className="form-status">
          Спасибо! Открываем письмо на {site.email}. Если почтовая программа не открылась,{" "}
          <a href={mailHref}>отправьте письмо на {site.email}</a>.
        </p>
      ) : null}
    </form>
  );
}
