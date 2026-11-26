export const photo = (n: string) => `/images/aboutphotos/${n}`;

type Props = {
  file: string; // exact file name, e.g. "04_left_bride_groom.png"
  alt: string;
  className?: string;
  tilt?: string;
  ratio?: string;
};

export default function Polaroid({
  file,
  alt,
  className = "",
  tilt = "rotate-0",
  ratio = "aspect-[4/5]",
}: Props) {
  return (
    <figure
      className={`bg-white p-2 pb-6 shadow-xl transition-transform duration-300 hover:z-20 hover:rotate-0 hover:scale-105 ${tilt} ${className}`}
    >
      <div className={`overflow-hidden bg-[#e8dfc0] ${ratio}`}>
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img src={photo(file)} alt={alt} className="h-full w-full object-cover" />
      </div>
    </figure>
  );
}