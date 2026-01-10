import React from "react";
import { motion } from "framer-motion";
import { FaPhone, FaWhatsapp, FaEnvelope, FaMapMarkerAlt } from "react-icons/fa";
import { useNavigate } from "react-router-dom";

export default function Contact() {
  const navigate = useNavigate();

  const WHATSAPP_NUMBER = "+919943496744";
  const EMAIL = "tamilandhadingo@gmail.com";
  const LOCATION_TEXT =
    "2/38-152, Krishna Nagar, Post Office, Pongupalayam, Pongupalayam, Tiruppur – 641 666.";
  const PHONE_NUMBER = "+919943496744";

  return (
    <section className="px-6 py-12 md:py-20 bg-gradient-to-br from-[#f6f9fc] to-[#eef2f7]">
      <div className="max-w-7xl mx-auto">
        {/* Title */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.7 }}
          className="text-center mb-10 md:mb-16"
        >
          <h2 className="text-3xl md:text-4xl lg:text-5xl font-bold text-slate-900 tracking-tight">
            Contact <span className="text-[#f97316]">Tamil Anthathi</span>
          </h2>
          <p className="text-gray-600 mt-3 text-base md:text-lg max-w-2xl mx-auto">
            We’re here to connect, collaborate and support youth-driven initiatives.
          </p>
        </motion.div>

        {/* Layout Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8 md:gap-12 items-start">
          {/* ================= LEFT CARD ================= */}
          <motion.div
            initial={{ opacity: 0, x: -20 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.7 }}
            className="w-full"
          >
            <div className="bg-white shadow-xl rounded-2xl p-6 sm:p-8 border border-gray-100">
              <h3 className="text-2xl font-semibold text-slate-900 mb-6">
                Reach Us
              </h3>

              <div className="space-y-6">

                {/* WhatsApp */}
                <div className="flex items-start gap-4">
                  <div className="p-3 rounded-lg bg-[#22c55e] text-white shadow-md flex-shrink-0">
                    <FaWhatsapp className="text-lg md:text-xl" />
                  </div>
                  <div className="min-w-0">
                    <p className="font-semibold text-gray-500 uppercase text-xs md:text-sm">
                      WhatsApp
                    </p>
                    <a
                      href={`https://wa.me/${WHATSAPP_NUMBER.replace(/\D/g, "")}`}
                      target="_blank"
                      rel="noreferrer"
                      className="text-base md:text-lg font-semibold text-[#22c55e] break-words leading-snug"
                    >
                      {WHATSAPP_NUMBER}
                    </a>
                    <p className="text-gray-500 text-sm mt-1">Fastest way to reach us</p>
                  </div>
                </div>

                {/* Call */}
                <div className="flex items-start gap-4">
                  <div className="p-3 rounded-lg bg-[#f97316] text-white shadow-md flex-shrink-0">
                    <FaPhone className="text-lg md:text-xl" />
                  </div>
                  <div className="min-w-0">
                    <p className="font-semibold text-gray-500 uppercase text-xs md:text-sm">
                      Call
                    </p>
                    <a
                      href={`tel:${PHONE_NUMBER}`}
                      className="text-base md:text-lg font-semibold text-[#f97316] break-words leading-snug"
                    >
                      {PHONE_NUMBER}
                    </a>
                    <p className="text-gray-500 text-sm mt-1">10 AM – 7 PM (IST)</p>
                  </div>
                </div>

                {/* Email */}
                <div className="flex items-start gap-4">
                  <div className="p-3 rounded-lg bg-[#4f46e5] text-white shadow-md flex-shrink-0">
                    <FaEnvelope className="text-lg md:text-xl" />
                  </div>
                  <div className="min-w-0">
                    <p className="font-semibold text-gray-500 uppercase text-xs md:text-sm">
                      Email
                    </p>
                    <a
                      href={`mailto:${EMAIL}`}
                      className="text-base md:text-lg font-semibold text-[#4f46e5] break-all leading-snug"
                    >
                      {EMAIL}
                    </a>
                  </div>
                </div>

                {/* Address */}
                <div className="flex items-start gap-4">
                  <div className="p-3 rounded-lg bg-slate-900 text-white shadow-md flex-shrink-0">
                    <FaMapMarkerAlt className="text-lg md:text-xl" />
                  </div>
                  <div className="min-w-0">
                    <p className="font-semibold text-gray-500 uppercase text-xs md:text-sm">
                      Address
                    </p>
                    <p className="text-base md:text-lg font-semibold text-slate-800 leading-snug break-words">
                      {LOCATION_TEXT}
                    </p>
                  </div>
                </div>
              </div>

              {/* Buttons */}
              <div className="mt-8 grid grid-cols-1 sm:grid-cols-2 gap-3">
                <button
                  onClick={() =>
                    window.open(
                      `https://wa.me/${WHATSAPP_NUMBER.replace(/\D/g, "")}`,
                      "_blank"
                    )
                  }
                  className="w-full px-5 py-3 rounded-lg bg-[#22c55e] text-white font-semibold shadow hover:bg-[#16a34a] transition"
                >
                  WhatsApp Now
                </button>

                <button
                  onClick={() => (window.location.href = `mailto:${EMAIL}`)}
                  className="w-full px-5 py-3 rounded-lg border border-gray-300 bg-white text-gray-800 font-semibold hover:bg-gray-50 transition"
                >
                  Send Email
                </button>
              </div>
            </div>
          </motion.div>

          {/* ================= RIGHT CARD ================= */}
          <motion.div
            initial={{ opacity: 0, x: 20 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.7 }}
            className="space-y-6"
          >
            {/* About Box */}
            <div className="bg-white p-6 sm:p-8 rounded-2xl shadow-xl border border-gray-100">
              <h3 className="text-2xl font-semibold text-slate-900 mb-4">
                What We Do
              </h3>
              <p className="text-gray-600 leading-relaxed text-sm md:text-base">
                Tamil Anthathi brings together youth, students and volunteers across Tamil Nadu 
                to work on education, welfare, social awareness and community development activities.
              </p>
            </div>

            {/* Join CTA */}
            <div className="bg-[#06202A] text-white p-6 sm:p-8 rounded-2xl shadow-xl">
              <h3 className="text-2xl font-semibold mb-3">Join Tamil Anthathi</h3>
              <p className="text-white/90 mb-5 text-sm md:text-base">
                Become part of a passionate youth network building meaningful social impact across Tamil Nadu.
              </p>

              <div className="grid grid-cols-1 gap-3">
                

                <button
                  onClick={() =>
                    window.open(
                      `https://wa.me/${WHATSAPP_NUMBER.replace(/\D/g, "")}`,
                      "_blank"
                    )
                  }
                  className="w-full px-5 py-3 rounded-lg border border-white/40 font-semibold bg-transparent"
                >
                  Talk to Coordinator
                </button>
              </div>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
