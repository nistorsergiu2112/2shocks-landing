"use client";
import { useState } from "react";
import { useInteractive } from "@/lib/useInteractive";
import s from "./Enquiry.module.css";

const example = ["2.4", "1", "12.00", "9.00"];
const labels = ["Oil required (litres)", "Bottle size (litres)", "Price per bottle (£)", "Filter price (£, optional)"];

function parseUnits(input: string, precision: number) {
  const clean = input.trim().replace(",", ".");
  if (!/^\d{1,5}(\.\d+)?$/.test(clean)) return null;
  const [whole, fraction = ""] = clean.split(".");
  if (fraction.length > precision) return null;
  return Number(whole + fraction.padEnd(precision, "0"));
}

function estimate(values: string[]) {
  // Whole millilitres avoid accidentally rounding exact multiples up one pack.
  const [oil, size, price, filter] = values.map((value, i) => parseUnits(value, i < 2 ? 3 : 2));
  if (!oil || !size) return "Enter positive volumes in litres, with up to three decimal places.";
  if (price === null || (values[3].trim() && filter === null)) return "Enter the bottle price and any known filter price in pounds, with up to two decimal places.";
  const packs = Math.ceil(oil / size);
  const total = packs * price + (filter ?? 0);
  const amount = (total / 100).toLocaleString("en-GB", { style: "currency", currency: "GBP" });
  return packs + (packs === 1 ? " bottle" : " bottles") + (filter === null ? " · Oil only, filter unpriced" : " + 1 filter") + " · " + amount;
}

export function PartsEstimate() {
  const interactive = useInteractive();
  const [values, setValues] = useState(example);
  return <section className={s.calculator}>
    <h2>Oil and filter cost calculator</h2>
    <p>Replace these example figures with the quantity confirmed for your bike and your supplier’s prices. Use one bottle size at a time. Leave the filter price blank if it is unknown.</p>
    <div className={s.fields}>{labels.map((label, index) =>
      <label key={label}>{label}<input disabled={!interactive} inputMode="decimal" maxLength={9} value={values[index]} onChange={event => setValues(values.map((v, i) => i === index ? event.target.value : v))} /></label>
    )}</div>
    <output className={s.total}>{estimate(values)}</output>
    <p>Estimated retail parts cost. Labour, delivery and other charges excluded. Check VAT, supplier, price date and fitment before buying.</p>
    <button type="button" disabled={!interactive} onClick={() => setValues(example)}>Restore example</button>
  </section>;
}
