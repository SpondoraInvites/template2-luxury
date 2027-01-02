/* ============================================================
   IVORY BOTANICAL — LUXURY TEMPLATE · CLIENT CONFIG
   ------------------------------------------------------------
   Everything a client personalises lives in this one object.
   Fill it in, save, deploy. No other file needs editing.
   ============================================================ */

const INVITE_CONFIG = {
  /* ---------- Motion ----------
     "always" — the full cinematic motion plays for every guest (default).
     "honor"  — guests whose device asks for reduced motion
                (prefers-reduced-motion) get a still, instant version:
                no curtains, no petals, no scroll effects.            */
  motion: "always",

  /* ---------- Curtain opening ----------
     Soft champagne curtains part to reveal the invitation. The tap
     that opens them also starts the music (browsers need a tap
     before audio). Set enabled: false to land straight on the hero. */
  intro: {
    enabled: true,          // false → skip the curtains entirely
    autoOpen: true,         // true → the curtains part on their own shortly
                            // after landing (no tap needed; music waits
                            // for the guest's first tap instead)
    oncePerSession: false,  // true → the curtains only greet each guest
                            // once per browser session
  },

  /* ---------- Flowing petals ----------
     Set false to remove the drifting petal canvas entirely.        */
  petals: true,

  /* ---------- Guided auto-scroll ----------
     A second after the invitation opens, the page starts scrolling
     gently on its own. Any manual scroll pauses it; after the guest
     stops for 5 seconds it carries on from where they left off.
     Set enabled: false to turn the guided scroll off.              */
  autoScroll: {
    enabled: true,
    delay: 2000,       // ms after the curtains finish opening before scrolling starts
    resumeDelay: 5000, // ms of quiet after a manual scroll before resuming
    speed: 60,         // px per second
  },

  /* ---------- Couple ---------- */
  couple: {
    name1: "Md Hasibur Rahman",
    name2: "Sadia Hossen",
    initials: "H&S",           // monogram crest (intro, hero, footer)
    hashtag: "#HasiburAndSadia",
  },

  /* ---------- Ceremony / occasion ---------- */
  // Reception datetime — local time. Countdown, calendar links and the
  // displayed date all derive from this one value.
  weddingDateTime: "2027-03-27T13:30:00+06:00",
  dateDisplay: "Saturday, 27 March 2027",
  city: "Savar, Dhaka",

  /* ---------- Opening blessing ---------- */
  // Any one-line blessing, or replace with a quote. Leave "" to hide.
  blessing: "بِسْمِ اللَّهِ الرَّحْمَٰنِ الرَّحِيمِ",

  /* ---------- Families / welcome ---------- */
  welcome: {
    parents1: "Son of Md Minas Uddin & Rabeya Begum",
    parents2: "Daughter of Md Delowar Hossen & Farida Akter",
    inviteLine:
      "request the honour of your presence at their reception celebration, as they begin a beautiful new chapter together.",
  },

  /* ---------- A line beneath the welcome (script font) ----------
     Leave "" to hide. */
  epigraph: "Two souls, one garden — forever in bloom.",

  /* ---------- Countdown ---------- */
  countdownNote: "until we say \u201CYes\u201D \u2014 In Shaa Allah",

  /* ---------- Events ----------
     Each event becomes one arch-topped card. Add or remove freely.
     "mapQuery" is what gets searched on Google Maps (name or lat,lng).
     For the calendar button, each event needs date (YYYY-MM-DD),
     start/end (HH:MM, 24h, venue local time) and a timezone.       */
  events: [
    {
      tag: "Reception",
      name: "Reception",
      tagline: "join us for an afternoon of celebration & blessings",
      date: "Saturday, 27 March 2027",
      time: "1:30 PM onwards",
      venue: "Suchona Party Palace",
      address: "Avenue Junayad Tower, 7, 1 Thana Rd, Savar 1340",
      mapQuery: "23.838016,90.251002",
      calDate: "2027-03-27",
      calStart: "13:30",
      calEnd: "23:00",
      calTz: "Asia/Dhaka",
    },
  ],

  /* ---------- Venue / map ----------
     Shown in the map section (usually your main event). */
  venue: {
    name: "Suchona Party Palace",
    address: "Avenue Junayad Tower, 7, 1 Thana Rd, Savar 1340",
    mapQuery: "23.838016,90.251002",
    mapZoom: 15,
  },

  /* ---------- Custom sections (the Luxury signature) ----------
     Any number of extra sections, rendered between the gallery and
     the venue map. Four layouts:
       { layout: "quote", quote, source }
       { layout: "text",  eyebrow, title, text, note? }
       { layout: "cards", eyebrow, title, note?,
         cards: [{ kicker, title, text, swatches: ["#hex", …] }] }
       { layout: "faq",   eyebrow, title, items: [{ q, a }] }
     Remove an entry to drop the section. Add your own the same way. */
  customSections: [
    {
      layout: "quote",
      quote:
        "And among His signs is this: that He created for you mates from among yourselves, that you may find tranquillity in them; and He has put love and mercy between your hearts.",
      source: "Surah Ar-Rum · 30:21",
    },
    {
      layout: "faq",
      eyebrow: "Before You Ask",
      title: "Good to Know",
      items: [
        {
          q: "What about gifts?",
          a: "Your presence is the greatest gift of all. If you would still like to bless us, a small contribution to our first home will be received with love and gratitude.",
        },
        {
          q: "Will there be photography?",
          a: "Yes — our photographers will quietly roam the afternoon. Dress ready; the albums will be shared with everyone who joins.",
        },
        {
          q: "Can we bring the children?",
          a: "Absolutely — the little ones are part of the joy. A supervised kids' corner with snacks and games will be waiting.",
        },
      ],
    },
  ],

  /* ---------- Background music ----------
     Replace assets/music/theme.mp3 with the client's song (mp3, ≤2 MB
     is ideal). "autoplay" starts it on the tap that opens the
     curtains — browsers block silent autoplay, so this is the
     smoothest allowed behaviour.                                    */
  music: {
    enabled: true,
    src: "assets/music/theme.mp3",
    autoplay: true,
  },

  /* ---------- Closing ---------- */
  closing: "With love and prayers, we await your presence",
  credit: "Crafted with \u2665 \u2014 Spondora Invites",

  /* ---------- Studio social links ----------
     Icon links shown in the footer above the credit. Leave "" to
     hide a link (unused icons disappear automatically).             */
  social: {
    instagram: "https://www.instagram.com/spondora_invites/",
    facebook: "https://www.facebook.com/profile.php?id=61594435060189",
  },

  /* ---------- Bangla (বাংলা) ----------
     Mirror of the client-visible content, shown when the visitor
     switches to Bangla via the EN/বাং toggle (top-right). Objects
     merge over the English values above key by key — any field you
     omit falls back to its English value. Arrays (events, photos…)
     replace wholesale. Delete this whole block to hide the toggle
     and ship an English-only invite.
     Tip: write numerals (dates, times, addresses) in Bangla digits
     here — generated numerals (countdown, footer date) convert
     automatically.                                                  */
  bn: {
    couple: {
      name1: "মোঃ হাসিবুর রহমান",
      name2: "সাদিয়া হোসেন",
    },
    dateDisplay: "শনিবার, ২৭ মার্চ ২০২৭",
    city: "সাভার, ঢাকা",

    welcome: {
      parents1: "পুত্র — মোঃ মিনাছ উদ্দিন ও রাবেয়া বেগম",
      parents2: "কন্যা — মোঃ দেলোয়ার হোসেন ও ফরিদা আক্তার",
      inviteLine:
        "আপনাদের সৌভাগ্য ও আশীর্বাদে তাঁরা শুরু করতে যাচ্ছে জীবনের নতুন অধ্যায় — সেই আয়োজনে আপনাদের আন্তরিক আমন্ত্রণ।",
    },

    epigraph: "দুটি প্রাণ, এক বাগান — চিরদিনের ফুলেল শুভেচ্ছায়",

    countdownNote: "একসাথে \u201Cহ্যাঁ\u201D বলার সেই মুহূর্ত পর্যন্ত — ইনশাআল্লাহ",

    events: [
      {
        tag: "রিসেপশন",
        name: "রিসেপশন",
        tagline: "উদযাপন ও দোয়ার এক দুপুরে আপনাকে স্বাগতম",
        date: "শনিবার, ২৭ মার্চ ২০২৭",
        time: "দুপুর ১:৩০টা থেকে",
        venue: "সুচনা পার্টি প্যালেস",
        address: "অ্যাভেনিউ জুনায়াদ টাওয়ার, ৭, ১ থানা রোড, সাভার ১৩৪০",
        mapQuery: "23.838016,90.251002",
        calDate: "2027-03-27",
        calStart: "13:30",
        calEnd: "23:00",
        calTz: "Asia/Dhaka",
      },
    ],

    venue: {
      name: "সুচনা পার্টি প্যালেস",
      address: "অ্যাভেনিউ জুনায়াদ টাওয়ার, ৭, ১ থানা রোড, সাভার ১৩৪০",
    },

    customSections: [
      {
        layout: "quote",
        quote: "আর তাঁর নিদর্শনাবলির মধ্যে রয়েছে, তিনি তোমাদের জন্য তোমাদের মধ্য থেকেই সঙ্গিনী সৃষ্টি করেছেন, যাতে তোমরা তাদের কাছে প্রশান্তি পাও। আর তিনি তোমাদের মধ্যে ভালোবাসা ও দয়া সৃষ্টি করেছেন।",
        source: "সূরা আর-রূম · ৩০:২১",
      },
      {
        layout: "faq",
        eyebrow: "আপনার প্রশ্ন",
        title: "জেনে রাখুন",
        items: [
          {
            q: "উপহার নিয়ে কী করব?",
            a: "আপনাদের উপস্থিতিই আমাদের সবচেয়ে বড় উপহার। তবু আশীর্বাদ জানাতে ইচ্ছুক হলে, নতুন সংসার গড়ার ছোট্ট অংশীদারত্ব ভালোবাসার সাথে গ্রহণ করব।",
          },
          {
            q: "ছবি তোলা হবে কি?",
            a: "হ্যাঁ — আমাদের আলোকচিত্রীরা সারাদিন নিঃশব্দে ঘুরে বেড়াবেন। সাজানো থাকুন; অ্যালবাম সবার সাথে শেয়ার করা হবে।",
          },
          {
            q: "বাচ্চাদের নিয়ে আসা যাবে?",
            a: "অবশ্যই — ছোটরা তো আনন্দের অংশ। নাস্তা আর খেলায় মেতে থাকার জন্য আলাদা কর্নার থাকবে।",
          },
        ],
      },
    ],

    closing: "ভালোবাসা ও দোয়ায়, আপনাদের উপস্থিতির অপেক্ষায়",
    credit: "♥ দিয়ে নির্মিত — স্পন্দোরা ইনভাইটস",
  },
};

/* Export for reuse; safe to ignore in the browser. */
if (typeof module !== "undefined") {
  module.exports = INVITE_CONFIG;
}
