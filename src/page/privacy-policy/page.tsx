 
 
import { Shield, Lock, Eye, Mail, Phone } from "lucide-react";
import SiteFooter from "@/component/SiteFooter";
 

export default function PrivacyPolicyPage() {
  return (
    <div className="min-h-screen bg-white text-gray-800">
      {/* Header Section */}
      <header className="bg-[#1c398e] py-16 text-white">
        <div className="mx-auto max-w-7xl px-4 text-left">
          <h1 className="text-5xl font-bold">Privacy Policy</h1>
          <p className="mt-4 text-xl text-blue-100">
            Your privacy and data protection are important to us
          </p>
        </div>
      </header>

      {/* Main Content */}
      <main className="mx-auto max-w-7xl px-4 py-12">
        <div className="prose prose-lg max-w-none">
          {/* Last Updated */}
          <div className="mb-8 rounded-lg bg-gray-50 p-6">
            <p className="text-sm text-gray-600">
              <strong>Last Updated:</strong> December 7, 2025
            </p>
          </div>

          {/* Introduction */}
          <section className="mb-12">
            <div className="flex items-center mb-6">
              <Shield className="mr-3 h-8 w-8 text-[#1c398e]" />
              <h2 className="text-3xl font-bold text-[#1c398e]">Introduction</h2>
            </div>
            <p className="mb-4 text-gray-700 leading-relaxed">
              At <strong>Chan Men Construction PTE. LTD.</strong>, we are committed to protecting your privacy and ensuring the security of your personal information. This Privacy Policy explains how we collect, use, disclose, and safeguard your information when you visit our website or use our services.
            </p>
            <p className="text-gray-700 leading-relaxed">
              By using our website or services, you agree to the collection and use of information in accordance with this policy.
            </p>
          </section>

          {/* Information We Collect */}
          <section className="mb-12">
            <div className="flex items-center mb-6">
              <Eye className="mr-3 h-8 w-8 text-[#1c398e]" />
              <h2 className="text-3xl font-bold text-[#1c398e]">Information We Collect</h2>
            </div>

            <div className="space-y-6">
              <div className="rounded-lg border border-gray-200 p-6">
                <h3 className="mb-3 text-xl font-semibold text-gray-800">Personal Information</h3>
                <p className="text-gray-700">
                  We may collect personal information that you provide directly to us, including:
                </p>
                <ul className="mt-3 ml-6 list-disc text-gray-700">
                  <li>Name and contact information (email, phone number)</li>
                  <li>Address and location details</li>
                  <li>Project requirements and specifications</li>
                  <li>Communication preferences</li>
                </ul>
              </div>

              <div className="rounded-lg border border-gray-200 p-6">
                <h3 className="mb-3 text-xl font-semibold text-gray-800">Automatically Collected Information</h3>
                <p className="text-gray-700">
                  When you visit our website, we may automatically collect certain information, including:
                </p>
                <ul className="mt-3 ml-6 list-disc text-gray-700">
                  <li>IP address and location information</li>
                  <li>Browser type and version</li>
                  <li>Pages visited and time spent on our site</li>
                  <li>Device information and screen resolution</li>
                </ul>
              </div>
            </div>
          </section>

          {/* How We Use Your Information */}
          <section className="mb-12">
            <div className="flex items-center mb-6">
              <Lock className="mr-3 h-8 w-8 text-[#1c398e]" />
              <h2 className="text-3xl font-bold text-[#1c398e]">How We Use Your Information</h2>
            </div>

            <div className="grid gap-4 md:grid-cols-2">
              <div className="rounded-lg bg-blue-50 p-6">
                <h3 className="mb-3 text-lg font-semibold text-[#1c398e]">Service Delivery</h3>
                <ul className="space-y-2 text-gray-700">
                  <li>• Provide painting and construction services</li>
                  <li>• Respond to your inquiries and requests</li>
                  <li>• Schedule appointments and site visits</li>
                  <li>• Process payments and transactions</li>
                </ul>
              </div>

              <div className="rounded-lg bg-blue-50 p-6">
                <h3 className="mb-3 text-lg font-semibold text-[#1c398e]">Communication</h3>
                <ul className="space-y-2 text-gray-700">
                  <li>• Send service updates and notifications</li>
                  <li>• Provide project progress reports</li>
                  <li>• Share important safety information</li>
                  <li>• Respond to customer support requests</li>
                </ul>
              </div>
            </div>
          </section>

          {/* Information Sharing */}
          <section className="mb-12">
            <h2 className="mb-6 text-3xl font-bold text-[#1c398e]">Information Sharing and Disclosure</h2>
            <p className="mb-4 text-gray-700 leading-relaxed">
              We do not sell, trade, or otherwise transfer your personal information to third parties without your consent, except as described in this policy:
            </p>

            <div className="space-y-4">
              <div className="rounded-lg border-l-4 border-[#1c398e] bg-gray-50 p-4">
                <h3 className="font-semibold text-gray-800">Service Providers</h3>
                <p className="text-gray-700">We may share information with trusted third-party service providers who assist us in operating our business and providing services to you.</p>
              </div>

              <div className="rounded-lg border-l-4 border-[#1c398e] bg-gray-50 p-4">
                <h3 className="font-semibold text-gray-800">Legal Requirements</h3>
                <p className="text-gray-700">We may disclose information when required by law, court order, or government regulation.</p>
              </div>
            </div>
          </section>

          {/* Data Security */}
          <section className="mb-12">
            <h2 className="mb-6 text-3xl font-bold text-[#1c398e]">Data Security</h2>
            <p className="mb-4 text-gray-700 leading-relaxed">
              We implement appropriate technical and organizational security measures to protect your personal information against unauthorized access, alteration, disclosure, or destruction.
            </p>
            <div className="rounded-lg bg-green-50 p-6">
              <h3 className="mb-3 text-lg font-semibold text-green-800">Security Measures Include:</h3>
              <ul className="space-y-2 text-green-700">
                <li>• Secure SSL encryption for data transmission</li>
                <li>• Regular security audits and updates</li>
                <li>• Restricted access to personal information</li>
                <li>• Secure data storage and backup systems</li>
              </ul>
            </div>
          </section>

          {/* Your Rights */}
          <section className="mb-12">
            <h2 className="mb-6 text-3xl font-bold text-[#1c398e]">Your Rights</h2>

            <div className="grid gap-6 md:grid-cols-2">
              <div className="rounded-lg border border-gray-200 p-6">
                <h3 className="mb-3 text-lg font-semibold text-gray-800">Access and Update</h3>
                <p className="text-gray-700">You have the right to access and update your personal information we hold about you.</p>
              </div>

              <div className="rounded-lg border border-gray-200 p-6">
                <h3 className="mb-3 text-lg font-semibold text-gray-800">Data Deletion</h3>
                <p className="text-gray-700">You can request deletion of your personal information, subject to legal requirements.</p>
              </div>

              <div className="rounded-lg border border-gray-200 p-6">
                <h3 className="mb-3 text-lg font-semibold text-gray-800">Opt-out</h3>
                <p className="text-gray-700">You can opt-out of marketing communications at any time.</p>
              </div>

              <div className="rounded-lg border border-gray-200 p-6">
                <h3 className="mb-3 text-lg font-semibold text-gray-800">Data Portability</h3>
                <p className="text-gray-700">Request a copy of your data in a portable format.</p>
              </div>
            </div>
          </section>

          {/* Cookies */}
          <section className="mb-12">
            <h2 className="mb-6 text-3xl font-bold text-[#1c398e]">Cookies and Tracking</h2>
            <p className="mb-4 text-gray-700 leading-relaxed">
              Our website may use cookies and similar technologies to enhance your browsing experience and analyze website traffic.
            </p>
            <div className="rounded-lg bg-yellow-50 p-6">
              <h3 className="mb-3 text-lg font-semibold text-yellow-800">Cookie Types:</h3>
              <ul className="space-y-2 text-yellow-700">
                <li><strong>Essential Cookies:</strong> Required for website functionality</li>
                <li><strong>Analytics Cookies:</strong> Help us understand how visitors use our site</li>
                <li><strong>Preference Cookies:</strong> Remember your settings and preferences</li>
              </ul>
            </div>
          </section>

          {/* Contact Information */}
          <section className="mb-12">
            <div className="flex items-center mb-6">
              <Mail className="mr-3 h-8 w-8 text-[#1c398e]" />
              <h2 className="text-3xl font-bold text-[#1c398e]">Contact Us</h2>
            </div>

            <div className="rounded-lg bg-[#1c398e] p-8 text-white">
              <p className="mb-4">
                If you have any questions about this Privacy Policy or our data practices, please contact us:
              </p>

              <div className="space-y-3">
                <div className="flex items-center">
                  <Phone className="mr-3 h-5 w-5" />
                  <span>Phone: +65 8655 5729</span>
                </div>
                <div className="flex items-center">
                  <Mail className="mr-3 h-5 w-5" />
                  <span>Email: info@chanmenconstruction.com</span>
                </div>
                <div className="flex items-start">
                  <Shield className="mr-3 mt-1 h-5 w-5" />
                  <span>Address: 51 EWE BOON ROAD #02-09 CHATEAU LE FAME SINGAPORE, 259345</span>
                </div>
              </div>

              <div className="mt-6">
                <a
                  href="https://wa.me/6583045731?text=Hi%20Chan%20Men%20Construction,%20I%20have%20questions%20about%20your%20privacy%20policy."
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center rounded-lg bg-[#25D366] px-6 py-3 font-semibold text-white transition-colors hover:bg-[#20BA5A]"
                >
                  <svg 
                    className="mr-2 h-5 w-5" 
                    fill="currentColor" 
                    viewBox="0 0 24 24" 
                    xmlns="http://www.w3.org/2000/svg"
                  >
                    <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413Z"/>
                  </svg>
                  Contact Us
                </a>
              </div>
            </div>
          </section>

          {/* Changes to Policy */}
          <section className="mb-12">
            <h2 className="mb-6 text-3xl font-bold text-[#1c398e]">Changes to This Privacy Policy</h2>
            <p className="text-gray-700 leading-relaxed">
              We may update this Privacy Policy from time to time. We will notify you of any changes by posting the new Privacy Policy on this page and updating the &quot;Last Updated&quot; date. We encourage you to review this Privacy Policy periodically for any changes.
            </p>
          </section>
        </div>
      </main>

      {/* Footer */}
      <SiteFooter />
    </div>
  );
}