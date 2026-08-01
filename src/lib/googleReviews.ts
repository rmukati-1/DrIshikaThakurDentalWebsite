import { CLINIC, REVIEWS } from "../app/clinicData";

export interface ReviewItem {
  name: string;
  text: string;
  rating: number;
  date: string;
  avatar: string;
}

export interface GoogleReviewData {
  rating: number;
  reviewCount: number;
  reviews: ReviewItem[];
}

/** Snapshot of the Google Business profile, used until the live fetch succeeds. */
export const REVIEW_FALLBACK: GoogleReviewData = {
  rating: Number(CLINIC.rating),
  reviewCount: CLINIC.reviewCount,
  reviews: REVIEWS,
};

const API_KEY = import.meta.env.VITE_GOOGLE_PLACES_KEY;
const PLACE_ID = import.meta.env.VITE_GOOGLE_PLACE_ID;

const CACHE_KEY = "ys_google_reviews_v2";
const CACHE_TTL_MS = 6 * 60 * 60 * 1000; // re-fetch at most every 6 hours to save API quota

interface PlacesReview {
  rating?: number;
  text?: { text?: string };
  relativePublishTimeDescription?: string;
  authorAttribution?: { displayName?: string; photoUri?: string };
}

interface PlacesResponse {
  rating?: number;
  userRatingCount?: number;
  reviews?: PlacesReview[];
}

function initialsAvatar(name: string) {
  return `https://ui-avatars.com/api/?name=${encodeURIComponent(name)}&background=1f3c68&color=f4efe3&bold=true`;
}

function readCache(): GoogleReviewData | null {
  try {
    const raw = localStorage.getItem(CACHE_KEY);
    if (!raw) return null;
    const { ts, data } = JSON.parse(raw) as { ts: number; data: GoogleReviewData };
    if (Date.now() - ts > CACHE_TTL_MS) return null;
    return data;
  } catch {
    return null;
  }
}

function writeCache(data: GoogleReviewData) {
  try {
    localStorage.setItem(CACHE_KEY, JSON.stringify({ ts: Date.now(), data }));
  } catch {
    /* storage full or blocked — live data still shows for this visit */
  }
}

/**
 * Fetches the live rating, review count and latest reviews from the
 * Google Places API (New). Requires VITE_GOOGLE_PLACES_KEY and
 * VITE_GOOGLE_PLACE_ID in .env — returns null (fallback data is used)
 * when they are not configured or the request fails.
 */
export async function fetchGoogleReviews(): Promise<GoogleReviewData | null> {
  if (!API_KEY || !PLACE_ID) return null;

  const cached = readCache();
  if (cached) return cached;

  try {
    const res = await fetch(`https://places.googleapis.com/v1/places/${PLACE_ID}?languageCode=en`, {
      headers: {
        "X-Goog-Api-Key": API_KEY,
        "X-Goog-FieldMask": "rating,userRatingCount,reviews",
      },
    });
    if (!res.ok) return null;
    const place = (await res.json()) as PlacesResponse;

    const liveReviews: ReviewItem[] = (place.reviews ?? [])
      .filter(r => r.text?.text && (r.rating ?? 0) >= 4)
      .map(r => {
        const name = r.authorAttribution?.displayName ?? "Google user";
        return {
          name,
          text: r.text!.text!,
          rating: r.rating ?? 5,
          date: r.relativePublishTimeDescription ?? "Google Review",
          avatar: r.authorAttribution?.photoUri || initialsAvatar(name),
        };
      });

    const data: GoogleReviewData = {
      rating: place.rating ?? REVIEW_FALLBACK.rating,
      reviewCount: place.userRatingCount ?? REVIEW_FALLBACK.reviewCount,
      // Places API returns at most 5 reviews — top up with the snapshot so the grid stays full
      reviews:
        liveReviews.length > 0
          ? [...liveReviews, ...REVIEW_FALLBACK.reviews.filter(f => !liveReviews.some(l => l.name === f.name))].slice(0, 8)
          : REVIEW_FALLBACK.reviews,
    };

    writeCache(data);
    return data;
  } catch {
    return null;
  }
}
