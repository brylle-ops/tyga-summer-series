import { splitLinks } from "@/lib/links";

/** Text with tappable https links. Links open in a new tab. */
export default function LinkedText({ text }: { text: string }) {
  return (
    <>
      {splitLinks(text).map((p, i) =>
        p.href ? <a key={i} className="link" href={p.href} target="_blank" rel="noopener noreferrer">{p.text}</a> : <span key={i}>{p.text}</span>,
      )}
    </>
  );
}
