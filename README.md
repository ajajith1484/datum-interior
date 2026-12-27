# Datum Interior, React clone

A React rebuild of https://datuminterior.framer.website/ with its pages, styles, animations and scroll effects.

    npm install
    npm run dev       # http://localhost:5203
    npm run build     # production files in dist/

- `src/pages` one file per page, `src/sections` the home page sections, `src/components` shared parts
- `src/data` all text: `projects.json`, `content.js`, `site.js`; `public/images` all pictures, stored locally
- `src/sections/houseShader.js` the scroll-driven 3D house, `src/sections/PlanStudy.jsx` the floor plan that draws itself

## Before publishing

- The original is a Framer template. Its text, pictures and the Switzer font belong to their owners, so confirm you have a licence, or replace them.
- The enquiry form is not connected. Set `formEndpoint` in `src/data/site.js`.
- The studio, people, awards, addresses and contact details are the template's sample content. The Privacy and Terms pages still contain its "Note for template users".
- Links such as `/studio` need the host to serve `index.html` for unknown paths.
