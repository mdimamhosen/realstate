 

import { useState } from "react";
import { motion } from "framer-motion";

const ContactForm = () => {
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [subject, setSubject] = useState("");
  const [message, setMessage] = useState("");
  const [sent, setSent] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    // For now just simulate send and clear form
    setSent(true);
    setTimeout(() => {
      setName("");
      setEmail("");
      setSubject("");
      setMessage("");
    }, 300);
  };

  return (
    <motion.div
      className="rounded-2xl bg-white p-8 shadow-lg"
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.6, ease: "easeOut" }}
    >
      <h3 className="text-2xl font-bold text-slate-900">Contact Us</h3>
      <p className="mt-2 text-slate-600">
        Schedule a call — contact us today for professional demolition and
        hacking services.
      </p>

      <form onSubmit={handleSubmit} className="mt-6 grid gap-4 md:grid-cols-2">
        <div>
          <label
            htmlFor="name"
            className="mb-1 block text-sm font-medium text-slate-700"
          >
            Your Name (required)
          </label>
          <input
            id="name"
            title="Your full name"
            placeholder="Your full name"
            value={name}
            onChange={(e) => setName(e.target.value)}
            required
            className="w-full rounded-lg border border-slate-200 px-4 py-2 text-slate-900 focus:border-blue-500"
          />
        </div>

        <div>
          <label
            htmlFor="email"
            className="mb-1 block text-sm font-medium text-slate-700"
          >
            Your Email (required)
          </label>
          <input
            id="email"
            type="email"
            title="Your email address"
            placeholder="you@example.com"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            required
            className="w-full rounded-lg border border-slate-200 px-4 py-2 text-slate-900 focus:border-blue-500"
          />
        </div>

        <div className="md:col-span-2">
          <label
            htmlFor="subject"
            className="mb-1 block text-sm font-medium text-slate-700"
          >
            Subject
          </label>
          <input
            id="subject"
            title="Subject of your message"
            placeholder="Subject of your message"
            value={subject}
            onChange={(e) => setSubject(e.target.value)}
            className="w-full rounded-lg border border-slate-200 px-4 py-2 text-slate-900 focus:border-blue-500"
          />
        </div>

        <div className="md:col-span-2">
          <label
            htmlFor="message"
            className="mb-1 block text-sm font-medium text-slate-700"
          >
            Message
          </label>
          <textarea
            id="message"
            title="Message body"
            placeholder="Write your message here"
            value={message}
            onChange={(e) => setMessage(e.target.value)}
            rows={6}
            className="w-full rounded-lg border border-slate-200 px-4 py-2 text-slate-900 focus:border-blue-500"
          />
        </div>

        <div className="md:col-span-2">
          <button
            type="submit"
            className="inline-flex items-center justify-center rounded-full bg-blue-600 px-6 py-3 text-white hover:bg-blue-700"
          >
            Send
          </button>

          {sent && (
            <span className="ml-4 text-sm text-green-600">
              Message sent — we&apos;ll contact you soon.
            </span>
          )}
        </div>
      </form>
    </motion.div>
  );
};

export default ContactForm;
