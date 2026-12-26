/** A fact the business still has to supply. */
export function Needed({ what }: { what: string }) {
  return <span className="needed">[NEEDED: {what}]</span>;
}
