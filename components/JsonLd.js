// Renders a schema.org block for Google. The "<" escape stops any stray
// "</script>" inside the data (a FAQ answer, a blog excerpt) from closing the
// tag early and breaking the page.
export default function JsonLd({ data }) {
  if (!data) return null;
  return (
    <script
      type="application/ld+json"
      dangerouslySetInnerHTML={{ __html: JSON.stringify(data).replace(/</g, "\\u003c") }}
    />
  );
}
