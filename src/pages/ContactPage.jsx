import React from 'react';
import { Link } from 'react-router-dom';
import { MapPin, Phone, Mail } from 'lucide-react';
import { Card, CardContent, Input, Textarea, Button } from '../components/ui';
import { CONTACT_API_URL } from '../api/client';
import { useFormik } from 'formik';
import * as Yup from 'yup';
import toast, { Toaster } from 'react-hot-toast';
import Head from '../components/Head';

const ContactPage = () => {
  const e = useFormik({
    initialValues: {
      name: "",
      email: "",
      mobile: "",
      message: "",
      communication_consent: !1,
      latitude: "",
      longitude: "",
      location: "",
      from_company: "",
      page: "contact_form"
    },
    validationSchema: Yup.object({
      name: Yup.string().required("Name is required"),
      email: Yup.string().email("Invalid email").required("Email is required"),
      mobile: Yup.string().matches(/^\d{10}$/, "Enter a valid 10-digit mobile number").required("Mobile is required"),
      message: Yup.string().required("Message is required"),
      communication_consent: Yup.boolean().oneOf([!0], "Consent is required to submit the form")
    }),
    onSubmit: async (t, {
      resetForm: s
    }) => {
      const l = `Basic ${btoa("hraApiUsers:touchmate3300")}`,
        u = {
          ...t,
          communication_consent_at: new Date().toISOString(),
          communication_consent_version: "v1"
        };
      try {
        const p = await fetch(CONTACT_API_URL, {
          method: "POST",
          headers: {
            Authorization: l,
            "Content-Type": "application/json"
          },
          body: JSON.stringify(u)
        });
        if (p.ok) toast.success("Message sent successfully!"), s();else {
          let f = "Failed to send message";
          try {
            const m = await p.json();
            f = (m == null ? void 0 : m.error) || (m == null ? void 0 : m.message) || (m == null ? void 0 : m.detail) || f;
          } catch {
            const m = await p.text();
            m && (f = m);
          }
          if (console.error("Submit error:", p.status, f), p.status === 401) {
            toast.error("Contact API auth failed (401). Check VITE_CONTACT_AUTH_USERNAME and VITE_CONTACT_AUTH_PASSWORD.");
            return;
          }
          toast.error(f);
        }
      } catch (p) {
        console.error("Request error:", p);
        const f = String((p == null ? void 0 : p.message) || "");
        f.toLowerCase().includes("failed to fetch") || f.toLowerCase().includes("networkerror") ? toast.error("Unable to reach contact server. Please check API URL/CORS settings.") : toast.error(f || "An error occurred. Try again later.");
      }
    }
  });
  return React.useEffect(() => {
    e.setFieldValue("from_company", window.location.hostname), navigator.geolocation && navigator.geolocation.getCurrentPosition(t => {
      e.setFieldValue("latitude", t.coords.latitude), e.setFieldValue("longitude", t.coords.longitude), e.setFieldValue("location", "User's location");
    });
  }, []), <><Head title="Hindustan Assistance - Contact Us" /><div className="min-h-screen bg-gradient-to-br from-blue-50 via-white to-indigo-50 px-4 sm:px-6 lg:px-8 py-12 sm:py-20"><div className="text-center"><div className="flex items-center justify-center space-x-2 mb-4"><div className="w-12 h-1 bg-gradient-to-r from-blue-500 to-purple-500 rounded-full" /><span className="text-primary font-semibold">CONTACT US</span><div className="w-12 h-1 bg-gradient-to-r from-purple-500 to-blue-500 rounded-full" /></div><h1 className="text-3xl sm:text-4xl lg:text-5xl font-bold text-gray-900 mb-4">Get in touch with us</h1><p className="text-gray-600 text-base sm:text-xl mb-8">We're here to help and answer any questions you might have</p></div><div className="max-w-6xl mx-auto"><div className="grid lg:grid-cols-2 gap-8"><div className="space-y-6"><Card className="bg-white shadow-sm"><CardContent className="p-4 sm:p-6 space-y-6"><div><h3 className="text-lg font-semibold text-primary mb-3 flex items-center gap-2"><MapPin className="h-5 w-5 shrink-0" />Surat Branch</h3><div className="flex gap-2 ms-2"><MapPin className="text-destructive shrink-0 mt-0.5" size={20} /><p className="text-gray-600 text-sm leading-relaxed">Office No.106 , First Floor, 21st Century Business Centre, Ring Road, Surat-395002</p></div></div><div><h3 className="text-lg font-semibold text-primary mb-3 flex items-center gap-2"><Phone className="h-5 w-5 shrink-0" />Phones</h3><div className="space-y-1 ms-2 text-sm"><div className="flex items-center gap-2"><Phone className="h-4 w-4 text-destructive shrink-0" /><span>Roadside help: 18002121833 | 9512245678</span></div><div className="flex items-center gap-2"><Phone className="h-4 w-4 text-destructive shrink-0" /><span>Head Office no. +91 261-4390007</span></div><div className="flex items-center gap-2"><Phone className="h-4 w-4 text-destructive shrink-0" /><span>Policy purchase: 18002121833 | 9512045678</span></div></div></div><div><h3 className="text-lg font-semibold text-primary mb-3 flex items-center gap-2"><Mail className="h-5 w-5 shrink-0" />Email</h3><div className="flex items-center gap-2 ms-2 text-sm"><Mail className="h-4 w-4 text-destructive shrink-0" /><Link to="mailto:info@hindustanassistance.in" className="hover:underline break-words">info@hindustanassistance.in</Link></div></div></CardContent></Card><Card className="bg-white shadow-sm"><CardContent className="p-4 sm:p-6"><form onSubmit={e.handleSubmit} className="space-y-4"><div className="grid grid-cols-1 sm:grid-cols-2 gap-4"><div><Input type="text" name="name" placeholder="Your Name" value={e.values.name} onChange={e.handleChange} onBlur={e.handleBlur} className="border-gray-300" />{e.touched.name && e.errors.name && <p className="text-red-500 text-sm mt-2">{e.errors.name}</p>}</div><div><Input type="email" name="email" placeholder="Your Email" value={e.values.email} onChange={e.handleChange} onBlur={e.handleBlur} className="border-gray-300" />{e.touched.email && e.errors.email && <p className="text-red-500 text-sm mt-2">{e.errors.email}</p>}</div></div><Input type="tel" name="mobile" placeholder="Your Mobile Number" value={e.values.mobile} onChange={e.handleChange} onBlur={e.handleBlur} className="border-gray-300" />{e.touched.mobile && e.errors.mobile && <p className="text-red-500 text-sm">{e.errors.mobile}</p>}<Textarea name="message" rows={6} placeholder="Your Message" value={e.values.message} onChange={e.handleChange} onBlur={e.handleBlur} className="border-gray-300 min-h-[120px] resize-none" />{e.touched.message && e.errors.message && <p className="text-red-500 text-sm">{e.errors.message}</p>}<div><label className="flex items-start gap-2 text-sm text-gray-700"><input type="checkbox" name="communication_consent" checked={e.values.communication_consent} onChange={e.handleChange} onBlur={e.handleBlur} className="mt-1 shrink-0" /><span>By providing your contact information, you consent to receive promotional and transactional communications from us via SMS, Email, RCS and WhatsApp.</span></label>{e.touched.communication_consent && e.errors.communication_consent && <p className="text-red-500 text-sm mt-2">{e.errors.communication_consent}</p>}</div><div className="flex justify-center"><Button type="submit" disabled={!e.values.communication_consent || e.isSubmitting} className="w-full sm:w-auto bg-red-600 hover:bg-red-700 disabled:bg-red-300 disabled:cursor-not-allowed text-white px-8 py-2 rounded">Submit</Button></div></form><div className="mt-6 text-center"><p className="text-xs">If you wish to delete your account, please fill out our Account Deletion Request Form  <a href="#" className="underline hover:no-underline">Request to delete account</a></p></div></CardContent></Card></div><div className="lg:block"><Card className="bg-white shadow-sm h-full min-h-[300px] lg:min-h-[450px]"><CardContent className="p-0 h-full min-h-[300px] lg:min-h-[450px]"><iframe src="https://maps.google.com/maps?q=Hindustan%20Roadside%20Assistance,%20Shop%20No,%20U-13,%20Upper%20Floor,%20Akash%20Bhoomi%20Complex,%20Road,%20nr.%20Daxeshwar%20Temple,%20Gujarat%20Housing%20Board,%20Laxmi%20Nagar,%20Pandesara,%20Udhana,%20Surat,%20Gujarat%20394221&t=&z=18&ie=UTF8&iwloc=&output=embed" id="gmap_canvas" frameBorder="0" scrolling="no" style={{
                  height: "100%",
                  minHeight: "300px",
                  width: "100%"
                }} /></CardContent></Card></div></div></div></div><Toaster richColors={!0} position="top-right" /></>;
};

export default ContactPage;
