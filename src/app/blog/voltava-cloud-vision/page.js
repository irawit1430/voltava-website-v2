import Link from "next/link";
import ArticleShell from "@/components/blog/ArticleShell";
import { blogPage } from "@/data/pages";
import { seo } from "@/data/site";

const post = blogPage.posts.find((p) => p.slug === "voltava-cloud-vision");
const { seoTitle: title, seoDescription: description } = post;

export const metadata = {
  title: { absolute: title },
  description,
  keywords: post.keywords,
  alternates: { canonical: post.href },
  openGraph: {
    type: "article", title, description, url: post.href,
    siteName: seo.siteName, locale: seo.locale, publishedTime: post.isoDate,
    section: post.category,
    images: [{ url: post.og, width: 1200, height: 630, alt: post.image.alt }],
  },
  twitter: { card: "summary_large_image", title, description, images: [post.og] },
};

const toc = [
  { id: "factory", label: "What left the factory?" },
  { id: "service", label: "What changed at the shop?" },
  { id: "passport", label: "Who can see the record?" },
];

export default function CloudVision() {
  return (
    <ArticleShell post={post} toc={toc} related={blogPage.posts.filter((p) => !p.comingSoon && p.id !== post.id)}>
      <p>
        Imagine a shopkeeper calling her inverter dealer after a power cut. The lights went out two hours earlier than she expected.
        She has the invoice. The dealer has a photo of the installation. The technician who visited last month has the service notes on his phone.
      </p>
      <p>
        We want the next technician to be able to start with one question. “Can you read me the serial number on the battery?”
        That’s the idea behind <strong>Voltava Cloud</strong>, which is still in development. Here’s how we’d like that call to go.
      </p>
      <h2 id="factory">What left the factory?</h2>
      <p>
        Two packs can look identical and carry the same model name. The serial number identifies the one in the shop.
        We plan to link it to the cell batch, the firmware version installed at the factory and the results of the final test.
      </p>
      <p>
        That gives the dealer a starting point. If several packs show a similar issue, our engineers could check whether they share
        a batch or firmware version and decide which test to repeat.
      </p>
      <h2 id="service">What changed at the shop?</h2>
      <p>
        The dealer asks what was running during the outage. It turns out the shopkeeper added a display fridge last week.
        That detail changes the next question. How much power did the shop draw during those two hours?
      </p>
      <p>
        Take a simplified example. A battery delivering 2 kWh of usable energy could run an average load of 500 watts for four hours.
        At 1,000 watts, the same energy lasts two hours. In both cases the battery delivered exactly the same amount of energy.
      </p>
      <p>
        The fridge is a clue. We’d want the technician to compare the actual load and starting charge with the installation settings
        and any events recorded by the Smart BMS, the battery management system. If the evidence is incomplete, the service note
        should say what still needs measuring. The next visit can start there.
      </p>
      <h2 id="passport">Who can see the record?</h2>
      <p>
        Our vision for a <strong>digital battery passport</strong> starts with a QR code on the pack.
        A customer scanning it could see public product information. An authorised technician could sign in to see the service
        history and record what they checked. The shopkeeper’s service notes would stay out of the public view.
      </p>
      <p>
        For OEMs and export partners, we want to understand which records need to travel with each pack.
        We’ll review documentation and approval requirements for each product and destination.
      </p>
      <p>
        If you install or service battery systems, what’s the first detail you usually have to chase down?
        <Link href="/contact"> Tell our team about your last service call</Link> or
        <Link href="/#cloud"> explore the Voltava Cloud plans</Link>.
      </p>
    </ArticleShell>
  );
}
