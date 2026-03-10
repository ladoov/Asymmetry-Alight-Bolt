export default function PrivacyPage() {
  return (
    <div className="min-h-screen pt-20 bg-[#E8E8CC]">
      <div className="container mx-auto px-4 py-20 max-w-4xl">
        <h1 className="text-4xl md:text-5xl font-bold text-[#0B4619] mb-8">Privacy Policy</h1>
        <p className="text-[#116530] mb-8">Last updated: January 23, 2026</p>

        <div className="bg-white rounded-lg shadow-lg p-8 space-y-8">
          <section>
            <h2 className="text-2xl font-bold text-[#0B4619] mb-4">1. Introduction</h2>
            <p className="text-[#116530] leading-relaxed mb-4">
              Welcome to Asymmetry & Alight ("we," "our," or "us"). We are committed to protecting your personal
              information and your right to privacy. This Privacy Policy explains how we collect, use, disclose,
              and safeguard your information when you visit our website asymmetryalight.com and use our services.
            </p>
            <p className="text-[#116530] leading-relaxed">
              Please read this privacy policy carefully. If you do not agree with the terms of this privacy policy,
              please do not access the site or use our services.
            </p>
          </section>

          <section>
            <h2 className="text-2xl font-bold text-[#0B4619] mb-4">2. Information We Collect</h2>
            <h3 className="text-xl font-semibold text-[#116530] mb-3">2.1 Personal Information</h3>
            <p className="text-[#116530] leading-relaxed mb-3">
              We collect personal information that you voluntarily provide to us when you:
            </p>
            <ul className="list-disc list-inside text-[#116530] space-y-2 mb-4">
              <li>Fill out our contact form</li>
              <li>Request information about our services</li>
              <li>Subscribe to our newsletter</li>
              <li>Participate in surveys or promotions</li>
              <li>Contact us directly via email or phone</li>
            </ul>
            <p className="text-[#116530] leading-relaxed mb-4">
              This information may include: name, email address, phone number, mailing address, project details,
              and any other information you choose to provide.
            </p>

            <h3 className="text-xl font-semibold text-[#116530] mb-3">2.2 Automatically Collected Information</h3>
            <p className="text-[#116530] leading-relaxed mb-3">
              We automatically collect certain information when you visit our website, including:
            </p>
            <ul className="list-disc list-inside text-[#116530] space-y-2">
              <li>IP address and browser type</li>
              <li>Operating system and device information</li>
              <li>Pages visited and time spent on pages</li>
              <li>Referring website addresses</li>
              <li>Click patterns and browsing behavior</li>
            </ul>
          </section>

          <section>
            <h2 className="text-2xl font-bold text-[#0B4619] mb-4">3. How We Use Your Information</h2>
            <p className="text-[#116530] leading-relaxed mb-3">
              We use the information we collect or receive to:
            </p>
            <ul className="list-disc list-inside text-[#116530] space-y-2">
              <li>Respond to your inquiries and provide customer service</li>
              <li>Process your service requests and manage projects</li>
              <li>Send you marketing and promotional communications (with your consent)</li>
              <li>Improve our website and services</li>
              <li>Analyze usage trends and optimize user experience</li>
              <li>Comply with legal obligations and protect our legal rights</li>
              <li>Prevent fraud and enhance security</li>
              <li>Fulfill contracts and enforce our terms</li>
            </ul>
          </section>

          <section>
            <h2 className="text-2xl font-bold text-[#0B4619] mb-4">4. Sharing Your Information</h2>
            <p className="text-[#116530] leading-relaxed mb-3">
              We may share your information in the following situations:
            </p>
            <ul className="list-disc list-inside text-[#116530] space-y-2">
              <li><strong>Service Providers:</strong> With third-party vendors who perform services on our behalf
              (e.g., hosting, analytics, email delivery)</li>
              <li><strong>Business Transfers:</strong> In connection with a merger, sale, or acquisition of all
              or part of our business</li>
              <li><strong>Legal Requirements:</strong> When required by law or to protect our rights and safety</li>
              <li><strong>With Your Consent:</strong> When you have given us explicit permission to share your information</li>
            </ul>
            <p className="text-[#116530] leading-relaxed mt-4">
              We do not sell, rent, or trade your personal information to third parties for their marketing purposes.
            </p>
          </section>

          <section>
            <h2 className="text-2xl font-bold text-[#0B4619] mb-4">5. Cookies and Tracking Technologies</h2>
            <p className="text-[#116530] leading-relaxed mb-3">
              We use cookies and similar tracking technologies to track activity on our website and hold certain
              information. Cookies are files with small amounts of data that are sent to your browser from a website
              and stored on your device.
            </p>
            <p className="text-[#116530] leading-relaxed mb-3">
              You can instruct your browser to refuse all cookies or to indicate when a cookie is being sent.
              However, if you do not accept cookies, you may not be able to use some portions of our website.
            </p>
            <p className="text-[#116530] leading-relaxed">
              For more information about cookies, please see our <a href="/cookies" className="text-[#FFCC1D] hover:underline">Cookie Policy</a>.
            </p>
          </section>

          <section>
            <h2 className="text-2xl font-bold text-[#0B4619] mb-4">6. Data Security</h2>
            <p className="text-[#116530] leading-relaxed mb-3">
              We implement appropriate technical and organizational security measures to protect your personal
              information against unauthorized access, alteration, disclosure, or destruction. These measures include:
            </p>
            <ul className="list-disc list-inside text-[#116530] space-y-2">
              <li>SSL/TLS encryption for data transmission</li>
              <li>Secure servers and databases</li>
              <li>Regular security audits and updates</li>
              <li>Access controls and authentication procedures</li>
              <li>Employee training on data protection</li>
            </ul>
            <p className="text-[#116530] leading-relaxed mt-4">
              However, no method of transmission over the Internet or electronic storage is 100% secure, and we
              cannot guarantee absolute security.
            </p>
          </section>

          <section>
            <h2 className="text-2xl font-bold text-[#0B4619] mb-4">7. Your Privacy Rights</h2>
            <p className="text-[#116530] leading-relaxed mb-3">
              Depending on your location, you may have the following rights regarding your personal information:
            </p>
            <ul className="list-disc list-inside text-[#116530] space-y-2">
              <li><strong>Access:</strong> Request a copy of the personal information we hold about you</li>
              <li><strong>Correction:</strong> Request correction of inaccurate or incomplete information</li>
              <li><strong>Deletion:</strong> Request deletion of your personal information</li>
              <li><strong>Objection:</strong> Object to our processing of your personal information</li>
              <li><strong>Restriction:</strong> Request restriction of processing your personal information</li>
              <li><strong>Data Portability:</strong> Request transfer of your information to another service</li>
              <li><strong>Withdraw Consent:</strong> Withdraw consent for processing where we rely on consent</li>
            </ul>
            <p className="text-[#116530] leading-relaxed mt-4">
              To exercise these rights, please contact us at privacy@asymmetryalight.com.
            </p>
          </section>

          <section>
            <h2 className="text-2xl font-bold text-[#0B4619] mb-4">8. Data Retention</h2>
            <p className="text-[#116530] leading-relaxed">
              We retain your personal information only for as long as necessary to fulfill the purposes outlined
              in this Privacy Policy, unless a longer retention period is required or permitted by law. When we
              no longer need your information, we will securely delete or anonymize it.
            </p>
          </section>

          <section>
            <h2 className="text-2xl font-bold text-[#0B4619] mb-4">9. Third-Party Links</h2>
            <p className="text-[#116530] leading-relaxed">
              Our website may contain links to third-party websites. We are not responsible for the privacy
              practices or content of these third-party sites. We encourage you to review the privacy policies
              of any third-party sites you visit.
            </p>
          </section>

          <section>
            <h2 className="text-2xl font-bold text-[#0B4619] mb-4">10. Children's Privacy</h2>
            <p className="text-[#116530] leading-relaxed">
              Our services are not directed to individuals under the age of 18. We do not knowingly collect
              personal information from children. If you are a parent or guardian and believe your child has
              provided us with personal information, please contact us immediately.
            </p>
          </section>

          <section>
            <h2 className="text-2xl font-bold text-[#0B4619] mb-4">11. California Privacy Rights</h2>
            <p className="text-[#116530] leading-relaxed mb-3">
              California residents have specific rights under the California Consumer Privacy Act (CCPA), including:
            </p>
            <ul className="list-disc list-inside text-[#116530] space-y-2">
              <li>The right to know what personal information is collected, used, shared, or sold</li>
              <li>The right to delete personal information</li>
              <li>The right to opt-out of the sale of personal information</li>
              <li>The right to non-discrimination for exercising these rights</li>
            </ul>
            <p className="text-[#116530] leading-relaxed mt-4">
              We do not sell personal information. To exercise your CCPA rights, contact us at privacy@asymmetryalight.com.
            </p>
          </section>

          <section>
            <h2 className="text-2xl font-bold text-[#0B4619] mb-4">12. International Data Transfers</h2>
            <p className="text-[#116530] leading-relaxed">
              Your information may be transferred to and processed in countries other than your country of residence.
              These countries may have data protection laws that are different from the laws of your country. We
              take steps to ensure that your information receives an adequate level of protection in the jurisdictions
              in which we process it.
            </p>
          </section>

          <section>
            <h2 className="text-2xl font-bold text-[#0B4619] mb-4">13. Google Ads and Analytics</h2>
            <p className="text-[#116530] leading-relaxed mb-3">
              We use Google Analytics and Google Ads to analyze website traffic and deliver targeted advertising.
              These services use cookies and similar technologies to collect information about your use of our website.
            </p>
            <p className="text-[#116530] leading-relaxed">
              You can opt-out of Google Analytics by installing the Google Analytics Opt-out Browser Add-on. You
              can also manage your ad preferences through Google's Ad Settings.
            </p>
          </section>

          <section>
            <h2 className="text-2xl font-bold text-[#0B4619] mb-4">14. Changes to This Privacy Policy</h2>
            <p className="text-[#116530] leading-relaxed">
              We may update this Privacy Policy from time to time. We will notify you of any changes by posting
              the new Privacy Policy on this page and updating the "Last updated" date. You are advised to review
              this Privacy Policy periodically for any changes. Changes are effective when posted on this page.
            </p>
          </section>

          <section>
            <h2 className="text-2xl font-bold text-[#0B4619] mb-4">15. Contact Us</h2>
            <p className="text-[#116530] leading-relaxed mb-3">
              If you have any questions about this Privacy Policy or our privacy practices, please contact us:
            </p>
            <div className="bg-[#E8E8CC] p-6 rounded-lg">
              <p className="text-[#116530] mb-2"><strong>Asymmetry & Alight</strong></p>
              <p className="text-[#116530] mb-2">123 Design Street, New York, NY 10001</p>
              <p className="text-[#116530] mb-2">Email: privacy@asymmetryalight.com</p>
              <p className="text-[#116530]">Phone: (555) 123-4567</p>
            </div>
          </section>
        </div>
      </div>
    </div>
  );
}
