/**
 * JsonLd: one <script type="application/ld+json"> block. Server component, rendered into the static HTML (Google must see it without running JS).
 * Props: data (a plain object or an array of objects). "<" is escaped so no string in the data can close the script tag.
 */
export default function JsonLd({ data }) {
  return <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(data).replace(/</g, "\\u003c") }} />;
}
