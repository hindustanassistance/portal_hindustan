import React from 'react';
import { Accordion, AccordionItem, AccordionTrigger, AccordionContent } from './ui';

export default function FAQSection({ faqs } = {}) {
  const defaultFaqs = [{
    question: "What are your business hours?",
    answer: "We are available 24/7 for emergency services. Our regular office hours are Monday to Saturday, 9:00 AM to 6:00 PM. Sunday operations are available for urgent matters only."
  }, {
    question: "How quickly can you respond to service requests?",
    answer: "Our average response time is 15-30 minutes for emergency services within Surat city limits. For scheduled appointments, we can typically accommodate same-day or next-day service based on availability."
  }, {
    question: "What areas do you serve?",
    answer: "We primarily serve Surat and surrounding areas including Pandesara, Udhna, Varachha, Katargam, and other major localities. For services outside these areas, please contact us to confirm availability."
  }, {
    question: "Do you provide free estimates?",
    answer: "Yes, we provide free estimates for most services. Our technician will assess your situation and provide a transparent quote before beginning any work. No hidden charges or surprise fees."
  }, {
    question: "What payment methods do you accept?",
    answer: "We accept cash, UPI payments, bank transfers, and all major credit/debit cards. Payment is typically due upon completion of service unless prior arrangements have been made."
  }, {
    question: "Are your technicians licensed and insured?",
    answer: "Yes, all our technicians are fully licensed, trained, and insured. We maintain comprehensive liability insurance to protect both our customers and our team during service calls."
  }, {
    question: "Do you offer any warranties on your services?",
    answer: "We stand behind our work with a satisfaction guarantee. Specific warranty terms vary by service type, but we typically offer 30-90 day warranties on most services. Details will be provided with your service agreement."
  }, {
    question: "Can I schedule an appointment online?",
    answer: "Currently, appointments are scheduled via phone or through our contact form. We're working on an online booking system that will be available soon. For immediate scheduling, please call us directly."
  }, {
    question: "What should I do in case of an emergency?",
    answer: "For emergency services, call our 24/7 hotline at +91 9512245678. Our emergency response team will dispatch immediately. Please ensure you're in a safe location and have proper identification ready."
  }, {
    question: "How can I track the status of my service request?",
    answer: "Once you've submitted a service request, you'll receive a confirmation with a reference number. You can call our office with this number to get real-time updates on your service status."
  }];
  const items = Array.isArray(faqs) && faqs.length > 0 ? faqs : defaultFaqs;
  return <div className="pt-16 bg-gray-50"><div className="max-w-4xl mx-auto px-6"><div className="text-center mb-12"><h2 className="text-4xl md:text-5xl font-bold text-gray-900 mb-4">Frequently Asked Questions</h2></div><div className="bg-white rounded-lg shadow-sm border border-gray-200"><Accordion type="single" collapsible={!0} className="w-full">{items.map((t, s) => <AccordionItem key={t.id || s} value={`item-${s}`} className="border-b border-gray-200 last:border-b-0"><AccordionTrigger className="px-6 py-4 text-left hover:bg-gray-50 transition-colors"><span className="text-lg text-gray-900 pr-4">{t.question}</span></AccordionTrigger><AccordionContent className="px-6 pb-4 text-gray-600 leading-relaxed"><div dangerouslySetInnerHTML={{ __html: t.answer || "" }} /></AccordionContent></AccordionItem>)}</Accordion></div></div></div>;
}
