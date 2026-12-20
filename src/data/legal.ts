/**
 * Privacy notice and website terms. Written to match what the site actually does today:
 * one enquiry form, no analytics, no cookies of our own, a Google Maps embed on Contact.
 * If any of that changes (analytics, a form service, a newsletter), update this text.
 * TODO: have a lawyer review before launch; confirm governing law and the grievance contact.
 */
import { BRAND, OFFICES } from './site';

export const LEGAL_UPDATED = '20 December 2026';

export type LegalSection = { title: string; body: string[] };

const offices = OFFICES.map((o) => `${o.city}, ${o.country}`).join(' and ');

export const PRIVACY: LegalSection[] = [
  {
    title: 'Who we are',
    body: [
      `${BRAND.legalName} ("VINSPEQ", "we", "us") provides inspection, expediting and quality services from offices in ${offices}. We are responsible for the personal data described in this notice.`,
      `Questions about privacy, and requests about your data, go to ${BRAND.email}.`,
    ],
  },
  {
    title: 'What we collect',
    body: [
      'When you send the enquiry form we receive the details you enter: your name, company, email address, phone number, the service you are interested in, the inspection location and your message, together with the page address and the time it was sent.',
      'When you email or call us we receive what you choose to tell us, along with your contact details.',
      'This website does not use analytics, advertising trackers or cookies of its own. The office maps on the Contact page are embedded from Google Maps; when they load, Google may receive your IP address and set its own cookies under Google’s privacy policy.',
    ],
  },
  {
    title: 'Why we use it',
    body: [
      'We use your details to answer your enquiry, prepare a quotation, plan and deliver the inspection you order, and keep the business records the law requires.',
      'We do not sell your personal data, and we do not use it for marketing unless you have asked us to.',
    ],
  },
  {
    title: 'Consent and legal basis',
    body: [
      'In India, we process your data with the consent you give when you send the form or contact us, as the Digital Personal Data Protection Act, 2023 provides. You can withdraw that consent at any time by writing to us; withdrawal does not affect what was done before it.',
      'In Australia, we handle personal information in line with the Australian Privacy Principles in the Privacy Act 1988.',
    ],
  },
  {
    title: 'Who we share it with',
    body: [
      'Your details are seen by our coordinators and the inspector assigned to your order, in India or Australia.',
      'Where needed to do the work, we share order details with the vendor whose works we inspect, and only what the inspection requires.',
      'The enquiry form is delivered to our inbox by EmailJS (emailjs.com), which processes the form content only to send it as an email to us. Other service providers that host this website and our email process data on our behalf and only on our instructions.',
      'We disclose data to authorities only when the law requires it.',
    ],
  },
  {
    title: 'Transfers between countries',
    body: [
      'Because we work from India and Australia, your data may be held or accessed in either country, and in the country where the inspection takes place. Our email and form providers may process it on servers in other countries. We take reasonable steps so that anyone receiving it protects it to the standard of this notice.',
    ],
  },
  {
    title: 'How long we keep it',
    body: [
      'Enquiries that do not lead to an order are deleted once they are no longer needed to answer you. Records of orders are kept for as long as contract, tax and quality-system rules require, then deleted.',
    ],
  },
  {
    title: 'How we protect it',
    body: ['Access is limited to the people who need it for the enquiry or the order, and our systems are protected by access controls. No method of transmission or storage is completely secure, so we cannot guarantee absolute security.'],
  },
  {
    title: 'Your rights',
    body: [
      'You can ask to see the personal data we hold about you, to correct or complete it, to have it erased, and to withdraw consent. You can also name someone to exercise these rights for you.',
      `Write to ${BRAND.email}. We reply within the time the law allows.`,
      'If you are not satisfied with our answer, in India you may complain to the Data Protection Board of India; in Australia, to the Office of the Australian Information Commissioner (oaic.gov.au).',
    ],
  },
  {
    title: 'Children',
    body: ['This website and our services are meant for businesses. We do not knowingly collect personal data from children.'],
  },
  {
    title: 'Changes to this notice',
    body: [`We update this notice when the way we handle data changes. The date at the top shows the latest version.`],
  },
];

export const TERMS: LegalSection[] = [
  {
    title: 'About these terms',
    body: [`These terms apply to your use of ${BRAND.domain}, run by ${BRAND.legalName}. By using the site you accept them. If you do not accept them, please do not use the site.`],
  },
  {
    title: 'Information on this site',
    body: [
      'The content of this site is general information about our services. It is not a quotation, an inspection result or professional advice for a particular item.',
      'Our services are provided under a written quotation or agreement, and its terms take precedence over anything on this site.',
      'The sample inspection report is an illustration of format. Its data is not from a real inspection.',
    ],
  },
  {
    title: 'Enquiries',
    body: ['Sending the enquiry form does not create a contract. A contract exists only once a quotation has been accepted in writing.'],
  },
  {
    title: 'Intellectual property',
    body: [
      'The VINSPEQ name and logo, the text, the illustrations and the design of this site belong to us or are used with permission.',
      'You may view and print pages for your own business use. You may not copy, republish or adapt them for other purposes without our written consent.',
    ],
  },
  {
    title: 'Acceptable use',
    body: ['Do not use the site to send unlawful, misleading or harmful content, to attempt unauthorised access, or to interfere with how it works.'],
  },
  {
    title: 'Links to other sites',
    body: ['Links and embedded maps from other sites, such as Google Maps, are provided for convenience. We are not responsible for their content or their privacy practices.'],
  },
  {
    title: 'Liability',
    body: [
      'We take care to keep the site accurate and available, but we do not guarantee that it is error-free or uninterrupted.',
      'To the extent the law allows, we are not liable for loss arising from use of this site. Nothing in these terms excludes rights that cannot be excluded by law, including under the Australian Consumer Law.',
    ],
  },
  {
    title: 'Governing law',
    // TODO: confirm the governing law and courts with your lawyer.
    body: ['These terms are governed by the laws of India, and the courts at Hyderabad, Telangana have jurisdiction, without limiting rights you have under the law of your own country.'],
  },
  {
    title: 'Changes and contact',
    body: [`We may update these terms; the date at the top shows the latest version. Questions go to ${BRAND.email}.`],
  },
];
