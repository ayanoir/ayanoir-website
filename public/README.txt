# ayanoir website v4 (Home + Blog layout)

## Files
- `index.html`: Home page
- `blog.html`: Blog page (currently an empty-state layout)
- `style.css`: shared styling
- image files: profile, gallery, and social assets

## Preview
Open `index.html` or `blog.html` in a browser.
The Home / Blog navigation links connect the two pages.

## Important: publishing and future posting
This version adds the page layout only. It does NOT yet include a secure admin login,
database, image upload, or publish/edit/delete functions.

To support private posting and public reading, the site needs a server-side setup.
Because the current site is uploaded as static HTML directly to Cloudflare Pages,
the next implementation step is to move to a deployment method that supports
Cloudflare Pages Functions or a Cloudflare Worker, then configure authentication,
a database (such as D1), and image storage (such as R2).

Do not publish an admin page that only hides controls in browser JavaScript:
that is not secure authentication.
