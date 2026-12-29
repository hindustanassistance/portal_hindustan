import React from 'react';
import { Link } from 'react-router-dom';
import {
  Headphones,
  TrendingUp,
  Wallet,
  Cpu,
  BarChart3,
  Globe,
  Mail,
  MapPin,
  Phone,
  Linkedin,
} from 'lucide-react';
import { useFormik } from 'formik';
import * as Yup from 'yup';
import toast, { Toaster } from 'react-hot-toast';
import { Input, Textarea, Button } from '../components/ui';
import { CONTACT_API_URL } from '../api/client';
import Head from '../components/Head';

const BENEFITS = [
  {
    icon: Headphones,
    title: '24×7×365 Support',
    desc: 'Dedicated partner support around the clock, every day of the year.',
  },
  {
    icon: TrendingUp,
    title: 'Increased Profits',
    desc: 'Steady service demand that helps grow your bottom line.',
  },
  {
    icon: Wallet,
    title: 'Increased Revenue',
    desc: 'Access nationwide job flow and more earning opportunities.',
  },
  {
    icon: Cpu,
    title: 'Cutting-edge Technology',
    desc: 'Tools that deliver a top-notch experience for you and customers.',
  },
  {
    icon: BarChart3,
    title: 'Data Insights',
    desc: 'Clear performance insights so you can operate smarter.',
  },
  {
    icon: Globe,
    title: 'Pan-India Reach',
    desc: 'Build coverage and visibility through our national network.',
  },
];

export default function JoinNetwork() {
  const formik = useFormik({
    initialValues: {
      first_name: '',
      last_name: '',
      email: '',
      company: '',
      mobile: '',
      industry: '',
      message: '',
      communication_consent: false,
    },
    validationSchema: Yup.object({
      first_name: Yup.string().required('First name is required'),
      last_name: Yup.string().required('Last name is required'),
      email: Yup.string().email('Invalid email').required('Email is required'),
      mobile: Yup.string()
        .matches(/^\d{10}$/, 'Enter a valid 10-digit mobile number')
        .required('Mobile number is required'),
      message: Yup.string().required('Message is required'),
      communication_consent: Yup.boolean().oneOf([true], 'Consent is required to submit'),
    }),
    onSubmit: async (values, { resetForm }) => {
      const authHeader = `Basic ${btoa('hraApiUsers:touchmate3300')}`;
      const payload = {
        name: `${values.first_name} ${values.last_name}`.trim(),
        email: values.email,
        mobile: values.mobile,
        message: `Company: ${values.company || 'N/A'} | Industry: ${values.industry || 'N/A'}\n\n${values.message}`,
        communication_consent: true,
        communication_consent_at: new Date().toISOString(),
        communication_consent_version: 'v1',
        from_company: window.location.hostname,
        page: 'join_network',
      };
      try {
        const res = await fetch(CONTACT_API_URL, {
          method: 'POST',
          headers: {
            Authorization: authHeader,
            'Content-Type': 'application/json',
          },
          body: JSON.stringify(payload),
        });
        if (res.ok) {
          toast.success('Partnership inquiry submitted successfully!');
          resetForm();
        } else {
          let errMsg = 'Failed to submit inquiry';
          try {
            const data = await res.json();
            errMsg = data?.error || data?.message || data?.detail || errMsg;
          } catch {}
          toast.error(errMsg);
        }
      } catch {
        toast.error('Unable to reach server. Please try again later.');
      }
    },
  });

  return (
    <>
      <Head
        title="Join Our Network - Hindustan Assistance"
        description="Partner with Hindustan Assistance to grow your roadside assistance business across India."
      />
      <div className="min-h-screen bg-gray-50">
        {/* Hero Section */}
        <section className="relative overflow-hidden bg-primary text-white">
          <div
            className="absolute inset-0 opacity-10"
            style={{
              backgroundImage:
                'linear-gradient(to right, rgba(255,255,255,0.15) 1px, transparent 1px), linear-gradient(to bottom, rgba(255,255,255,0.15) 1px, transparent 1px)',
              backgroundSize: '20px 20px',
            }}
          />
          <div className="relative max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-14 sm:py-20 text-center">
            <p className="text-xs sm:text-sm font-semibold text-blue-100 mb-2">Partner With Us</p>
            <h1 className="text-3xl sm:text-5xl font-extrabold text-white mb-4">
              Join Our <span className="text-orange-400">Network</span>
            </h1>
            <p className="text-sm sm:text-base text-blue-100 max-w-xl mx-auto leading-relaxed">
              At Hindustan Assistance, we build partnerships that are rewarding and lasting — opening opportunities for
              collaboration and growth across India.
            </p>
          </div>
        </section>

        {/* Benefits Section */}
        <section className="bg-white py-12 sm:py-16 px-4 sm:px-6 lg:px-8">
          <div className="max-w-5xl mx-auto">
            <div className="text-center mb-10 sm:mb-12">
              <h2 className="text-2xl sm:text-3xl font-bold text-destructive mb-3">We are best in what we do</h2>
              <p className="text-sm text-gray-500 max-w-xl mx-auto">
                As a partner in our network, you join a dedicated group focused on exceptional roadside services and
                innovative solutions for customers nationwide.
              </p>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8">
              {BENEFITS.map((item) => {
                const Icon = item.icon;
                return (
                  <div key={item.title} className="flex items-start gap-4">
                    <div className="w-10 h-10 rounded-full bg-blue-50 flex items-center justify-center shrink-0">
                      <Icon className="w-5 h-5 text-primary" />
                    </div>
                    <div>
                      <h3 className="text-sm sm:text-base font-bold text-gray-900 mb-1">{item.title}</h3>
                      <p className="text-xs sm:text-sm text-gray-500 leading-relaxed">{item.desc}</p>
                    </div>
                  </div>
                );
              })}
            </div>
          </div>
        </section>

        {/* Inquiry Strip */}
        <section className="bg-primary text-white py-10 sm:py-12 px-4 sm:px-6 lg:px-8">
          <div className="max-w-5xl mx-auto">
            <div className="text-center mb-8">
              <h2 className="text-xl sm:text-2xl font-bold text-white mb-2">
                Eager to explore partnership or have inquiries?
              </h2>
              <p className="text-xs sm:text-sm text-blue-100">
                Boost your business with Hindustan Assistance. Reach us anytime — we support partners 24/7.
              </p>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 text-xs sm:text-sm">
              <div className="flex items-start gap-3">
                <Mail className="w-4 h-4 text-orange-400 shrink-0 mt-0.5" />
                <div>
                  <p className="font-semibold text-white mb-0.5">Email Us</p>
                  <a href="mailto:info@hindustanassistance.in" className="text-blue-100 hover:underline break-words">
                    info@hindustanassistance.in
                  </a>
                </div>
              </div>
              <div className="flex items-start gap-3">
                <MapPin className="w-4 h-4 text-orange-400 shrink-0 mt-0.5" />
                <div>
                  <p className="font-semibold text-white mb-0.5">Reach Us At</p>
                  <p className="text-blue-100 leading-relaxed">
                    Office No.106, First Floor, 21st Century Business Centre, Ring Road, Surat-395002
                  </p>
                </div>
              </div>
              <div className="flex items-start gap-3">
                <Phone className="w-4 h-4 text-orange-400 shrink-0 mt-0.5" />
                <div>
                  <p className="font-semibold text-white mb-0.5">Call Us</p>
                  <p className="text-blue-100">1800 2121 833</p>
                  <p className="text-blue-100">95122 45678</p>
                </div>
              </div>
              <div className="flex items-start gap-3">
                <Linkedin className="w-4 h-4 text-orange-400 shrink-0 mt-0.5" />
                <div>
                  <p className="font-semibold text-white mb-0.5">Follow Us</p>
                  <a
                    href="https://www.linkedin.com/company/hindustan-roadside-assistance"
                    target="_blank"
                    rel="noreferrer"
                    className="text-blue-100 hover:underline"
                  >
                    LinkedIn
                  </a>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* Get in Touch Section */}
        <section className="py-12 sm:py-16 px-4 sm:px-6 lg:px-8">
          <div className="max-w-5xl mx-auto">
            <div className="text-center mb-10">
              <h2 className="text-2xl sm:text-3xl font-bold text-gray-900 mb-2">Get in touch</h2>
              <p className="text-xs sm:text-sm text-gray-500 max-w-xl mx-auto">
                Tell us about your business. We provide assistance partnerships and bespoke solutions for service
                providers and corporate clients across India.
              </p>
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 lg:gap-8 items-start">
              {/* Partner Form */}
              <div className="col-span-1 lg:col-span-2 bg-white rounded-2xl border border-gray-200 shadow-sm p-5 sm:p-8">
                <form onSubmit={formik.handleSubmit} className="space-y-4">
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <div>
                      <label className="block text-xs font-medium text-gray-700 mb-1">First Name</label>
                      <Input
                        name="first_name"
                        placeholder="First name"
                        value={formik.values.first_name}
                        onChange={formik.handleChange}
                        onBlur={formik.handleBlur}
                      />
                      {formik.touched.first_name && formik.errors.first_name && (
                        <p className="text-red-500 text-xs mt-1">{formik.errors.first_name}</p>
                      )}
                    </div>
                    <div>
                      <label className="block text-xs font-medium text-gray-700 mb-1">Last Name</label>
                      <Input
                        name="last_name"
                        placeholder="Last name"
                        value={formik.values.last_name}
                        onChange={formik.handleChange}
                        onBlur={formik.handleBlur}
                      />
                      {formik.touched.last_name && formik.errors.last_name && (
                        <p className="text-red-500 text-xs mt-1">{formik.errors.last_name}</p>
                      )}
                    </div>
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <div>
                      <label className="block text-xs font-medium text-gray-700 mb-1">Email Address</label>
                      <Input
                        type="email"
                        name="email"
                        placeholder="you@example.com"
                        value={formik.values.email}
                        onChange={formik.handleChange}
                        onBlur={formik.handleBlur}
                      />
                      {formik.touched.email && formik.errors.email && (
                        <p className="text-red-500 text-xs mt-1">{formik.errors.email}</p>
                      )}
                    </div>
                    <div>
                      <label className="block text-xs font-medium text-gray-700 mb-1">Company Name</label>
                      <Input
                        name="company"
                        placeholder="Your company"
                        value={formik.values.company}
                        onChange={formik.handleChange}
                        onBlur={formik.handleBlur}
                      />
                    </div>
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <div>
                      <label className="block text-xs font-medium text-gray-700 mb-1">Phone</label>
                      <Input
                        type="tel"
                        name="mobile"
                        placeholder="10-digit mobile number"
                        value={formik.values.mobile}
                        onChange={formik.handleChange}
                        onBlur={formik.handleBlur}
                      />
                      {formik.touched.mobile && formik.errors.mobile && (
                        <p className="text-red-500 text-xs mt-1">{formik.errors.mobile}</p>
                      )}
                    </div>
                    <div>
                      <label className="block text-xs font-medium text-gray-700 mb-1">Industry</label>
                      <Input
                        name="industry"
                        placeholder="Your industry type"
                        value={formik.values.industry}
                        onChange={formik.handleChange}
                        onBlur={formik.handleBlur}
                      />
                    </div>
                  </div>

                  <div>
                    <label className="block text-xs font-medium text-gray-700 mb-1">Your message</label>
                    <Textarea
                      name="message"
                      rows={4}
                      placeholder="Tell us how you would like to partner with us..."
                      value={formik.values.message}
                      onChange={formik.handleChange}
                      onBlur={formik.handleBlur}
                      className="resize-none"
                    />
                    {formik.touched.message && formik.errors.message && (
                      <p className="text-red-500 text-xs mt-1">{formik.errors.message}</p>
                    )}
                  </div>

                  <div>
                    <label className="flex items-start gap-2 text-xs text-gray-600 cursor-pointer">
                      <input
                        type="checkbox"
                        name="communication_consent"
                        checked={formik.values.communication_consent}
                        onChange={formik.handleChange}
                        onBlur={formik.handleBlur}
                        className="mt-0.5 shrink-0"
                      />
                      <span>
                        By submitting this form you agree to our{' '}
                        <Link to="/privacy-policy" className="text-primary underline">
                          Privacy Policy
                        </Link>
                        . You also consent to receive promotional and transactional communications via SMS, Email, RCS
                        and WhatsApp.
                      </span>
                    </label>
                    {formik.touched.communication_consent && formik.errors.communication_consent && (
                      <p className="text-red-500 text-xs mt-1">{formik.errors.communication_consent}</p>
                    )}
                  </div>

                  <div>
                    <Button
                      type="submit"
                      disabled={!formik.values.communication_consent || formik.isSubmitting}
                      className="bg-destructive hover:bg-red-700 disabled:opacity-50 text-white px-6 py-2.5 rounded-lg text-sm font-semibold"
                    >
                      {formik.isSubmitting ? 'Sending...' : 'Send Your Message'}
                    </Button>
                  </div>
                </form>
              </div>

              {/* Contact Details Card */}
              <div className="col-span-1 bg-primary text-white rounded-2xl shadow-lg p-6 sm:p-7 space-y-5">
                <div>
                  <h3 className="text-lg font-bold text-white mb-1">Contact details</h3>
                  <p className="text-xs text-blue-100 leading-relaxed">
                    Prefer to talk first? Use the details below and our team will help you get started as a partner.
                  </p>
                </div>

                <div className="space-y-4 text-xs sm:text-sm">
                  <div className="flex items-start gap-3">
                    <Mail className="w-4 h-4 text-orange-400 shrink-0 mt-0.5" />
                    <div>
                      <p className="font-semibold text-white">Email</p>
                      <a href="mailto:info@hindustanassistance.in" className="text-blue-100 hover:underline break-words">
                        info@hindustanassistance.in
                      </a>
                    </div>
                  </div>
                  <div className="flex items-start gap-3">
                    <Phone className="w-4 h-4 text-orange-400 shrink-0 mt-0.5" />
                    <div>
                      <p className="font-semibold text-white">Phone</p>
                      <p className="text-blue-100">Toll free: 1800 2121 833</p>
                      <p className="text-blue-100">Direct: 95122 45678</p>
                    </div>
                  </div>
                  <div className="flex items-start gap-3">
                    <MapPin className="w-4 h-4 text-orange-400 shrink-0 mt-0.5" />
                    <div>
                      <p className="font-semibold text-white">Office</p>
                      <p className="text-blue-100 leading-relaxed">
                        Office No.106, First Floor, 21st Century Business Centre, Ring Road, Surat-395002
                      </p>
                    </div>
                  </div>
                </div>

                <div className="border-t border-white/20 pt-4 flex flex-col gap-3">
                  <p className="text-xs text-blue-100">Already a provider or agent?</p>
                  <a
                    href="https://play.google.com/store/apps/details?id=com.hindustanassistance.hindustan_drsa"
                    target="_blank"
                    rel="noreferrer"
                    className="block w-full text-center bg-white text-primary font-semibold text-xs sm:text-sm py-2.5 rounded-lg hover:bg-gray-100 transition-colors"
                  >
                    Provider App
                  </a>
                  <a
                    href="https://play.google.com/store/apps/details?id=com.hindustanassistance.hindustan_partners"
                    target="_blank"
                    rel="noreferrer"
                    className="block w-full text-center border border-white/50 text-white font-semibold text-xs sm:text-sm py-2.5 rounded-lg hover:bg-white/10 transition-colors"
                  >
                    Agent App
                  </a>
                </div>
              </div>
            </div>
          </div>
        </section>
      </div>
      <Toaster position="top-right" />
    </>
  );
}
