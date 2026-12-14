import Link from "next/link";
import JsonLd from "@/components/seo/JsonLd";
import { website } from "@/lib/seo";
import { pageSeo, seo, ogDefault } from "@/data/site";
import { Showcase, StorageCheck } from "./EnergyTools";
import s from "./energy.module.css";

const { title, description } = pageSeo.home;
export const metadata = {
  title: { absolute: title },
  description,
  keywords: [
    ...seo.keywords,
    "LFP storage",
    "battery passport",
    "Voltava Cloud",
  ],
  alternates: { canonical: "/" },
  openGraph: {
    title,
    description,
    url: "/",
    siteName: seo.siteName,
    locale: seo.locale,
    type: "website",
    images: ogDefault,
  },
  twitter: {
    card: "summary_large_image",
    title,
    description,
    images: ogDefault.map((image) => image.url),
  },
};

export default function Home() {
  return (
    <>
      <JsonLd data={website} />
      <Showcase />
      <section className={s.cloud} id="cloud">
        <div className={s.wrap}>
          <div>
            <p className={s.tag}>Voltava Cloud · In development</p>
            <h2>One record for every battery.</h2>
            <p>
              When backup time falls short, a technician should be able to trace
              the problem from the factory test to the latest service visit.
            </p>
          </div>
          <div>
            <details open>
              <summary>Factory records</summary>
              <p>
                Our planned serial lookup links each pack to its cell batch,
                firmware version and final test results.
              </p>
            </details>
            <details>
              <summary>Dealer diagnostics</summary>
              <p>
                Dealers will be able to compare installation settings and
                battery events, record a repair and flag recurring issues for
                engineering.
              </p>
            </details>
            <details>
              <summary>Digital battery passport</summary>
              <p>
                We are designing QR-linked records for export partners, with
                separate access for public product information and restricted
                service data. Destination requirements and approvals will be
                reviewed for each product.
              </p>
            </details>
          </div>
        </div>
      </section>
      <StorageCheck />
      <section className={s.pilots} id="partners">
        <div className={s.wrap}>
          <div>
            <p className={s.tag}>Tholai · Rajasthan, India</p>
            <h2>Build a pilot with us.</h2>
            <p>
              Our planned Tholai workshop will focus on pack assembly and
              testing. We welcome enquiries from solar dealers, equipment makers
              and overseas distributors.
            </p>
          </div>
          <div>
            <a href="mailto:gaurav@voltava.in?subject=Dealer%20pilot&body=Location%3A%0AInverter%20model%3A%0AExpected%20volume%3A">
              Discuss a dealer pilot ↗
            </a>
            <a href="mailto:gaurav@voltava.in?subject=Export%20or%20OEM%20enquiry&body=Country%3A%0AApplication%3A%0APower%20and%20capacity%3A%0ALocal%20requirements%3A">
              OEM and export enquiries ↗
            </a>
            <Link href="/contact">Contact Voltava →</Link>
            <Link href="/scooters">Explore electric scooters →</Link>
          </div>
        </div>
      </section>
    </>
  );
}
