import { EMAIL, SITE_URL } from '@/lib/seo';
import type { Metadata } from 'next';

export const metadata: Metadata = {
  title: 'Privacy Policy | Digi InFusion',
  description:
    'How Digi InFusion collects, uses, shares and protects your personal data, and the choices and rights you have.',
  alternates: { canonical: `${SITE_URL}/privacy-policy` },
  robots: { index: true, follow: true },
};

interface PolicySection {
  title: string;
  paragraphs?: string[];
  points?: string[];
}

const sections: PolicySection[] = [
  {
    title: '1. Who we are',
    paragraphs: [
      `Digi InFusion (“we”, “us”, “our”) is a digital agency based in Mumbai, India. We decide how and why personal data collected through this website is processed. For any privacy question or complaint, write to ${EMAIL}.`,
      'This policy applies to this website and to enquiries made through it. Work we carry out for clients may be covered by a separate agreement.',
    ],
  },
  {
    title: '2. Information we collect',
    points: [
      'Enquiry details: your name, email address, phone number (optional), selected service and message.',
      'Analytics data, only if you accept analytics: pages viewed, selected interactions, approximate location, device and browser information, and referring source.',
      'Technical data: our hosting and security providers may process your IP address, browser details and request logs to deliver and protect the website.',
      'Your consent choice, saved in your browser’s local storage as “cookie-consent”.',
    ],
  },
  {
    title: '3. How we use your information',
    points: [
      'To review and respond to your enquiry, prepare proposals and discuss potential work.',
      'To understand how the website is used and improve it, where you have accepted analytics.',
      'To keep the website secure and prevent spam or misuse.',
      'To meet legal obligations and to establish or defend legal claims.',
    ],
    paragraphs: ['Sending an enquiry does not subscribe you to marketing messages.'],
  },
  {
    title: '4. Consent and your choices',
    paragraphs: [
      'By submitting the enquiry form, you agree to our use of those details to respond to you. You may withdraw consent at any time by emailing us. Withdrawal does not affect processing already carried out.',
      'Google Analytics loads only after you accept it in the consent banner. If you reject it, the analytics script is not loaded. To change your choice, clear this website’s data in your browser and make a new selection when the banner appears.',
    ],
  },
  {
    title: '5. Cookies and local storage',
    paragraphs: [
      'We use local storage to remember your consent choice. If you accept analytics, Google Analytics may set cookies to distinguish visits. You can delete or block cookies through your browser settings.',
    ],
  },
  {
    title: '6. Sharing your information',
    paragraphs: ['We do not sell your personal data. We share it only as needed with:'],
    points: [
      'Resend, which delivers enquiry form emails.',
      'Google, which provides analytics if you accept it.',
      'Hosting, email and IT service providers that support our operations.',
      'Authorities or advisers, where required by law or to protect our legal rights.',
    ],
  },
  {
    title: '7. Transfers outside India',
    paragraphs: [
      'Some service providers may process data on servers outside India. Such transfers are subject to applicable Indian law and the providers’ own data protection terms.',
    ],
  },
  {
    title: '8. Data retention',
    paragraphs: [
      'We keep enquiry details for up to 24 months after our last communication, unless a client relationship begins or the law requires us to keep them longer. We then delete them. Analytics data is kept according to the retention settings of our Google Analytics account.',
    ],
  },
  {
    title: '9. Security',
    paragraphs: [
      'We use reasonable technical and organisational measures to protect personal data against unauthorised access, loss or misuse. No method of transmission or storage is completely secure, so we cannot guarantee absolute security.',
    ],
  },
  {
    title: '10. Your rights',
    paragraphs: [
      `Subject to applicable law, including the Digital Personal Data Protection Act, 2023 as its provisions take effect, you may make the following requests by emailing ${EMAIL}. We may need to verify your identity.`,
    ],
    points: [
      'Access a summary of your personal data and how it is processed.',
      'Correct, complete or update your data.',
      'Request erasure of data we no longer need to keep.',
      'Withdraw your consent.',
      'Nominate another person to exercise your rights in case of death or incapacity.',
    ],
  },
  {
    title: '11. Grievances',
    paragraphs: [
      `Send complaints to ${EMAIL} with the subject “Privacy Grievance”. We will respond as soon as reasonably possible and within 90 days. If you are not satisfied, you may approach the Data Protection Board of India once the relevant provisions are in force.`,
    ],
  },
  {
    title: '12. Children’s privacy',
    paragraphs: [
      'This website is intended for businesses and adults. We do not knowingly collect personal data from anyone under 18. If you believe a child has sent us information, contact us and we will delete it.',
    ],
  },
  {
    title: '13. Third-party links',
    paragraphs: [
      'This website may link to other websites. We are not responsible for their privacy practices, so please read their policies.',
    ],
  },
  {
    title: '14. Changes to this policy',
    paragraphs: [
      'We may update this policy when our practices or the law change. The latest version will be posted on this page with a revised date.',
    ],
  },
];

const PrivacyPolicy = () => (
  <main className="bg-background-2">
    <section className="pt-[150px] pb-20 md:pt-[180px] lg:pt-[200px]">
      <div className="main-container max-w-[900px]">
        <span className="badge badge-secondary mb-5">Legal</span>
        <h1 className="mb-6 text-heading-2 md:text-heading-1">Privacy Policy</h1>
        <p className="mb-10 text-muted-foreground">Last updated: 23 December 2026</p>

        <div className="space-y-8">
          {sections.map(({ title, paragraphs, points }) => (
            <section key={title}>
              <h2 className="mb-3 text-heading-5">{title}</h2>
              <div className="space-y-3">
                {paragraphs?.map((text) => <p key={text}>{text}</p>)}
                {points && (
                  <ul className="list-disc space-y-2 pl-5">
                    {points.map((point) => (
                      <li key={point}>{point}</li>
                    ))}
                  </ul>
                )}
              </div>
            </section>
          ))}
        </div>
      </div>
    </section>
  </main>
);

export default PrivacyPolicy;