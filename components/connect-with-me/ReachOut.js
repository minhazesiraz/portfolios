"use client";

import { useRef, useState } from "react";
import ReCAPTCHA from "react-google-recaptcha";

export default function ReachOut() {
   const [form, setForm] = useState({
      name: "",
      email: "",
      subject: "",
      message: ""
   });
   const [loading, setLoading] = useState(false);
   const [success, setSuccess] = useState(false);
   const captchaRef = useRef(null);

   const handleChange = (e) => {
      const { name, value } = e.target;
      setForm((prev) => ({ ...prev, [name]: value }));
   };

   const handleSubmit = async (e) => {
      e.preventDefault();
      const token = captchaRef.current?.getValue();
      if (!token) return;

      const formData = new FormData();
      Object.entries(form).forEach(([key, value]) =>
         formData.append(key, value)
      );
      formData.append("captchaToken", token);

      setLoading(true);
      const res = await sendMessage(formData);
      setLoading(false);

      if (res.success) {
         setSuccess(true);
         setForm({ name: "", email: "", subject: "", message: "" });
      } else {
         alert("Failed to send message.");
      }

      captchaRef.current.reset();
   };

   return (
      <>
         <form onSubmit={handleSubmit} className="space-y-4">
            <h2 className="text-2xl font-bold">Send a message</h2>

            <input
               type="text"
               name="name"
               placeholder="Your Name"
               value={form.name}
               onChange={handleChange}
               required
               className="w-full border rounded px-4 py-2 text-sm"
            />
            <input
               type="email"
               name="email"
               placeholder="Your Email"
               value={form.email}
               onChange={handleChange}
               required
               className="w-full border rounded px-4 py-2 text-sm"
            />
            <input
               type="text"
               name="subject"
               placeholder="Subject"
               value={form.subject}
               onChange={handleChange}
               required
               className="w-full border rounded px-4 py-2 text-sm"
            />
            <textarea
               name="message"
               placeholder="Write your message..."
               value={form.message}
               onChange={handleChange}
               rows={4}
               required
               className="w-full border rounded px-4 py-2 text-sm"
            />

            <ReCAPTCHA
               sitekey={process.env.NEXT_PUBLIC_RECAPTCHA_SITE_KEY}
               ref={captchaRef}
            />

            <button
               type="submit"
               disabled={loading}
               className="w-full rounded px-4 py-2 text-sm font-medium border"
            >
               {loading ? "Sending..." : "Send Message"}
            </button>

            {success && <p>Message sent successfully!</p>}
         </form>
      </>
   );
}
