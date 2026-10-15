// /blog/why-indians-love-electric-scooty
// Facts checked 2026-10-15. Petrol: Delhi ₹102.12/litre (BusinessToday city table). Electricity: DERC domestic slabs ₹3 to ₹8/unit.
// Low-speed rules: CMVR Rule 2(u), ≤25 km/h and ≤250 W. AIS-156 phases: Dec 2022 / Mar 2023 (MoRTH, via ARAI).
// Voltava BMS figures come from @/data/products (AIS-156 is a compliance TARGET there, and is written as such here).
// No market-size claims: the 214% CAGR / 1.7 million figures in the brief could not be traced to a primary source.
import Image from "next/image";
import Link from "next/link";
import ArticleShell from "@/components/blog/ArticleShell";
import CostCalculator from "@/components/blog/CostCalculator";
import Faq from "@/components/scooters/Faq";
import TestRideCTA from "@/components/scooters/TestRideCTA";
import { blogPage } from "@/data/pages";
import { scooters } from "@/data/scooters";
import { contact, seo } from "@/data/site";
import a from "@/components/blog/Article.module.css";

const post = blogPage.posts.find((p) => p.slug === "why-indians-love-electric-scooty");

export const metadata = {
  title: { absolute: post.seoTitle },
  description: post.seoDescription,
  keywords: post.keywords,
  alternates: { canonical: post.href },
  openGraph: {
    type: "article",
    title: post.seoTitle,
    description: post.seoDescription,
    url: post.href,
    siteName: seo.siteName,
    locale: seo.locale,
    publishedTime: post.isoDate,
    section: post.category,
    images: [{ url: post.og, width: 1200, height: 630, alt: post.title }],
  },
  twitter: { card: "summary_large_image", title: post.seoTitle, description: post.seoDescription, images: [post.og] },
};

const TOC = [
  { id: "why-now", label: "Why the switch is happening now" },
  { id: "the-maths", label: "The maths: rupees per kilometre" },
  { id: "the-rules", label: "No licence, no RTO (if truly low-speed)" },
  { id: "everyday", label: "Built for the trips we actually take" },
  { id: "the-battery", label: "The real question: the battery" },
  { id: "checklist", label: "Five questions before you buy" },
];

const BRIEF = {
  points: [
    "A petrol scooter costs about ₹2.3 per km to run in Delhi. A home-charged electric scooty costs about ₹0.1 to ₹0.2.",
    "Certified low-speed models (up to 25 km/h and 250 W) need no driving licence, registration or road tax.",
    "Price got riders interested. Battery safety is what smart buyers now check first.",
  ],
  figures: [
    { value: "₹102", label: "a litre of petrol in Delhi (15 Oct 2026)" },
    { value: "~₹16", label: "a full home charge (2 units at ₹8)" },
    { value: "25 km/h", label: "the low-speed limit for no‑licence models" },
  ],
};

const FAQ = [
  {
    q: "Do I need a driving licence for an electric scooty?",
    a: "Only if it is a regular, registered electric scooter. Certified low-speed models (top speed up to 25 km/h and motor power up to 250 W, under CMVR Rule 2(u)) are not treated as motor vehicles, so they need no licence, registration, number plate or road tax. Ask the dealer for the ARAI or ICAT certificate for that exact model, and always wear a helmet.",
  },
  {
    q: "How much does it cost to charge an electric scooter at home?",
    a: "A typical low-speed scooter uses about 2 units of electricity for a full charge. At Delhi's domestic slabs of about ₹3 to ₹8 per unit, that is roughly ₹6 to ₹16 per charge, or about ₹0.09 to ₹0.23 per kilometre. A petrol scooter at ₹102 a litre and 45 km per litre costs about ₹2.27 per kilometre.",
  },
  {
    q: "Are electric scooter batteries safe in Indian summers?",
    a: "Safety depends on the battery pack and its battery management system (BMS). Since 2022 the AIS-156 standard adds requirements for cells, the BMS, the charger and thermal-event warnings. Ask whether the scooter is AIS-156 certified, which temperature range the BMS is rated for, and how the battery is protected from water.",
  },
  {
    q: "Are Voltava scooters low-speed or high-speed?",
    a: `Specifications, speed, range and pricing for the Voltava CITY, LITE, CARGO and MAX will be shared at launch. Book a test ride or message us on WhatsApp at ${contact.phone.display} to hear first.`,
  },
];

const Chapter = ({ n, id, children }) => (
  <>
    <span className={a.chapter}>Chapter {n}</span>
    <h2 id={id}>{children}</h2>
  </>
);

export default function Post() {
  const related = blogPage.posts.filter((p) => p.id !== post.id).slice(0, 3);
  return (
    <ArticleShell
      post={post}
      toc={TOC}
      brief={BRIEF}
      related={related}
      after={<Faq items={FAQ} label="Questions people ask" title={<>Before you <span className="hl">switch</span>.</>} id="faq" />}
      cta={<TestRideCTA />}
    >
      <p className={a.lede}>
        Walk down any colony lane in Delhi NCR at eight in the morning and you will hear it, or rather, you won’t. The quiet hum of an electric
        scooty slipping past the milk van, the school gate and the vegetable cart. It is not a fashion statement. It is a household decision, and it comes
        down to three things: simple maths, less paperwork, and batteries people can finally trust.
      </p>

      <Chapter n="01" id="why-now">
        Why the switch is happening <em>now</em>
      </Chapter>
      <p>
        Most Indian two-wheeler trips are short and local. Home to tuition, hostel to college, colony gate to market, a delivery round inside one sector.
        For a 5 to 40 km day, a fast, heavy, petrol scooter is mostly overhead: fuel, servicing, oil changes and paperwork you pay for but rarely need.
      </p>
      <p>
        Electric two-wheelers have moved into the mainstream: national registrations crossed one million units in the first half of 2026 alone. And the
        loudest reason is the fuel bill.
      </p>

      <figure className={`${a.figure} ${a.wide}`}>
        <Image
          src="/media/blog/scooty-north-india.webp"
          alt="Monochrome relief illustration of northern India with a glowing point marking Delhi NCR"
          width={1672}
          height={941}
          sizes="(min-width: 1100px) 1040px, 94vw"
        />
        <figcaption>From the plains around Delhi NCR to every small town: short daily trips are where electric makes the most sense.</figcaption>
      </figure>

      <Chapter n="02" id="the-maths">
        The maths: <em>rupees</em> per kilometre
      </Chapter>
      <p>
        On 15 October 2026 a litre of petrol cost <strong>₹102.12 in Delhi</strong>. A typical petrol scooter gets around 45 km from that litre, which
        works out to about <strong>₹2.27 for every kilometre</strong> you ride.
      </p>
      <p>
        A low-speed electric scooter takes about <strong>2 units</strong> of electricity for a full charge from an ordinary home socket. Delhi’s
        domestic tariff runs from about ₹3 a unit in the lowest slab to ₹8 in the highest, so a full charge costs roughly <strong>₹6 to ₹16</strong>.
        Spread over a 60 to 70 km charge, that is <strong>₹0.09 to ₹0.23 per kilometre</strong>: around ten times less.
      </p>

      <div className={a.tableWrap}>
        <table>
          <caption>Running cost in Delhi, October 2026</caption>
          <thead>
            <tr>
              <th scope="col"></th>
              <th scope="col">Petrol scooter</th>
              <th scope="col">Electric scooty</th>
            </tr>
          </thead>
          <tbody>
            <tr>
              <th scope="row">Energy price</th>
              <td>₹102.12 / litre</td>
              <td>₹3 to ₹8 / unit</td>
            </tr>
            <tr>
              <th scope="row">Per kilometre</th>
              <td>about ₹2.27</td>
              <td className={a.good}>about ₹0.09 to ₹0.23</td>
            </tr>
            <tr>
              <th scope="row">1,000 km a month</th>
              <td>about ₹2,270</td>
              <td className={a.good}>about ₹90 to ₹230</td>
            </tr>
            <tr>
              <th scope="row">Engine oil, filters, tune-ups</th>
              <td>Regular</td>
              <td className={a.good}>None (no engine)</td>
            </tr>
          </tbody>
        </table>
      </div>

      <p>Your own numbers will differ, so try them:</p>
      <CostCalculator />

      <figure className={a.figure}>
        <Image
          src="/media/blog/scooty-charging.webp"
          alt="Illustration: a blue Voltava CITY electric scooter charging from a wall socket on a home verandah at dusk"
          width={1400}
          height={788}
          sizes="(min-width: 1000px) 720px, 94vw"
        />
        <figcaption>The fuel station moves home: an ordinary three-pin socket, overnight, at domestic rates.</figcaption>
      </figure>

      <Chapter n="03" id="the-rules">
        No licence, no RTO, <em>if</em> it is truly low-speed
      </Chapter>
      <p>
        India treats very light, slow electric two-wheelers differently. Under CMVR Rule 2(u), a scooter whose top speed is capped at 25 km/h and whose motor
        is rated at 250 W or less is not a “motor vehicle”. That single line removes most of the paperwork.
      </p>
      <ul className={a.rules}>
        <li>
          <b>25 km/h</b>{" "}
          maximum design speed
        </li>
        <li>
          <b>250 W</b>{" "}
          maximum rated motor power
        </li>
        <li>
          <b>16+</b>{" "}
          riders can use certified models
        </li>
      </ul>
      <p>
        No driving licence, no registration or number plate, no road tax. That is why students, homemakers, senior citizens and first-time riders love the
        segment.
      </p>
      <div className={a.callout}>
        <p>
          <strong>Check the certificate, not the sticker.</strong> A scooter only qualifies if that exact model is certified by ARAI or ICAT as a low-speed
          vehicle. Some scooters sold as “no licence” are faster than 25 km/h or carry bigger motors, and then the rider is the one who is
          breaking the law. Ask for the certificate copy, and wear a helmet regardless.
        </p>
      </div>

      <figure className={a.figure}>
        <Image
          src="/media/blog/scooty-paperwork.webp"
          alt="Ink-wash illustration: loose paper sheets lifting off a white electric scooter and dissolving into green leaves"
          width={1122}
          height={1402}
          sizes="(min-width: 1000px) 560px, 94vw"
          style={{ maxWidth: 460 }}
        />
        <figcaption>Less paperwork, more riding.</figcaption>
      </figure>

      <Chapter n="04" id="everyday">
        Built for the trips we <em>actually</em> take
      </Chapter>
      <p>
        Motorcycles were bought for highways and gear-shifting. The electric scooty wins on the street outside your house. An electric motor gives full
        pull from a standstill, with no clutch, no gears and no engine noise: twist and glide through traffic. The step-through floor, the light handling
        and far fewer moving parts mean one scooter can serve the whole family, and the shop.
      </p>
      <p className={a.pull}>One scooter, many jobs: college in the morning, groceries at noon, deliveries until dusk.</p>
      <p>That is how we designed the Voltava line-up, one model for each way Indian streets move:</p>
      <ul className={a.models}>
        {scooters.map((s) => (
          <li key={s.slug}>
            <Link href={`/scooters/${s.slug}`} style={{ "--accent": s.accent }}>
              <Image src={s.image} alt={`Voltava ${s.name}`} width={s.w} height={s.h} sizes="200px" />
              <strong>Voltava {s.name}</strong>{" "}
              {s.forWho}
            </Link>
          </li>
        ))}
      </ul>

      <figure className={a.figure}>
        <Image
          src="/media/blog/scooty-lane.webp"
          alt="Gouache illustration: a white Voltava LITE and a blue Voltava CITY parked in a sunny Delhi colony lane with bougainvillea"
          width={1400}
          height={788}
          sizes="(min-width: 1000px) 720px, 94vw"
        />
        <figcaption>Morning in a Delhi NCR colony lane. Illustration of the Voltava LITE and CITY (concept renders).</figcaption>
      </figure>

      <Chapter n="05" id="the-battery">
        The real question: <em>the battery</em>
      </Chapter>
      <p>
        Once the price makes sense, smart buyers look past the paint and ask what is inside. India is hard on batteries: 45°C summers, monsoon water,
        dust, voltage swings and broken roads. After a run of battery fires in 2022, the government tightened the rules. The AIS-156 standard now asks for
        safer cells, a proper battery management system, charger protection and a warning if a battery starts to overheat. Its requirements came into force
        in two phases, in December 2022 and March 2023.
      </p>
      <p>
        At the heart of all of it is the <strong>battery management system (BMS)</strong>: the electronics that watch every cell’s voltage, current
        and temperature, keep the cells balanced so the pack lasts longer, and cut the power the moment something is unsafe.
      </p>

      <figure className={a.figure}>
        <Image
          src="/media/blog/scooty-battery.webp"
          alt="Soft 3D illustration of a battery pack wrapped in fluffy fur with a glowing green charge light"
          width={1122}
          height={1402}
          sizes="(min-width: 1000px) 560px, 94vw"
          style={{ maxWidth: 460 }}
        />
        <figcaption>What a good BMS feels like: the battery stays cool, calm and looked after.</figcaption>
      </figure>

      <p>
        This is where Voltava comes from. We did not start by assembling scooter panels. Voltava Energy Systems in Delhi NCR designs{" "}
        <Link href="/products">battery management systems, chargers and energy-storage electronics</Link>: BMS rated from -20°C to 70°C, with
        over-voltage, under-voltage, over-current, over-temperature and short-circuit protection, and AIS-156 as the compliance target. The CITY, LITE,
        CARGO and MAX grow out of that work. We are, quite literally, <em>battery people</em>.
      </p>

      <Chapter n="06" id="checklist">
        Five questions <em>before</em> you buy any electric scooty
      </Chapter>
      <ol className={a.checklist}>
        <li>
          <strong>Is this exact model certified?</strong>{" "}
          Low-speed (ARAI/ICAT certificate) or a registered scooter: know which one you are buying.
        </li>
        <li>
          <strong>Is the battery pack AIS-156 approved?</strong>{" "}
          Ask to see the approval, not just the brochure.
        </li>
        <li>
          <strong>What does the BMS protect against?</strong>{" "}
          Over-charge, deep discharge, over-current, short circuit and heat, with a temperature range that suits your city.
        </li>
        <li>
          <strong>How is it charged?</strong>{" "}
          Charger rating, charging time, and whether a normal home socket is enough.
        </li>
        <li>
          <strong>What is the battery warranty, and who services it?</strong>{" "}
          Years, kilometres, and a service point near you.
        </li>
      </ol>

      <p>
        Specifications, range and launch pricing for the Voltava line-up will be shared at launch. If you would like to feel one first, <Link href="/contact?interest=test-ride" prefetch={false}>book a test ride</Link>{" "}
        or message us on <a href={contact.whatsapp.href}>WhatsApp at {contact.phone.display}</a>.
      </p>

      <aside className={a.sources}>
        <strong>Sources</strong>
        <ol>
          <li>
            Petrol price, Delhi, 15 Oct 2026:{" "}
            <a href="https://www.businesstoday.in/india/story/petrol-diesel-prices-today-october-15-check-latest-rates-in-delhi-mumbai-chennai-kolkata-more-561678-2026-10-15" rel="noopener noreferrer" target="_blank">
              Business Today
            </a>
          </li>
          <li>Delhi domestic electricity slabs: DERC tariff order (check your DISCOM bill for your own rate)</li>
          <li>
            Low-speed exemption and certification: CMVR Rule 2(u);{" "}
            <a href="https://evreporter.com/violation-of-cmvr-ccpa-norms-low-speed-electric-2ws/" rel="noopener noreferrer" target="_blank">
              EVreporter on low-speed e-2W norms
            </a>
          </li>
          <li>
            AIS-156 amendments and phases:{" "}
            <a href="https://evreporter.com/?p=10098" rel="noopener noreferrer" target="_blank">
              ARAI guide via EVreporter
            </a>
          </li>
          <li>
            Electric two-wheeler sales, 2026:{" "}
            <a href="https://www.autocarindia.com/industry/electric-scooter-and-bike-sales-cross-1-million-units-in-2026-so-far-440147" rel="noopener noreferrer" target="_blank">
              Autocar India
            </a>
          </li>
        </ol>
        <p>Running costs assume 45 km/litre for petrol and 2 units per 60 to 70 km charge; real figures vary by model, load and weather.</p>
      </aside>
    </ArticleShell>
  );
}
