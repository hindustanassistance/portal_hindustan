import React from 'react';
import { Dialog, DialogContent, Input, Textarea, Button } from './ui';
import { generateCaptcha } from '../utils/helpers';
import { useFormik } from 'formik';
import * as Yup from 'yup';
import axios from 'axios';
import { useModal } from '../context/ModalContext';

const QuoteFormModal = () => {
  const {
      isOpen: e,
      closeModal: t
    } = useModal(),
    [s, i] = React.useState("");
  React.useEffect(() => {
    e && i(generateCaptcha());
  }, [e]);
  const o = useFormik({
    initialValues: {
      name: "",
      email: "",
      mobile: "",
      message: "",
      captchaInput: "",
      latitude: "",
      longitude: "",
      location: "",
      from_company: window.location.hostname,
      page: "get_a_quote_form",
      botcheck: ""
    },
    validationSchema: Yup.object({
      name: Yup.string().required("Name is required"),
      email: Yup.string().email("Invalid email").required("Email is required"),
      mobile: Yup.string().required("Contact number is required"),
      message: Yup.string().required("Message is required"),
      captchaInput: Yup.string().required("Captcha is required").test("match", "Captcha does not match", l => l === s)
    }),
    onSubmit: async (l, {
      resetForm: u
    }) => {
      if (l.botcheck.trim() !== "") return;
      const m = `Basic ${btoa("hraApiUsers:touchmate3300")}`;
      try {
        const {
          data: y
        } = await axios.post("https://hracareer.cretxglobal.com/api/contact/", l, {
          headers: {
            Authorization: m,
            "Content-Type": "application/json"
          },
          withCredentials: !0
        });
        console.log("Form submitted:", l), u(), i(generateCaptcha()), t();
      } catch (y) {
        console.error("Form submission error:", y);
      }
    }
  });
  return <Dialog open={e} onOpenChange={t}><DialogContent className="max-w-none w-full h-full p-0 border-0 bg-primary text-white overflow-y-auto"><div className="container mx-auto px-6 py-6 max-w-4xl h-full flex flex-col justify-center"><div className="text-center mb-6"><h2 className="text-3xl font-bold mb-2 text-white">Get a Quote</h2><p className="text-blue-100 opacity-90">Tell us about your project and we'll get back to you soon</p></div><form onSubmit={o.handleSubmit} className="space-y-5"><div className="grid grid-cols-1 md:grid-cols-2 gap-6"><div className="space-y-2"><label className="block text-blue-100 text-sm font-medium">Your name</label><Input name="name" placeholder="Enter your full name" onChange={o.handleChange} value={o.values.name} className="bg-white/10 border-white/20 text-white placeholder:text-blue-200 h-12 backdrop-blur-sm focus:bg-white/15 focus:border-white/40 transition-all duration-200" />{o.touched.name && o.errors.name && <p className="text-red-300 text-xs">{o.errors.name}</p>}</div><div className="space-y-2"><label className="block text-blue-100 text-sm font-medium">Email address</label><Input name="email" type="email" placeholder="Enter your email address" onChange={o.handleChange} value={o.values.email} className="bg-white/10 border-white/20 text-white placeholder:text-blue-200 h-12 backdrop-blur-sm focus:bg-white/15 focus:border-white/40 transition-all duration-200" />{o.touched.email && o.errors.email && <p className="text-red-300 text-xs">{o.errors.email}</p>}</div></div><div className="space-y-2"><label className="block text-blue-100 text-sm font-medium">Contact number</label><Input name="mobile" type="tel" placeholder="Enter your contact number" onChange={o.handleChange} value={o.values.mobile} className="bg-white/10 border-white/20 text-white placeholder:text-blue-200 h-12 backdrop-blur-sm focus:bg-white/15 focus:border-white/40 transition-all duration-200" />{o.touched.mobile && o.errors.mobile && <p className="text-red-300 text-xs">{o.errors.mobile}</p>}</div><div className="space-y-2"><label className="block text-blue-100 text-sm font-medium">Message</label><Textarea name="message" rows={3} placeholder="Tell us about your project requirements..." onChange={o.handleChange} value={o.values.message} className="bg-white/10 border-white/20 text-white placeholder:text-blue-200 backdrop-blur-sm focus:bg-white/15 focus:border-white/40 transition-all duration-200 resize-none" />{o.touched.message && o.errors.message && <p className="text-red-300 text-xs">{o.errors.message}</p>}</div><div className="space-y-3"><div className="flex items-center justify-between bg-white/10 backdrop-blur-sm rounded-lg p-3 border border-white/20"><span className="font-mono text-xl font-bold text-white tracking-wider">{s}</span><Button type="button" onClick={() => i(generateCaptcha())} className="bg-destructive hover:bg-red-700 text-white px-3 py-2 rounded transition-all duration-200">↻</Button></div><div className="space-y-2"><label className="block text-blue-100 text-sm font-medium">Enter Captcha</label><Input name="captchaInput" placeholder="Type the captcha above" onChange={o.handleChange} value={o.values.captchaInput} className="bg-white/10 border-white/20 text-white placeholder:text-blue-200 h-12 backdrop-blur-sm focus:bg-white/15 focus:border-white/40 transition-all duration-200" />{o.touched.captchaInput && o.errors.captchaInput && <p className="text-red-300 text-xs">{o.errors.captchaInput}</p>}</div></div><div className="flex justify-center pt-4"><Button type="submit" className="bg-red-600 hover:bg-red-700 text-white px-10 py-3 font-semibold rounded-lg transition-all duration-200 shadow-lg hover:shadow-xl">Submit</Button></div></form></div><div className="absolute top-0 left-0 w-full h-full pointer-events-none overflow-hidden"><div className="absolute -top-40 -right-40 w-80 h-80 bg-white/5 rounded-full blur-3xl" /><div className="absolute -bottom-40 -left-40 w-80 h-80 bg-white/5 rounded-full blur-3xl" /></div></DialogContent></Dialog>;
};

export default QuoteFormModal;
