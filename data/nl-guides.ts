import type { Guide } from "./guides";

export const nlGuides: Guide[] = [
  {
    slug: "motoronderdelen-op-kenteken",
    title: "Motoronderdelen zoeken op kenteken",
    description: "Van kenteken naar een lijst met mogelijke onderdelen. Controleer de uitvoering, vergelijk artikelnummers en vraag de garage om de pasvorm te bevestigen.",
    updatedAt: "2026-12-30",
    sections: [
      {
        title: "Weet ik met mijn kenteken welk onderdeel past?",
        paragraphs: ["Met je kenteken vind je gegevens over je motor. Voor het juiste onderdeel kunnen ook het modeljaar en de uitvoering van belang zijn. Het jaar waarin de motor voor het eerst is toegelaten, hoeft niet het modeljaar te zijn."],
        checklist: ["Voer je Nederlandse kenteken in bij 2Shocks en controleer de gevonden motor.", "Vergelijk model, uitvoering en bouwjaar met de gegevens van je motor. Geef eventuele aanpassingen door aan de garage.", "Bekijk de beschikbare suggesties en bewaar de artikelnummers die je wilt laten controleren."],
      },
      {
        title: "Waarom zie ik twee verschillende filters?",
        paragraphs: ["Een catalogus kan meerdere uitvoeringen van hetzelfde model tonen. Kijk bij beide filters voor welke uitvoering ze bedoeld zijn. Ontbreekt die informatie? Laat de keuze dan open in je onderhoudsplan."],
        table: { caption: "Wat stuur je de garage bij twijfel?", headers: ["Gegeven", "Voorbeeld"], rows: [["Motor", "Merk, model, modeljaar en uitvoering zoals je die hebt gecontroleerd."], ["Onderdeel", "Ik zie twee oliefilters. Ik heb beide artikelnummers bijgevoegd."], ["Vraag", "Welk filter past op deze uitvoering en wat kost vervanging inclusief arbeid?"]] },
        links: [{ href: "/nl/gidsen/offerte-motoronderhoud", label: "Maak een aanvraag voor de garage" }],
      },
      {
        title: "Wat betekent de prijs in de app?",
        paragraphs: ["De beschikbare winkelprijzen geven een schatting van de kosten van onderdelen. Arbeidsloon en andere kosten komen daar nog bij. Laat de garage de pasvorm en het totaalbedrag bevestigen voordat je iets bestelt. Je koopt geen onderdelen in 2Shocks."],
      },
    ],
  },
  {
    slug: "digitaal-onderhoudsboekje-motor",
    title: "Een digitaal onderhoudsboekje voor je motor",
    description: "Houd zelf onderhoud en kilometerstanden bij. Download een leeg onderhoudsboekje en bekijk een voorbeeld van een beurt die je zelf hebt uitgevoerd.",
    download: { label: "Download het lege onderhoudsboekje (CSV)", url: "/onderhoudsboekje-motor.csv" },
    updatedAt: "2026-12-30",
    sections: [
      {
        title: "Wat schrijf ik na een onderhoudsbeurt op?",
        paragraphs: ["Noteer per klus de datum, kilometerstand, werkzaamheden en wie ze heeft uitgevoerd. Bewaar de factuur of aankoopbon apart en zet het nummer in je onderhoudsboekje. Gebruik voor elke motor een eigen bestand."],
        table: { caption: "Voorbeeld van een zelf uitgevoerde oliewissel", headers: ["Veld", "Wat je invult"], rows: [["Datum en stand", "14 juni 2026, 18.420 km"], ["Werk", "Olie en oliefilter vervangen"], ["Uitgevoerd door", "Zelf"], ["Bewijs", "Aankoopbon 142 voor olie en filter"], ["Open vraag", "Bij de volgende beurt de garage vragen naar de onderhoudsplanning."]] },
      },
      {
        title: "Kan ik de onderhoudshistorie opvragen met een kenteken?",
        paragraphs: ["Een kenteken geeft je geen toegang tot de privénotities van de vorige eigenaar. Vraag bij aankoop om het onderhoudsboekje en de facturen. Noteer welke informatie van de verkoper komt en laat een onbekende kilometerstand open."],
      },
      {
        title: "Wanneer kies ik voor een app?",
        paragraphs: ["Een spreadsheet is handig als je eigen kolommen wilt toevoegen. Wil je vanuit je onderhoudshistorie een volgende beurt voorbereiden? In 2Shocks kun je één actieve motor zonder te betalen bijhouden, werk plannen en een garageformulier maken. Voor de app heb je een account en internet nodig."],
        links: [{ href: "/nl/gidsen/offerte-motoronderhoud", label: "Gebruik je aantekeningen voor een offerteaanvraag" }],
      },
    ],
  },
  {
    slug: "offerte-motoronderhoud",
    title: "Een offerte aanvragen voor motoronderhoud",
    description: "Maak een bericht voor je motorzaak met de kilometerstand, het gewenste werk en je vragen over onderdelen. Download het concept en verstuur het zelf.",
    updatedAt: "2026-12-30",
    enquiry: true,
    sections: [
      {
        title: "Hoe vraag ik een prijs voor een onderhoudsbeurt?",
        paragraphs: ["Vermeld het model, het bouwjaar en de kilometerstand. Beschrijf wat je wilt laten doen en wat je alleen wilt laten nakijken. Een voorbeeld voor de werkplaats is “Graag de olie en het filter vervangen. Ik hoor ook een geluid bij een koude start. Wat kost het om dat te onderzoeken?”"],
      },
      {
        title: "Hoe vergelijk ik de offertes?",
        paragraphs: ["Stel dat de ene garage €110 rekent voor olie en arbeid en de andere €125 voor olie, filter en arbeid. Dit zijn fictieve bedragen. Vraag eerst of het filter bij de eerste prijs hoort. Controleer ook of beide bedragen inclusief btw zijn."],
        checklist: ["Welke onderdelen levert de garage zelf?", "Zijn onderzoek en afvoer van oude materialen inbegrepen?", "Belt de garage voordat ze extra werk uitvoert?"],
        links: [{ href: "/nl/gidsen/motoronderdelen-op-kenteken", label: "Controleer je lijst met onderdelen" }],
      },
      {
        title: "Is mijn afspraak nu gemaakt?",
        paragraphs: ["Nee. Kopieer het concept naar je e-mailapp en controleer het adres voordat je het bericht verstuurt. De garage bevestigt zelf het werk, de prijs en de datum. In de 2Shocks-app kun je een garageformulier bij je motor bewaren en een garage in de buurt zoeken."],
      },
    ],
  },
];
