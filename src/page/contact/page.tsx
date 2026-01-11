"use client";
import { Clock, Phone } from "lucide-react";
import SiteFooter from "@/component/SiteFooter";
import { Link } from "react-router-dom";
import React from "react";

 

export default function ContactPageComplete() {
  // Form state
  const [form, setForm] = React.useState({
    name: '',
    email: '',
    subject: '',
    message: ''
  });

  // Handle input changes
  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    setForm({ ...form, [e.target.id]: e.target.value });
  };

  // Handle form submit
  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    // Format message
    const formattedMessage = `Contact Form Submission:%0AName: ${form.name}%0AEmail: ${form.email}%0ASubject: ${form.subject}%0AMessage: ${form.message}`;
    // WhatsApp link
    const whatsappUrl = `https://wa.me/65583045731?text=${formattedMessage}`;
    window.open(whatsappUrl, '_blank');
  };

  return (
    <div className="min-h-screen bg-white text-gray-800">
      <header className="bg-blue-900 py-16 text-white">
        <div className="mx-auto max-w-7xl px-4 text-left">
          <h1 className="text-5xl font-bold">Contact Us</h1>
        </div>
      </header>

      <main className="mx-auto mt-8 max-w-7xl px-4 pb-16">
        <div className="grid grid-cols-1 gap-12 lg:grid-cols-5">
          <section className="rounded-xl bg-white p-6 shadow lg:col-span-3">
            <h2 className="mb-4 text-3xl font-bold text-blue-900">
              Schedule A Call
            </h2>
            <p className="mb-8 text-base text-gray-700">
              Contact us today for professional demolition and hacking services!
              Let our experts handle your project with precision, safety, and
              efficiency.
            </p>

            <form className="space-y-6" onSubmit={handleSubmit}>
              <div className="grid grid-cols-1 gap-4 md:grid-cols-2">
                <div>
                  <label
                    htmlFor="name"
                    className="mb-2 block text-sm font-bold text-blue-900"
                  >
                    Your Name (required)
                  </label>
                  <input
                    id="name"
                    required
                    value={form.name}
                    onChange={handleChange}
                    className="w-full rounded-md border border-gray-300 p-3 focus:border-blue-500 focus:ring-blue-500"
                  />
                </div>
                <div>
                  <label
                    htmlFor="email"
                    className="mb-2 block text-sm font-bold text-blue-900"
                  >
                    Your Email (required)
                  </label>
                  <input
                    id="email"
                    type="email"
                    required
                    value={form.email}
                    onChange={handleChange}
                    className="w-full rounded-md border border-gray-300 p-3 focus:border-blue-500 focus:ring-blue-500"
                  />
                </div>
              </div>

              <div>
                <label
                  htmlFor="subject"
                  className="mb-2 block text-sm font-bold text-blue-900"
                >
                  Subject
                </label>
                <input
                  id="subject"
                  required
                  value={form.subject}
                  onChange={handleChange}
                  className="w-full rounded-md border border-gray-300 p-3 focus:border-blue-500 focus:ring-blue-500"
                />
              </div>

              <div>
                <label
                  htmlFor="message"
                  className="mb-2 block text-sm font-bold text-blue-900"
                >
                  Message
                </label>
                <textarea
                  id="message"
                  required
                  value={form.message}
                  onChange={handleChange}
                  rows={6}
                  className="w-full resize-none rounded-md border border-gray-300 p-3 focus:border-blue-500 focus:ring-blue-500"
                />
              </div>

              <div>
                <button className="rounded-md bg-blue-900 px-8 py-3 font-bold text-white transition hover:bg-blue-800">
                  Send
                </button>
              </div>
            </form>
          </section>

          <aside className="space-y-6 lg:relative lg:z-20 lg:col-span-2 lg:-mt-24">
            <div className="flex flex-col items-center rounded-xl bg-white p-6 text-center shadow">
              <Clock className="mb-2 h-8 w-8 text-blue-900" />
              <h3 className="mb-2 text-xl font-bold text-blue-900">
                Saves Your Time
              </h3>
              <p className="text-sm text-gray-700">
                Enhancing efficiency with expert solutions, ensuring seamless
                execution and high-quality results for your projects.
              </p>
            </div>

            <div className="rounded-xl bg-white p-6 text-center shadow">
              <Phone className="mx-auto mb-2 h-6 w-6 text-blue-900" />
              <a
                href="tel:+6583045731"
                className="text-2xl font-bold text-blue-900 hover:text-blue-700"
              >
                +65 583 045731
              </a>
            </div>

            <div className="rounded-xl bg-white p-6 text-center shadow">
              <h4 className="mb-1 text-base font-semibold text-green-600">
                WhatsApp
              </h4>
              <Link
                to="https://wa.me/6583045731"
                target="_blank"
                rel="noreferrer"
                className="text-xl font-bold text-blue-900 hover:text-green-600"
              >
                +65 583 045731
              </Link>
            </div>
          </aside>
        </div>
      </main>

      <section className="bg-white pt-8 pb-0">
        <div className="mx-auto max-w-7xl px-4 text-center">
          <h2 className="mb-6 text-3xl font-bold text-blue-900 md:text-4xl">
            Call Us! We&apos;re The Dust Busters!
          </h2>
          <a
            href="tel:+6583045731"
            className="inline-block rounded-md bg-blue-900 px-8 py-3 text-lg font-semibold text-white transition hover:bg-blue-800"
          >
            CALL  +658 304 5731
          </a>
        </div>
      </section>

      <section className="border-b border-gray-200 bg-white py-8">
        <div className="mx-auto flex max-w-7xl flex-col items-center justify-center gap-8 px-4 text-center md:flex-row">
          <div>
            <h4 className="mb-1 text-xl font-bold text-gray-700">Address</h4>
            <p className="text-base text-gray-600 uppercase">
              51 EWE BOON ROAD #02-09
              <br />
              CHATEAU LE FAME, SINGAPORE 259345
            </p>
          </div>
          <div className="hidden h-12 w-px bg-gray-400 md:block" />
          <div>
            <h4 className="mb-1 text-xl font-bold text-gray-700">Mail Us</h4>
            <a
              href="mailto:info@arcontractor.com.sg"
              className="text-base text-blue-900 hover:underline"
            >
              chanmenconstructionpteltd@gmail.com
            </a>
          </div>
        </div>
      </section>

      <div className="relative h-[60vh] w-full">
        <iframe
          src="https://maps.google.com/maps?q=51%20EWE%20BOON%20ROAD%20SINGAPORE&t=&z=17&ie=UTF8&iwloc=&output=embed"
          width="100%"
          height="100%"
          style={{ border: 0 }}
          allowFullScreen
          loading="lazy"
          referrerPolicy="no-referrer-when-downgrade"
          title="Chan Men Construction PTE. LTD. Location"
          className="rounded-lg"
        ></iframe>
        <div className="absolute top-8 left-1/2 z-10 hidden max-w-sm -translate-x-1/2 transform rounded-lg border border-gray-300 bg-white p-4 shadow-xl sm:block">
          <h5 className="mb-1 text-sm font-bold text-blue-900">
            Chan Men Construction PTE. LTD.
          </h5>
          <p className="mb-2 text-xs text-gray-600">
            51 EWE BOON ROAD #02-09
            <br />
            CHATEAU LE FAME, SINGAPORE 259345
          </p>
          <div className="mb-2 flex items-center text-xs text-yellow-600">
            <span className="mr-1">⭐</span>5.0 (9 reviews)
          </div>
          <a href="#" className="text-xs text-blue-600 hover:underline">
            View larger map
          </a>
        </div>
      </div>

      <hr className="mt-4 border-gray-100" />

      <SiteFooter />
    </div>
  );
}
