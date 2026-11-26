import { REVIEWS as MANUAL, REVIEWS_SUMMARY as MANUAL_SUMMARY } from "@/data/reviews";
import type { Review } from "@/data/reviews";

type Result = { reviews: Review[]; summary: string };

// Ignore the template placeholders so they never reach the live site
const isPlaceholder = (r: Review) =>
  r.name.startsWith("Client Name") || r.text.startsWith("Replace this");

const manual = (): Result => ({
  reviews: MANUAL.filter((r) => !isPlaceholder(r)),
  summary: MANUAL_SUMMARY,
});

export async function getReviews(): Promise<Result> {
  const key = process.env.GOOGLE_PLACES_API_KEY;
  const placeId = process.env.GOOGLE_PLACE_ID;
  if (!key || !placeId) return manual();

  try {
    const res = await fetch(`https://places.googleapis.com/v1/places/${placeId}`, {
      headers: {
        "X-Goog-Api-Key": key,
        "X-Goog-FieldMask": "rating,userRatingCount,reviews",
      },
      next: { revalidate: 60 * 60 * 24 },
    });
    if (!res.ok) throw new Error(String(res.status));
    const data = await res.json();

    const reviews: Review[] = (data.reviews ?? [])
      .map((r: any) => ({
        name: r.authorAttribution?.displayName ?? "Google user",
        text: r.text?.text ?? r.originalText?.text ?? "",
        type: r.relativePublishTimeDescription ?? "Google review",
        url: r.googleMapsUri ?? "",
      }))
      .filter((r: Review) => r.text);

    if (reviews.length === 0) return manual();

    return {
      reviews,
      summary: data.rating
        ? `Rated ${data.rating.toFixed(1)} from ${data.userRatingCount} Google reviews`
        : MANUAL_SUMMARY,
    };
  } catch {
    return manual();
  }
}