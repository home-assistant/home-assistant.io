// Copy and data of the Home Assistant Link page (src/pages/link/),
// from "Home Assistant Link new web copy proposal" (December 2026).
import type { FaqItem } from "../../components/Faq.astro";
import type { ComparePoint } from "../../components/link/LinkCompare.astro";

// Where every "Try it free" button leads: Nabu Casa's sign-up page.
export const signUp = "https://www.nabucasa.com/link/";

export const renameAnnouncement =
  "/blog/2026/10/02/big-tech-ruined-the-cloud-so-were-renaming-ours/";

export const prices = {
  month: { usd: "$6.50", eur: "€7.50" },
  year: { usd: "$65", eur: "€75" },
};

export const priceTerms =
  "USD prices exclude taxes, while EUR prices include applicable taxes. Prices differ between regions due to varying local market costs and conditions.";

export const compare: {
  ours: { name: string; points: ComparePoint[] };
  theirs: { name: string; points: ComparePoint[] };
} = {
  ours: {
    name: "Home Assistant Link",
    points: [
      { title: "Optional", text: "Your smart home will still work without it." },
      { title: "No lock-in", text: "You can use this service or someone else’s." },
      { title: "Your data’s private", text: "We actively work to never see your data." },
      {
        title: "Funds a nonprofit",
        text: "The majority of net profits go toward funding open source development.",
      },
    ],
  },
  theirs: {
    name: "Big Tech clouds",
    points: [
      { title: "Required", text: "All (or most) features won’t work without it." },
      {
        title: "A walled garden",
        text: "You’re locked into their outages and price increases.",
      },
      { title: "Your data’s monetized", text: "You’re the product." },
      { title: "Funds investors first", text: "Development is an afterthought." },
    ],
  },
};

export const faq: FaqItem[] = [
  {
    question: "How difficult is it to set up remote access?",
    answer:
      "<p>It requires just a couple of clicks. There is no need to worry about configuring ports, security, certificates, or complex networking. After you set up Link in your home, the Home Assistant iOS and Android apps will be automatically configured to work away from home.</p>",
  },
  {
    question: "Can you access my home’s data?",
    answer:
      "<p>No, Link is fully private and end-to-end encrypted. You hold the key, which means we cannot see your data, and your connection is relayed through a server close to your home.</p>",
  },
  {
    question: "Where are your servers?",
    answer:
      "<p>Servers are located around the world, and your Home Assistant system will always talk to the nearest server. Europeans will be connected to European servers, and Americans will connect to American servers, and so on.</p>",
  },
  {
    question: "How do off-site backups work?",
    answer:
      "<p>Once you set up backups, your system will automatically send your latest backup to our server. You get up to 5 GB of total storage for your backup. We cannot access your data, as it is fully encrypted with your personal key.</p>",
  },
  {
    question: "How is media streaming improved?",
    answer:
      "<p>Link provides an extra server to help get your music and camera streams to your mobile device on the go. On some networks where you couldn’t access your streams before, Link can help route your data to you. These streams stay entirely private and encrypted end-to-end.</p>",
  },
  {
    question: "What happens if I need help?",
    answer:
      "<p>Nabu Casa has a support team of real humans ready to help you if you have specific issues with Link. There are also plenty of community resources available to help you configure and make the most of your Home Assistant system.</p>",
  },
  {
    question: "What is voice processing?",
    answer:
      '<p>Link provides speech-to-text (STT) and text-to-speech (TTS) services, supporting more languages with higher accuracy than options you host yourself. These services pair well with the <a href="/voice-pe/">Home Assistant Voice Preview Edition</a>. STT allows your voice to be turned into text that Home Assistant can use to control the home. TTS allows Home Assistant to respond to your questions with a voice in your language.</p>',
  },
  {
    question: "What happens if I cancel?",
    answer:
      "<p>You can cancel at any time, and your smart home will keep working locally. Instructions are even available to help you recreate most of Link’s features yourself.</p>",
  },
  {
    question: "Why is it run by Nabu Casa?",
    answer:
      "<p>Nabu Casa is one of the Open Home Foundation’s commercial partners. Nabu Casa runs Link on behalf of the foundation, which allows it to solely focus on our non-profit mission. Nabu Casa has years of experience and expertise running the subscription.</p>",
  },
  {
    question: "Does my subscription support the open source community?",
    answer:
      "<p>Yes! Nabu Casa contributes the majority of its net profits to the Open Home Foundation, meaning every subscription directly supports the development of projects like Home Assistant, ESPHome, and Music Assistant.</p>",
  },
  {
    question: "Is Home Assistant Link open source?",
    answer:
      '<p>Yes, the integration (<a href="https://github.com/NabuCasa/hass-nabucasa">hass-nabucasa</a>) and the <a href="https://github.com/NabuCasa/snitun">SniTun</a> proxy are both available to review on GitHub.</p>',
  },
  {
    question: "What happened to Home Assistant Cloud?",
    answer: `<p>Home Assistant Link is the new name for Home Assistant Cloud. New name, exact same great service – <a href="${renameAnnouncement}">learn more here</a>.</p>`,
  },
];
