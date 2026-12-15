// FAQ copy. Answers only restate what the site already shows: no specs, prices, ranges or claims that have not been published.
import { contact } from "./site.js";

export const homeFaq = [
  {
    q: "Which electric scooters (scooties) does Voltava make?",
    a: "Voltava is planning four electric scooter models: CITY for the daily commute, LITE for easy everyday riding, CARGO for deliveries and MAX for comfortable rides with a passenger. The scooter pictures on this site are concept renders.",
  },
  {
    q: "What is the price and range of Voltava scooters?",
    a: "Specifications, range and pricing have not been announced yet and will be shared at launch. Ask about a test ride or message us on WhatsApp to hear first.",
  },
  {
    q: "How do I ask about a test ride?",
    a: `Use the Ask about a test ride button and fill in the short form, or message us on WhatsApp at ${contact.phone.display}. We are based in Delhi NCR.`,
  },
  {
    q: "Who is behind Voltava?",
    a: "Voltava Energy, a Delhi NCR company that designs battery management systems (BMS), EV charging electronics and energy storage controllers. The scooters grow out of that battery-electronics work.",
  },
  {
    q: "What is a BMS in an electric scooter?",
    a: "A battery management system (BMS) is the electronics that watches over the battery pack. It tracks cell voltage, current and temperature, keeps the cells balanced and cuts power when something is unsafe. Voltava designs BMS electronics, see the Products page.",
  },
];

// three questions per scooter, built from the same data the page shows
export const modelFaq = (m) => [
  { q: `Who is the Voltava ${m.name} electric scooter for?`, a: `${m.forWho}. ${m.blurb}` },
  { q: `What is the price of the Voltava ${m.name}?`, a: `Price, range and specifications of the ${m.name} have not been announced yet and will be shared at launch. Ask about a test ride or message us on WhatsApp to hear first.` },
  { q: `What colour does the Voltava ${m.name} come in?`, a: `The ${m.name} is shown in ${m.colour.toLowerCase()}. The images are concept renders and final colours will be confirmed at launch.` },
];
