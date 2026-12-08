import { notFound } from "next/navigation";

/**
 * Catches any unknown path inside a locale so the localized 404 page renders
 * inside the locale layout (correct direction, dictionary and provider).
 */
export default async function LocaleCatchAll() {
  notFound();
}
