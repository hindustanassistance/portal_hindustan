import React from 'react';
import { Link } from 'react-router-dom';
import { Briefcase, Search, Users, MapPin, Clock, ArrowRight, Loader2 as LoaderCircle, Upload, CheckCircle2 } from 'lucide-react';
import { useFormik } from 'formik';
import * as Yup from 'yup';
import toast, { Toaster } from 'react-hot-toast';
import { Input, Textarea, Card, CardHeader, CardTitle, CardContent, Skeleton, Badge, Button } from '../components/ui';
import { websiteApi, endpoints } from '../api/client';
import Head from '../components/Head';

export default function Career() {
  const [e, t] = React.useState([]),
    [s, i] = React.useState([]),
    [o, l] = React.useState([]),
    [u, p] = React.useState(""),
    [f, m] = React.useState(""),
    [y, j] = React.useState(!0),
    [b, S] = React.useState(!1),
    E = 6,
    R = React.useRef(null);
  React.useEffect(() => {
    websiteApi.get(endpoints.careers()).then(T => {
      const raw = Array.isArray(T.data?.data) ? T.data.data : (Array.isArray(T.data) ? T.data : []);
      const P = raw.map(item => ({
        ...item,
        position: item.title || item.position || "",
        short_description: item.short_description || "",
        experience: item.experience || "",
        location: [item.city?.title, item.state?.title].filter(Boolean).join(", ") || item.work_mode || item.location || "Remote",
        type: item.employment_type || item.type || "Full-time",
        department: item.department?.title || (typeof item.department === "string" ? item.department : ""),
      }));
      t(P), i(P), l(P.slice(0, E)), j(!1);
    }).catch(T => {
      console.error("Error fetching job data:", T), m("Error fetching job openings."), j(!1);
    });
  }, []), React.useEffect(() => {
    const T = u.toLowerCase(),
      P = e.filter(D => (D.position || "").toLowerCase().includes(T) || (D.short_description || "").toLowerCase().includes(T) || (D.experience || "").toLowerCase().includes(T));
    i(P), l(P.slice(0, E));
  }, [u, e]);
  const k = React.useCallback(() => {
    b || (S(!0), setTimeout(() => {
      l(T => {
        const P = s.slice(T.length, T.length + E);
        return [...T, ...P];
      }), S(!1);
    }, 600));
  }, [s, b]);
  const resumeInputRef = React.useRef(null);
  const [generalSubmitted, setGeneralSubmitted] = React.useState(false);

  const generalForm = useFormik({
    initialValues: {
      name: '',
      email: '',
      phone: '',
      preferred_role: '',
      department: '',
      city_name: '',
      total_experience: '',
      current_company: '',
      current_ctc: '',
      expected_ctc: '',
      notice_period: '',
      cover_letter: '',
      resume: null,
    },
    validationSchema: Yup.object({
      name: Yup.string().required('Full name is required'),
      email: Yup.string().email('Invalid email address').required('Email is required'),
      phone: Yup.string()
        .matches(/^[0-9]{10}$/, 'Enter a valid 10-digit mobile number')
        .required('Mobile number is required'),
      total_experience: Yup.string().required('Please select experience'),
      resume: Yup.mixed()
        .required('Resume is required')
        .test('fileSize', 'File is too large (max 5MB)', (file) => file && file.size <= 5 * 1024 * 1024)
        .test(
          'fileType',
          'Unsupported format (PDF, DOC, DOCX, PNG, JPG only)',
          (file) =>
            file &&
            [
              'application/pdf',
              'application/msword',
              'application/vnd.openxmlformats-officedocument.wordprocessingml.document',
              'image/png',
              'image/jpeg',
              'image/jpg',
            ].includes(file.type)
        ),
    }),
    onSubmit: async (values, { resetForm }) => {
      const formData = new FormData();
      formData.append('name', values.name);
      formData.append('email', values.email);
      formData.append('phone', values.phone);
      if (values.preferred_role) formData.append('preferred_role', values.preferred_role);
      if (values.department) formData.append('department', values.department);
      if (values.city_name) formData.append('city_name', values.city_name);
      if (values.total_experience) formData.append('total_experience', values.total_experience);
      if (values.current_company) formData.append('current_company', values.current_company);
      if (values.current_ctc) formData.append('current_ctc', values.current_ctc);
      if (values.expected_ctc) formData.append('expected_ctc', values.expected_ctc);
      if (values.notice_period) formData.append('notice_period', values.notice_period);
      if (values.cover_letter) formData.append('cover_letter', values.cover_letter);
      if (values.resume) {
        formData.append('resume', values.resume);
      }

      try {
        const res = await websiteApi.post(endpoints.careerApply(), formData, {
          headers: { 'Content-Type': 'multipart/form-data' },
        });
        if (res.data?.res === 'success' || res.status === 200 || res.status === 201) {
          toast.success(res.data?.msg || 'Your resume has been submitted successfully!');
          setGeneralSubmitted(true);
          resetForm();
          if (resumeInputRef.current) resumeInputRef.current.value = '';
        } else {
          toast.error(res.data?.msg || 'Submission failed. Please try again.');
        }
      } catch (err) {
        console.error('General application error:', err);
        toast.error(err.response?.data?.msg || 'An error occurred while submitting.');
      }
    },
  });

  return React.useEffect(() => {
    const T = new IntersectionObserver(D => {
        const [F] = D;
        F.isIntersecting && o.length < s.length && k();
      }, {
        rootMargin: "200px"
      }),
      P = R.current;
    return P && T.observe(P), () => P && T.unobserve(P);
  }, [k, o.length, s.length]), <><Head title="Hindustan Assistance - Career" /><div className="min-h-screen bg-gradient-to-br from-slate-50 via-blue-50/30 to-slate-100"><section className="relative overflow-hidden bg-primary text-primary-foreground"><div className="absolute inset-0 opacity-10" style={{
          backgroundImage: "linear-gradient(to right, rgba(255,255,255,0.1) 1px, transparent 1px), linear-gradient(to bottom, rgba(255,255,255,0.1) 1px, transparent 1px)",
          backgroundSize: "20px 20px"
        }} /><div className="relative container mx-auto px-4 py-20"><div className="text-center max-w-4xl mx-auto"><div className="inline-flex items-center gap-2 bg-white/10 backdrop-blur-sm rounded-full px-4 py-2 mb-6"><Briefcase className="w-4 h-4" /><span className="text-sm font-medium">Join Our Team</span></div><h1 className="text-4xl md:text-6xl font-bold mb-6 leading-tight">Find Your Dream<span className="block text-white/90">Opportunity</span></h1><p className="text-xl text-primary-foreground/90 mb-8 max-w-2xl mx-auto leading-relaxed">Discover exciting career opportunities and join a team that values innovation, growth, and making a meaningful impact.</p><div className="max-w-2xl mx-auto relative"><div className="relative"><Search className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-600 w-5 h-5 z-10 pointer-events-none" /><Input type="text" placeholder="Search by title, experience, or description..." value={u} onChange={T => p(T.target.value)} className="pl-12 pr-4 py-4 text-lg bg-white/95 backdrop-blur-sm border-0 shadow-lg rounded-2xl focus:ring-2 focus:ring-white/50 text-gray-900" /></div></div></div></div></section><section className="py-16"><div className="container mx-auto px-4"><div className="flex flex-col sm:flex-row justify-between items-center mb-12 p-6 bg-white rounded-2xl shadow-sm border border-gray-100"><div className="flex items-center gap-3 mb-4 sm:mb-0"><div className="w-12 h-12 bg-primary/10 rounded-xl flex items-center justify-center"><Users className="w-6 h-6 text-primary" /></div><div><h3 className="font-semibold text-gray-900">Open Positions</h3><p className="text-sm text-gray-600">{y ? "Loading..." : f ? "Error loading positions" : s.length === 0 ? "No openings found" : `${s.length} ${s.length === 1 ? "position" : "positions"} available`}</p></div></div>{!y && !f && s.length > 0 && <div className="flex items-center gap-4 text-sm text-gray-600"><div className="flex items-center gap-2"><div className="w-2 h-2 bg-green-500 rounded-full animate-pulse" /><span>Actively hiring</span></div></div>}</div><div className="grid gap-8 md:grid-cols-2 lg:grid-cols-3">{y && Array.from({
              length: E
            }).map((T, P) => <Card key={P} className="group hover:shadow-xl transition-all duration-300 border-0 shadow-md bg-white"><CardContent className="p-8"><div className="flex items-start justify-between mb-4"><Skeleton className="h-8 w-3/4" /><Skeleton className="h-6 w-16 rounded-full" /></div><Skeleton className="h-4 w-full mb-2" /><Skeleton className="h-4 w-2/3 mb-6" /><div className="flex items-center justify-between"><Skeleton className="h-6 w-20" /><Skeleton className="h-10 w-24 rounded-full" /></div></CardContent></Card>)}{!y && !f && o.map((T, P) => <Card key={T.id} className="group hover:shadow-xl hover:-translate-y-1 transition-all duration-300 border-0 shadow-md bg-white overflow-hidden"><Link to={`/job-details/${T.slug || T.id}`}><CardContent className="p-8 h-full flex flex-col"><div className="flex items-start justify-between"><div className="flex-1"><h3 className="text-xl font-bold text-gray-900 mb-2 group-hover:text-primary transition-colors">{T.position}</h3></div><Badge variant="secondary" className="bg-primary/10 text-primary hover:bg-primary/20 font-medium px-3 py-1 border-0">{T.experience}</Badge></div><div className="flex items-center gap-2 text-sm text-gray-500 my-4"><MapPin className="w-4 h-4" /><span>{T.location || "Remote"}</span><span>•</span><Clock className="w-4 h-4" /><span>{T.type || "Full-time"}</span></div><p className="text-gray-600 text-sm leading-relaxed mb-6 flex-1">{T.short_description}</p>{T.department && <div className="mb-4"><span className="inline-flex items-center gap-1 text-xs font-medium text-gray-500 bg-gray-100 rounded-full px-3 py-1"><Briefcase className="w-3 h-3" />{T.department}</span></div>}<div className="flex items-center justify-between pt-4 border-t border-gray-100"><span className="text-sm text-gray-500">Click to view details</span><Button size="sm" className="bg-primary hover:bg-primary/90 text-primary-foreground rounded-full px-6 group-hover:shadow-lg transition-all duration-300"><span className="mr-2">Apply</span><ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" /></Button></div></CardContent></Link></Card>)}</div>{f && <div className="text-center py-16"><div className="w-16 h-16 bg-destructive/10 rounded-full flex items-center justify-center mx-auto mb-4"><Briefcase className="w-8 h-8 text-destructive" /></div><h3 className="text-xl font-semibold text-gray-900 mb-2">Unable to Load Positions</h3><p className="text-gray-600 mb-6">{f}</p><Button onClick={() => window.location.reload()} variant="outline" className="border-primary text-primary hover:bg-primary hover:text-primary-foreground">Try Again</Button></div>}{!y && !f && s.length === 0 && u && <div className="text-center py-16"><div className="w-16 h-16 bg-gray-100 rounded-full flex items-center justify-center mx-auto mb-4"><Search className="w-8 h-8 text-gray-400" /></div><h3 className="text-xl font-semibold text-gray-900 mb-2">No positions found</h3><p className="text-gray-600 mb-6">Try adjusting your search terms or check back later for new opportunities.</p><Button onClick={() => p("")} variant="outline" className="border-primary text-primary hover:bg-primary hover:text-primary-foreground">Clear Search</Button></div>}{!y && !f && s.length === 0 && !u && <div className="text-center py-8 bg-white rounded-2xl border border-gray-100 shadow-sm mb-8 px-4"><Briefcase className="w-10 h-10 text-primary mx-auto mb-3" /><h3 className="text-lg font-semibold text-gray-900 mb-1">No current openings posted</h3><p className="text-sm text-gray-600">Submit your resume below and our HR team will reach out when a matching role opens.</p></div>}{!y && o.length < s.length && <div ref={R} className="flex justify-center items-center py-12">{b && <div className="flex items-center gap-3 text-primary"><LoaderCircle className="animate-spin w-6 h-6" /><span className="font-medium">Loading more positions...</span></div>}</div>}

        {/* General Resume Submission Module */}
        <div id="general-application" className="mt-12 max-w-4xl mx-auto">
          <Card className="border-0 shadow-xl bg-white overflow-hidden">
            <CardHeader className="bg-primary text-white p-6 sm:p-8">
              <div className="flex items-center gap-3 mb-2">
                <div className="w-10 h-10 rounded-xl bg-white/15 flex items-center justify-center shrink-0">
                  <Upload className="w-5 h-5 text-white" />
                </div>
                <div>
                  <CardTitle className="text-xl sm:text-2xl font-bold text-white">
                    Drop Your Resume / General Application
                  </CardTitle>
                  <p className="text-xs sm:text-sm text-blue-100 mt-1">
                    Don&apos;t see a matching opening right now? Send us your profile and our HR team will contact you.
                  </p>
                </div>
              </div>
            </CardHeader>
            <CardContent className="p-5 sm:p-8">
              {generalSubmitted ? (
                <div className="text-center py-8 space-y-4">
                  <div className="w-14 h-14 bg-green-100 rounded-full flex items-center justify-center mx-auto">
                    <CheckCircle2 className="w-8 h-8 text-green-600" />
                  </div>
                  <h3 className="text-xl font-bold text-gray-900">Application Received!</h3>
                  <p className="text-sm text-gray-600 max-w-md mx-auto">
                    Thank you for sharing your resume with Hindustan Assistance. Our recruitment team will review your
                    profile and reach out when a suitable role opens.
                  </p>
                  <Button
                    type="button"
                    variant="outline"
                    onClick={() => setGeneralSubmitted(false)}
                    className="border-primary text-primary hover:bg-primary hover:text-white"
                  >
                    Submit Another Request
                  </Button>
                </div>
              ) : (
                <form onSubmit={generalForm.handleSubmit} className="space-y-5">
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                    <div>
                      <label className="block text-sm font-medium text-gray-700 mb-1.5">
                        Full Name <span className="text-destructive">*</span>
                      </label>
                      <Input
                        name="name"
                        placeholder="Enter your full name"
                        value={generalForm.values.name}
                        onChange={generalForm.handleChange}
                        onBlur={generalForm.handleBlur}
                      />
                      {generalForm.touched.name && generalForm.errors.name && (
                        <p className="text-destructive text-xs mt-1">{generalForm.errors.name}</p>
                      )}
                    </div>
                    <div>
                      <label className="block text-sm font-medium text-gray-700 mb-1.5">
                        Email Address <span className="text-destructive">*</span>
                      </label>
                      <Input
                        type="email"
                        name="email"
                        placeholder="you@example.com"
                        value={generalForm.values.email}
                        onChange={generalForm.handleChange}
                        onBlur={generalForm.handleBlur}
                      />
                      {generalForm.touched.email && generalForm.errors.email && (
                        <p className="text-destructive text-xs mt-1">{generalForm.errors.email}</p>
                      )}
                    </div>
                  </div>

                  <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                    <div>
                      <label className="block text-sm font-medium text-gray-700 mb-1.5">
                        Mobile Number <span className="text-destructive">*</span>
                      </label>
                      <Input
                        type="tel"
                        name="phone"
                        placeholder="10-digit mobile number"
                        value={generalForm.values.phone}
                        onChange={generalForm.handleChange}
                        onBlur={generalForm.handleBlur}
                      />
                      {generalForm.touched.phone && generalForm.errors.phone && (
                        <p className="text-destructive text-xs mt-1">{generalForm.errors.phone}</p>
                      )}
                    </div>
                    <div>
                      <label className="block text-sm font-medium text-gray-700 mb-1.5">
                        Preferred Role
                      </label>
                      <Input
                        name="preferred_role"
                        placeholder="e.g. Driver, Technician, Sales"
                        value={generalForm.values.preferred_role}
                        onChange={generalForm.handleChange}
                        onBlur={generalForm.handleBlur}
                      />
                    </div>
                  </div>

                  <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                    <div>
                      <label className="block text-sm font-medium text-gray-700 mb-1.5">Department</label>
                      <Input
                        name="department"
                        placeholder="e.g. Operations, Support"
                        value={generalForm.values.department}
                        onChange={generalForm.handleChange}
                        onBlur={generalForm.handleBlur}
                      />
                    </div>
                    <div>
                      <label className="block text-sm font-medium text-gray-700 mb-1.5">City</label>
                      <Input
                        name="city_name"
                        placeholder="Your city"
                        value={generalForm.values.city_name}
                        onChange={generalForm.handleChange}
                        onBlur={generalForm.handleBlur}
                      />
                    </div>
                    <div>
                      <label className="block text-sm font-medium text-gray-700 mb-1.5">
                        Total Experience <span className="text-destructive">*</span>
                      </label>
                      <select
                        name="total_experience"
                        value={generalForm.values.total_experience}
                        onChange={generalForm.handleChange}
                        onBlur={generalForm.handleBlur}
                        className="w-full h-10 px-3 border border-gray-300 rounded-md bg-white text-sm text-gray-800 focus:outline-none focus:ring-2 focus:ring-primary"
                      >
                        <option value="">Select Experience</option>
                        <option value="Fresher">Fresher</option>
                        <option value="0-1 Years">0-1 Years</option>
                        <option value="1-3 Years">1-3 Years</option>
                        <option value="3-5 Years">3-5 Years</option>
                        <option value="5+ Years">5+ Years</option>
                      </select>
                      {generalForm.touched.total_experience && generalForm.errors.total_experience && (
                        <p className="text-destructive text-xs mt-1">{generalForm.errors.total_experience}</p>
                      )}
                    </div>
                  </div>

                  <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                    <div>
                      <label className="block text-sm font-medium text-gray-700 mb-1.5">Current Company</label>
                      <Input
                        name="current_company"
                        placeholder="Optional"
                        value={generalForm.values.current_company}
                        onChange={generalForm.handleChange}
                        onBlur={generalForm.handleBlur}
                      />
                    </div>
                    <div>
                      <label className="block text-sm font-medium text-gray-700 mb-1.5">Current CTC</label>
                      <Input
                        name="current_ctc"
                        placeholder="Optional (e.g. 3.5 LPA)"
                        value={generalForm.values.current_ctc}
                        onChange={generalForm.handleChange}
                        onBlur={generalForm.handleBlur}
                      />
                    </div>
                    <div>
                      <label className="block text-sm font-medium text-gray-700 mb-1.5">Expected CTC</label>
                      <Input
                        name="expected_ctc"
                        placeholder="Optional (e.g. 4.5 LPA)"
                        value={generalForm.values.expected_ctc}
                        onChange={generalForm.handleChange}
                        onBlur={generalForm.handleBlur}
                      />
                    </div>
                  </div>

                  <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                    <div>
                      <label className="block text-sm font-medium text-gray-700 mb-1.5">
                        Upload Resume <span className="text-destructive">*</span>
                      </label>
                      <input
                        ref={resumeInputRef}
                        type="file"
                        name="resume"
                        accept=".pdf,.doc,.docx,.png,.jpg,.jpeg"
                        onChange={(ev) => generalForm.setFieldValue('resume', ev.currentTarget.files?.[0] || null)}
                        className="w-full px-3 py-2 border border-gray-300 rounded-md text-sm bg-white"
                      />
                      <p className="text-xs text-gray-500 mt-1">PDF, DOC, DOCX, PNG or JPG (max 5MB)</p>
                      {generalForm.touched.resume && generalForm.errors.resume && (
                        <p className="text-destructive text-xs mt-1">{generalForm.errors.resume}</p>
                      )}
                    </div>
                    <div>
                      <label className="block text-sm font-medium text-gray-700 mb-1.5">Notice Period</label>
                      <Input
                        name="notice_period"
                        placeholder="Optional (e.g. Immediate, 15 days)"
                        value={generalForm.values.notice_period}
                        onChange={generalForm.handleChange}
                        onBlur={generalForm.handleBlur}
                      />
                    </div>
                  </div>

                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-1.5">
                      About Yourself / Cover Note
                    </label>
                    <Textarea
                      name="cover_letter"
                      rows={3}
                      placeholder="Briefly share your skills, preferred role, or availability..."
                      value={generalForm.values.cover_letter}
                      onChange={generalForm.handleChange}
                      onBlur={generalForm.handleBlur}
                      className="resize-none"
                    />
                  </div>

                  <div className="flex justify-end">
                    <Button
                      type="submit"
                      disabled={generalForm.isSubmitting}
                      className="w-full sm:w-auto bg-primary hover:bg-blue-700 text-white px-8 py-3 rounded-xl font-semibold"
                    >
                      {generalForm.isSubmitting ? 'Submitting...' : 'Submit Resume Request'}
                    </Button>
                  </div>
                </form>
              )}
            </CardContent>
          </Card>
        </div>
        </div></section></div><Toaster position="top-right" /></>;
}
