// Turns reward text into plain pieces and https links, so a booking or order link can be tapped on a phone.
// Supports [label](https://...) and bare https:// addresses. Nothing else is ever linked.
export type Piece = { text: string; href?: string };

const LINK = /\[([^\]\n]{1,80})\]\((https:\/\/[^\s)]+)\)|(https:\/\/[^\s)]*[^\s).,;:!?])/g;

export function splitLinks(input: string): Piece[] {
  const out: Piece[] = [];
  let last = 0;
  for (const m of input.matchAll(LINK)) {
    const start = m.index ?? 0;
    if (start > last) out.push({ text: input.slice(last, start) });
    if (m[1]) out.push({ text: m[1], href: m[2] });
    else {
      let host = m[3];
      try { host = new URL(m[3]).hostname.replace(/^www\./, ""); } catch { /* show the address as written */ }
      out.push({ text: host, href: m[3] });
    }
    last = start + m[0].length;
  }
  if (last < input.length) out.push({ text: input.slice(last) });
  return out.length ? out : [{ text: input }];
}
