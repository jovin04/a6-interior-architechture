import { company } from "@/data/legal";

// How long enquiry details are kept. Confirm this matches what the company really does.
const retention = "24 months";

export const privacyIntro = `${company.name} respects your privacy. This policy explains what personal information we collect through this website, how we use it, and the choices you have.`;

export const privacySections = [
  {
    id: "information-we-collect",
    title: "Information we collect",
    paragraphs: ["We collect the following kinds of information:"],
    list: [
      "Details you give us through the contact form: your name, phone number, email address, project location, project type, budget range and message",
      "Details you share when you email, call or message us, including information about your property or project",
      "Technical information collected automatically, such as your IP address, browser, device and the pages you visit",
    ],
  },
  {
    id: "how-we-use",
    title: "How we use your information",
    paragraphs: ["We use your information to:"],
    list: [
      "respond to your enquiry and arrange consultations",
      "prepare proposals and quotations",
      "improve the website and understand which content is useful",
      "keep the website secure and prevent spam or misuse",
      "meet our legal and accounting obligations",
    ],
  },
  {
    id: "cookies",
    title: "Cookies and analytics",
    paragraphs: [
      "Cookies are small files stored on your device. This website may use cookies that are needed for it to work, and may use analytics tools to learn how visitors use it. Analytics information is used in summary form to improve the website.",
      "You can block or delete cookies in your browser settings. Some parts of the website may not work properly if you do.",
    ],
  },
  {
    id: "sharing",
    title: "Sharing your information",
    paragraphs: [
      "We do not sell your personal information. We share it only with:",
    ],
    list: [
      "service providers who help us run the website, such as website hosting, email delivery and analytics, who may only use it to provide their services to us",
      "professionals we work with on your project, such as consultants or contractors, when you have asked us to proceed",
      "authorities or other parties when the law requires us to",
    ],
  },
  {
    id: "third-party",
    title: "Third-party services",
    paragraphs: [
      "This website includes services from other companies, such as an embedded map and a WhatsApp chat link. When you use them, those companies may collect information under their own privacy policies, which we do not control.",
    ],
  },
  {
    id: "retention",
    title: "How long we keep your information",
    paragraphs: [
      `We keep enquiry details for as long as we need them to respond to you and follow up, normally up to ${retention}. If you become a client, we keep project records for as long as needed for the work and for legal and accounting purposes. You can ask us to delete your information sooner.`,
    ],
  },
  {
    id: "security",
    title: "Keeping your information secure",
    paragraphs: [
      "We take reasonable steps to protect your information, including restricting access to it and using secure connections. No method of transmission or storage is completely secure, so we cannot guarantee absolute security.",
    ],
  },
  {
    id: "your-rights",
    title: "Your rights",
    paragraphs: [
      "Depending on where you live, you may have the right to:",
    ],
    list: [
      "ask what personal information we hold about you",
      "ask us to correct or update it",
      "ask us to delete it",
      "withdraw your consent to us using it",
      "complain to the data protection authority in your area",
    ],
    after: [`To use any of these rights, contact us using the details below. We may need to confirm your identity first.`],
  },
  {
    id: "children",
    title: "Children",
    paragraphs: [
      "This website is not meant for children, and we do not knowingly collect personal information from them. If you believe a child has sent us information, please contact us and we will delete it.",
    ],
  },
  {
    id: "changes",
    title: "Changes to this policy",
    paragraphs: [
      "We may update this policy from time to time. The latest version is always on this page, with the date it was last updated shown at the top.",
    ],
  },
  {
    id: "contact",
    title: "Contact us",
    paragraphs: ["For any question about this policy or your personal information, please contact us:"],
    list: [`Email: ${company.email}`, `Phone: ${company.phone}`, `Address: ${company.address}`],
  },
];
