// Contact Form Submission with Supabase
document.addEventListener('DOMContentLoaded', function() {
  const contactForm = document.getElementById('contact-form');

  if (!contactForm) return;

  // Initialize Supabase client
  const supabaseUrl = 'https://mshswtlmwijsitdvibbf.supabase.co';
  const supabaseAnonKey = 'eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpc3MiOiJzdXBhYmFzZSIsInJlZiI6Im1zaHN3dGxtd2lqc2l0ZHZpYmJmIiwicm9sZSI6ImFub24iLCJpYXQiOjE3NjkxNzE1MTUsImV4cCI6MjA4NDc0NzUxNX0.APFFi7KYMd9nGxNtBHkU5RwJjLkbWVAQc3wMOVC1zz8';

  const { createClient } = supabase;
  const supabaseClient = createClient(supabaseUrl, supabaseAnonKey);

  contactForm.addEventListener('submit', async function(e) {
    e.preventDefault();

    const submitBtn = contactForm.querySelector('button[type="submit"]');
    const successAlert = document.getElementById('success-alert');
    const errorAlert = document.getElementById('error-alert');

    // Hide previous alerts
    if (successAlert) successAlert.classList.add('hidden');
    if (errorAlert) errorAlert.classList.add('hidden');

    // Disable submit button
    submitBtn.disabled = true;
    submitBtn.textContent = 'Sending...';

    // Get form data
    const formData = {
      name: document.getElementById('name').value,
      email: document.getElementById('email').value,
      phone: document.getElementById('phone').value || null,
      subject: document.getElementById('subject').value,
      message: document.getElementById('message').value
    };

    try {
      // Submit to Supabase
      const { error } = await supabaseClient
        .from('contact_submissions')
        .insert([formData]);

      if (error) throw error;

      // Show success message
      if (successAlert) {
        successAlert.classList.remove('hidden');
        successAlert.textContent = 'Thank you for contacting us! We\'ll get back to you soon.';
      }

      // Reset form
      contactForm.reset();

      // Scroll to success message
      successAlert.scrollIntoView({ behavior: 'smooth', block: 'center' });

    } catch (error) {
      console.error('Error submitting form:', error);

      // Show error message
      if (errorAlert) {
        errorAlert.classList.remove('hidden');
        errorAlert.textContent = 'Something went wrong. Please try again later.';
      }
    } finally {
      // Re-enable submit button
      submitBtn.disabled = false;
      submitBtn.innerHTML = 'Send Message <span style="margin-left: 0.5rem;">→</span>';
    }
  });
});
