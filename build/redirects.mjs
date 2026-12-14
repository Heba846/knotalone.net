// Retired pages that Google still lists. GitHub Pages cannot send a 301, so
// each retired path gets a noindex page that meta-refreshes and JS-replaces to
// the page that replaced it, with a canonical pointing at the target.
// Run after build/build.mjs, from the deploy workflow.
import { mkdir, writeFile } from 'node:fs/promises';
import path from 'node:path';

const OUT = path.resolve(import.meta.dirname, '..', 'dist');

const REDIRECTS = [
  ['/workbooks/adhd-day-designer/', '/workbooks/'],
  ['/workbooks/anxious-to-secure/', '/workbooks/'],
  ['/workbooks/breakup-decompression/', '/workbooks/'],
  ['/workbooks/overthinking-reset/', '/workbooks/'],
  ['/kids/my-worry-is-a-balloon/', '/kids/'],
  ['/kids/no-is-a-whole-sentence/', '/kids/'],
];

for (const [from, to] of REDIRECTS) {
  const dir = path.join(OUT, from.replace(/^\/|\/$/g, ''));
  await mkdir(dir, { recursive: true });
  await writeFile(
    path.join(dir, 'index.html'),
    `<!doctype html>
<html lang="en">
<head>
  <meta charset="utf-8">
  <meta name="viewport" content="width=device-width, initial-scale=1">
  <title>This page has moved | Knot Alone</title>
  <meta name="description" content="This page has moved to its replacement on knotalone.net. Follow the link to continue.">
  <meta name="robots" content="noindex,follow">
  <link rel="canonical" href="https://knotalone.net${to}">
  <meta http-equiv="refresh" content="0; url=${to}">
  <script>location.replace(${JSON.stringify(to)});</script>
</head>
<body>
  <h1>This page has moved</h1>
  <p><a href="${to}">Continue to the current page</a>.</p>
</body>
</html>
`
  );
}
console.log(`✶ wrote ${REDIRECTS.length} legacy redirect pages`);
