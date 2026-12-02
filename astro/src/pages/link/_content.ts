// Copy and data of the Home Assistant Link page (src/pages/link/), as in
// the Link concept artifact, whose copy follows "Home Assistant Link new
// web copy proposal" (December 2026).
import type { ComparePoint } from "../../components/link/LinkCompare.astro";
import type { SpecGroup } from "../../components/link/LinkSpecs.astro";
import type { FaqItem } from "../../components/link/LinkFaq.astro";

// Where every "Get Link" and free trial button leads: Nabu Casa's
// sign-up page.
export const signUp = "https://www.nabucasa.com/link/";

export const renameAnnouncement =
  "/blog/2026/10/02/big-tech-ruined-the-cloud-so-were-renaming-ours/";

export const prices = {
  month: { usd: "$6.50", eur: "€7.50" },
  year: { usd: "$65", eur: "€75" },
};

export const priceNote =
  "USD prices exclude taxes, while EUR prices include applicable taxes. Prices differ between regions due to varying local market costs and conditions.";

export const compareRows: [ComparePoint, ComparePoint][] = [
  [
    { title: "Optional", text: "Your smart home will still work without it." },
    { title: "Required", text: "All (or most) features won’t work without it." },
  ],
  [
    { title: "No lock-in", text: "You can use this service or someone else’s." },
    { title: "A walled garden", text: "You’re locked into their outages and price increases." },
  ],
  [
    { title: "Your data’s private", text: "We actively work to never see your data." },
    { title: "Your data’s monetized", text: "You’re the product." },
  ],
  [
    {
      title: "Funds a nonprofit",
      text: "The majority of net profits go toward funding open source development.",
    },
    { title: "Funds investors first", text: "Development is an afterthought." },
  ],
];

// "Extra features with every subscription".
export const extras = [
  {
    title: "Offsite backup",
    text: "Save an encrypted copy of your setup, so you can restore it if anything goes wrong.",
  },
  {
    title: "Alexa and Google Home",
    text: "Control your Home Assistant devices using the speakers you already own.",
  },
  {
    title: "Smooth streaming",
    text: "Check your cameras and play your music while away, even on tricky networks.",
  },
  {
    title: "Voice processing",
    text: "Build your own voice assistant that understands and speaks over 50 languages.",
  },
  {
    title: "Help from humans",
    text: "Get support with anything Link-related from a dedicated team.",
  },
];

export const peaceOfMind = [
  {
    title: "Safeguard your setup",
    text: "If something goes wrong, you won’t have to start from scratch. Link saves your latest backup off-site, encrypted with your key, with up to 5 GB of storage.",
  },
  {
    title: "Keep an eye on home",
    text: "Check your security camera feeds when you’re out, even on networks where streams usually don’t load. Link helps route them through privately.",
  },
  {
    title: "Listen to Music Assistant on the go",
    text: "Link gives you a simple way to remotely access the music files you store at home.",
  },
  {
    title: "Know help is at hand",
    text: "If you run into problems with Link, Nabu Casa’s support team of real people is ready to help.",
  },
];

export const specs: SpecGroup[] = [
  {
    title: "Remote access",
    rows: [
      {
        term: "Connection",
        text: "Home Assistant opens an outbound TCP connection to Nabu Casa’s SniTun proxy servers. Incoming requests are routed by SNI during the TLS handshake and multiplexed over that connection, so no port forwarding or inbound firewall rules are needed. Off by default; enabled under Settings › Home Assistant Link. Remote URL format: <code>&lt;id&gt;.ui.nabu.casa</code>.",
      },
      {
        term: "Encryption",
        text: "End-to-end TLS using a Let’s Encrypt certificate issued to your instance. The private key is stored only on your Home Assistant system, so traffic stays encrypted while passing through the proxy servers. Certificate issuance can be audited through Certificate Transparency logs.",
      },
      {
        term: "Server locations",
        text: "15 locations across Africa, Asia, Europe, North America, Oceania and South America. Your instance measures latency to each location and is assigned a server based on latency and available capacity.",
      },
      {
        term: "Security controls",
        text: "IP banning with real client IPs (Home Assistant 2026.9 and later). Trusted network authentication is not available over remote access. Remote access is blocked for Home Assistant Core 2021.1.4 and older.",
      },
      {
        term: "Custom domains",
        text: "Home Assistant 2023.9.0 or later. Two CNAME records, <code>home</code> and <code>_acme-challenge.home</code>, pointing to your Link hostname; the certificate is issued through Let’s Encrypt DNS validation. On Cloudflare, records must be set to DNS only. DNSSEC, if enabled, must be fully configured.",
      },
      {
        term: "Companion apps",
        text: "The Home Assistant iOS and Android apps use the Link remote URL and refresh it on launch. Location and sensor updates are sent through a dedicated Link webhook.",
      },
    ],
  },
  {
    title: "Backup",
    rows: [
      {
        term: "Off-site backup",
        text: "Stores your latest automatic backup as a single file of up to 5 GB; older versions are deleted automatically. Encrypted with AES-128 using the key from your backup emergency kit. Nabu Casa does not hold the key and cannot decrypt backups. Stored on Cloudflare servers in West Europe. Requires Home Assistant 2025.1 or later.",
      },
    ],
  },
  {
    title: "Voice",
    rows: [
      {
        term: "Amazon Alexa",
        text: "Home Assistant Smart Home skill with Nabu Casa account linking. You choose which entities are exposed. Supports lights, switches, covers, locks, climate, fans, media players, scenes, scripts, sensors, cameras and more. Works without remote access.",
      },
      {
        term: "Google Assistant",
        text: "Works with Google integration with account linking. Supports lights, switches, covers, locks, climate, fans, humidifiers, vacuums, media players, cameras and more. Locks, alarm panels and doors can require a PIN. Commands run locally over mDNS when on the same network, with cloud fallback.",
      },
      {
        term: "Speech-to-text",
        text: "Cloud speech-to-text powered by Microsoft Azure, with a Soniox engine available in preview through Labs (Home Assistant 2026.9 and later). Nabu Casa does not process, store or log your audio.",
      },
      {
        term: "Text-to-speech",
        text: "Neural voices across a wide range of languages and regional locales, with several voices to choose from for many of them. Together with speech-to-text, Assist supports over 50 languages through Link.",
      },
    ],
  },
  {
    title: "Streaming",
    rows: [
      {
        term: "Cameras (WebRTC)",
        text: "TURN relay servers for WebRTC streams when a direct peer-to-peer connection can’t be established, alongside STUN servers hosted by the Open Home Foundation. Enabled by default when signed in; can be toggled under Settings › Home Assistant Link.",
      },
      {
        term: "Music",
        text: "Plays the music library stored on your Home Assistant system in the Music Assistant app when you’re away from home.",
      },
    ],
  },
  {
    title: "Automation",
    rows: [
      {
        term: "Webhooks",
        text: "Webhook triggers are reachable through a Link webhook URL when “Only accessible from the local network” is turned off. Form and JSON payloads are available in templates as <code>trigger.data</code> and <code>trigger.json</code>.",
      },
    ],
  },
  {
    title: "Support and software",
    rows: [
      {
        term: "Support",
        text: "Ticket-based support from Nabu Casa for Link features, subscriptions, billing and accounts.",
      },
      {
        term: "Open source",
        text: "The client libraries hass-nabucasa and SniTun are open source on GitHub, and the Alexa and Google Assistant integrations are part of Home Assistant Core. Some server components, such as payment processing, are closed source.",
      },
      {
        term: "Compatibility",
        text: "Designed for Home Assistant versions released within the last two years. Some features need newer versions, as noted above.",
      },
      {
        term: "Cancellation",
        text: "Cancel at any time. Home Assistant keeps running locally without Link.",
      },
    ],
  },
];

export const faq: FaqItem[] = [
  {
    question: "How difficult is it to set up remote access?",
    answer:
      "It requires just a couple of clicks. There is no need to worry about configuring ports, security, certificates, or complex networking. After you set up Link in your home, the Home Assistant iOS and Android apps will be automatically configured to work away from home.",
  },
  {
    question: "Can you access my home’s data?",
    answer:
      "No, Link is fully private and end-to-end encrypted. You hold the key, which means we cannot see your data, and your connection is relayed through a server close to your home.",
  },
  {
    question: "Where are your servers?",
    answer:
      "Servers are located around the world, and your Home Assistant system will always talk to the nearest server. Europeans will be connected to European servers, and Americans will connect to American servers, and so on.",
  },
  {
    question: "How do off-site backups work?",
    answer:
      "Once you set up backups, your system will automatically send your latest backup to our server. You get up to 5 GB of total storage for your backup. We cannot access your data, as it is fully encrypted with your personal key.",
  },
  {
    question: "How is media streaming improved?",
    answer:
      "Link provides an extra server to help get your music and camera streams to your mobile device on the go. On some networks where you couldn’t access your streams before, Link can help route your data to you. These streams stay entirely private and encrypted end-to-end.",
  },
  {
    question: "What happens if I need help?",
    answer:
      "Nabu Casa has a support team of real humans ready to help you if you have specific issues with Link. There are also plenty of community resources available to help you configure and make the most of your Home Assistant system.",
  },
  {
    question: "What is voice processing?",
    answer:
      'Link provides speech-to-text (STT) and text-to-speech (TTS) services, supporting more languages with higher accuracy than options you host yourself. These services pair well with the <a href="/voice-pe/">Home Assistant Voice Preview Edition</a>. STT allows your voice to be turned into text that Home Assistant can use to control the home. TTS allows Home Assistant to respond to your questions with a voice in your language.',
  },
  {
    question: "What happens if I cancel?",
    answer:
      "You can cancel at any time, and your smart home will keep working locally. Instructions are even available to help you recreate most of Link’s features yourself.",
  },
  {
    question: "Why is it run by Nabu Casa?",
    answer:
      "Nabu Casa is one of the Open Home Foundation’s commercial partners. Nabu Casa runs Link on behalf of the foundation, which allows it to solely focus on our nonprofit mission. Nabu Casa has years of experience and expertise running the subscription.",
  },
  {
    question: "Does my subscription support the open source community?",
    answer:
      "Yes! Nabu Casa contributes the majority of its net profits to the Open Home Foundation, meaning every subscription directly supports the development of projects like Home Assistant, ESPHome, and Music Assistant.",
  },
  {
    question: "Is Home Assistant Link open source?",
    answer:
      "Yes, the integration (hass-nabucasa) and the SniTun proxy are both available to review on GitHub.",
  },
  {
    question: "What happened to Home Assistant Cloud?",
    answer: `Home Assistant Link is the new name for Home Assistant Cloud. New name, exact same great service – <a href="${renameAnnouncement}">learn more here</a>.`,
  },
];

// "Brought to you by Nabu Casa": the Nabu Casa team, in columns of
// headshots that scroll up at different speeds (seconds per loop, and
// a negative delay to start each column part way). `photo` is the file
// name in src/assets/link/team/; `title` shows under the name on hover.
export const team: {
  duration: number;
  delay: number;
  people: { photo: string; name: string; title: string }[];
}[] = [
  {
    duration: 38,
    delay: 0,
    people: [
      { photo: "daniel-bogisch", name: "Daniel Bogisch", title: "Finance" },
      { photo: "ashton-lafferty", name: "Ashton Lafferty", title: "Support" },
      { photo: "joakim-sorensen", name: "Joakim Sørensen", title: "" },
      { photo: "jacqueline-raaflaub", name: "Jacqueline Raaflaub", title: "" },
      { photo: "zoltan-szekely", name: "Zoltan Szekely", title: "Technical Writer" },
    ],
  },
  {
    duration: 30,
    delay: -7,
    people: [
      { photo: "keith-burzinski", name: "Keith Burzinski", title: "" },
      { photo: "gordon-cameron", name: "Gordon Cameron", title: "" },
      { photo: "pierre-clement", name: "Pierre Clement", title: "Developer & DevOps Engineer" },
      { photo: "uwe-bernitt", name: "Uwe Bernitt", title: "Product" },
      { photo: "tabita-luis", name: "Tabita Luis", title: "People & Culture" },
    ],
  },
  {
    duration: 42,
    delay: -14,
    people: [
      { photo: "krisjanis-lejejs", name: "Krisjanis Lejejs", title: "" },
      { photo: "paulus-schoutsen", name: "Paulus Schoutsen", title: "Founder of Home Assistant, co-founder of Nabu Casa" },
      { photo: "pascal-vizeli", name: "Pascal Vizeli", title: "Founder of Home Assistant OS, co-founder of Nabu Casa" },
      { photo: "maximiliano-pena-roig", name: "Maximiliano Pena-Roig", title: "Customer Support" },
      { photo: "victor-igualada", name: "Víctor Igualada", title: "Software Engineer" },
    ],
  },
  {
    duration: 34,
    delay: -21,
    people: [
      { photo: "andy-gill", name: "Andy Gill", title: "Business Development" },
      { photo: "melanie-vizeli", name: "Melanie Vizeli", title: "Financial Clerk" },
      { photo: "shay-redmond", name: "Shay Redmond", title: "" },
      { photo: "dejan-dolenc", name: "Dejan Dolenc", title: "Software Engineer" },
    ],
  },
  {
    duration: 40,
    delay: -28,
    people: [
      { photo: "carl-olof-albertsson", name: "Carl-Olof Albertsson", title: "VP of Commercial" },
      { photo: "horacio-gonzalez", name: "Horacio Gonzalez", title: "Software Engineer" },
      { photo: "andrew-mcmillan", name: "Andrew McMillan", title: "Technical Program Manager" },
      { photo: "eduardo-lourenco", name: "Eduardo Lourenço", title: "Supply Chain Lead" },
    ],
  },
  {
    duration: 32,
    delay: -3,
    people: [
      { photo: "javier-torres", name: "Javier Torres", title: "" },
      { photo: "ben-bangert", name: "Ben Bangert", title: "Software Engineer" },
      { photo: "tom-quilty", name: "Tom Quilty", title: "Distribution & Go-to-Market" },
      { photo: "kristian-wightwick", name: "Kristian Wightwick", title: "Digital Marketing Manager" },
    ],
  },
];
