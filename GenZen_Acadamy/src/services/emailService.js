// ===========================================================
// emailService.js — GenZen Academy EmailJS Integration
// ===========================================================
// SETUP INSTRUCTIONS:
// 1. Go to https://www.emailjs.com and create a free account
// 2. Add an Email Service (e.g., Gmail) → note the Service ID
// 3. Create an Email Template with these variables:
//    {{from_name}}, {{from_email}}, {{phone}}, {{course}}, {{message}}
//    → note the Template ID
// 4. Find your Public Key under Account → API Keys
// 5. Create a .env file in the project root with:
//    VITE_EMAILJS_SERVICE_ID=your_service_id
//    VITE_EMAILJS_TEMPLATE_ID=your_template_id
//    VITE_EMAILJS_PUBLIC_KEY=your_public_key
// ===========================================================

import emailjs from '@emailjs/browser';

const SERVICE_ID = import.meta.env.VITE_EMAILJS_SERVICE_ID;
const TEMPLATE_ID = import.meta.env.VITE_EMAILJS_TEMPLATE_ID;
const PUBLIC_KEY = import.meta.env.VITE_EMAILJS_PUBLIC_KEY;

/**
 * Send an email via EmailJS
 * @param {Object} params - { name, email, phone, course, message }
 * @returns {Promise}
 */
export const sendEnquiryEmail = async ({ name, email, phone, course, message }) => {
  const templateParams = {
    from_name: name,
    from_email: email,
    phone: phone || 'Not provided',
    course: course || 'Not specified',
    message: message || 'No additional message',
    to_name: 'GenZen Academy Team',
  };

  return emailjs.send(SERVICE_ID, TEMPLATE_ID, templateParams, PUBLIC_KEY);
};
