// /blog/powering-indias-intelligent-energy-future: company vision essay, in the shared ArticleShell layout.
import ArticleShell from "@/components/blog/ArticleShell";
import CtaBand from "@/components/ui/CtaBand";
import { blogPage } from "@/data/pages";
import { contact, seo } from "@/data/site";
import a from "@/components/blog/Article.module.css";

const post = blogPage.posts.find(
  (p) => p.slug === "powering-indias-intelligent-energy-future",
);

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
    images: [
      {
        url: post.og,
        width: post.image.w,
        height: post.image.h,
        alt: post.title,
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: post.seoTitle,
    description: post.seoDescription,
    images: [post.og],
  },
};

const TOC = [
  {
    id: "why-the-energy-industry-needs-intelligence",
    label: "Why the Energy Industry Needs Intelligence",
  },
  { id: "what-voltava-is-building", label: "What Voltava Is Building" },
  {
    id: "intelligent-energy-storage-systems-ess",
    label: "Intelligent Energy Storage Systems (ESS)",
  },
  { id: "ev-charging-infrastructure", label: "EV Charging Infrastructure" },
  {
    id: "building-an-energy-intelligence-platform",
    label: "Building an Energy Intelligence Platform",
  },
  {
    id: "designed-for-indias-energy-reality",
    label: "Designed for India's Energy Reality",
  },
  {
    id: "supporting-indias-ev-clean-energy-mission",
    label: "Supporting India's EV & Clean Energy Mission",
  },
  {
    id: "innovation-through-technology",
    label: "Innovation Through Technology",
  },
  { id: "our-mission-vision", label: "Our Mission & Vision" },
  { id: "the-road-ahead", label: "The Road Ahead" },
  { id: "connect-with-voltava", label: "Connect With Voltava" },
];

export default function BlogPost() {
  const related = blogPage.posts.filter((p) => p.id !== post.id).slice(0, 3);
  return (
    <ArticleShell
      post={post}
      toc={TOC}
      related={related}
      cta={
        <CtaBand
          title="Have an energy challenge to solve?"
          text="Tell us about your pack, vehicle or site and our engineers will point you to the right electronics."
          primary={{ label: "Talk to Our Team", href: "/contact" }}
          secondary={{ label: "Explore Products", href: "/products" }}
          lines={[
            {
              label: "Call",
              value: contact.phone.display,
              href: contact.phone.href,
            },
            {
              label: "Email",
              value: contact.email.display,
              href: contact.email.href,
            },
            {
              label: "WhatsApp",
              value: contact.whatsapp.display,
              href: contact.whatsapp.href,
            },
          ]}
        />
      }
    >
      <p className={a.lede}>
        India is entering one of the biggest energy transitions in history.
        Electric mobility, battery storage, renewable integration, and smart
        energy infrastructure are no longer future concepts — they are becoming
        the backbone of modern economies. At Voltava Energy System, we are
        building technology that enables this transformation.
      </p>
      <p className={a.pull}>
        Our vision is simple:{" "}
        <strong>
          to create intelligent, scalable, and reliable energy systems designed
          for India and built for the world.
        </strong>
      </p>
      <p>
        From smart Battery Management Systems (BMS) to EV charging
        infrastructure, energy storage systems, and connected energy
        intelligence platforms, Voltava is focused on building the next
        generation of energy technology.
      </p>

      <h2 id="why-the-energy-industry-needs-intelligence">
        Why the Energy Industry Needs Intelligence
      </h2>
      <p>
        The future of energy is not only electric — it is connected,
        data-driven, and intelligent.
      </p>
      <p>
        Traditional battery systems and charging infrastructure often operate
        without real-time analytics, predictive safety systems, or fleet-level
        visibility. This creates challenges such as:
      </p>
      <ul>
        <li>Battery failures and thermal risks</li>
        <li>Poor lifecycle management</li>
        <li>Inefficient charging utilization</li>
        <li>Lack of remote diagnostics</li>
        <li>Downtime in commercial fleets</li>
        <li>Weak energy optimization</li>
      </ul>
      <p>
        Voltava is developing solutions that transform energy assets into smart
        connected systems capable of monitoring, learning, optimizing, and
        communicating in real time.
      </p>

      <h2 id="what-voltava-is-building">What Voltava Is Building</h2>
      <h3>Smart Battery Management Systems (BMS)</h3>
      <p>
        The Battery Management System is the brain of every lithium battery.
        Voltava is developing advanced smart BMS platforms designed for:
      </p>
      <ul>
        <li>Electric 2-wheelers</li>
        <li>Electric 3-wheelers</li>
        <li>Energy Storage Systems (ESS)</li>
        <li>Solar battery systems</li>
        <li>Commercial EV fleets</li>
        <li>Industrial battery applications</li>
      </ul>
      <h3>Key Features</h3>
      <ul>
        <li>Real-time battery monitoring</li>
        <li>Cell balancing technology</li>
        <li>CAN & BLE communication</li>
        <li>Thermal protection systems</li>
        <li>Predictive fault diagnostics</li>
        <li>Cloud connectivity</li>
        <li>Fleet analytics integration</li>
        <li>Remote monitoring dashboard</li>
      </ul>
      <p>
        Our goal is to deliver safer, smarter, and longer-lasting battery
        ecosystems for India’s rapidly growing EV market.
      </p>

      <h2 id="intelligent-energy-storage-systems-ess">
        Intelligent Energy Storage Systems (ESS)
      </h2>
      <p>
        As renewable energy adoption grows, efficient energy storage becomes
        critical.
      </p>
      <p>
        Voltava is building modular Energy Storage Systems that can support:
      </p>
      <ul>
        <li>Residential backup systems</li>
        <li>Commercial energy optimization</li>
        <li>Solar integration</li>
        <li>Industrial power management</li>
        <li>EV charging support infrastructure</li>
      </ul>
      <p>These systems are designed to provide:</p>
      <ul>
        <li>Peak load management</li>
        <li>Energy cost optimization</li>
        <li>Renewable energy balancing</li>
        <li>Backup reliability</li>
        <li>Smart grid compatibility</li>
      </ul>

      <h2 id="ev-charging-infrastructure">EV Charging Infrastructure</h2>
      <p>
        India requires a massive expansion of EV charging infrastructure over
        the next decade.
      </p>
      <p>Voltava is working on scalable charging solutions ranging from:</p>
      <ul>
        <li>AC charging systems</li>
        <li>DC fast chargers</li>
        <li>Fleet charging infrastructure</li>
        <li>Smart charging software</li>
        <li>Charging network integration</li>
      </ul>
      <p>
        Our focus is not just hardware — it is building an intelligent charging
        ecosystem capable of:
      </p>
      <ul>
        <li>Live monitoring</li>
        <li>Remote diagnostics</li>
        <li>Usage analytics</li>
        <li>Unified payment systems</li>
        <li>Network aggregation</li>
        <li>Energy optimization</li>
      </ul>

      <h2 id="building-an-energy-intelligence-platform">
        Building an Energy Intelligence Platform
      </h2>
      <p>The next revolution in energy will be software-driven.</p>
      <p>
        Voltava’s long-term vision includes building an integrated energy
        intelligence platform capable of connecting:
      </p>
      <ul>
        <li>Batteries</li>
        <li>Chargers</li>
        <li>Energy storage systems</li>
        <li>EV fleets</li>
        <li>Renewable systems</li>
        <li>Smart energy devices</li>
      </ul>
      <p>This ecosystem will enable:</p>
      <ul>
        <li>Real-time analytics</li>
        <li>Predictive maintenance</li>
        <li>AI-driven optimization</li>
        <li>Remote energy management</li>
        <li>Fleet-level monitoring</li>
        <li>Energy usage forecasting</li>
      </ul>
      <p>
        The objective is to help businesses and users make energy systems more
        efficient, reliable, and cost-effective.
      </p>

      <h2 id="designed-for-indias-energy-reality">
        Designed for India’s Energy Reality
      </h2>
      <p>India’s energy environment presents unique challenges:</p>
      <ul>
        <li>High temperature conditions</li>
        <li>Grid instability in certain regions</li>
        <li>Diverse vehicle applications</li>
        <li>Cost-sensitive markets</li>
        <li>Rapid EV adoption growth</li>
      </ul>
      <p>Voltava products are being designed with these realities in mind.</p>
      <p>
        We believe India does not just need imported solutions. India needs
        energy technology engineered specifically for Indian conditions.
      </p>

      <h2 id="supporting-indias-ev-clean-energy-mission">
        Supporting India’s EV & Clean Energy Mission
      </h2>
      <p>
        India is rapidly moving toward electrification and renewable energy
        expansion.
      </p>
      <p>
        Government initiatives, infrastructure development, battery
        manufacturing growth, and increasing EV adoption are creating
        unprecedented opportunities in:
      </p>
      <ul>
        <li>Battery technology</li>
        <li>Smart electronics</li>
        <li>Energy storage</li>
        <li>Charging infrastructure</li>
        <li>Energy analytics</li>
      </ul>
      <p>
        Voltava aims to contribute to this transition by building indigenous
        energy technology capabilities and reducing dependence on imported smart
        energy systems.
      </p>

      <h2 id="innovation-through-technology">Innovation Through Technology</h2>
      <p>
        At Voltava, innovation is driven by engineering, research, and practical
        deployment needs.
      </p>
      <p>We are actively exploring technologies including:</p>
      <ul>
        <li>Smart CAN communication systems</li>
        <li>BLE-enabled battery intelligence</li>
        <li>IoT energy monitoring</li>
        <li>Fleet energy analytics</li>
        <li>High-voltage BMS architecture</li>
        <li>Modular ESS platforms</li>
        <li>Cloud-connected charging systems</li>
      </ul>
      <p>
        The future of energy belongs to intelligent systems — and Voltava
        intends to be part of building that future.
      </p>

      <h2 id="our-mission-vision">Our Mission & Vision</h2>
      <div className={a.stats}>
        <div className={a.callout}>
          <p>
            <strong>Our Mission:</strong> To build intelligent, scalable, and
            reliable energy technologies that accelerate the transition toward a
            smarter and cleaner energy ecosystem.
          </p>
        </div>
        <div className={a.callout}>
          <p>
            <strong>Our Vision:</strong> To become a leading Indian energy
            technology company powering the future of electric mobility and
            intelligent energy infrastructure.
          </p>
        </div>
      </div>

      <h2 id="the-road-ahead">The Road Ahead</h2>
      <p>The global energy transition has only just begun.</p>
      <p>
        Over the coming years, the demand for smart batteries, EV charging
        systems, energy storage, connected energy infrastructure, and
        intelligent energy software will increase exponentially.
      </p>
      <p>
        Voltava Energy System is committed to developing technologies that help
        power this transformation. We are not just building products. We are
        building the foundation for a smarter energy future.
      </p>

      <h2 id="connect-with-voltava">Connect With Voltava</h2>
      <p>
        Whether you are an EV manufacturer, battery company, fleet operator,
        renewable energy business, infrastructure partner, or technology
        collaborator, we welcome opportunities to collaborate and innovate
        together.
      </p>
    </ArticleShell>
  );
}
