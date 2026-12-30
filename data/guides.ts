import { riderPlans } from "./site";

export type GuideSection = {
  title: string;
  paragraphs: string[];
  checklist?: string[];
  table?: { caption: string; headers: string[]; rows: string[][] };
  links?: { label: string; href: string }[];
};

export type Guide = {
  enquiry?: boolean;
  slug: string;
  title: string;
  description: string;
  updatedAt: string;
  sections: GuideSection[];
  download?: { label: string; url: string };
  source?: { label: string; url: string };
};

export const guides: Guide[] = [
  {
    slug: "motorcycle-mot-history",
    updatedAt: "2026-12-30",
    title: "How to check a motorcycle’s MOT test history",
    description: "Check a motorbike’s MOT test history on GOV.UK using its registration number. See recorded mileage, results and advisories, then compare them with invoices.",
    sections: [
      { title: "Start with the official MOT test record", paragraphs: ["If you want to check a motorcycle before buying it, or revisit the history of a bike you already own, start with its registration number. The GOV.UK MOT test history service shows recorded test results and mileage, along with the next MOT test due date where available.", "For motorcycles tested in England, Scotland or Wales, the service covers tests from 2005. Northern Ireland records are available from 2017. Older tests and work carried out between tests may not appear, so a short online record does not tell the whole story."] },
      { title: "Read the history as a timeline", paragraphs: ["Begin with the latest test, then work back through the earlier entries. Note the date, recorded mileage and result for each test. Read the recorded defects and advisories rather than looking only at whether the motorcycle passed.", "Make a separate list of questions. Does an advisory appear again later? Is there an invoice showing what was done after a failed test? If mileage entries look unusual, ask for supporting records instead of assuming you know the cause. An MOT test entry alone does not explain every gap or change."] },
      { title: "MOT test history is not service history", paragraphs: ["The MOT test record describes tests. A maintenance record describes work: oil changes, replacement parts, inspections and workshop visits. A motorcycle can have MOT test records without a complete record of servicing, and maintenance can take place without generating a new MOT test entry.", "Compare the official record with receipts, service-book entries and the owner’s notes. Keep the source of each item clear. A note saying work was planned is different from a receipt or an entry confirming it was completed."] },
      {
        title: "MOT test history and service history compared",
        paragraphs: ["Use the two records together. Neither fills gaps in the other automatically, and a planned job is not evidence that work was completed."],
        table: {
          caption: "What each motorcycle record can tell you",
          headers: ["Record", "What it records", "What it does not establish"],
          rows: [
            ["Official MOT test history", "Recorded test results, test mileage and available defects or advisories.", "A complete maintenance record or the bike’s condition today."],
            ["Service history", "Recorded servicing and repairs, with dates, mileage and supporting paperwork where available.", "That every entry is independently verified or every job has been recorded."],
            ["Service plan", "Work and questions you want to discuss with a garage.", "Completed maintenance, an agreed price or a confirmed booking."],
          ],
        },
        links: [{ label: "Take the used bike paperwork checklist to a viewing", href: "/guides/used-motorcycle-service-records" }, { label: "Keep a motorcycle service history alongside the MOT test record", href: "/guides/motorcycle-service-history" }],
      },
      {
        title: "Questions to take to the garage",
        paragraphs: ["Keep the wording of each advisory with its date and mileage. Ask what the garage can establish from the record and what needs a current inspection."],
        checklist: [
          "Which advisory or defect am I asking about, and when was it recorded?",
          "Is there an invoice or service entry showing what happened afterwards?",
          "Are any dates or mileage readings unclear, and what evidence could help explain them?",
          "What should the garage assess now before recommending work?",
          "Which work and charges will need my approval before the garage proceeds?",
        ],
        links: [{ label: "Turn these questions into a motorcycle service plan", href: "/guides/motorcycle-service-plan" }],
      },
      { title: "Turn questions into a service conversation", paragraphs: ["Before speaking to a garage, write down the entries you want to discuss, any work you can document and anything you are unsure about. Share the dates and mileage with the garage so the discussion is specific to your motorcycle. An online history is not a substitute for assessing the bike’s current condition.", "Use 2Shocks on Android or iPhone to keep available MOT test history, your maintenance entries and saved service plans in one motorcycle record. The app labels official information separately from rider-added records. Coverage varies by motorcycle. This website does not perform registration lookups; use the official service linked above to check a record today."] },
    ],
    source: { label: "Check MOT test history on GOV.UK", url: "https://www.gov.uk/check-mot-history" },
  },
  {
    slug: "motorcycle-service-history",
    download: { label: "Download the blank motorcycle service log (CSV)", url: "/motorcycle-service-log.csv" },
    updatedAt: "2026-12-30",
    title: "How to keep a motorcycle service history",
    description: "Download a motorcycle service history template for Excel or Google Sheets. See how to record mileage, completed work and invoices with a worked example.",
    sections: [
      {
        title: "Can I check a bike’s service history by registration?",
        paragraphs: ["A UK registration number lets you check MOT test results on GOV.UK. It won’t give you a complete record of servicing. Ask the seller for the service book and dated workshop invoices, then compare the mileage on each invoice with the nearest test entries."],
        links: [{ label: "Compare MOT test records with workshop invoices", href: "/guides/motorcycle-mot-history" }],
      },
      { title: "Give each motorcycle its own record", paragraphs: ["A useful service history lets you return to a simple question: what happened to this bike, and when? Start with the registration and the model details you have confirmed. If you keep more than one motorcycle, maintain separate records so parts, dates and notes stay with the right bike.", "Gather the material you already have: service-book entries, workshop invoices, parts receipts and your own notes. Do not fill gaps with guesses. If you know a job happened but cannot confirm its date or mileage, say that in the record."] },
      { title: "What to record after completed work", paragraphs: ["For each entry, write down the completion date, odometer reading and unit, work performed and who carried it out. Add the part reference or specification shown on the paperwork when relevant. Keep the invoice or receipt somewhere you can retrieve it and record its reference.", "Be precise about what the evidence shows. A receipt for a part demonstrates a purchase; it does not by itself confirm installation. Distinguish work completed by a garage, work you completed yourself and information supplied by a previous owner."] },
      {
        title: "Blank motorcycle maintenance log",
        paragraphs: ["Copy this table into a notebook or spreadsheet, or print the page using your browser. Keep one log per motorcycle. Record the odometer unit and describe only work you know was completed. Keep invoices separately and use their references to find them again."],
        table: {
          caption: "Blank service log · one row per completed job",
          headers: ["Date", "Odometer & unit", "Completed work", "Who did it", "Evidence reference", "Follow-up question"],
          rows: Array.from({ length: 4 }, () => ["", "", "", "", "", ""]),
        },
      },
      {
        title: "Completed work, evidence and future tasks",
        paragraphs: ["This is an illustrative example, not a record from a real rider. A follow-up question stays open until you have an answer; do not mark it as completed maintenance."],
        table: {
          caption: "Worked example: what belongs in each part of the record",
          headers: ["Part of the record", "Example", "How to use it"],
          rows: [
            ["Completed work", "8 September 2026 · 18,420 miles · oil and filter change completed by the workshop.", "Record the date, odometer reading, work and who carried it out."],
            ["Supporting evidence", "Invoice SERVICE-014; oil and filter details retained on the invoice.", "Keep the original paperwork. A parts receipt alone does not establish installation."],
            ["Future task", "Ask the workshop about the chain adjustment noted during the visit.", "Keep this in a service plan until the work or assessment is confirmed."],
          ],
        },
        links: [{ label: "Prepare a motorcycle service plan for work still to discuss", href: "/guides/motorcycle-service-plan" }],
      },
      { title: "Keep future work in a separate plan", paragraphs: ["A list of work you are considering should remain separate from completed maintenance. Note symptoms or questions in your own words, add relevant previous work and bring the plan to your garage. Once work is completed, record what actually happened instead of simply copying the original plan.", "Use the manufacturer’s information for your exact motorcycle and the advice of a qualified workshop when deciding what is due. Service intervals, specifications and procedures vary by model and use. A general record-keeping guide cannot set the maintenance schedule for your bike."] },
      { title: "Where 2Shocks fits", paragraphs: ["2Shocks is available in the UK and the Netherlands on Google Play and the App Store. It keeps your maintenance entries, available MOT test information and saved service plans together. The standard version includes service-history records, service plans and garage sheets for one active motorcycle. You can remove it and save another bike without upgrading. Automatic bike alerts are included in the standard version. Plus adds up to 20 active motorcycles, custom reminders and no adverts.", "Garage booking and parts purchasing are not included in the first release. With the standard version, prepare and save a garage sheet with requested work, notes and suggested parts, choose a garage through Google Maps and open its listing to find its email address. Review and send the prepared enquiry in your email app. The garage confirms availability, work, parts and price directly; nothing is sent automatically and an enquiry is not a confirmed booking. Suggested parts need exact fitment confirmation. A notebook or spreadsheet using the fields above is also a useful place to start."] },
    ],
  },
  {
    slug: "motorcycle-service-plan",
    updatedAt: "2026-12-30",
    title: "How to prepare a motorcycle service plan",
    description: "Organise work, symptoms, previous maintenance and parts questions before contacting a garage. Includes an illustrative motorcycle garage sheet.",
    sections: [
      {
        title: "Write down what you want to discuss",
        paragraphs: ["A motorcycle service plan is a list of intended work and questions, kept separate from your completed service history. Start with your confirmed bike details, current mileage and what you want the garage to assess. You do not need to diagnose a fault or choose all the parts before making an enquiry.", "Here, a service plan means preparing a visit. It is not a prepaid servicing contract, a manufacturer’s maintenance schedule, a quote or a booking. Use the manufacturer’s information for your exact motorcycle and agree the work with the garage."],
      },
      {
        title: "Gather your motorcycle details and previous work",
        paragraphs: ["Note the registration, confirmed make, model, variant and model year where known. Registration year is not always the model year. Add the odometer reading and whether it is in miles or kilometres. Mention modifications that may affect the work or part choice.", "Bring relevant service entries and paperwork references. Say when you do not know a date, specification or previous repair. A clear unknown is more useful than a confident guess."],
        links: [{ label: "Use the service-history log to organise completed work", href: "/guides/motorcycle-service-history" }],
      },
      {
        title: "Describe symptoms and questions in your own words",
        paragraphs: ["Describe what you noticed, when it started and when it happens. Keep your observation separate from a suspected cause. For example, a question about chain adjustment is different from instructing a garage to replace a particular component.", "If an MOT test advisory prompted the enquiry, include the actual wording and test date. An older advisory is context for a discussion, not a diagnosis of the motorcycle’s current condition."],
        checklist: ["What have I noticed or what work am I considering?", "When does it happen, and has anything changed recently?", "Which previous work or MOT test entry is relevant?", "What do I need the garage to assess or explain before I approve work?"],
        links: [{ label: "Read MOT test history and prepare questions about advisories", href: "/guides/motorcycle-mot-history" }],
      },
      {
        title: "An illustrative garage sheet",
        paragraphs: ["This example shows how to organise a conversation. It is not a recommended service schedule or evidence of a real request. Replace the example with your own information and share only what the garage needs."],
        table: {
          caption: "Example only · no work requested, priced or booked",
          headers: ["Item", "Example note for the garage"],
          rows: [
            ["Motorcycle", "My confirmed make, model, variant and model year; registration shared with my selected garage."],
            ["Current mileage", "18,420 miles; rider reading on 26 October 2026."],
            ["Work to discuss", "An oil service; please confirm what is due for this motorcycle."],
            ["Observation or question", "Please assess chain adjustment and explain any work you recommend."],
            ["Previous maintenance", "Oil and filter change recorded on invoice SERVICE-014; original paperwork available."],
            ["Parts questions", "Please confirm the oil specification, quantity and exact filter fitment before ordering."],
            ["Price and approval", "Please explain parts, labour and other charges, and agree the scope with me before proceeding."],
          ],
        },
      },
      {
        title: "Check parts and prices before agreeing the job",
        paragraphs: ["You can prepare a useful plan without a parts shortlist. If you have one, keep source details and compatibility questions with it. Model variants and modifications can matter; confirm exact fitment and oil requirements with the supplier, manufacturer or garage before buying or use.", "An estimated retail parts cost is a materials starting point. It excludes labour and other charges and is not a garage quote. Ask what the garage’s price includes, which parts it will supply and how additional work will be approved."],
      },
      {
        title: "Review the enquiry, then agree the visit directly",
        links: [{ href: "/guides/motorcycle-service-quote", label: "Draft and print an itemised quote request" }],
        paragraphs: ["Choose the garage, check the recipient and review the information you are sharing. Ask about availability, the proposed scope and the price. Sending an enquiry does not establish that it arrived, that the garage accepted the job or that a visit is booked.", "After the work, record what was actually completed with the date, mileage and evidence. Leave declined, deferred or unanswered items in the plan rather than copying them into your completed history."],
      },
      {
        title: "Keep your service plan in the standard version of 2Shocks",
        paragraphs: ["The standard version of 2Shocks includes service plans and garage sheets for one active motorcycle, alongside private service history, available MOT test records, mileage and automatic bike alerts. An account and internet connection are required. You can remove your active motorcycle and add another without upgrading.", "Prepare and save a garage sheet, find nearby garages and review an email enquiry before sending it from your own email app. Agree availability, work, parts and price directly with the garage. Parts suggestions are guidance, and coverage varies by motorcycle.", "2Shocks is available on Google Play and on the App Store for iPhone in the UK and the Netherlands. Plus adds up to 20 active motorcycles, custom reminders and no adverts. A notebook using the structure above is also a useful way to prepare."],
      },
    ],
  },

  {
    slug: "motorcycle-maintenance-app",
    updatedAt: "2026-12-30",
    title: "Motorcycle maintenance app or spreadsheet?",
    description: "Compare a spreadsheet with 2Shocks for logging services, tracking several bikes and preparing a garage enquiry on Android or iPhone.",
    sections: [
      {
        title: "Which should I use for my bike?",
        paragraphs: [
          "Choose a spreadsheet if you want your own columns, cost calculations or a local file you can open offline. Choose a motorcycle maintenance app like 2Shocks if you want to start with a registration number, see available UK MOT test history and turn notes into a garage enquiry on your phone.",
          "For either option, try one real task. Find the mileage at your last service, identify the invoice and write down what you want the garage to check next. If you can do that without searching through old messages, your system is working.",
        ],
        table: {
          caption: "Keeping records for one motorcycle",
          headers: ["Task", "Spreadsheet", "2Shocks standard"],
          rows: [
            ["Start a record", "Create a row for each job and add a bike identifier.", "Look up a UK or Dutch registration and confirm the bike details."],
            ["Log completed work", "Choose columns for dates, mileage, costs and invoice numbers.", "Record work, mileage, dates and private notes against the bike."],
            ["Track dates", "Add dates to your calendar or set up your own alerts.", "Automatic bike alerts are included. Custom reminders require Plus."],
            ["Contact a garage", "Copy relevant rows into an email.", "Prepare a garage sheet and review the enquiry in your email app before sending."],
          ],
        },
        links: [{ href: "/guides/motorcycle-service-history", label: "Copy the blank service log and see a completed example" }],
      },
      {
        title: "What does 2Shocks cost for two motorcycles?",
        paragraphs: [
          `The standard version costs £0 for one active motorcycle. To keep two bikes active together, 2Shocks Plus costs £${riderPlans.plusMonthlyGbp.toFixed(2)} a month in the UK and covers up to ${riderPlans.plusBikes} active motorcycles. It also adds custom reminders and removes adverts. Check your app store for the current price.`,
          "If you sell one bike and replace it, you can stay on the standard version. Export any records you want to keep before removing the old bike. Removing it cancels its reminders.",
        ],
        links: [{ href: "/#plans", label: "Compare the standard version and Plus" }],
      },
      {
        title: "Can I recover a previous owner’s service history?",
        paragraphs: ["Entering a registration in 2Shocks does not unlock another rider’s private entries. Ask the seller for invoices and the service book. Keep unconfirmed details in a separate note until you have evidence of the work."],
      },
    ],
  },
  {
    slug: "motorcycle-mot-reminders",
    updatedAt: "2026-12-30",
    title: "How to get motorcycle MOT test reminders",
    description: "Set up an official text or email reminder in Great Britain and see how a motorcycle app can help you keep track of work between tests.",
    source: { label: "Manage MOT test reminders on GOV.UK", url: "https://www.gov.uk/get-stop-view-mot-reminder" },
    sections: [
      {
        title: "Can I get a reminder without installing an app?",
        paragraphs: [
          "Yes. In England, Scotland and Wales, use GOV.UK to get a text or email one month before your motorcycle’s MOT test is due. There is no charge to sign up. Have the registration and your mobile number or email address ready.",
          "Northern Ireland uses a separate system. GOV.UK says reminders there arrive by post seven weeks before the test is due.",
        ],
      },
      {
        title: "Which date should I put in my calendar?",
        paragraphs: ["Check the recorded expiry date first. Keep your workshop appointment and your next service separate so that changing an appointment leaves the official date intact."],
        table: {
          caption: "Three dates to keep for each bike",
          headers: ["Date", "Where to check it"],
          rows: [
            ["MOT test expiry", "Check the current official record for that registration."],
            ["Workshop appointment", "Use the booking confirmation from the garage."],
            ["Next service", "Check the bike’s service schedule and the date and mileage of the last completed work."],
          ],
        },
        links: [{ href: "/guides/motorcycle-mot-history", label: "Find the latest test result and recorded mileage" }],
      },
      {
        title: "What does a maintenance app add?",
        paragraphs: ["If the test date is all you need, the official reminder covers that. In 2Shocks you can also keep available DVSA MOT test history alongside your own service notes. For example, copy an advisory into a garage sheet as a question, then record the work once you have the invoice. Automatic bike alerts come with the standard version. Plus lets you create custom reminders."],
      },
    ],
  },
  {
    slug: "motorcycle-parts-by-registration",
    updatedAt: "2026-12-30",
    title: "How to find motorcycle parts by registration",
    description: "Use a number plate to narrow down motorcycle parts, compare catalogue references and ask a garage to confirm the exact fit before you order.",
    sections: [
      {
        title: "Does a registration number guarantee a match?",
        paragraphs: ["No. A registration lookup can help identify the motorcycle, but a parts catalogue may list several variants. Check the model, year and version against the bike’s paperwork and tell the garage about any modifications before choosing a part."],
      },
      {
        title: "How do I build a shortlist in 2Shocks?",
        paragraphs: ["Start with a UK or Dutch registration and confirm the motorcycle details. The standard version includes parts matching for one active bike. Suggestions depend on the bike and catalogue coverage."],
        checklist: [
          "Open the relevant category, such as filters, and read the compatibility notes.",
          "Save possible matches and keep the supplier’s part references with your notes.",
          "Add the shortlist to your service plan. If the bike details look wrong or there is no match, leave the part open for the garage to identify.",
        ],
      },
      {
        title: "What if two filters appear for the same bike?",
        paragraphs: ["Send both references to the garage. Include the model details and any relevant invoice from the previous service. Here is a request you can adapt."],
        table: {
          caption: "Example garage enquiry for an oil filter",
          headers: ["Field", "What to include"],
          rows: [
            ["Motorcycle", "[Model, year and variant]"],
            ["Requested work", "Please quote for an oil and filter change."],
            ["Catalogue results", "I found [reference A] and [reference B]. Can you confirm which filter fits my bike?"],
            ["Quote", "Please include parts and labour and let me know whether you will supply the filter."],
          ],
        },
        links: [{ href: "/guides/motorcycle-parts-cost", label: "Calculate the cost of the parts on your list" }, { href: "/guides/motorcycle-service-plan", label: "Prepare a service plan and garage sheet" }],
      },
      {
        title: "Can I order parts through 2Shocks?",
        paragraphs: ["2Shocks helps you prepare the enquiry. You send it through your own email app and agree the exact part, price and appointment directly with the garage. Saving a shortlist places no order."],
      },
    ],
  },

  {
    slug: "motorcycle-service-quote",
    title: "Request a motorcycle service quote",
    description: "Draft a message for a motorcycle garage. Include the bike, mileage and work you want priced, then download or print your enquiry.",
    updatedAt: "2026-12-30",
    enquiry: true,
    sections: [
      {
        title: "What should I ask the garage?",
        paragraphs: [
          "Give the workshop your model, year, current mileage and the work you want priced. If you have a question about a symptom, describe when it happens and ask what the initial inspection will cost. Leave the diagnosis to the garage.",
          "For example, “My 2021 CB500F has done 12,400 miles. Could you quote for an oil and filter change? I also hear a rattle on a cold start. Please price the investigation separately and call before replacing anything.”",
        ],
        links: [{ href: "/guides/motorcycle-service-plan", label: "Build a list of work from your service records" }],
      },
      {
        title: "How do I compare two replies?",
        paragraphs: ["Suppose one garage replies “£95 including oil and labour” and another replies “£115 including oil, filter, labour and disposal”. These are invented examples. Before comparing totals, ask the first garage whether the filter and disposal are included and check the VAT basis of both figures."],
        checklist: ["Are both quotes for the same work and parts?", "Is a diagnostic fee separate?", "Who supplies the parts and confirms they fit?", "What would trigger a call for approval before the bill changes?"],
        links: [{ href: "/guides/motorcycle-parts-cost", label: "Check what a retail parts estimate covers" }],
      },
      {
        title: "How do I send the request?",
        paragraphs: ["Open the downloaded text, review it and paste it into your own email. Check the recipient and agree a date directly with the garage. Downloading this draft does not contact a workshop or book a visit.",
          "To keep the plan with your bike, use the standard version of 2Shocks to prepare a garage sheet, find nearby garages and review an enquiry in your email app. Once the job is done, add a separate entry with the actual mileage and work on the invoice."],
      },
    ],
  },
  {
    slug: "motorcycle-parts-cost",
    title: "Motorcycle oil and filter cost calculator",
    description: "Calculate the cost of whole bottles of oil and a filter. See what to confirm before comparing a parts estimate with a garage quote.",
    updatedAt: "2026-12-30",
    sections: [
      {
        title: "How do I add up a parts list?",
        paragraphs: ["Multiply the number of packs you need to buy by the price per pack, then add the priced items. Keep a separate list of anything without a price. Check quantity and specification with the workshop for your exact bike before using any figures."],
        table: {
          caption: "Illustrative shopping list in pounds, using invented prices and quantities",
          headers: ["Item", "What you would buy", "Subtotal"],
          rows: [
            ["Oil", "If the list calls for 2.4 litres and only 1 litre bottles are available, buy 3 at £12 each.", "£36"],
            ["Filter", "One at £9, subject to fitment confirmation.", "£9"],
            ["Washer", "Price still to confirm.", "Unknown"],
            ["Priced items", "Three bottles and one filter.", "£45"],
          ],
        },
      },
      {
        title: "Why does pack size matter?",
        paragraphs: ["Pricing only 2.4 litres at £12 per litre gives £28.80. Buying three bottles costs £36. In this example the difference is £7.20 before you even add the filter. A workshop using bulk supplies may bill differently.",
          "The £45 subtotal excludes labour and other charges. The washer is still unpriced. Check whether VAT and delivery are included. Write down the supplier, date and part reference so you can compare the same item later."],
      },
      {
        title: "Can I take my own parts to a garage?",
        paragraphs: ["Ask first. A useful question is “Will you fit parts I supply, and how would that affect the price and responsibility if a part is wrong?” Keep the garage’s reply with the quote.",
          "In 2Shocks, confirm the bike and review available catalogue suggestions. Save the references you want to discuss and add them to your garage sheet. The garage can confirm fitment and the full price."],
        links: [{ href: "/guides/motorcycle-parts-by-registration", label: "Resolve competing catalogue matches" }, { href: "/guides/motorcycle-service-quote", label: "Draft a request for an itemised quote" }],
      },
    ],
  },
  {
    slug: "used-motorcycle-service-records",
    title: "Checking a used motorbike’s service records",
    description: "Use a seller’s paperwork, mileage and MOT test history to spot gaps. Take a printable checklist and see how to record work done at home.",
    updatedAt: "2026-12-30",
    sections: [
      {
        title: "What should I ask the seller to bring?",
        paragraphs: ["Ask for the service book, dated invoices and notes for work the owner did themselves. Before viewing, check the available MOT test history using the registration. At the viewing, put all the records in date order."],
        checklist: ["Match the motorcycle details on each document to the bike being sold.", "Write down each date, odometer reading and unit. Flag changes between miles and kilometres.", "Pair each claimed repair with the strongest evidence available.", "Ask what happened after any repeated advisory and whether there is a workshop record.", "List unanswered questions to discuss with a qualified workshop."],
        links: [{ href: "/guides/motorcycle-mot-history", label: "Check the official test history" }],
      },
      {
        title: "Does a receipt prove a part was fitted?",
        paragraphs: ["A receipt shows a purchase. Ask who fitted the part, when and at what mileage. This fictional timeline shows how to keep the different kinds of evidence separate."],
        table: {
          caption: "A buyer’s notes for one used motorcycle",
          headers: ["Evidence", "What to write down"],
          rows: [["March · 8,100 miles", "Test record shows the mileage. There is no service invoice for this date."], ["May · filter receipt", "Filter purchased. Ask whether it was fitted and who did the work."], ["June · 8,700 miles", "Seller reports a home oil change. Record it as the seller’s account."], ["September · 9,500 miles", "Workshop invoice lists a new rear tyre. Keep the invoice reference."]],
        },
      },
      {
        title: "What goes in my own service book after purchase?",
        paragraphs: ["Start with the handover date and mileage. Keep the seller’s statements clearly labelled and store the paperwork separately. Unknown dates can stay unknown. A record alone cannot establish the motorcycle’s condition.",
          "Entering the plate in 2Shocks does not transfer a previous rider’s private entries. Start your own record and put anything you still want checked in a service plan. When selling, export records you need before removing the bike and review any documents for personal details before sharing."],
        links: [{ href: "/guides/motorcycle-service-history", label: "Download the service log for your bike" }],
      },
    ],
  },
];
