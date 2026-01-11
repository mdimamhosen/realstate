import { Check, Star, DollarSign, Shield, Phone } from "lucide-react";
import SiteFooter from "@/component/SiteFooter";

const AboutPage = () => {
  return (
    <div className="min-h-screen bg-white text-gray-800">
      <div className="bg-blue-900 py-12 text-white">
        <div className="mx-auto max-w-7xl px-4">
          <h1 className="text-left text-5xl font-bold uppercase">ABOUT US</h1>
        </div>
      </div>

      <div className="mx-auto max-w-7xl px-4 py-10 text-gray-800">
        <p className="mb-6 text-base">
          <strong>Chan Men Construction PTE. LTD.</strong> is a Singapore-based
          contracting company offering reliable and affordable services for both
          residential and commercial clients. Established with a commitment to
          quality, safety, and customer satisfaction, we provide a comprehensive
          range of solutions including:
        </p>

        <ul className="mb-8 ml-8 list-disc space-y-2">
          <li className="text-lg font-semibold text-blue-900">
            Air Conditioning Services
          </li>
          <li className="text-lg font-semibold text-blue-900">
            Electrical Works
          </li>
          <li className="text-lg font-semibold text-blue-900">
            Painting Services
          </li>
          <li className="text-lg font-semibold text-blue-900">
            Hacking & Demolition
          </li>
          <li className="text-lg font-semibold text-blue-900">
            Plastering & Skimming
          </li>
        </ul>

        <p className="text-base">
          Our team is made up of skilled, experienced professionals dedicated to
          delivering clean, efficient, and long-lasting results. Whether it's
          routine aircon maintenance or a full renovation project, we approach
          every job with attention to detail and respect for your property.
        </p>
      </div>

      <hr className="mx-auto max-w-7xl border-gray-200 px-4" />

      <div className="mx-auto max-w-7xl px-4 py-10">
        <div className="flex flex-col gap-8 md:flex-row md:items-stretch">
          <div className="flex flex-col md:w-1/2">
            <div className="flex-1 flex items-center">
              <div className="w-full">
                <img
                  src={"https://i.postimg.cc/2SzLYyHS/image11.jpg"}
                  alt="Company Logo and QR Code"
                  width={1200}
                  height={800}
                  className="h-auto w-full rounded-lg object-cover shadow-md"
                />
              </div>
            </div>

            <p className="mt-3 text-sm text-gray-600">
              For more information visit{" "}
              <a
                href="https://chanmenconstruction.com/"
                className="text-blue-900 underline"
              >
                chanmenconstruction.com
              </a>
            </p>
          </div>

          <div className="flex flex-col md:w-1/2">
            <div className="flex-1 flex flex-col justify-center pt-4 md:pt-0">
              <h2 className="mb-2 text-3xl font-bold text-blue-900">
                Our Mission
              </h2>
              <p className="mb-6 text-base text-gray-700">
                To deliver high-quality, dependable contracting services that
                exceed customer expectations while maintaining safety,
                professionalism, and sustainability.
              </p>
              <hr className="mb-6 border-gray-200" />

              <h2 className="mb-2 text-3xl font-bold text-blue-900">
                Our Vision
              </h2>
              <p className="mb-6 text-base text-gray-700">
                To be a trusted name in Singapore's contracting industry, known
                for excellence, integrity, and customer-first service.
              </p>
              <hr className="mb-6 border-gray-200" />

              <h2 className="mb-3 text-3xl font-bold text-blue-900">
                Core Values
              </h2>
              <ul className="mb-8 ml-6 list-disc space-y-2 text-gray-700">
                <li className="font-semibold">Quality Workmanship</li>
                <li className="font-semibold">Honesty & Transparency</li>
                <li className="font-semibold">Timely Service</li>
                <li className="font-semibold">Customer Satisfaction</li>
                <li className="font-semibold">Environmental Responsibility</li>
              </ul>

              <p className="mt-8 text-right text-sm text-gray-700 italic">
                We take pride in building long-term relationships with our
                clients through hard work, open communication, and reliable
                service. Choose Chan Men Construction PTE. LTD. - where your
                project is in good hands.
              </p>
            </div>
          </div>
        </div>
      </div>

      <div className="bg-white">
        <div className="mx-auto max-w-7xl px-4 py-16 text-center">
          <h2 className="mb-12 text-3xl font-bold text-blue-900">
            We Promise You
          </h2>

          <div className="mb-8 flex flex-col items-start justify-center space-y-8 md:flex-row md:space-y-0 md:space-x-16 lg:space-x-24">
            <div
              className="mb-8 grid w-full grid-cols-1 gap-6 sm:grid-cols-2 md:grid-cols-3 md:gap-8 lg:gap-12"
              style={{
                background:
                  'linear-gradient(135deg, #e0e7ff 0%, #f0fdfa 100%)',
                borderRadius: '1.5rem',
                boxShadow:
                  '0 4px 24px 0 rgba(16, 30, 54, 0.08), 0 1.5px 6px 0 rgba(16, 30, 54, 0.04)',
                padding: '2rem',
              }}
            >
              {/* Card 1 */}
              <div className="flex flex-col items-center rounded-2xl bg-white/90 p-6 shadow-lg transition-transform duration-300 hover:scale-105 hover:bg-yellow-50">
                <div className="mb-3 flex h-16 w-16 items-center justify-center rounded-full bg-yellow-100 shadow-inner">
                  <Star className="h-10 w-10 text-yellow-400" />
                </div>
                <h3 className="mb-1 text-center text-xl font-extrabold text-yellow-700 drop-shadow-sm">
                  Professional Quality Guarantee
                </h3>
                <p className="mt-2 text-center text-sm text-gray-600">
                  We deliver only the best workmanship and materials for every project.
                </p>
              </div>

              {/* Card 2 */}
              <div className="flex flex-col items-center rounded-2xl bg-white/90 p-6 shadow-lg transition-transform duration-300 hover:scale-105 hover:bg-green-50">
                <div className="mb-3 flex h-16 w-16 items-center justify-center rounded-full bg-green-100 shadow-inner">
                  <DollarSign className="h-10 w-10 text-green-500" />
                </div>
                <h3 className="mb-1 text-center text-xl font-extrabold text-green-700 drop-shadow-sm">
                  Easy & Affordable Payments
                </h3>
                <p className="mt-2 text-center text-sm text-gray-600">
                  Flexible payment options to suit your needs and budget.
                </p>
              </div>

              {/* Card 3 */}
              <div className="flex flex-col items-center rounded-2xl bg-white/90 p-6 shadow-lg transition-transform duration-300 hover:scale-105 hover:bg-red-50">
                <div className="mb-3 flex h-16 w-16 items-center justify-center rounded-full bg-red-100 shadow-inner">
                  <Shield className="h-10 w-10 text-red-500" />
                </div>
                <h3 className="mb-1 text-center text-xl font-extrabold text-red-700 drop-shadow-sm">
                  Best Product Guarantee
                </h3>
                <p className="mt-2 text-center text-sm text-gray-600">
                  Only trusted, high-quality products for your peace of mind.
                </p>
              </div>
            </div>
          </div>

          <p className="mx-auto max-w-xl text-sm text-blue-700">
            Chan Men Construction PTE. LTD., your satisfaction is our priority.
            We are committed to providing reliable, high-quality services you
            can trust!
          </p>
        </div>

        <div className="bg-gray-600 py-12">
          <div className="mx-auto flex max-w-7xl justify-center px-4">
            <div className="flex w-full max-w-3xl flex-col items-center justify-between rounded-lg bg-blue-900 p-6 shadow-2xl sm:flex-row">
              <p className="mb-4 text-xl font-bold text-white sm:mr-8 sm:mb-0 md:text-2xl">
                Schedule Your Service Today & Get A Free Estimate!
              </p>

              <button className="w-full rounded-lg bg-white px-8 py-3 font-bold text-blue-900 shadow-md transition duration-300 hover:bg-gray-100 sm:w-auto">
                <a
                  href={"https://wa.me/6583045731"}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center rounded-lg bg-green-600 px-6 py-3 text-sm font-semibold text-white shadow-lg hover:bg-[#162a6b] transition duration-150 ease-in-out"
                >
                  <Phone className="mr-2 h-4 w-4" />
                  SEND REQUEST
                </a>
              </button>
            </div>
          </div>
        </div>
      </div>
      <div className="bg-white text-gray-800">
        <div className="mx-auto max-w-7xl px-4 py-16">
          <div className="max-w-3xl">
            <h2 className="mb-4 text-4xl font-bold text-blue-900">
              Our Construction Experts
            </h2>
            <p className="mb-8 text-base text-gray-700">
              We're committed to providing you with a reliable, professional
              team for all your construction needs.
            </p>

            <ul className="space-y-3">
              {[
                "Experienced & Professional",
                "Reference Checked",
                "Interviewed In-Person",
                "Honest And Dependable",
                "Insured & Bonded",
              ].map((item) => (
                <li
                  key={item}
                  className="flex items-center text-lg text-blue-900"
                >
                  <span className="mr-3 flex items-center text-lg">
                    <Check className="mr-2 h-5 w-5 text-blue-600" />
                  </span>
                  <span className="text-gray-700">{item}</span>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </div>

      <SiteFooter />
    </div>
  );
};

export default AboutPage;
