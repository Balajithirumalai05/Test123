// Donate.jsx
import { motion } from "framer-motion";
import {
  FaQrcode,
  FaUniversity,
  FaShieldAlt,
  FaFileInvoice,
  FaHandHoldingHeart,
} from "react-icons/fa";

export default function Donate() {
  return (
    <div className="relative min-h-screen bg-slate-50 pt-28 pb-20 px-4 md:px-8 lg:px-16">
      <div className="max-w-7xl mx-auto">

        {/* HEADER */}
        <div className="mb-16 text-center">
          <div className="flex justify-center mb-4">
            <div className="w-24 h-1 bg-orange-500 rounded-full" />
          </div>

          <h1 className="text-3xl md:text-5xl lg:text-6xl font-extrabold text-gray-900 mb-6 leading-tight">
            Support Our Social Mission
          </h1>

          <p className="text-gray-600 text-lg md:text-xl leading-relaxed max-w-3xl mx-auto">
            Your contribution helps us support education, public welfare,
            cultural development and awareness initiatives carried out by
            <span className="font-semibold text-gray-900">
              {" "}Tamil Anthathi Charitable Trust
            </span>.
          </p>
        </div>

        {/* DONATION SECTION */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-10 lg:gap-14 mb-20">

          {/* QR CARD */}
          <motion.div
            whileHover={{ y: -6 }}
            transition={{ type: "spring", stiffness: 120 }}
            className="bg-white rounded-2xl shadow-lg border border-gray-200 p-8 md:p-10 text-center relative"
          >
            <div className="absolute top-0 left-0 w-full h-1 bg-orange-500 rounded-t-2xl" />

            <div className="flex justify-center text-orange-600 text-4xl mb-4">
              <FaQrcode />
            </div>

            <h2 className="text-2xl md:text-3xl font-bold text-gray-900 mb-4">
              Donate via UPI
            </h2>

            <p className="text-gray-600 mb-6">
              Scan the QR code using any UPI application to donate instantly.
            </p>

            <div className="flex justify-center mb-6">
              <img
                src="/assets/images/sbi.png"
                alt="Tamil Anthathi SBI UPI QR"
                className="w-72 object-contain bg-white border rounded-xl p-4 shadow-sm"
              />
            </div>

            <p className="text-sm text-gray-500">
              Google Pay • PhonePe • Paytm • BHIM • SBI Pay • YONO SBI
            </p>
          </motion.div>

          {/* BANK DETAILS CARD */}
          <motion.div
            whileHover={{ y: -6 }}
            transition={{ type: "spring", stiffness: 120 }}
            className="bg-white rounded-2xl shadow-lg border border-gray-200 p-8 md:p-10 relative"
          >
            <div className="absolute top-0 left-0 w-full h-1 bg-blue-500 rounded-t-2xl" />

            <div className="flex items-center gap-3 mb-4 text-blue-600">
              <FaUniversity className="text-3xl" />
              <h2 className="text-2xl md:text-3xl font-bold text-gray-900">
                Bank Account Details
              </h2>
            </div>

            <p className="text-gray-600 mb-6">
              You may also donate through direct bank transfer.
            </p>

            <div className="space-y-4 text-gray-700 text-base md:text-lg">
              {[
                ["Account Name", "Tamil Andhathi Charitable Trust"],
                ["Account Number", "44414837736"],
                ["Bank", "State Bank of India"],
                ["IFSC Code", "SBIN0018246"],
                ["UPI ID", "tamilandhadhi@sbi"],
              ].map(([label, value]) => (
                <div
                  key={label}
                  className="flex justify-between border-b border-dashed pb-2"
                >
                  <span className="font-semibold">{label}</span>
                  <span>{value}</span>
                </div>
              ))}
            </div>

            <p className="text-sm text-gray-500 mt-6">
              Kindly mention your name in the payment reference.
            </p>
          </motion.div>
        </div>

        {/* 80G SECTION */}
        <motion.div
          whileHover={{ y: -4 }}
          transition={{ type: "spring", stiffness: 120 }}
          className="bg-white rounded-2xl shadow-lg border border-gray-200 p-8 md:p-12 mb-20 relative"
        >
          <div className="absolute left-0 top-0 h-full w-2 bg-orange-500 rounded-l-2xl" />

          <div className="flex items-center gap-3 mb-8 text-orange-600">
            <FaFileInvoice className="text-3xl" />
            <h3 className="text-2xl md:text-3xl font-bold text-gray-900">
              80G Tax Exemption / 80G வரிவிலக்கு
            </h3>
          </div>

          <div className="grid md:grid-cols-2 gap-8 text-lg leading-relaxed">

            {/* Tamil */}
            <div className="bg-orange-50 rounded-xl p-6 border border-orange-200">
             
              <p className="text-gray-700">
                80G வரிவிலக்கு தமிழ் அந்தாதி தொண்டு அறக்கட்டளைக்கு வழங்கப்படும்
                நன்கொடைகள் Income Tax Act – Section 80G கீழ்
                வரிவிலக்கு பெற தகுதியானவை.
              </p>
            </div>

            {/* English */}
            <div className="bg-blue-50 rounded-xl p-6 border border-blue-200">
              
              <p className="text-gray-700">
                Donations made to Tamil Andhathi Charitable Trust are eligible
                for tax exemption under Section 80G of the Income Tax Act.
              </p>
            </div>
          </div>

          <div className="mt-8 flex items-center justify-center flex-col md:flex-row gap-6">
            <div className="flex items-center  gap-3 bg-orange-100 border border-orange-300 rounded-xl lg:px-20 px-20 py-4">
              <span className="font-semibold text-gray-800">PAN</span>
              <span className="font-mono text-orange-700">
                AAFTT2960H
              </span>
            </div>

<div className="flex items-center gap-3 bg-blue-100 border border-blue-300 rounded-xl lg:px-20 px-4 py-4">
              <span className="font-semibold text-gray-800">
                80G Approval No
              </span>
              <span className="font-mono text-blue-700 ">
                AAFTT2960HF2025101
              </span>
            </div>
          </div>
        </motion.div>

        {/* TRANSPARENCY */}
        <div className="bg-white rounded-2xl shadow-lg border border-gray-200 p-8 md:p-12 text-center">
          <div className="flex justify-center text-green-600 text-4xl mb-4">
            <FaShieldAlt />
          </div>

          <h3 className="text-2xl md:text-3xl font-bold text-gray-900 mb-6">
            Transparency & Accountability
          </h3>

          <p className="text-gray-600 text-lg leading-relaxed max-w-4xl mx-auto">
            Tamil Anthathi Charitable Trust follows transparent financial
            practices. All donations are utilized only for social welfare,
            education, cultural development and awareness programs.
            We do not associate with any political organization.
          </p>
        </div>

        {/* CTA */}
        <div className="mt-16 text-center">
          <div className="inline-flex items-center gap-3 bg-orange-600 text-white px-8 py-4 rounded-full shadow-lg">
            <FaHandHoldingHeart className="text-xl" />
            <span className="text-lg font-semibold">
              Thank you for supporting our mission
            </span>
          </div>
        </div>

      </div>
    </div>
  );
}
