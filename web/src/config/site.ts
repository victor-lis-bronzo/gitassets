// Public address of this site. Override it with NEXT_PUBLIC_BASE_URL.
export const SITE_URL = (
  process.env.NEXT_PUBLIC_BASE_URL || "http://localhost:3000"
).replace(/\/+$/, "");

export const AUTHOR_URL = "https://github.com/victor-lis-bronzo";

// Card shown on the home page and in link previews. It must exist in the database.
export const FEATURED_CARD_URL = `${SITE_URL}/api/card/cmjhew7bb00032ajvo8q4vzpw`;
