/**
 * RRM Marble - Frequently Asked Questions Data
 * * This file acts as our local database for the FAQs. By keeping this data 
 * separate from the UI components, we can easily update the text later 
 * without having to dig through complex Framer Motion code.
 * * @typedef {Object} FAQ
 * @property {string} question - The question text displayed to the user
 * @property {string} answer - The detailed answer revealed on click
 */

export const faqsData = [
  {
    question: "Do you provide customized marble solutions?",
    answer: "Yes! We offer custom cuts, finishes, and designs to perfectly suit your project requirements."
  },
  {
    question: "Do you deliver outside Tirunelveli?",
    answer: "Yes, we provide delivery services across Tamil Nadu and can arrange shipments to other locations as well."
  },
  {
    question: "How long does delivery take?",
    answer: "Delivery times depend on the specific material and order size. Standard orders are typically delivered within 3-5 business days."
  }
];