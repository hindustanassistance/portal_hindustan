import React from 'react';
import { useParams } from 'react-router-dom';
import { Loader2 as LoaderCircle } from 'lucide-react';
import { Card, CardHeader, CardTitle, CardContent, Input, Button } from '../components/ui';
import { useFormik } from 'formik';
import * as Yup from 'yup';
import { websiteApi, endpoints } from '../api/client';
import toast, { Toaster } from 'react-hot-toast';
import Head from '../components/Head';

export default function JobDetailPage() {
  var y;
  const {
      jobId: e
    } = useParams(),
    [t, s] = React.useState(null),
    [i, o] = React.useState(!0),
    l = React.useRef(null);
  React.useEffect(() => {
    e && websiteApi.get(endpoints.careerDetail(e)).then(j => {
      const row = j.data?.data || j.data;
      if (row) {
        s({
          ...row,
          position: row.title || row.position || "",
          department: row.department?.title || (typeof row.department === "string" ? row.department : ""),
          role: row.designation?.title || row.role || "",
          location: [row.city?.title, row.state?.title].filter(Boolean).join(", ") || row.work_mode || row.location || "",
          opening: row.vacancies ?? row.opening ?? "",
        });
      }
      o(!1);
    }).catch(j => {
      console.error("Failed to load job:", j), o(!1);
    });
  }, [e]);
  const m = useFormik({
    initialValues: {
      previous_employee: "",
      name: "",
      mobile: "",
      currentSalary: "",
      email: "",
      address: "",
      city: "",
      state: "",
      pincode: "",
      highestQualification: "",
      experience: "",
      degree: "",
      resume: null
    },
    validationSchema: Yup.object({
      name: Yup.string().required("Required"),
      mobile: Yup.string().matches(/^[0-9]{10}$/, "Invalid mobile number").required("Required"),
      email: Yup.string().email("Invalid email").required("Required"),
      currentSalary: Yup.number().required("Required"),
      city: Yup.string().required("Required"),
      state: Yup.string().required("Required"),
      pincode: Yup.string().required("Required"),
      address: Yup.string().required("Required"),
      highestQualification: Yup.string().required("Required"),
      experience: Yup.string().required("Required"),
      degree: Yup.string().required("Required"),
      resume: Yup.mixed().required("Resume is required").test("fileSize", "File is too large (max 2MB)", j => j && j.size <= 2 * 1024 * 1024).test("fileType", "Unsupported file format", j => j && ["application/pdf", "application/msword", "application/vnd.openxmlformats-officedocument.wordprocessingml.document", "image/png"].includes(j.type))
    }),
    onSubmit: async (j, {
      resetForm: b
    }) => {
      const S = new FormData();
      S.append("career_id", t?.id || "");
      S.append("name", j.name);
      S.append("email", j.email);
      S.append("phone", j.mobile);
      S.append("city_name", j.city);
      S.append("total_experience", j.experience);
      S.append("current_company", j.previous_employee || "");
      S.append("current_ctc", j.currentSalary || "");
      S.append("cover_letter", `Address: ${j.address}, ${j.city}, ${j.state} - ${j.pincode} | Qualification: ${j.highestQualification} (${j.degree})`);
      if (j.resume) {
        S.append("resume", j.resume);
      }
      try {
        const res = await websiteApi.post(endpoints.careerApply(), S, {
          headers: {
            "Content-Type": "multipart/form-data"
          }
        });
        if (res.data?.res === "success" || res.status === 200 || res.status === 201) {
          b();
          l.current && (l.current.value = "");
          toast.success(res.data?.msg || "Application submitted successfully!");
        } else {
          toast.error(res.data?.msg || "Submission failed.");
        }
      } catch (E) {
        console.error("Submit error:", E);
        toast.error(E.response?.data?.msg || "An error occurred.");
      }
    }
  });
  return i ? <div className="flex justify-center items-center py-20"><LoaderCircle className="animate-spin w-8 h-8 text-primary" /></div> : t ? <><Head title="Hindustan Assistance - job details" /><div className="max-w-5xl mx-auto py-8 px-4"><div className="mb-8"><h1 className="text-2xl sm:text-3xl font-bold text-gray-900 mb-2">{t.position}</h1><div className="h-1 w-20 bg-primary rounded" /></div><div className="mb-10"><div className="bg-white rounded-lg shadow-sm border overflow-x-auto"><table className="w-full"><tbody>{[{
                label: "Job Description",
                value: t.description,
                isHtml: !0
              }, {
                label: "Department",
                value: t.department
              }, {
                label: "Education",
                value: t.education
              }, {
                label: "Experience",
                value: t.experience
              }, {
                label: "Openings",
                value: t.opening
              }, {
                label: "Role",
                value: t.role
              }, {
                label: "Location",
                value: t.location
              }, {
                label: "Designation",
                value: t.position
              }, {
                label: "Posted On",
                value: (y = t.created_at) == null ? void 0 : y.split("T")[0]
              }, {
                label: "Skills",
                value: t.skills
              }, {
                label: "Age",
                value: t.age
              }, {
                label: "Gender",
                value: t.gender
              }].filter(({
                value: j
              }) => j).map(({
                label: j,
                value: b,
                isHtml: S
              }, E) => <tr key={j} className={E % 2 === 0 ? "bg-gray-50" : "bg-white"}><td className="px-3 sm:px-6 py-3 sm:py-4 font-semibold text-gray-900 w-1/3 sm:w-1/4 border-r border-gray-200 text-sm sm:text-base">{j}</td><td className="px-3 sm:px-6 py-3 sm:py-4 text-gray-700 text-sm sm:text-base">{S ? <div dangerouslySetInnerHTML={{
                    __html: b
                  }} className="prose max-w-none" /> : b}</td></tr>)}</tbody></table></div></div><Card className="shadow-sm"><CardHeader className="bg-primary text-primary-foreground"><CardTitle className="text-xl">Apply for {t.position}</CardTitle></CardHeader><CardContent className="p-4 sm:p-8"><form onSubmit={m.handleSubmit}><div className="mb-8"><h3 className="text-lg font-semibold text-gray-900 mb-4 pb-2 border-b border-gray-200">Personal Information</h3><div className="grid grid-cols-1 md:grid-cols-2 gap-6"><div><label className="block text-sm font-medium text-gray-700 mb-2">Full Name <span className="text-destructive">*</span></label><Input name="name" onChange={m.handleChange} onBlur={m.handleBlur} value={m.values.name} className="h-11" />{m.touched.name && m.errors.name && <p className="text-destructive text-sm mt-1">{m.errors.name}</p>}</div><div><label className="block text-sm font-medium text-gray-700 mb-2">Mobile Number <span className="text-destructive">*</span></label><Input type="tel" name="mobile" onChange={m.handleChange} onBlur={m.handleBlur} value={m.values.mobile} className="h-11" />{m.touched.mobile && m.errors.mobile && <p className="text-destructive text-sm mt-1">{m.errors.mobile}</p>}</div><div><label className="block text-sm font-medium text-gray-700 mb-2">Email Address <span className="text-destructive">*</span></label><Input type="email" name="email" onChange={m.handleChange} onBlur={m.handleBlur} value={m.values.email} className="h-11" />{m.touched.email && m.errors.email && <p className="text-destructive text-sm mt-1">{m.errors.email}</p>}</div><div><label className="block text-sm font-medium text-gray-700 mb-2">Current Salary <span className="text-destructive">*</span></label><Input type="number" name="currentSalary" onChange={m.handleChange} onBlur={m.handleBlur} value={m.values.currentSalary} className="h-11" />{m.touched.currentSalary && m.errors.currentSalary && <p className="text-destructive text-sm mt-1">{m.errors.currentSalary}</p>}</div><div><label className="block text-sm font-medium text-gray-700 mb-2">Previous Employee</label><Input name="previous_employee" onChange={m.handleChange} onBlur={m.handleBlur} value={m.values.previous_employee} className="h-11" /></div></div></div><div className="mb-8"><h3 className="text-lg font-semibold text-gray-900 mb-4 pb-2 border-b border-gray-200">Address Information</h3><div className="grid grid-cols-1 gap-6"><div><label className="block text-sm font-medium text-gray-700 mb-2">Address <span className="text-destructive">*</span></label><Input name="address" onChange={m.handleChange} onBlur={m.handleBlur} value={m.values.address} className="h-11" />{m.touched.address && m.errors.address && <p className="text-destructive text-sm mt-1">{m.errors.address}</p>}</div><div className="grid grid-cols-1 md:grid-cols-3 gap-6"><div><label className="block text-sm font-medium text-gray-700 mb-2">City <span className="text-destructive">*</span></label><Input name="city" onChange={m.handleChange} onBlur={m.handleBlur} value={m.values.city} className="h-11" />{m.touched.city && m.errors.city && <p className="text-destructive text-sm mt-1">{m.errors.city}</p>}</div><div><label className="block text-sm font-medium text-gray-700 mb-2">State <span className="text-destructive">*</span></label><Input name="state" onChange={m.handleChange} onBlur={m.handleBlur} value={m.values.state} className="h-11" />{m.touched.state && m.errors.state && <p className="text-destructive text-sm mt-1">{m.errors.state}</p>}</div><div><label className="block text-sm font-medium text-gray-700 mb-2">Pincode <span className="text-destructive">*</span></label><Input name="pincode" onChange={m.handleChange} onBlur={m.handleBlur} value={m.values.pincode} className="h-11" />{m.touched.pincode && m.errors.pincode && <p className="text-destructive text-sm mt-1">{m.errors.pincode}</p>}</div></div></div></div><div className="mb-8"><h3 className="text-lg font-semibold text-gray-900 mb-4 pb-2 border-b border-gray-200">Education & Experience</h3><div className="grid grid-cols-1 md:grid-cols-2 gap-6"><div><label className="block text-sm font-medium text-gray-700 mb-2">Highest Qualification <span className="text-destructive">*</span></label><Input name="highestQualification" onChange={m.handleChange} onBlur={m.handleBlur} value={m.values.highestQualification} className="h-11" />{m.touched.highestQualification && m.errors.highestQualification && <p className="text-destructive text-sm mt-1">{m.errors.highestQualification}</p>}</div><div><label className="block text-sm font-medium text-gray-700 mb-2">Degree <span className="text-destructive">*</span></label><Input name="degree" onChange={m.handleChange} onBlur={m.handleBlur} value={m.values.degree} className="h-11" />{m.touched.degree && m.errors.degree && <p className="text-destructive text-sm mt-1">{m.errors.degree}</p>}</div><div><label className="block text-sm font-medium text-gray-700 mb-2">Experience <span className="text-destructive">*</span></label><select name="experience" value={m.values.experience} onChange={m.handleChange} onBlur={m.handleBlur} className="w-full h-11 px-3 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-primary focus:border-transparent"><option value="">Select Experience</option><option value="0-1">0-1 Years</option><option value="1-3">1-3 Years</option><option value="3-5">3-5 Years</option><option value="5+">5+ Years</option></select>{m.touched.experience && m.errors.experience && <p className="text-destructive text-sm mt-1">{m.errors.experience}</p>}</div><div><label className="block text-sm font-medium text-gray-700 mb-2">Upload Resume</label><input type="file" name="resume" accept=".pdf,.doc,.docx,.png" ref={l} onChange={j => m.setFieldValue("resume", j.currentTarget.files[0])} className="w-full h-11 px-3 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-primary focus:border-transparent" />{m.touched.resume && m.errors.resume && <p className="text-destructive text-sm mt-1">{m.errors.resume}</p>}</div></div></div><div className="flex justify-end"><Button type="submit" className="w-full sm:w-auto px-8 py-3 text-lg">Submit Application</Button></div></form></CardContent></Card></div><Toaster richColors={!0} position="top-right" /></> : <p className="text-center py-10">Job not found.</p>;
}
