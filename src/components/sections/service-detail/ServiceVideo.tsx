export default function ServiceVideo({ src, title }: { src: string; title: string }) {
  if (!src) return null;
  return (
    <section className="px-6 py-10 pb-24 text-center">
      <h2 className="text-3xl font-bold text-[#0f3d2e]">Watch Our Work</h2>
      <div className="mx-auto mt-6 aspect-video max-w-4xl overflow-hidden rounded-2xl border-2 border-[#e6c066] shadow-xl">
        <iframe src={src} title={title} allowFullScreen className="h-full w-full" />
      </div>
    </section>
  );
}