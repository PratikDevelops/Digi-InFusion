import { EMAIL, SITE_URL } from '@/lib/seo';
import type { Metadata } from 'next';
import Link from 'next/link';

export const metadata: Metadata = {
  title: 'Terms of Use | Digi InFusion',
  description: 'The terms that apply when you use the Digi InFusion website or send us a project enquiry.',
  alternates: { canonical: `${SITE_URL}/terms` },
  robots: { index: true, follow: true },
};

const sections = [
  {
    title: '1. Acceptance of these terms',
    text: [
      'These Terms of Use apply to this website, operated by Digi InFusion, a digital agency based in Mumbai, India. By using the website, you agree to them. If you do not agree, please do not use it.',
    ],
  },
  {
    title: '2. Website information',
    text: [
      'The content on this website gives general information about our services and work. We try to keep it accurate and current, but we do not guarantee that it is complete or error-free. It is not a binding offer or professional advice.',
    ],
  },
  {
    title: '3. Enquiries and project work',
    text: [
      'Sending an enquiry does not create a service agreement. Work begins only after both parties agree in writing on the scope, fees, timelines and responsibilities.',
      'Ownership of deliverables, payment, cancellation, confidentiality and support for any project are governed by that written agreement. If it conflicts with these terms, the written agreement applies.',
    ],
  },
  {
    title: '4. No guarantee of results',
    text: [
      'Results from websites, apps, SEO, social media and advertising depend on many factors, including third-party platforms. Nothing on this website promises a particular ranking, sales, reach or business outcome.',
    ],
  },
  {
    title: '5. Intellectual property',
    text: [
      'The website’s design, text, graphics and code belong to Digi InFusion or its licensors. Client names, logos and project materials belong to their respective owners and are shown to illustrate our work.',
      'You may view and share links to our pages, but you may not copy, modify, republish or commercially use our content without written permission.',
    ],
  },
  {
    title: '6. Acceptable use',
    text: [
      'You must not use the website unlawfully, submit false or harmful information, send spam, introduce malware, attempt unauthorised access, scrape content in a way that burdens the service, or disrupt its operation.',
    ],
  },
  {
    title: '7. Third-party links and services',
    text: [
      'Links to other websites are provided for convenience. We do not control them and are not responsible for their content, terms or privacy practices.',
    ],
  },
  {
    title: '8. Disclaimer',
    text: [
      'The website is provided “as is” and “as available”. To the extent permitted by law, we make no warranties about uninterrupted access, security or fitness for a particular purpose.',
    ],
  },
  {
    title: '9. Limitation of liability',
    text: [
      'To the extent permitted by law, Digi InFusion is not liable for indirect or consequential loss, or loss of profits, data or goodwill, arising from your use of this website. Nothing in these terms excludes liability that cannot legally be excluded.',
    ],
  },
  {
    title: '10. Indemnity',
    text: [
      'You agree to compensate Digi InFusion for reasonable losses and costs caused by your unlawful use of the website or your breach of these terms.',
    ],
  },
  {
    title: '11. Governing law and disputes',
    text: [
      'These terms are governed by the laws of India. Subject to any rights you have under mandatory law, the courts in Mumbai, Maharashtra, have jurisdiction over disputes about these terms or the website.',
    ],
  },
  {
    title: '12. Changes to these terms',
    text: [
      'We may update these terms from time to time. The latest version and its date will appear on this page. Continued use of the website means you accept the updated terms.',
    ],
  },
];

const Terms = () => (
  <main className="bg-background-2">
    <section className="pt-[150px] pb-20 md:pt-[180px] lg:pt-[200px]">
      <div className="main-container max-w-[900px]">
        <span className="badge badge-secondary mb-5">Legal</span>
        <h1 className="mb-6 text-heading-2 md:text-heading-1">Terms of Use</h1>
        <p className="mb-10 text-muted-foreground">Last updated: 23 December 2026</p>

        <div className="space-y-8">
          {sections.map(({ title, text }) => (
            <section key={title}>
              <h2 className="mb-3 text-heading-5">{title}</h2>
              <div className="space-y-3">
                {text.map((paragraph) => <p key={paragraph}>{paragraph}</p>)}
              </div>
            </section>
          ))}

          <section>
            <h2 className="mb-3 text-heading-5">13. Contact</h2>
            <p>
              For questions about these terms, contact {EMAIL}. To learn how we handle personal data, read our{' '}
              <Link href="/privacy-policy" className="underline underline-offset-4">Privacy Policy</Link>.
            </p>
          </section>
        </div>
      </div>
    </section>
  </main>
);

export default Terms;