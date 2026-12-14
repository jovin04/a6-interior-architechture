// Company details used inside the legal text. Update these first.
export const company = {
  name: "A6 Interior & Architecture",
  email: "hello@yourstudio.com",
  phone: "+00 00000 00000",
  address: "Office address, city, postal code",
  law: "[state and country]", // example: "Tamil Nadu, India"
};
export const lastUpdated = "14 December 2026"; // change this whenever the text changes

// Each section: id (used in the link), title, paragraphs, and an optional bullet list
export const termsSections = [
  {
    id: "acceptance",
    title: "Acceptance of these terms",
    paragraphs: [
      `These terms and conditions apply to your use of the ${company.name} website. By using the website, you agree to them. If you do not agree, please do not use the website.`,
    ],
  },
  {
    id: "website-use",
    title: "Use of the website",
    paragraphs: ["You may use this website to learn about our work and to contact us. You agree not to:"],
    list: [
      "use the website in any way that is unlawful or harmful",
      "copy, scrape or collect content from the website by automated means",
      "attempt to interfere with the website's security or normal operation",
      "submit false or misleading information through our forms",
    ],
  },
  {
    id: "services",
    title: "Our services",
    paragraphs: [
      `${company.name} provides architecture and interior design services for residential and commercial clients. The information on this website describes our services in general and is not an offer to contract.`,
      "The scope, timeline and terms of any project are set out in a written proposal or agreement signed by both parties. If that agreement differs from these terms, the agreement applies to that project.",
    ],
  },
  {
    id: "quotations",
    title: "Quotations, fees and payments",
    paragraphs: [
      "Quotations are estimates based on the information you give us and stay valid for the period stated in the quotation. Fees, payment stages and any taxes are confirmed in the written agreement for your project.",
      "Costs may change if the scope of work changes, and we will discuss any change with you before proceeding.",
    ],
  },
  {
    id: "intellectual-property",
    title: "Intellectual property",
    paragraphs: [
      `All content on this website, including text, designs, drawings, logos, photographs and layouts, belongs to ${company.name} or its licensors and is protected by copyright and other laws.`,
      "You may view the website for your personal use. You may not copy, reproduce, distribute or use any content for commercial purposes without our written permission.",
      "Ownership of design drawings and documents created for a project is set out in the project agreement.",
    ],
  },
  {
    id: "project-images",
    title: "Project images and portfolio",
    paragraphs: [
      `We may photograph completed projects and show them, with a general description, on this website and in our marketing materials. If you are a client and prefer that your name, location or images are not shown, please tell us in writing and we will respect your request.`,
    ],
  },
  {
    id: "third-party-links",
    title: "Third-party links",
    paragraphs: [
      "The website may contain links to other websites, such as maps or social media. We do not control those websites and are not responsible for their content or privacy practices.",
    ],
  },
  {
    id: "liability",
    title: "Limitation of liability",
    paragraphs: [
      "We work to keep the information on this website accurate and up to date, but we do not guarantee that it is complete or error-free. Images are for illustration, and finished results may vary.",
      `To the extent permitted by law, ${company.name} is not liable for any loss arising from your use of this website or your reliance on its content. Liability for project work is governed by the project agreement.`,
    ],
  },
  {
    id: "changes",
    title: "Changes to these terms",
    paragraphs: [
      "We may update these terms from time to time. The latest version is always on this page, with the date it was last updated shown at the top. Continued use of the website means you accept the updated terms.",
    ],
  },
  {
    id: "governing-law",
    title: "Governing law",
    paragraphs: [
      `These terms are governed by the laws of ${company.law}. Any dispute will be handled by the courts of that jurisdiction.`,
    ],
  },
  {
    id: "contact",
    title: "Contact us",
    paragraphs: ["If you have any questions about these terms, please contact us:"],
    list: [`Email: ${company.email}`, `Phone: ${company.phone}`, `Address: ${company.address}`],
  },
];
