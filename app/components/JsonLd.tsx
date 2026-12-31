/**
 * Renders a JSON-LD structured-data block. Server component; the data is
 * built in lib/schema.ts from site config/content, never user input.
 */
export default function JsonLd({ data }: { data: Record<string, unknown> }) {
  return (
    <script
      type="application/ld+json"
      dangerouslySetInnerHTML={{
        __html: JSON.stringify(data).replace(/</g, "\\u003c"),
      }}
    />
  );
}
