/**
 * Wellington Builders - Supabase Contact & Review Integration
 */

import { supabase } from './supabase.js';

document.addEventListener('DOMContentLoaded', () => {
  const contactForm = document.getElementById('wellington-contact-form');
  const successBanner = document.getElementById('contact-form-success');
  const projectInput = document.getElementById('contact-project');

  // Pre-fill project name from URL if passed
  const urlParams = new URLSearchParams(window.location.search);
  const prefilledProject = urlParams.get('project');

  if (prefilledProject && projectInput) {
    projectInput.value = prefilledProject;
  }

  // Contact Form Submission
  if (contactForm) {
    contactForm.addEventListener('submit', async (e) => {
      e.preventDefault();

      let isValid = true;

      const nameInput = document.getElementById('contact-name');
      const lastNameInput = document.getElementById('contact-last-name');
      const emailInput = document.getElementById('contact-email');
      const phoneInput = document.getElementById('contact-phone');
      const serviceInput = document.getElementById('contact-service');
      const messageInput = document.getElementById('contact-message');
      const scheduleCall = document.getElementById('schedule-call');

      document.querySelectorAll('.form-group').forEach(group => {
        group.classList.remove('has-error');
        const errorSpan = group.querySelector('.form-error-msg');
        if (errorSpan) errorSpan.textContent = '';
      });

      const firstName = nameInput.value.trim();
      const lastName = lastNameInput ? lastNameInput.value.trim() : '';
      const fullName = `${firstName} ${lastName}`.trim();
      const email = emailInput.value.trim();
      const phone = phoneInput.value.trim();
      const message = messageInput.value.trim();

      // Name validation
      if (firstName.length < 2) {
        showFieldError(nameInput, 'Please enter your first name (minimum 2 characters)');
        isValid = false;
      }

      // Email validation
      const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
      if (!emailRegex.test(email)) {
        showFieldError(emailInput, 'Please provide a valid email address');
        isValid = false;
      }

      // Phone validation
      const phoneClean = phone.replace(/[\s\-\(\)\+]/g, '');
      if (phoneClean.length < 8) {
        showFieldError(phoneInput, 'Please provide a valid contact number');
        isValid = false;
      }

      // Message validation
      if (message.length < 10) {
        showFieldError(messageInput, 'Please enter at least 10 characters');
        isValid = false;
      }

      if (!isValid) return;

      const submitBtn = contactForm.querySelector('button[type="submit"]');
      const originalContent = submitBtn.innerHTML;

      submitBtn.disabled = true;
      submitBtn.innerHTML = '<i class="fa-solid fa-spinner fa-spin"></i> Sending...';

      // Include additional form information
      let finalMessage = message;

      if (scheduleCall && scheduleCall.checked) {
        finalMessage += '\n\nCustomer requested a scheduled call.';
      }

      if (prefilledProject) {
        finalMessage += `\n\nProject: ${prefilledProject}`;
      }

      const service = serviceInput ? serviceInput.value : '';

      try {
        const { error } = await supabase
          .from('contacts')
          .insert([{
            name: fullName,
            email: email,
            phone: phone,
            subject: service || 'General Enquiry',
            message: finalMessage
          }]);

        if (error) throw error;

        if (successBanner) {
          successBanner.classList.add('show');
          successBanner.scrollIntoView({
            behavior: 'smooth',
            block: 'nearest'
          });
        }

        contactForm.reset();

      } catch (error) {
        console.error('Contact submission error:', error);

        alert('Unable to submit your enquiry right now. Please try again.');

      } finally {
        submitBtn.disabled = false;
        submitBtn.innerHTML = originalContent;
      }
    });
  }

  // Customer Review Submission
  const reviewForm = document.getElementById('customer-review-form');

  if (reviewForm) {
    reviewForm.addEventListener('submit', async (e) => {
      e.preventDefault();

      if (!reviewForm.reportValidity()) return;

      const firstName = reviewForm.elements['reviewFirstName'].value.trim();
      const lastName = reviewForm.elements['reviewLastName'].value.trim();
      const completionDate = reviewForm.elements['reviewCompletionDate'].value;
      const feedback = reviewForm.elements['reviewFeedback'].value.trim();

      const selectedRating = reviewForm.querySelector(
        'input[name="reviewRating"]:checked'
      );

      if (!selectedRating) return;

      const fullName = `${firstName} ${lastName}`.trim();

      const reviewComment =
        `Project completion date: ${completionDate}. ` +
        (feedback || 'Customer submitted a rating without additional feedback.');

      const submitBtn = reviewForm.querySelector('button[type="submit"]');
      const originalContent = submitBtn.innerHTML;

      submitBtn.disabled = true;
      submitBtn.innerHTML = 'Submitting...';

      try {
        const { error } = await supabase
          .from('reviews')
          .insert([{
            name: fullName,
            rating: Number(selectedRating.value),
            comment: reviewComment,
            approved: false
          }]);

        if (error) throw error;

        alert('Thank you! Your review has been submitted for approval.');

        reviewForm.reset();

      } catch (error) {
        console.error('Review submission error:', error);

        alert('Unable to submit your review right now. Please try again.');

      } finally {
        submitBtn.disabled = false;
        submitBtn.innerHTML = originalContent;
      }
    });
  }

  // Field Error Helper
  function showFieldError(inputElement, errorMsg) {
    const group = inputElement.closest('.form-group');

    if (group) {
      group.classList.add('has-error');

      const errorSpan = group.querySelector('.form-error-msg');

      if (errorSpan) {
        errorSpan.textContent = errorMsg;
      }
    }
  }

  // WhatsApp Launcher
  const waDirectBtn = document.getElementById('whatsapp-direct-send');

  if (waDirectBtn) {
    waDirectBtn.addEventListener('click', (e) => {
      e.preventDefault();

      const phone = '918056697968';
      const msg = encodeURIComponent(
        'Hello Wellington Builders Coimbatore team, I would like to enquire about your luxury properties and projects.'
      );

      window.open(`https://wa.me/${phone}?text=${msg}`, '_blank');
    });
  }
});