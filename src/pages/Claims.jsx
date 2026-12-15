import React from 'react';
import { Link } from 'react-router-dom';
import { Phone, MapPin, Mail, ArrowRight } from 'lucide-react';
import { Accordion, AccordionItem, AccordionTrigger, AccordionContent } from '../components/ui';
import { Banner } from '../data/landingData';
import { websiteApi, endpoints } from '../api/client';
import Head from '../components/Head';

const CLAIM_FAQS = [
  {
    question: 'How do I raise a claim request?',
    answer:
      'For immediate roadside assistance or breakdown claims, call our 24/7 toll-free helpline at 1800 2121 833 or 95122 45678. For reimbursement or policy claims, email your policy details and bills to info@hindustanassistance.in.',
  },
  {
    question: 'Will I have to do a lot of paperwork to get my claim approved?',
    answer:
      'No. For cashless roadside assistance dispatched through our call center, minimal verification (policy number, vehicle registration, and RC/ID) is needed. For reimbursements, only original bills and basic claim details are required.',
  },
  {
    question: 'Is there any waiting period window for the claim?',
    answer:
      'Yes, standard RSA plans carry a 7-day cooling period from the date of policy purchase before benefits can be availed, unless specified otherwise in your plan terms.',
  },
  {
    question: 'Do I need to pay first and then claim reimbursement?',
    answer:
      'When you call our 24/7 helpline before arranging assistance, services covered under your plan are cashless. Reimbursement only applies in rare cases where our team instructs you to arrange local assistance directly.',
  },
  {
    question: 'Who should I contact for roadside emergencies?',
    answer:
      'Call our 24/7 emergency helpline immediately on 1800 2121 833 or +91 95122 45678 before availing any third-party towing or repair service.',
  },
];

export default function Claims() {
  const [claimFaqs, setClaimFaqs] = React.useState(CLAIM_FAQS);

  React.useEffect(() => {
    let active = true;
    websiteApi
      .get(endpoints.faqs(), { params: { search: 'claim' } })
      .then((res) => {
        if (!active) return;
        const payload = res.data || {};
        const flat = Array.isArray(payload.faqs)
          ? payload.faqs
          : Array.isArray(payload.data)
            ? payload.data.flatMap((g) => g.faqs || [])
            : [];
        if (flat.length > 0) {
          setClaimFaqs(flat.slice(0, 5));
        }
      })
      .catch(() => {});
    return () => {
      active = false;
    };
  }, []);

  return (
    <>
      <Head
        title="Claim Notification - Hindustan Assistance"
        description="Raise a roadside assistance or policy claim online with Hindustan Assistance."
      />
      <div className="min-h-screen bg-gray-50">
        <Banner img="/assets/images/plans-banner.webp" content="Claim Notification" />

        <section className="bg-[#0a1628] text-white py-10 sm:py-12 px-4 text-center">
          <div className="max-w-3xl mx-auto">
            <p className="text-[11px] font-bold uppercase tracking-widest text-red-400 mb-2">
              Claims Made Easy
            </p>
            <h2 className="text-2xl sm:text-3xl font-bold text-white mb-3">Submit Your Claim</h2>
            <p className="text-xs sm:text-sm text-gray-300 leading-relaxed">
              On this page, you will find everything you need to raise a claim online, including contact details and
              frequently asked questions. We process claims quickly and stay available to answer any questions you may
              have.
            </p>
          </div>
        </section>

        <section className="max-w-3xl mx-auto px-4 sm:px-6 py-10 sm:py-12 space-y-6">
          <div className="bg-white rounded-xl border border-gray-200 shadow-sm overflow-hidden">
            <Accordion type="single" collapsible defaultValue="rsa-claim" className="w-full">
              <AccordionItem value="rsa-claim" className="border-b border-gray-200 px-5">
                <AccordionTrigger className="py-4 text-left font-semibold text-gray-900 hover:no-underline">
                  Roadside Assistance
                </AccordionTrigger>
                <AccordionContent className="pb-5 text-sm text-gray-600 space-y-4">
                  <p>
                    For vehicle breakdowns, towing, battery jump-start, tyre support, and other roadside emergencies,
                    call our 24×7 helpline.
                  </p>
                  <a
                    href="tel:18002121833"
                    className="inline-flex items-center gap-2 bg-[#1B3A6B] hover:bg-[#122a50] text-white text-xs sm:text-sm font-semibold px-4 py-2.5 rounded-lg transition-colors"
                  >
                    <Phone className="w-4 h-4 shrink-0" />
                    <span>1800 2121 833 | 95122 45678</span>
                  </a>
                </AccordionContent>
              </AccordionItem>

              <AccordionItem value="policy-claim" className="border-b-0 px-5">
                <AccordionTrigger className="py-4 text-left font-semibold text-gray-900 hover:no-underline">
                  Health &amp; Policy Claims
                </AccordionTrigger>
                <AccordionContent className="pb-5 text-sm text-gray-600 space-y-3">
                  <p>
                    For policy reimbursement, document verification, or claim status updates, share your policy number
                    and supporting documents with our claims desk.
                  </p>
                  <div className="flex flex-wrap gap-3">
                    <a
                      href="mailto:info@hindustanassistance.in"
                      className="inline-flex items-center gap-2 bg-primary hover:bg-blue-700 text-white text-xs sm:text-sm font-semibold px-4 py-2 rounded-lg transition-colors"
                    >
                      <Mail className="w-4 h-4 shrink-0" />
                      <span>Email Claims Desk</span>
                    </a>
                    <a
                      href="tel:+912614390007"
                      className="inline-flex items-center gap-2 border border-gray-300 text-gray-800 hover:bg-gray-50 text-xs sm:text-sm font-semibold px-4 py-2 rounded-lg transition-colors"
                    >
                      <Phone className="w-4 h-4 shrink-0" />
                      <span>+91 261-4390007</span>
                    </a>
                  </div>
                </AccordionContent>
              </AccordionItem>
            </Accordion>
          </div>

          <div className="bg-white rounded-xl border border-gray-200 shadow-sm p-5 sm:p-6 space-y-4">
            <h3 className="text-base sm:text-lg font-bold text-gray-900">Address And e-mail</h3>
            <p className="text-xs sm:text-sm text-gray-500">Please send your documents to the following address:</p>
            <div className="flex items-start gap-2.5 text-sm text-gray-700">
              <MapPin className="w-4 h-4 text-destructive shrink-0 mt-1" />
              <div>
                <p className="font-semibold text-gray-900">Hindustan Assistance</p>
                <p className="text-gray-600">
                  Office No.106, First Floor, 21st Century Business Centre, Ring Road, Surat-395002 | India
                </p>
              </div>
            </div>
            <div className="space-y-1.5 text-sm">
              <p className="text-xs text-gray-500">or by e-mail:</p>
              <a
                href="mailto:info@hindustanassistance.in"
                className="inline-flex items-center gap-2 text-[#1B3A6B] font-medium hover:underline break-words"
              >
                <Mail className="w-4 h-4 shrink-0" />
                <span>info@hindustanassistance.in</span>
              </a>
              <p className="text-xs text-gray-500 pt-1">Head Office: +91 261-4390007</p>
            </div>
          </div>

          <div className="pt-4">
            <div className="text-center mb-6">
              <h2 className="text-xl sm:text-2xl font-bold text-gray-900 mb-1">Frequently Asked Questions</h2>
              <p className="text-xs sm:text-sm text-gray-500">
                Take a look at some frequently asked questions about claims.
              </p>
            </div>

            <div className="bg-white rounded-xl border border-gray-200 shadow-sm overflow-hidden">
              <Accordion type="single" collapsible className="w-full">
                {claimFaqs.map((item, idx) => (
                  <AccordionItem key={item.id ?? idx} value={`claim-faq-${idx}`} className="border-b border-gray-200 last:border-b-0 px-5">
                    <AccordionTrigger className="py-4 text-left text-sm sm:text-base font-medium text-gray-900 hover:no-underline">
                      {item.question}
                    </AccordionTrigger>
                    <AccordionContent className="pb-4 text-sm text-gray-600 leading-relaxed">
                      <div dangerouslySetInnerHTML={{ __html: item.answer || '' }} />
                    </AccordionContent>
                  </AccordionItem>
                ))}
              </Accordion>
            </div>

            <div className="text-center mt-5">
              <Link
                to="/faq"
                className="inline-flex items-center gap-1.5 text-xs sm:text-sm font-semibold text-[#1B3A6B] hover:underline"
              >
                <span>View all frequently asked questions</span>
                <ArrowRight className="w-4 h-4" />
              </Link>
            </div>
          </div>
        </section>
      </div>
    </>
  );
}
