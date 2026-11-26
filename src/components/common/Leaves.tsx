// // Leaves decoration remove pannitom. Idhu edhuvum kaattaadhu.
// export default function Leaves(_props: { className?: string }) {
//   return null;
// }
// Leaves decoration, using the leaves.png photo
export default function Leaves({ className = "" }: { className?: string }) {
  return (
    // eslint-disable-next-line @next/next/no-img-element
    <img
      src="/images/Background/leaves.png"
      alt=""
      aria-hidden="true"
      className={`pointer-events-none absolute select-none object-contain ${className}`}
    />
  );
}