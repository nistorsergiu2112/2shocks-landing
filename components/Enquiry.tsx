"use client";
import { useInteractive } from "@/lib/useInteractive";
import { useState } from "react";
import s from "./Enquiry.module.css";

const copy = {
  en: {
    title: "Draft your garage enquiry", note: "Use the model and year only. Leave out personal details, registration and VIN. This page sends nothing.",
    fields: ["Bike and year", "Odometer with unit", "Work to quote for", "Parts or questions (optional)"],
    examples: ["Honda CB500F, 2021", "12,400 miles", "Oil and filter change", "Can you confirm the correct filter?"],
    start: "Hello, could you quote for the work below?", labels: ["Bike", "Odometer", "Requested work", "Questions"],
    end: "Please separate parts, labour and any other charges, confirm whether VAT is included and let me know your next available date. Please check with me before doing any additional work. Thank you.",
    preview: "Your message", save: "Download draft", print: "Print", reset: "Clear", fill: "Fill in the first three fields to download or print.", example: "Use example",
  },
  nl: {
    title: "Maak je aanvraag", note: "Vul alleen de motorgegevens in. Laat je persoonsgegevens, kenteken en chassisnummer weg. Deze pagina verstuurt niets.",
    fields: ["Motor en bouwjaar", "Kilometerstand met eenheid", "Gewenst werk", "Onderdelen of vragen (optioneel)"],
    examples: ["Honda CB500F, 2021", "19.850 km", "Olie en oliefilter vervangen", "Kunnen jullie controleren welk filter past?"],
    start: "Goedendag, kunnen jullie een offerte maken voor het volgende werk?", labels: ["Motor", "Kilometerstand", "Gewenst werk", "Vragen"],
    end: "Willen jullie onderdelen, arbeidsloon en overige kosten apart vermelden en aangeven of de btw is inbegrepen? Wanneer hebben jullie plek? Graag eerst overleggen bij extra werk. Alvast bedankt.",
    preview: "Je bericht", save: "Concept downloaden", print: "Afdrukken", reset: "Wissen", fill: "Vul de eerste drie velden in om te downloaden of af te drukken.", example: "Voorbeeld invullen",
  },
};

export function Enquiry({ nl }: { nl: boolean }) {
  const t = nl ? copy.nl : copy.en;
  const interactive = useInteractive();
  const [values, setValues] = useState(["", "", "", ""]);
  const ready = values.slice(0, 3).every(value => value.trim());
  const message = [t.start, "", ...values.map((v, i) => v.trim() ? t.labels[i] + ": " + v.trim() : "").filter(Boolean), "", t.end].join("\n");
  function download() {
    const a = document.createElement("a");
    a.href = URL.createObjectURL(new Blob([message], { type: "text/plain;charset=utf-8" }));
    a.download = nl ? "2shocks-aanvraag.txt" : "2shocks-enquiry.txt";
    a.click();
    setTimeout(() => URL.revokeObjectURL(a.href), 30000);
  }
  return <section className={s.sheet} id="draft">
    <div className={s.entry}>
      <h2>{t.title}</h2><p>{t.note}</p>
      <button type="button" className={s.example} disabled={!interactive || values.some(Boolean)} onClick={() => setValues(t.examples)}>{t.example}</button>
      <div className={s.fields}>{t.fields.map((label, i) => {
        const props = { disabled: !interactive, value: values[i], placeholder: t.examples[i], autoComplete: "off", maxLength: i < 2 ? 80 : 700,
          onChange: (event: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => setValues(values.map((v, j) => i === j ? event.target.value : v)) };
        return <label key={label}>{label}{i < 2 ? <input {...props} /> : <textarea {...props} rows={3} />}</label>;
      })}</div>
    </div>
    <div className={s.preview}><h2>{t.preview}</h2><div className={s.message} data-preview="">{message}</div>
      <div className={s.actions}>
        <button type="button" disabled={!ready} onClick={download}>{t.save}</button>
        <button type="button" disabled={!ready} onClick={() => window.print()}>{t.print}</button>
        <button type="button" disabled={!values.some(Boolean)} onClick={() => setValues(["", "", "", ""])}>{t.reset}</button>
      </div>
      {!ready && <small>{t.fill}</small>}
    </div>
  </section>;
}
