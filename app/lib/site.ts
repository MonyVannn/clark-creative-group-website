// The one place the site's public address and contact email live.
export const SITE_URL = "https://www.clarkcreative.group";
export const CONTACT_EMAIL = "contact@clarkcreative.group";

// Where the site's three forms post (the footer message, the contact message, the call request).
// It is Roger and Hattie's own forms service (repo: clarkcreative-forms), which takes the same
// fields and answers the same way as the /api routes in this repo. Those routes are left in place.
// The service only accepts posts from the site's own addresses and from localhost:3000.
export const FORMS_API = "https://forms.clarkcreative.group/api";

// The one sentence that says what the company is. It is the h1 on Home and the page description.
export const WHAT_WE_ARE =
  "Clark Creative Group is a design studio and advisory. We design the story a business tells, the spaces it lives in, and the systems that run it.";

// The share image (app/opengraph-image.jpg). Pages that set their own
// openGraph block must name it, or links to them share with no picture.
export const SHARE_IMAGE = {
  url: "/opengraph-image.jpg",
  width: 1200,
  height: 630,
  alt: "Clark Creative Group. Story, space and system, drawn as one whole picture.",
};
