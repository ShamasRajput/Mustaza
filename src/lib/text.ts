/** Splits an intro into its first sentence (for the page header) and the rest (shown further down). */
export function splitLead(text: string): [first: string, rest: string | undefined] {
  const m = text.match(/^(.+?\.)\s+(.+)$/);
  return m ? [m[1], m[2]] : [text, undefined];
}
