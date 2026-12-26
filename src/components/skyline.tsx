const heights = [34, 62, 46, 88, 54, 100, 40, 72, 58];

/** The row of towers from our posts and covers. It rises as the section scrolls in. */
export function Skyline() {
  return (
    <div className="skyline" aria-hidden="true">
      {heights.map((height, index) => (
        <span key={index} style={{ height: `${height}%` }} />
      ))}
    </div>
  );
}
