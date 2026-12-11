import { site } from "@/lib/site";

/**
 * Product Hunt badge with the live upvote score.
 * Set NEXT_PUBLIC_PRODUCTHUNT_POST_ID (and NEXT_PUBLIC_PRODUCTHUNT_URL) after you launch on Product Hunt.
 * Hidden until the post ID is set.
 */
export function ProductHuntBadge({ theme = "dark" }: { theme?: "dark" | "light" | "neutral" }) {
  const id = site.integrations.productHuntPostId;
  if (!id) return null;
  const href = site.integrations.productHuntUrl || "https://www.producthunt.com/";
  return (
    <a href={href} target="_blank" rel="noopener noreferrer" className="inline-block">
      {/* eslint-disable-next-line @next/next/no-img-element */}
      <img
        src={`https://api.producthunt.com/widgets/embed-image/v1/featured.svg?post_id=${encodeURIComponent(id)}&theme=${theme}`}
        alt="TORQIEVO on Product Hunt"
        width={250}
        height={54}
        loading="lazy"
        style={{ width: 250, height: 54 }}
      />
    </a>
  );
}
