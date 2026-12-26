/** Every business detail lives here. Phone numbers: country code first, digits only. */
export const site = {
  name: "Tech Solve Park",
  founder: "Zuhair Hassan",
  tagline: "Every tech problem, solved in one place",
  city: "Islamabad",
  country: "Pakistan",
  whatsapp: "923377039090",
  email: "buildwithhy@gmail.com",
  instagram: "https://www.instagram.com/techsolvepark/",
};

export const whatsappDisplay = "+92 337 7039090";
export const whatsappLink = (text?: string) =>
  `https://wa.me/${site.whatsapp}${text ? `?text=${encodeURIComponent(text)}` : ""}`;

/** The windows on the hero building and the checkboxes on the contact form. */
export const problems = [
  { id: "no-website", label: "I have no website" },
  { id: "slow-website", label: "My website is slow" },
  { id: "online-store", label: "I want to sell online" },
  { id: "not-on-google", label: "I am not on Google" },
  { id: "social", label: "My page is quiet" },
  { id: "ads", label: "I need video ads" },
  { id: "app-idea", label: "I have an app idea" },
  { id: "logo", label: "I need a logo" },
  { id: "slow-device", label: "My laptop is slow" },
  { id: "security", label: "I fear being hacked" },
] as const;

export const services = [
  {
    id: "websites",
    name: "Websites",
    line: "Business sites, online stores, portfolios and landing pages.",
    detail:
      "Your page on Facebook is a rented shop. A website is the one place online that carries your name and follows your rules.",
    included: [
      "Design and build, made for phones first",
      "A WhatsApp button, your hours and your address",
      "Small images and quick loading",
      "Your free Google Business Profile, set up",
    ],
    ask: "Customers ask for your link and you send a Facebook page.",
  },
  {
    id: "apps",
    name: "Mobile apps",
    line: "From a rough idea to a small version people can use.",
    detail:
      "Pick one problem and solve it well. We draw the screens before anyone pays for code, then launch small and learn from real users.",
    included: [
      "Screens you can tap through before the build",
      "A first version with one clear job",
      "Changes based on what users do",
    ],
    ask: "You have an app idea and no team to build it.",
  },
  {
    id: "marketing",
    name: "Digital marketing",
    line: "Social media, video ads and search, run for you.",
    detail:
      "A good page still needs people to see it. We plan the posts, make the videos, run the ads and show you what came back.",
    included: [
      "Facebook, Instagram, TikTok and YouTube pages, managed",
      "Short video ads, scripted and edited",
      "Paid campaigns on Facebook, Instagram and Google",
      "Search engine optimisation for your website",
      "A simple report of what you spent and what it brought",
    ],
    ask: "You post every week and only your friends like it.",
  },
  {
    id: "design",
    name: "Design",
    line: "Logos, brand colours and posts that look like one business.",
    detail:
      "Your sign, your page and your invoice should look like they came from the same shop. We draw the logo, then make the files each place needs.",
    included: [
      "A logo for light and dark backgrounds",
      "Profile picture, covers and invoice versions",
      "Social posts in your own colours",
    ],
    ask: "Every post you share uses a different font.",
  },
  {
    id: "support",
    name: "IT support",
    line: "Slow laptops, hacked accounts and everything between.",
    detail:
      "A slow phone may only need a clean-up, and one setting can keep a stolen code from opening your account. We find the cause, fix it and show you how to avoid it.",
    included: [
      "Slow phone and laptop clean-up",
      "Two-step verification on your accounts",
      "Website updates and backups",
    ],
    ask: "You are about to buy a new phone because the old one is slow.",
  },
] as const;
