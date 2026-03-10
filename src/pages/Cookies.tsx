export default function CookiesPage() {
  return (
    <div className="min-h-screen pt-20 bg-[#E8E8CC]">
      <div className="container mx-auto px-4 py-20 max-w-4xl">
        <h1 className="text-4xl md:text-5xl font-bold text-[#0B4619] mb-8">Cookie Policy</h1>
        <p className="text-[#116530] mb-8">Last updated: January 23, 2026</p>

        <div className="bg-white rounded-lg shadow-lg p-8 space-y-8">
          <section>
            <h2 className="text-2xl font-bold text-[#0B4619] mb-4">1. What Are Cookies</h2>
            <p className="text-[#116530] leading-relaxed mb-4">
              Cookies are small text files that are placed on your computer or mobile device when you visit a
              website. They are widely used to make websites work more efficiently and provide information to
              website owners.
            </p>
            <p className="text-[#116530] leading-relaxed">
              Cookies set by the website owner (in this case, Asymmetry & Alight) are called "first-party cookies."
              Cookies set by parties other than the website owner are called "third-party cookies."
            </p>
          </section>

          <section>
            <h2 className="text-2xl font-bold text-[#0B4619] mb-4">2. Why We Use Cookies</h2>
            <p className="text-[#116530] leading-relaxed mb-3">
              We use cookies for several reasons:
            </p>
            <ul className="list-disc list-inside text-[#116530] space-y-2">
              <li>To enable certain functions of our website</li>
              <li>To provide analytics and track website usage</li>
              <li>To store your preferences and settings</li>
              <li>To deliver personalized content and advertising</li>
              <li>To improve your user experience</li>
              <li>To understand how you interact with our website</li>
              <li>To measure the effectiveness of our marketing campaigns</li>
            </ul>
          </section>

          <section>
            <h2 className="text-2xl font-bold text-[#0B4619] mb-4">3. Types of Cookies We Use</h2>

            <h3 className="text-xl font-semibold text-[#116530] mb-3">3.1 Essential Cookies</h3>
            <p className="text-[#116530] leading-relaxed mb-4">
              These cookies are necessary for the website to function properly. They enable basic functions like
              page navigation, access to secure areas, and form submissions. The website cannot function properly
              without these cookies.
            </p>
            <div className="bg-[#E8E8CC] p-4 rounded-lg mb-4">
              <p className="text-[#116530]"><strong>Examples:</strong></p>
              <ul className="list-disc list-inside text-[#116530] mt-2 space-y-1">
                <li>Session management cookies</li>
                <li>Security cookies</li>
                <li>Load balancing cookies</li>
              </ul>
            </div>

            <h3 className="text-xl font-semibold text-[#116530] mb-3">3.2 Analytics and Performance Cookies</h3>
            <p className="text-[#116530] leading-relaxed mb-4">
              These cookies help us understand how visitors interact with our website by collecting and reporting
              information anonymously. This helps us improve how our website works.
            </p>
            <div className="bg-[#E8E8CC] p-4 rounded-lg mb-4">
              <p className="text-[#116530]"><strong>Examples:</strong></p>
              <ul className="list-disc list-inside text-[#116530] mt-2 space-y-1">
                <li>Google Analytics cookies (_ga, _gid, _gat)</li>
                <li>Page view tracking cookies</li>
                <li>Visitor behavior analysis cookies</li>
              </ul>
            </div>

            <h3 className="text-xl font-semibold text-[#116530] mb-3">3.3 Functionality Cookies</h3>
            <p className="text-[#116530] leading-relaxed mb-4">
              These cookies enable the website to provide enhanced functionality and personalization. They may be
              set by us or by third-party providers whose services we have added to our pages.
            </p>
            <div className="bg-[#E8E8CC] p-4 rounded-lg mb-4">
              <p className="text-[#116530]"><strong>Examples:</strong></p>
              <ul className="list-disc list-inside text-[#116530] mt-2 space-y-1">
                <li>Language preference cookies</li>
                <li>User interface customization cookies</li>
                <li>Remember me functionality cookies</li>
              </ul>
            </div>

            <h3 className="text-xl font-semibold text-[#116530] mb-3">3.4 Advertising and Targeting Cookies</h3>
            <p className="text-[#116530] leading-relaxed mb-4">
              These cookies are used to deliver advertisements more relevant to you and your interests. They are
              also used to limit the number of times you see an advertisement and help measure the effectiveness
              of advertising campaigns.
            </p>
            <div className="bg-[#E8E8CC] p-4 rounded-lg mb-4">
              <p className="text-[#116530]"><strong>Examples:</strong></p>
              <ul className="list-disc list-inside text-[#116530] mt-2 space-y-1">
                <li>Google Ads cookies</li>
                <li>Facebook Pixel cookies</li>
                <li>Retargeting cookies</li>
                <li>Conversion tracking cookies</li>
              </ul>
            </div>

            <h3 className="text-xl font-semibold text-[#116530] mb-3">3.5 Social Media Cookies</h3>
            <p className="text-[#116530] leading-relaxed mb-4">
              These cookies are set by social media services that we have added to the site to enable you to share
              our content with your friends and networks. They may track your browser across other sites and build
              a profile of your interests.
            </p>
            <div className="bg-[#E8E8CC] p-4 rounded-lg mb-4">
              <p className="text-[#116530]"><strong>Examples:</strong></p>
              <ul className="list-disc list-inside text-[#116530] mt-2 space-y-1">
                <li>Facebook social sharing cookies</li>
                <li>Instagram embed cookies</li>
                <li>Twitter sharing cookies</li>
              </ul>
            </div>
          </section>

          <section>
            <h2 className="text-2xl font-bold text-[#0B4619] mb-4">4. Third-Party Cookies</h2>
            <p className="text-[#116530] leading-relaxed mb-3">
              We use several third-party services that may set cookies on your device:
            </p>

            <div className="space-y-4">
              <div className="bg-[#E8E8CC] p-4 rounded-lg">
                <h4 className="font-semibold text-[#0B4619] mb-2">Google Analytics</h4>
                <p className="text-[#116530] text-sm leading-relaxed">
                  We use Google Analytics to analyze website usage and improve our services. Google Analytics
                  uses cookies to collect information about how visitors use our site. This information is used
                  to compile reports and help us improve our website.
                </p>
                <p className="text-[#116530] text-sm mt-2">
                  <strong>Opt-out:</strong> <a href="https://tools.google.com/dlpage/gaoptout" target="_blank" rel="noopener noreferrer" className="text-[#FFCC1D] hover:underline">Google Analytics Opt-out Browser Add-on</a>
                </p>
              </div>

              <div className="bg-[#E8E8CC] p-4 rounded-lg">
                <h4 className="font-semibold text-[#0B4619] mb-2">Google Ads</h4>
                <p className="text-[#116530] text-sm leading-relaxed">
                  We use Google Ads for advertising purposes. Google uses cookies to serve ads based on your
                  prior visits to our website or other websites. This enables us to show you relevant
                  advertisements across the Google Display Network.
                </p>
                <p className="text-[#116530] text-sm mt-2">
                  <strong>Opt-out:</strong> <a href="https://adssettings.google.com" target="_blank" rel="noopener noreferrer" className="text-[#FFCC1D] hover:underline">Google Ads Settings</a>
                </p>
              </div>

              <div className="bg-[#E8E8CC] p-4 rounded-lg">
                <h4 className="font-semibold text-[#0B4619] mb-2">Facebook Pixel</h4>
                <p className="text-[#116530] text-sm leading-relaxed">
                  The Facebook pixel helps us measure the effectiveness of our advertising and understand what
                  actions people take on our website. This allows us to improve our Facebook advertising campaigns.
                </p>
                <p className="text-[#116530] text-sm mt-2">
                  <strong>Opt-out:</strong> <a href="https://www.facebook.com/settings?tab=ads" target="_blank" rel="noopener noreferrer" className="text-[#FFCC1D] hover:underline">Facebook Ad Preferences</a>
                </p>
              </div>
            </div>
          </section>

          <section>
            <h2 className="text-2xl font-bold text-[#0B4619] mb-4">5. Cookie Duration</h2>
            <p className="text-[#116530] leading-relaxed mb-3">
              Cookies can be either session cookies or persistent cookies:
            </p>

            <div className="space-y-4">
              <div>
                <h4 className="font-semibold text-[#116530] mb-2">Session Cookies</h4>
                <p className="text-[#116530] leading-relaxed">
                  These are temporary cookies that expire when you close your browser. They help us recognize you
                  as you navigate between pages during a single browser session.
                </p>
              </div>

              <div>
                <h4 className="font-semibold text-[#116530] mb-2">Persistent Cookies</h4>
                <p className="text-[#116530] leading-relaxed">
                  These remain on your device for a set period specified in the cookie or until you delete them.
                  They help us recognize you when you return to our website and remember your preferences.
                </p>
              </div>
            </div>
          </section>

          <section>
            <h2 className="text-2xl font-bold text-[#0B4619] mb-4">6. How to Control Cookies</h2>
            <p className="text-[#116530] leading-relaxed mb-4">
              You have the right to decide whether to accept or reject cookies. You can exercise your cookie
              preferences in several ways:
            </p>

            <h3 className="text-xl font-semibold text-[#116530] mb-3">6.1 Browser Settings</h3>
            <p className="text-[#116530] leading-relaxed mb-3">
              Most web browsers automatically accept cookies, but you can modify your browser settings to decline
              cookies if you prefer. Here's how to manage cookies in popular browsers:
            </p>
            <ul className="list-disc list-inside text-[#116530] space-y-2 mb-4">
              <li><a href="https://support.google.com/chrome/answer/95647" target="_blank" rel="noopener noreferrer" className="text-[#FFCC1D] hover:underline">Google Chrome</a></li>
              <li><a href="https://support.mozilla.org/en-US/kb/enhanced-tracking-protection-firefox-desktop" target="_blank" rel="noopener noreferrer" className="text-[#FFCC1D] hover:underline">Mozilla Firefox</a></li>
              <li><a href="https://support.apple.com/guide/safari/manage-cookies-sfri11471/mac" target="_blank" rel="noopener noreferrer" className="text-[#FFCC1D] hover:underline">Safari</a></li>
              <li><a href="https://support.microsoft.com/en-us/microsoft-edge/delete-cookies-in-microsoft-edge-63947406-40ac-c3b8-57b9-2a946a29ae09" target="_blank" rel="noopener noreferrer" className="text-[#FFCC1D] hover:underline">Microsoft Edge</a></li>
            </ul>

            <h3 className="text-xl font-semibold text-[#116530] mb-3">6.2 Opt-Out Tools</h3>
            <p className="text-[#116530] leading-relaxed mb-3">
              You can opt-out of targeted advertising by visiting:
            </p>
            <ul className="list-disc list-inside text-[#116530] space-y-2 mb-4">
              <li><a href="https://optout.networkadvertising.org/" target="_blank" rel="noopener noreferrer" className="text-[#FFCC1D] hover:underline">Network Advertising Initiative Opt-Out Tool</a></li>
              <li><a href="https://optout.aboutads.info/" target="_blank" rel="noopener noreferrer" className="text-[#FFCC1D] hover:underline">Digital Advertising Alliance Opt-Out Tool</a></li>
              <li><a href="https://youronlinechoices.eu/" target="_blank" rel="noopener noreferrer" className="text-[#FFCC1D] hover:underline">European Interactive Digital Advertising Alliance</a></li>
            </ul>

            <h3 className="text-xl font-semibold text-[#116530] mb-3">6.3 Important Note</h3>
            <p className="text-[#116530] leading-relaxed">
              Please note that blocking or deleting cookies may impact your experience on our website, and some
              features may not function properly. Essential cookies cannot be disabled as they are necessary for
              the website to operate.
            </p>
          </section>

          <section>
            <h2 className="text-2xl font-bold text-[#0B4619] mb-4">7. Do Not Track Signals</h2>
            <p className="text-[#116530] leading-relaxed">
              Some browsers incorporate a "Do Not Track" (DNT) feature that signals to websites you visit that
              you do not want to have your online activity tracked. Currently, there is no industry consensus on
              how to respond to DNT signals, and our website does not respond to DNT browser signals at this time.
            </p>
          </section>

          <section>
            <h2 className="text-2xl font-bold text-[#0B4619] mb-4">8. Cookies and Google Ads Compliance</h2>
            <p className="text-[#116530] leading-relaxed mb-4">
              In compliance with Google Ads policies, we want to inform you about how cookies are used in
              conjunction with our advertising:
            </p>
            <ul className="list-disc list-inside text-[#116530] space-y-2">
              <li>We use cookies to measure ad performance and engagement</li>
              <li>We use remarketing cookies to show you relevant ads based on your website visits</li>
              <li>We use conversion tracking to measure the effectiveness of our campaigns</li>
              <li>We comply with Google's EU user consent policy for personalized ads</li>
              <li>We provide clear information about data collection and usage</li>
              <li>You have the ability to opt-out of personalized advertising</li>
            </ul>
          </section>

          <section>
            <h2 className="text-2xl font-bold text-[#0B4619] mb-4">9. GDPR and CCPA Compliance</h2>
            <h3 className="text-xl font-semibold text-[#116530] mb-3">9.1 For EU Users (GDPR)</h3>
            <p className="text-[#116530] leading-relaxed mb-4">
              If you are located in the European Economic Area, you have certain rights regarding the processing
              of your personal data through cookies. You have the right to access, correct, or delete your data,
              and to object to or restrict processing.
            </p>

            <h3 className="text-xl font-semibold text-[#116530] mb-3">9.2 For California Users (CCPA)</h3>
            <p className="text-[#116530] leading-relaxed">
              California residents have the right to know what personal information is collected, to delete
              personal information, and to opt-out of the sale of personal information. We do not sell personal
              information collected through cookies.
            </p>
          </section>

          <section>
            <h2 className="text-2xl font-bold text-[#0B4619] mb-4">10. Updates to This Cookie Policy</h2>
            <p className="text-[#116530] leading-relaxed">
              We may update this Cookie Policy from time to time to reflect changes in technology, legislation,
              or our business operations. We encourage you to review this policy periodically. The "Last updated"
              date at the top indicates when this policy was last revised.
            </p>
          </section>

          <section>
            <h2 className="text-2xl font-bold text-[#0B4619] mb-4">11. More Information</h2>
            <p className="text-[#116530] leading-relaxed mb-3">
              For more information about how we collect and use your personal information, please see our
              <a href="/privacy" className="text-[#FFCC1D] hover:underline ml-1">Privacy Policy</a>.
            </p>
            <p className="text-[#116530] leading-relaxed">
              To learn more about cookies in general, visit <a href="https://www.allaboutcookies.org" target="_blank" rel="noopener noreferrer" className="text-[#FFCC1D] hover:underline">www.allaboutcookies.org</a>.
            </p>
          </section>

          <section>
            <h2 className="text-2xl font-bold text-[#0B4619] mb-4">12. Contact Us</h2>
            <p className="text-[#116530] leading-relaxed mb-3">
              If you have any questions about our use of cookies, please contact us:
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
