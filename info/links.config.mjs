// ─────────────────────────────────────────────────────────────────────────────
//  gazijarin.com/links: your link-in-bio page
//
//  This is the only file you need to edit. Change a link, reorder sections,
//  add or remove buttons, then commit. The page rebuilds and deploys on push.
//
//  YouTube updates itself: a GitHub Action checks your channel every few hours
//  and redeploys when you post a new video. To feature a specific video
//  instead of your newest one, paste its link into `youtube.pinnedVideo`.
//
//  Icons available: youtube, instagram, tiktok, github, linkedin, spotify,
//  pinterest, medium, email, work, shop, art, web, press, writing, handshake
// ─────────────────────────────────────────────────────────────────────────────

export default {
  // Top of the page and link previews (WhatsApp, iMessage, etc.)
  name: "Gazi Jarin",
  handle: "@gazi.ai",
  bio: "software engineer & artist", // not shown on the page; used in link previews
  location: "nyc + toronto",
  website: { label: "gazijarin.com", url: "https://www.gazijarin.com/" },
  avatar: "/info-assets/avatar.jpg", // square photo; replace the file to change it

  // Shown right under your name, each with a copy button.
  contact: [
    { icon: "work", label: "business", email: "gazi@select.co" },
    { icon: "email", label: "personal", email: "gazijarin@gmail.com" },
  ],

  // Round icons in the header. `hideIn: ["IN"]` hides an icon for visitors in
  // India (TikTok is banned there, so the link would be a dead end).
  socials: [
    { icon: "instagram", label: "Instagram", url: "https://www.instagram.com/gazisj/" },
    { icon: "tiktok", label: "TikTok", url: "https://www.tiktok.com/@gazi.ai", hideIn: ["IN"] },
    { icon: "youtube", label: "YouTube", url: "https://www.youtube.com/channel/UCk_7zwoUPjV4VbofWhHbJZg" },
    { icon: "linkedin", label: "LinkedIn", url: "https://www.linkedin.com/in/gazijarin/" },
  ],

  youtube: {
    channelId: "UCk_7zwoUPjV4VbofWhHbJZg",
    // Leave empty to always show your newest video.
    // Or paste a link, e.g. "https://www.youtube.com/watch?v=y3IEfRuUuVg"
    pinnedVideo: "",
  },

  // Sections appear in this order. Move a whole { ... } block to reorder.
  // `highlight: true` gives a button a green outline so it stands out.
  sections: [
    { type: "youtube", title: "latest on youtube" },
    {
      title: "featured",
      links: [
        {
          icon: "shop",
          title: "shop my favorites",
          subtitle: "desk set-up, skincare, fashion",
          url: "https://shopmy.us/shop/gazi?Section_id=550688&tab=collections",
          highlight: true,
        },
        {
          icon: "press",
          title: "gazi <> innovating canada",
          subtitle: "mediaplanet interview on code, culture & redefining engineering",
          url: "https://www.innovatingcanada.ca/future-of-engineering-2026/code-culture-and-redefining-engineering/",
        },
      ],
    },
    {
      title: "more of me",
      links: [
        { icon: "github", title: "github", subtitle: "code for my strange little projects", url: "https://github.com/gazijarin" },
        { icon: "art", title: "gazi's art", subtitle: "my art stuff", url: "https://www.gazijarin.com/art" },
        { icon: "writing", title: "writing", subtitle: "i sometimes write about tech and science", url: "https://medium.com/@gazijarin.ai" },
        { icon: "spotify", title: "spotify", subtitle: "yes i have a gradient descent playlist", url: "https://open.spotify.com/user/12164434532" },
        { icon: "pinterest", title: "pinterest", subtitle: "yes i have a rothko board", url: "https://pin.it/3QhnO6l" },
      ],
    },
  ],
};
