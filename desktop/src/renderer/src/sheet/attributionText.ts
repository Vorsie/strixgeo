/**
 * The tile provider's attribution as plain text — the print has no links to
 * click. Parsed with DOMParser (an inert document: no script runs, no image
 * loads) so tags go and entities such as ``&copy;`` become the real ``©``;
 * a regex tag-strip left the entity text on the printed sheet.
 */
export function attributionText(html: string): string {
  const doc = new DOMParser().parseFromString(html, 'text/html')
  return (doc.body.textContent ?? '').replace(/\s+/g, ' ').trim()
}
