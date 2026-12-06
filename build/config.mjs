export const site = {
  name: 'Knot Alone',
  tagline: 'Psychology, Simplified',
  url: 'https://knotalone.net',
  description:
    "Why do we overthink, cling, shut down, or replay the same conversation 20 times? Knot Alone decodes the psychology behind everyday behavior in short, science-based animated videos, free workbooks and articles. No diagnosing, no shaming. Your brain isn't broken. You're knot alone.",
  locale: 'en',
  // Fill these in when you have them (empty = hidden / "coming soon")
  youtube: 'https://www.youtube.com/channel/UCESxAifucBpS1cRyc96dUIA',
  amazon: {
    'marry-to-don': '',
    'left-at-the-altar': '',
  },
  gscVerification: '', // content of <meta name="google-site-verification">
  bingVerification: '',

  // Analytics. Fill ONE of these in and it starts working on the next deploy.
  //   ga4Id       — Google Analytics 4 measurement ID, e.g. 'G-XXXXXXXXXX'
  //   plausible   — your domain on Plausible, e.g. 'knotalone.net' (cookieless)
  // Leave both empty and the site ships with no tracking at all.
  ga4Id: 'G-LWVR3QE8JS',
  plausible: '',

  // Gumroad store, e.g. 'https://knotalone.gumroad.com' (public store URL,
  // NOT the gumroad.com/products dashboard, which needs a login).
  gumroad: 'https://thoughtkindworkbook.gumroad.com',

  // Where the Readers' Line signup actually goes. Set = a real button that
  // opens it. Empty = the local placeholder form that stores nothing.
  // Swap this one line when you move to MailerLite or Kit.
  newsletterUrl: 'https://thoughtkindworkbook.gumroad.com/subscribe',
  gumroadToolkit: 'https://thoughtkindworkbook.gumroad.com/l/free-toolkit',
  social: {
    Instagram: 'https://instagram.com/knotalone.co',
    Pinterest: 'https://pinterest.com/knotaloneco',
    Facebook: 'https://facebook.com/profile.php?id=61596298298973',
  },
  // Amazon Associates tracking id, e.g. 'knotalone-20'. Set = every Amazon
  // link carries it (clicks + orders show in the Associates report) and the
  // affiliate disclosure appears. Empty = plain links, no disclosure.
  amazonTag: '',

  // Editorial voice of the site. Deliberately NOT a person: the site speaks as
  // Knot Alone, and the novels' pen name is a separate byline that lives on its
  // own page (/author/erena-jabrial/). The link between the two is intended
  // (Heba's decision, Dec 6) — but keep this block the org voice, never a person.
  author: {
    name: 'Knot Alone',
    short:
      'Knot Alone is plain-language educational psychology. Every article is built on published research and lists its sources. Not therapy, diagnosis or medical advice.',
  },
  updated: '2026-11-18',
};
