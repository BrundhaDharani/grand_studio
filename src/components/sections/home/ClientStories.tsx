import { REVIEWS, REVIEWS_SUMMARY } from "@/data/reviews";

function Stars() {
  return (
    <div className="flex gap-1" aria-label="5 out of 5 stars">
      {Array.from({ length: 5 }).map((_, i) => (
        <svg key={i} width="18" height="18" viewBox="0 0 24 24" fill="#e8b93a" aria-hidden="true">
          <path d="M12 2l3.1 6.3 6.9 1-5 4.9 1.2 6.8L12 17.8 5.8 21l1.2-6.8-5-4.9 6.9-1z" />
        </svg>
      ))}
    </div>
  );
}

export default function ClientStories() {
  if (REVIEWS.length === 0) return null;

  return (
    <section
      className="bg-[#fdf3e2] px-5 py-12 sm:py-16 lg:bg-[url('/images/Background/Elegant%20Botanical%20Wave%20Banner.png')] lg:bg-[length:100%_100%] lg:bg-center lg:bg-no-repeat lg:py-20"
      /* The file name has spaces, so each space is written as %20.
         Tip: rename it to elegant-botanical-wave-banner.png and update this path */
    >
      <div className="mx-auto max-w-7xl">
        <p className="text-center text-sm font-semibold tracking-[0.3em] text-[#c99a1f]">
          WHAT OUR CLIENTS SAY
        </p>
        <h2 className="mt-3 text-center font-[family-name:var(--font-display)] text-3xl font-bold text-[#0f3d26] sm:text-4xl">
          Client Stories
        </h2>
        {REVIEWS_SUMMARY && (
          <p className="mt-3 text-center text-[#0f3d26]/75">{REVIEWS_SUMMARY}</p>
        )}

        <div className="mt-12 grid gap-6 md:grid-cols-2 lg:grid-cols-3">
          {REVIEWS.map((r, i) => (
            <article
              key={`${r.name}-${i}`}
              className="flex flex-col rounded-2xl border border-[#e3b341]/50 bg-white p-6 shadow-md transition-transform duration-300 hover:-translate-y-1 sm:p-8"
            >
              <Stars />

              <p className="mt-4 line-clamp-6 leading-relaxed text-[#0f3d26]/85">
                &ldquo;{r.text}&rdquo;
              </p>

              {r.url && (
                <a
                  href={r.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="mt-3 text-sm font-medium text-[#c99a1f] hover:underline"
                >
                  Read full review on Google &#8599;
                </a>
              )}

              <div className="mt-auto border-t border-[#0f3d26]/10 pt-4">
                <p className="mt-4 font-semibold text-[#0f3d26]">{r.name}</p>
                <p className="text-sm text-[#c99a1f]">Google review</p>
                {r.type && (
                  <p className="text-sm italic text-[#0f3d26]/60">{r.type}</p>
                )}
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}