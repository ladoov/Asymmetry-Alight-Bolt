export default function RefundsPage() {
  return (
    <div className="min-h-screen pt-20 bg-[#E8E8CC]">
      <div className="container mx-auto px-4 py-20 max-w-4xl">
        <h1 className="text-4xl md:text-5xl font-bold text-[#0B4619] mb-8">Refund Policy</h1>
        <p className="text-[#116530] mb-8">Last updated: January 23, 2026</p>

        <div className="bg-white rounded-lg shadow-lg p-8 space-y-8">
          <section>
            <h2 className="text-2xl font-bold text-[#0B4619] mb-4">1. Overview</h2>
            <p className="text-[#116530] leading-relaxed mb-4">
              At Asymmetry & Alight, we are committed to client satisfaction and delivering exceptional interior
              design services. This Refund Policy outlines the terms and conditions for refunds, cancellations,
              and modifications to our design services.
            </p>
            <p className="text-[#116530] leading-relaxed">
              Due to the custom and personalized nature of our design services, refunds are handled on a
              case-by-case basis according to the guidelines outlined below.
            </p>
          </section>

          <section>
            <h2 className="text-2xl font-bold text-[#0B4619] mb-4">2. Initial Consultation Deposits</h2>
            <h3 className="text-xl font-semibold text-[#116530] mb-3">2.1 Consultation Fees</h3>
            <p className="text-[#116530] leading-relaxed mb-4">
              Initial consultation fees are non-refundable. These fees cover the time and expertise of our
              design team in understanding your project requirements, visiting your space, and preparing
              preliminary recommendations.
            </p>

            <h3 className="text-xl font-semibold text-[#116530] mb-3">2.2 Consultation Credits</h3>
            <p className="text-[#116530] leading-relaxed">
              If you proceed with a full design project within 30 days of your consultation, the consultation
              fee will be credited toward your project total.
            </p>
          </section>

          <section>
            <h2 className="text-2xl font-bold text-[#0B4619] mb-4">3. Project Deposits and Payments</h2>
            <h3 className="text-xl font-semibold text-[#116530] mb-3">3.1 Initial Deposit</h3>
            <p className="text-[#116530] leading-relaxed mb-4">
              An initial deposit, typically 50% of the total project fee, is required to begin work. This
              deposit secures our team's time and resources for your project.
            </p>

            <h3 className="text-xl font-semibold text-[#116530] mb-3">3.2 Deposit Refund Eligibility</h3>
            <p className="text-[#116530] leading-relaxed mb-3">
              Initial deposits may be refundable under the following conditions:
            </p>
            <ul className="list-disc list-inside text-[#116530] space-y-2 mb-4">
              <li><strong>Before Work Begins:</strong> 100% refund if you cancel before we start any design work
              (within 48 hours of deposit payment)</li>
              <li><strong>Concept Phase:</strong> 75% refund if you cancel during the initial concept development
              phase (before first design presentation)</li>
              <li><strong>After First Presentation:</strong> 50% refund if you cancel after the first design
              presentation but before implementation begins</li>
              <li><strong>During Implementation:</strong> No refund once implementation and procurement have begun</li>
            </ul>

            <h3 className="text-xl font-semibold text-[#116530] mb-3">3.3 Milestone Payments</h3>
            <p className="text-[#116530] leading-relaxed">
              Milestone payments made during the project are non-refundable as they represent work already
              completed. You will only be charged for work that has been delivered according to the agreed schedule.
            </p>
          </section>

          <section>
            <h2 className="text-2xl font-bold text-[#0B4619] mb-4">4. Product Purchases and Procurement</h2>
            <h3 className="text-xl font-semibold text-[#116530] mb-3">4.1 Custom Orders</h3>
            <p className="text-[#116530] leading-relaxed mb-4">
              Furniture, fixtures, and materials ordered specifically for your project are generally non-refundable
              as they are custom manufactured or procured based on your approved selections.
            </p>

            <h3 className="text-xl font-semibold text-[#116530] mb-3">4.2 Vendor Returns</h3>
            <p className="text-[#116530] leading-relaxed mb-4">
              For stock items, returns may be possible according to the vendor's return policy. Any applicable
              restocking fees, return shipping costs, or processing fees will be deducted from the refund amount.
            </p>

            <h3 className="text-xl font-semibold text-[#116530] mb-3">4.3 Damaged or Defective Items</h3>
            <p className="text-[#116530] leading-relaxed">
              Items that arrive damaged or defective will be replaced or refunded according to the manufacturer's
              warranty. We will assist in coordinating replacements at no additional charge for our services.
            </p>
          </section>

          <section>
            <h2 className="text-2xl font-bold text-[#0B4619] mb-4">5. Project Cancellation by Client</h2>
            <h3 className="text-xl font-semibold text-[#116530] mb-3">5.1 Cancellation Notice</h3>
            <p className="text-[#116530] leading-relaxed mb-4">
              Clients must provide written notice of cancellation via email to projects@asymmetryalight.com.
              The cancellation is effective upon our written confirmation.
            </p>

            <h3 className="text-xl font-semibold text-[#116530] mb-3">5.2 Cancellation Fees</h3>
            <p className="text-[#116530] leading-relaxed mb-3">
              Upon cancellation, you will be charged for:
            </p>
            <ul className="list-disc list-inside text-[#116530] space-y-2 mb-4">
              <li>All work completed up to the cancellation date</li>
              <li>Any non-refundable commitments made on your behalf (custom orders, contractor deposits, etc.)</li>
              <li>A cancellation processing fee of $500 to cover administrative costs</li>
            </ul>

            <h3 className="text-xl font-semibold text-[#116530] mb-3">5.3 Refund Timeline</h3>
            <p className="text-[#116530] leading-relaxed">
              Approved refunds will be processed within 14 business days of cancellation confirmation and will
              be issued to the original payment method.
            </p>
          </section>

          <section>
            <h2 className="text-2xl font-bold text-[#0B4619] mb-4">6. Project Cancellation by Company</h2>
            <h3 className="text-xl font-semibold text-[#116530] mb-3">6.1 Our Right to Cancel</h3>
            <p className="text-[#116530] leading-relaxed mb-4">
              We reserve the right to cancel a project if:
            </p>
            <ul className="list-disc list-inside text-[#116530] space-y-2 mb-4">
              <li>Payment obligations are not met according to the agreed schedule</li>
              <li>There is a breach of our Terms of Service</li>
              <li>The client fails to provide necessary access, information, or approvals</li>
              <li>Circumstances make project completion impossible or impractical</li>
            </ul>

            <h3 className="text-xl font-semibold text-[#116530] mb-3">6.2 Refund Upon Our Cancellation</h3>
            <p className="text-[#116530] leading-relaxed">
              If we cancel a project for reasons other than client breach, you will receive a refund for any
              payments made minus the value of work completed and any non-recoverable expenses incurred.
            </p>
          </section>

          <section>
            <h2 className="text-2xl font-bold text-[#0B4619] mb-4">7. Scope Changes and Additional Fees</h2>
            <h3 className="text-xl font-semibold text-[#116530] mb-3">7.1 Change Requests</h3>
            <p className="text-[#116530] leading-relaxed mb-4">
              Changes to the approved project scope may result in additional fees. All scope changes must be
              documented in writing and approved by both parties before implementation.
            </p>

            <h3 className="text-xl font-semibold text-[#116530] mb-3">7.2 No Refund for Scope Reduction</h3>
            <p className="text-[#116530] leading-relaxed">
              If you choose to reduce the project scope after work has begun, you will not receive a refund
              for the reduced portions, but future payments will be adjusted accordingly.
            </p>
          </section>

          <section>
            <h2 className="text-2xl font-bold text-[#0B4619] mb-4">8. Satisfaction Guarantee</h2>
            <h3 className="text-xl font-semibold text-[#116530] mb-3">8.1 Our Commitment</h3>
            <p className="text-[#116530] leading-relaxed mb-4">
              We are committed to your satisfaction. If you are not satisfied with any aspect of our design work,
              we will work with you to make revisions within the scope of the original agreement at no additional
              charge.
            </p>

            <h3 className="text-xl font-semibold text-[#116530] mb-3">8.2 Revision Limits</h3>
            <p className="text-[#116530] leading-relaxed">
              Each project phase includes a specified number of revision rounds as outlined in your service
              agreement. Additional revisions beyond the agreed amount may incur additional fees.
            </p>
          </section>

          <section>
            <h2 className="text-2xl font-bold text-[#0B4619] mb-4">9. Delays and Extensions</h2>
            <h3 className="text-xl font-semibold text-[#116530] mb-3">9.1 Project Timeline</h3>
            <p className="text-[#116530] leading-relaxed mb-4">
              While we strive to complete projects according to the agreed timeline, delays may occur due to
              factors beyond our control, including vendor delays, permit issues, or client-requested changes.
            </p>

            <h3 className="text-xl font-semibold text-[#116530] mb-3">9.2 No Refund for Delays</h3>
            <p className="text-[#116530] leading-relaxed">
              Timeline delays do not entitle clients to refunds unless the delay is solely caused by our failure
              to perform and exceeds 60 days beyond the agreed completion date.
            </p>
          </section>

          <section>
            <h2 className="text-2xl font-bold text-[#0B4619] mb-4">10. Dispute Resolution</h2>
            <h3 className="text-xl font-semibold text-[#116530] mb-3">10.1 Communication First</h3>
            <p className="text-[#116530] leading-relaxed mb-4">
              If you have concerns about your project or believe you are entitled to a refund, please contact
              us immediately. We are committed to resolving issues through open communication.
            </p>

            <h3 className="text-xl font-semibold text-[#116530] mb-3">10.2 Formal Dispute Process</h3>
            <p className="text-[#116530] leading-relaxed">
              If a dispute cannot be resolved informally, it will be handled according to the dispute resolution
              procedures outlined in our Terms of Service.
            </p>
          </section>

          <section>
            <h2 className="text-2xl font-bold text-[#0B4619] mb-4">11. Chargeback Policy</h2>
            <p className="text-[#116530] leading-relaxed mb-4">
              If you initiate a chargeback or payment dispute without first attempting to resolve the issue
              with us directly, we reserve the right to:
            </p>
            <ul className="list-disc list-inside text-[#116530] space-y-2 mb-4">
              <li>Suspend all project work immediately</li>
              <li>Charge a dispute processing fee of $500</li>
              <li>Pursue legal action to recover amounts owed</li>
              <li>Report the incident to credit agencies if applicable</li>
            </ul>
            <p className="text-[#116530] leading-relaxed">
              We encourage you to contact us first to resolve any payment concerns before initiating a chargeback.
            </p>
          </section>

          <section>
            <h2 className="text-2xl font-bold text-[#0B4619] mb-4">12. How to Request a Refund</h2>
            <p className="text-[#116530] leading-relaxed mb-3">
              To request a refund, please follow these steps:
            </p>
            <ol className="list-decimal list-inside text-[#116530] space-y-2 mb-4">
              <li>Send a written refund request to refunds@asymmetryalight.com</li>
              <li>Include your project details, invoice number, and reason for the request</li>
              <li>Allow 5-7 business days for us to review your request</li>
              <li>We will respond with our decision and any applicable refund amount</li>
              <li>If approved, refunds are processed within 14 business days</li>
            </ol>
          </section>

          <section>
            <h2 className="text-2xl font-bold text-[#0B4619] mb-4">13. Exceptions and Special Circumstances</h2>
            <p className="text-[#116530] leading-relaxed">
              We understand that exceptional circumstances may arise. While we cannot guarantee refunds outside
              of this policy, we will consider special circumstances on a case-by-case basis. Please contact us
              to discuss your situation.
            </p>
          </section>

          <section>
            <h2 className="text-2xl font-bold text-[#0B4619] mb-4">14. Policy Updates</h2>
            <p className="text-[#116530] leading-relaxed">
              We may update this Refund Policy from time to time. The version in effect at the time of your
              service agreement will govern your project. Updated policies apply to new projects initiated after
              the update date.
            </p>
          </section>

          <section>
            <h2 className="text-2xl font-bold text-[#0B4619] mb-4">15. Contact Information</h2>
            <p className="text-[#116530] leading-relaxed mb-3">
              For questions about this Refund Policy or to request a refund, please contact:
            </p>
            <div className="bg-[#E8E8CC] p-6 rounded-lg">
              <p className="text-[#116530] mb-2"><strong>Asymmetry & Alight</strong></p>
              <p className="text-[#116530] mb-2">123 Design Street, New York, NY 10001</p>
              <p className="text-[#116530] mb-2">Email: refunds@asymmetryalight.com</p>
              <p className="text-[#116530] mb-2">Phone: (555) 123-4567</p>
              <p className="text-[#116530]">Office Hours: Monday - Friday, 9:00 AM - 6:00 PM EST</p>
            </div>
          </section>
        </div>
      </div>
    </div>
  );
}
