import { useEffect, useRef, useState } from "react";
import { motion } from "framer-motion";
import {
  FaQrcode,
  FaUniversity,
  FaShieldAlt,
  FaFileInvoice,
  FaHandHoldingHeart,
} from "react-icons/fa";
import { API_BASE } from "../utils/api";

// null = show choice; 'monthly' = plans only; 'one_time' = QR, bank, hero only
const DONATE_MODES = { CHOICE: null, MONTHLY: "monthly", ONE_TIME: "one_time" };

export default function Donate() {
  const [donateMode, setDonateMode] = useState(DONATE_MODES.CHOICE);
  const [plans, setPlans] = useState([]);
  const [loadingPlans, setLoadingPlans] = useState(true);
  const [subscriptionStatus, setSubscriptionStatus] = useState("");
  const [donationStatus, setDonationStatus] = useState("");
  const [currentPage, setCurrentPage] = useState(1);
  const pageSize = 6;
  const plansSectionRef = useRef(null);
  const [showConfetti, setShowConfetti] = useState(false);
  const [greetingName, setGreetingName] = useState("");
  const confettiCanvasRef = useRef(null);

  const [amount, setAmount] = useState("");
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [mobileNumber, setMobileNumber] = useState("");
  const [message, setMessage] = useState("");
  const upiId = "tamilandhadhi@sbi";
  const upiPayee = "Tamil Andhathi Charitable Trust";
  const upiLink = `upi://pay?pa=${encodeURIComponent(upiId)}&pn=${encodeURIComponent(
    upiPayee
  )}&cu=INR`;

  // Razorpay UPI expects 10-digit Indian contact; normalize so collect request reaches the right phone
  const toRazorpayContact = (mobile) => {
    const digits = (mobile || "").replace(/\D/g, "");
    if (digits.length >= 10) return digits.slice(-10);
    return digits || mobile || "";
  };

  const [isOneTimeOpen, setIsOneTimeOpen] = useState(false);
  const [isSubscribeOpen, setIsSubscribeOpen] = useState(false);
  const [selectedPlan, setSelectedPlan] = useState(null);
  const [pendingDonationId, setPendingDonationId] = useState(null);
  const [checkingStatus, setCheckingStatus] = useState(false);
  const [pendingSubscriptionId, setPendingSubscriptionId] = useState(null);
  const [checkingSubStatus, setCheckingSubStatus] = useState(false);
  const [subscriptionLoading, setSubscriptionLoading] = useState(false);

  const [subName, setSubName] = useState("");
  const [subEmail, setSubEmail] = useState("");
  const [subMobile, setSubMobile] = useState("");
  const [subCountryCode, setSubCountryCode] = useState("+91");

  useEffect(() => {
    fetch(`${API_BASE}/plans`)
      .then((res) => res.json())
      .then((data) => setPlans(data))
      .finally(() => setLoadingPlans(false));
  }, []);

  useEffect(() => {
    setCurrentPage(1);
  }, [plans]);

  const totalPages = Math.max(1, Math.ceil(plans.length / pageSize));
  const startIndex = (currentPage - 1) * pageSize;
  const pagedPlans = plans.slice(startIndex, startIndex + pageSize);
  
  // Find the plan with the highest subscription count
  const mostPopularPlanId = plans.length > 0 
    ? plans.reduce((max, plan) => 
        (plan.subscriptions_count || 0) > (max.subscriptions_count || 0) ? plan : max
      ).id
    : null;

  useEffect(() => {
    if (plansSectionRef.current) {
      plansSectionRef.current.scrollIntoView({ behavior: "smooth", block: "start" });
    }
  }, [currentPage]);

  useEffect(() => {
    if (!showConfetti) return;

    const canvas = confettiCanvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext("2d", { alpha: true });
    let rafId = null;
    let running = true;

    const dpr = Math.min(2, window.devicePixelRatio || 1);
    const resize = () => {
      canvas.width = Math.floor(window.innerWidth * dpr);
      canvas.height = Math.floor(window.innerHeight * dpr);
      canvas.style.width = `${window.innerWidth}px`;
      canvas.style.height = `${window.innerHeight}px`;
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    };

    resize();
    window.addEventListener("resize", resize, { passive: true });

    const palette = ["#fb923c", "#f59e0b", "#22c55e", "#3b82f6", "#ef4444"];
    const rand = (a, b) => a + Math.random() * (b - a);
    const particles = [];
    const gravity = 0.08;
    const wind = 0.04;

    const burst = (x, y) => {
      const count = 180;
      for (let i = 0; i < count; i += 1) {
        const angle = rand(-Math.PI, 0);
        const speed = rand(2.5, 6.5);
        const size = rand(5, 12);
        particles.push({
          x,
          y,
          vx: Math.cos(angle) * speed + rand(-0.6, 0.6),
          vy: Math.sin(angle) * speed - rand(1, 3),
          rot: rand(0, Math.PI * 2),
          vr: rand(-0.2, 0.2),
          size,
          alpha: 1,
          tilt: rand(-0.6, 0.6),
          color: palette[i % palette.length],
          shape: Math.random() < 0.2 ? "stream" : "rect",
        });
      }
    };

    burst(window.innerWidth * 0.5, window.innerHeight * 0.25);
    burst(window.innerWidth * 0.25, window.innerHeight * 0.3);
    burst(window.innerWidth * 0.75, window.innerHeight * 0.3);

    const tick = () => {
      if (!running) return;
      ctx.clearRect(0, 0, window.innerWidth, window.innerHeight);

      for (let i = particles.length - 1; i >= 0; i -= 1) {
        const p = particles[i];
        p.vx += wind * (0.5 + Math.random() * 0.5);
        p.vy += gravity;
        p.x += p.vx;
        p.y += p.vy;
        p.rot += p.vr;
        p.alpha -= 0.004;

        if (p.alpha <= 0 || p.y > window.innerHeight + 120) {
          particles.splice(i, 1);
          continue;
        }

        ctx.save();
        ctx.translate(p.x, p.y);
        ctx.rotate(p.rot + p.tilt);
        ctx.globalAlpha = p.alpha;
        ctx.fillStyle = p.color;

        if (p.shape === "stream") {
          ctx.beginPath();
          ctx.moveTo(-p.size * 0.2, -p.size * 1.2);
          ctx.quadraticCurveTo(p.size * 0.6, -p.size * 0.6, p.size, 0);
          ctx.quadraticCurveTo(p.size * 0.4, p.size * 0.6, -p.size * 0.2, p.size * 1.2);
          ctx.closePath();
          ctx.fill();
        } else {
          ctx.fillRect(-p.size * 0.35, -p.size, p.size * 0.7, p.size * 1.6);
        }

        ctx.restore();
      }

      rafId = requestAnimationFrame(tick);
    };

    tick();

    const timer = setTimeout(() => {
      running = false;
    }, 3200);

    return () => {
      running = false;
      if (rafId) cancelAnimationFrame(rafId);
      clearTimeout(timer);
      window.removeEventListener("resize", resize);
    };
  }, [showConfetti]);

  /* ================= SUBSCRIBE ================= */
  const subscribePlan = async (planId) => {
    setSubscriptionStatus("");
    const name = (subName || "").trim();
    const mobile = (subMobile || "").trim();
    if (!name) {
      return setSubscriptionStatus("Please enter your name.");
    }
    if (!mobile) {
      return setSubscriptionStatus("Please enter your mobile number.");
    }

    setSubscriptionLoading(true);
    const fullMobile = `${subCountryCode}${mobile}`.replace(/\s+/g, "");

    try {
      const res = await fetch(`${API_BASE}/donation/subscribe`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          plan_id: planId,
          donor_name: name,
          mobile_number: fullMobile,
          email: (subEmail || "").trim() || undefined,
        }),
      });

      const data = await res.json();
      if (!res.ok) {
        const rawError = data.error || data.message || "Error";
        const isPlanIdError =
          typeof rawError === "string" &&
          (rawError.includes("id provided does not exist") || rawError.includes("does not exist"));
        const msg = isPlanIdError
          ? "This plan isn’t linked to Razorpay. Please ask the admin to open Admin → Plans, find this plan, and click “Create in Razorpay” or “Re-link Razorpay”."
          : data.error
            ? `${data.message || "Subscription failed"}: ${rawError}`
            : rawError;
        return setSubscriptionStatus(msg);
      }

      const razorpaySubId = data.subscription_id;
      setPendingSubscriptionId(razorpaySubId);

      const options = {
        key: data.razorpay_key,
        subscription_id: razorpaySubId,
        name: "Monthly Donation",
        description: "Auto debit monthly support",
        handler: async (response) => {
          const verifyRes = await fetch(`${API_BASE}/donation/verify-subscription`, {
            method: "POST",
            headers: { "Content-Type": "application/json" },
            body: JSON.stringify({
              razorpay_subscription_id: response.razorpay_subscription_id,
              razorpay_payment_id: response.razorpay_payment_id,
              razorpay_signature: response.razorpay_signature,
              plan_id: planId,
              donor_name: name,
              mobile_number: fullMobile,
              email: (subEmail || "").trim() || undefined,
            }),
          });
          if (!verifyRes.ok) {
            const err = await verifyRes.json().catch(() => ({}));
            setSubscriptionStatus(err.message || "Verification failed. If you paid, click 'Check payment status' below.");
            return;
          }
          setPendingSubscriptionId(null);
          setSubscriptionStatus("Subscription successful.");
          setGreetingName(name);
          setIsSubscribeOpen(false);
          setSelectedPlan(null);
          setShowConfetti(true);
          setTimeout(() => setShowConfetti(false), 3200);
        },
        prefill: {
          name,
          email: (subEmail || "").trim() || undefined,
          contact: toRazorpayContact(fullMobile),
        },
        theme: { color: "#f97316" },
        modal: {
          ondismiss: () => {},
        },
      };

      new window.Razorpay(options).open();
    } catch (e) {
      setSubscriptionStatus("Something went wrong. Please try again.");
    } finally {
      setSubscriptionLoading(false);
    }
  };

  const canSubscribe = (subName || "").trim().length > 0 && (subMobile || "").trim().length > 0;

  const checkSubscriptionPaymentStatus = async () => {
    if (!pendingSubscriptionId) return;
    setCheckingSubStatus(true);
    setSubscriptionStatus("");
    try {
      const res = await fetch(`${API_BASE}/donation/check-subscription-payment-status`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          razorpay_subscription_id: pendingSubscriptionId,
          plan_id: selectedPlan?.id,
          donor_name: (subName || "").trim(),
          mobile_number: `${subCountryCode}${(subMobile || "").trim()}`.replace(/\s+/g, ""),
          email: (subEmail || "").trim() || undefined,
        }),
      });
      const data = await res.json().catch(() => ({}));
      if (data.success) {
        setPendingSubscriptionId(null);
        setSubscriptionStatus("Subscription successful.");
        setGreetingName(subName);
        setIsSubscribeOpen(false);
        setSelectedPlan(null);
        setShowConfetti(true);
        setTimeout(() => setShowConfetti(false), 3200);
      } else {
        setSubscriptionStatus(data.message || "Payment not yet active. Try again in a moment.");
      }
    } catch {
      setSubscriptionStatus("Could not check status. Try again.");
    } finally {
      setCheckingSubStatus(false);
    }
  };

  /* ================= ONE TIME ================= */
  const donateOnce = async () => {
    setDonationStatus("");

    if (!name || !mobileNumber) {
      return setDonationStatus("Please enter name and mobile number.");
    }
    if (!amount || Number(amount) < 1) {
      return setDonationStatus("Minimum donation is Rs 1.");
    }

    const razorpayContact = toRazorpayContact(mobileNumber);
    const res = await fetch(`${API_BASE}/donation/create-order`, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({
        amount,
        donor_name: name,
        mobile_number: mobileNumber,
        email: email || undefined,
        message,
      }),
    });

    const data = await res.json();
    if (!res.ok) return setDonationStatus(data.message || "Error");

    setPendingDonationId(data.donation_id);

    const options = {
      key: data.key,
      amount: amount * 100,
      currency: "INR",
      order_id: data.order_id,
      name: "One Time Donation",
      description: "Support our mission",
      handler: async (response) => {
        const verifyRes = await fetch(`${API_BASE}/donation/verify`, {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({
            donation_id: data.donation_id,
            razorpay_order_id: response.razorpay_order_id,
            razorpay_payment_id: response.razorpay_payment_id,
            razorpay_signature: response.razorpay_signature,
          }),
        });
        if (!verifyRes.ok) {
          const err = await verifyRes.json().catch(() => ({}));
          setDonationStatus(err.message || "Verification failed. If you paid, click 'Check payment status' below.");
          return;
        }
        setPendingDonationId(null);
        setDonationStatus("Donation successful.");
        setGreetingName(name);
        setIsOneTimeOpen(false);
        setShowConfetti(true);
        setTimeout(() => setShowConfetti(false), 3200);
      },
      prefill: {
        name,
        email: email || undefined,
        contact: razorpayContact,
      },
      theme: { color: "#2563eb" },
      modal: {
        ondismiss: () => {
          // User closed Razorpay (e.g. paid on phone but didn't return to tab). Keep modal open so they can "Check status".
        },
      },
    };

    new window.Razorpay(options).open();
  };

  const checkPaymentStatus = async () => {
    if (!pendingDonationId) return;
    setCheckingStatus(true);
    setDonationStatus("");
    try {
      const res = await fetch(`${API_BASE}/donation/check-payment-status`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ donation_id: pendingDonationId }),
      });
      const data = await res.json().catch(() => ({}));
      if (data.success) {
        setPendingDonationId(null);
        setDonationStatus("Donation successful.");
        setGreetingName(name);
        setIsOneTimeOpen(false);
        setShowConfetti(true);
        setTimeout(() => setShowConfetti(false), 3200);
      } else {
        setDonationStatus(data.message || "Payment not found. Try again in a moment.");
      }
    } catch {
      setDonationStatus("Could not check status. Try again.");
    } finally {
      setCheckingStatus(false);
    }
  };

  return (
    <div className="relative min-h-screen bg-slate-50 pt-28 pb-20 px-4 md:px-8 lg:px-16">
      {showConfetti && (
        <div className="pointer-events-none fixed inset-0 z-[60] overflow-hidden">
          <style>{`
            @keyframes glow-pop {
              0% { transform: scale(0.9); opacity: 0; }
              40% { transform: scale(1.05); opacity: 1; }
              100% { transform: scale(1); opacity: 1; }
            }
          `}</style>
          <canvas ref={confettiCanvasRef} className="absolute inset-0 h-full w-full" />
          <div className="absolute inset-0 flex items-center justify-center">
            <motion.div
              initial={{ scale: 0.9, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              transition={{ duration: 0.5, ease: "easeOut" }}
              className="bg-white/90 backdrop-blur-sm border border-orange-200 shadow-2xl rounded-3xl px-6 py-5 md:px-10 md:py-7 text-center"
              style={{ animation: "glow-pop 0.9s ease-out" }}
            >
              <p className="text-sm md:text-base text-orange-600 font-semibold tracking-wide">
                Blessings & gratitude
              </p>
              <h3 className="text-xl md:text-3xl font-extrabold text-gray-900 mt-1">
                Thank you{greetingName ? `, ${greetingName}` : ""}!
              </h3>
              <p className="text-sm md:text-base text-gray-600 mt-2">
                Your monthly support helps us serve more lives.
              </p>
            </motion.div>
          </div>
        </div>
      )}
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

        {/* ===== CHOICE: Monthly Subscription OR One-time donation ===== */}
        {donateMode === DONATE_MODES.CHOICE && (
          <div className="mb-20">
            <p className="text-center text-gray-600 text-lg mb-8">
              How would you like to support?
            </p>
            <div className="grid md:grid-cols-2 gap-8 max-w-3xl mx-auto">
              <motion.button
                type="button"
                onClick={() => setDonateMode(DONATE_MODES.MONTHLY)}
                whileHover={{ y: -6 }}
                whileTap={{ scale: 0.98 }}
                className="bg-white rounded-2xl shadow-lg border-2 border-orange-200 p-8 md:p-10 text-center hover:border-orange-500 transition-colors"
              >
                <div className="w-16 h-16 mx-auto mb-4 rounded-full bg-orange-100 flex items-center justify-center text-orange-600 text-2xl font-bold">
                  ₹
                </div>
                <h3 className="text-xl font-bold text-gray-900">Monthly Subscription</h3>
                <p className="text-gray-600 mt-2 text-sm">
                  Choose a plan and give every month. Cancel anytime.
                </p>
                <span className="inline-block mt-4 text-orange-600 font-semibold">
                  Subscribe →
                </span>
              </motion.button>
              <motion.button
                type="button"
                onClick={() => setDonateMode(DONATE_MODES.ONE_TIME)}
                whileHover={{ y: -6 }}
                whileTap={{ scale: 0.98 }}
                className="bg-white rounded-2xl shadow-lg border-2 border-blue-200 p-8 md:p-10 text-center hover:border-blue-500 transition-colors"
              >
                <div className="w-16 h-16 mx-auto mb-4 rounded-full bg-blue-100 flex items-center justify-center text-blue-600 text-2xl">
                  <FaHandHoldingHeart />
                </div>
                <h3 className="text-xl font-bold text-gray-900">One-time Donation</h3>
                <p className="text-gray-600 mt-2 text-sm">
                  Give once via UPI, card, or bank transfer.
                </p>
                <span className="inline-block mt-4 text-blue-600 font-semibold">
                  Donate once →
                </span>
              </motion.button>
            </div>
          </div>
        )}

        {/* ===== MONTHLY PLANS — only when mode is monthly ===== */}
        {donateMode === DONATE_MODES.MONTHLY && (
          <div className="mb-8">
            <button
              type="button"
              onClick={() => setDonateMode(DONATE_MODES.CHOICE)}
              className="text-sm text-gray-500 hover:text-orange-600 mb-4"
            >
              ← Change to one-time donation
            </button>
          </div>
        )}
        {donateMode === DONATE_MODES.MONTHLY && !loadingPlans && plans.length > 0 && (
  <div className="mb-24" ref={plansSectionRef}>
    <div className="text-center mb-10">
      <h2 className="text-3xl md:text-4xl font-extrabold text-gray-900">
        Monthly Support Plans
      </h2>
      <p className="text-gray-600 mt-3 text-lg">
        Choose a plan and make a lasting impact every month ❤️
      </p>
    </div>

    <div className="grid md:grid-cols-3 gap-8">
      {pagedPlans.map((plan, index) => {
        const isMostPopular = plan.id === mostPopularPlanId;
        const subscriptionCount = plan.subscriptions_count || 0;
        
        return (
        <motion.div
          key={plan.id}
          whileHover={{ y: -8 }}
          transition={{ type: "spring", stiffness: 120 }}
          className={`relative bg-white rounded-3xl shadow-lg border p-8 text-center overflow-hidden
            ${isMostPopular ? "border-orange-500 shadow-orange-100" : "border-gray-200"}`}
        >
          {/* Popular Badge */}
          {isMostPopular && (
            <div className="absolute top-4 right-4 bg-orange-600 text-white text-xs px-3 py-1 rounded-full shadow">
              Most Popular
            </div>
          )}

          {/* Icon Circle */}
          <div className="w-14 h-14 mx-auto mb-4 rounded-full bg-orange-100 flex items-center justify-center text-orange-600 text-xl font-bold">
            ₹
          </div>

          <h3 className="text-xl font-bold text-gray-900">{plan.name}</h3>

          <p className="mt-3">
            <span className="text-4xl font-extrabold text-orange-600">
              ₹{plan.amount}
            </span>
            <span className="text-gray-500 text-sm ml-1">/ month</span>
          </p>

          {/* Subscription Count - More Prominent */}
          <div className={`mt-4 rounded-lg py-2.5 px-3 border min-h-[2.5rem] flex items-center justify-center ${
            subscriptionCount > 0 
              ? isMostPopular 
                ? 'bg-orange-50 border-orange-200' 
                : 'bg-gray-50 border-gray-200'
              : 'bg-gray-50 border-gray-200'
          }`}>
            {subscriptionCount > 0 ? (
              <p className={`text-sm font-medium ${isMostPopular ? 'text-orange-700' : 'text-gray-700'}`}>
                <span className={`text-lg font-bold ${isMostPopular ? 'text-orange-600' : 'text-orange-500'}`}>
                  {subscriptionCount}
                </span>{" "}
                <span className="text-sm">
                  {subscriptionCount === 1 ? "person" : "people"} already subscribed
                </span>
              </p>
            ) : (
              <p className="text-sm text-gray-500 italic text-center">
                Be the first to subscribe
              </p>
            )}
          </div>

          <p className="text-sm text-gray-500 mt-4 min-h-[48px] leading-relaxed">
            {plan.description || "Monthly contribution supporting our social initiatives."}
          </p>

          <button
            onClick={() => {
              setSubscriptionStatus("");
              setGreetingName("");
              setSelectedPlan(plan);
              setIsSubscribeOpen(true);
            }}
            className="mt-6 w-full bg-orange-600 hover:bg-orange-700 text-white py-2.5 rounded-xl font-semibold shadow-md transition"
          >
            Subscribe Now
          </button>

          <p className="text-xs text-gray-400 mt-3">
            Secure auto-debit • Cancel anytime
          </p>

          {/* Soft Background Accent */}
          <div className="absolute -bottom-10 -right-10 w-32 h-32 bg-orange-100 rounded-full blur-2xl opacity-40" />
        </motion.div>
        );
      })}
    </div>

    {plans.length > pageSize && (
      <div className="mt-8 flex items-center justify-center gap-2">
        <button
          type="button"
          onClick={() => setCurrentPage((p) => Math.max(1, p - 1))}
          disabled={currentPage === 1}
          className="px-3 py-2 rounded-lg border text-sm disabled:opacity-50"
        >
          {"<"}
        </button>
        {Array.from({ length: totalPages }).map((_, i) => {
          const page = i + 1;
          return (
            <button
              key={page}
              type="button"
              onClick={() => setCurrentPage(page)}
              className={`px-3 py-2 rounded-lg border text-sm ${
                currentPage === page
                  ? "bg-orange-600 text-white border-orange-600"
                  : "bg-white text-gray-700"
              }`}
            >
              {page}
            </button>
          );
        })}
        <button
          type="button"
          onClick={() => setCurrentPage((p) => Math.min(totalPages, p + 1))}
          disabled={currentPage === totalPages}
          className="px-3 py-2 rounded-lg border text-sm disabled:opacity-50"
        >
          {">"}
        </button>
      </div>
    )}
  </div>
)}

        {/* ===== ONE-TIME DONATION: QR + Bank + Hero (only when one-time chosen) ===== */}
        {donateMode === DONATE_MODES.ONE_TIME && (
          <>
            <div className="mb-8">
              <button
                type="button"
                onClick={() => setDonateMode(DONATE_MODES.CHOICE)}
                className="text-sm text-gray-500 hover:text-blue-600 mb-4"
              >
                ← Change to monthly subscription
              </button>
            </div>
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-10 lg:gap-14 mb-20">

          {/* QR CARD */}
          <motion.div whileHover={{ y: -6 }} transition={{ type: "spring", stiffness: 120 }}
            className="bg-white rounded-2xl shadow-lg border border-gray-200 p-8 md:p-10 text-center relative">
            <div className="absolute top-0 left-0 w-full h-1 bg-orange-500 rounded-t-2xl" />
            <div className="flex justify-center text-orange-600 text-4xl mb-4"><FaQrcode /></div>
            <h2 className="text-2xl md:text-3xl font-bold text-gray-900 mb-4">Donate via UPI</h2>
            <p className="text-gray-600 mb-6">Scan the QR code using any UPI application to donate instantly.</p>
            <div className="flex justify-center mb-6">
              <button
                type="button"
                onClick={() => window.open(upiLink, "_self")}
                className="group relative"
                aria-label="Open UPI apps to pay"
              >
                <img
                  src="/assets/images/sbi.png"
                  alt="Tamil Anthathi SBI UPI QR"
                  className="w-72 object-contain bg-white border rounded-xl p-4 shadow-sm transition-transform duration-200 group-hover:scale-[1.02]"
                />
                <span className="absolute bottom-3 left-1/2 -translate-x-1/2 rounded-full bg-black/75 text-white text-xs px-3 py-1 opacity-0 group-hover:opacity-100 transition">
                  Tap to open UPI apps
                </span>
              </button>
            </div>

            {/* NEW BUTTON */}
            <button
              onClick={() => {
                setDonationStatus("");
                setGreetingName("");
                setIsOneTimeOpen(true);
              }}
              className="mt-4 bg-blue-600 text-white px-6 py-2 rounded-lg font-semibold"
            >
              Donate via Card / UPI / Netbanking
            </button>

            <p className="text-sm text-gray-500 mt-4">
              Google Pay • PhonePe • Paytm • BHIM • SBI Pay • YONO SBI
            </p>
          </motion.div>

          {/* BANK DETAILS — EXACT SAME */}
          <motion.div whileHover={{ y: -6 }} transition={{ type: "spring", stiffness: 120 }}
            className="bg-white rounded-2xl shadow-lg border border-gray-200 p-8 md:p-10 relative">
            <div className="absolute top-0 left-0 w-full h-1 bg-blue-500 rounded-t-2xl" />
            <div className="flex items-center gap-3 mb-4 text-blue-600">
              <FaUniversity className="text-3xl" />
              <h2 className="text-2xl md:text-3xl font-bold text-gray-900">Bank Account Details</h2>
            </div>
            <p className="text-gray-600 mb-6">You may also donate through direct bank transfer.</p>
            <div className="space-y-4 text-gray-700 text-base md:text-lg">
              {[
                ["Account Name", "Tamil Andhathi Charitable Trust"],
                ["Account Number", "44414837736"],
                ["Bank", "State Bank of India"],
                ["IFSC Code", "SBIN0018246"],
                ["UPI ID", "tamilandhadhi@sbi"],
              ].map(([label, value]) => (
                <div key={label} className="flex justify-between border-b border-dashed pb-2">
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

        {/* ===== ONE-TIME DONATION HERO ===== */}
        <motion.div
          whileHover={{ y: -4 }}
          transition={{ type: "spring", stiffness: 120 }}
          className="mb-20 bg-gradient-to-r from-blue-600 via-indigo-600 to-slate-900 text-white rounded-3xl shadow-2xl overflow-hidden relative"
        >
          <div className="absolute inset-0 opacity-20 bg-[radial-gradient(circle_at_top,_white,_transparent_60%)]" />
          <div className="relative px-8 py-12 md:px-12 md:py-14 flex flex-col md:flex-row md:items-center md:justify-between gap-8">
            <div className="max-w-2xl">
              <p className="text-xs uppercase tracking-[0.3em] text-blue-200 font-semibold">
                One-Time Donation
              </p>
              <h3 className="text-3xl md:text-4xl font-extrabold mt-2">
                Give once. Create lasting change.
              </h3>
              <p className="text-blue-100/90 mt-4 text-lg leading-relaxed">
                Your one-time contribution supports immediate needs like education, welfare,
                and community development initiatives.
              </p>
            </div>
            <div className="flex flex-col items-start md:items-end gap-3">
              <div className="inline-flex items-center gap-2 bg-white/15 border border-white/20 rounded-full px-4 py-2 text-sm">
                Secure payments • Instant receipt
              </div>
              <button
                onClick={() => {
                  setDonationStatus("");
                  setGreetingName("");
                  setIsOneTimeOpen(true);
                }}
                className="bg-white text-slate-900 px-6 py-3 rounded-xl font-semibold shadow-lg hover:shadow-xl transition"
              >
                Donate Now
              </button>
            </div>
          </div>
        </motion.div>
          </>
        )}

      </div>

      {/* ================= MODALS ================= */}
      {/* ONE TIME */}
      {isOneTimeOpen && (
        <div className="fixed inset-0 bg-black/60 backdrop-blur-sm flex items-center justify-center z-50 px-4">
          <div className="bg-white rounded-3xl shadow-2xl w-full max-w-lg border border-slate-200/70 overflow-hidden">
            <div className="px-6 py-5 bg-gradient-to-r from-blue-50 via-white to-blue-50 border-b border-blue-100">
              <p className="text-xs uppercase tracking-[0.2em] text-blue-600 font-semibold">
                One-Time Donation
              </p>
              <h3 className="text-2xl font-extrabold text-slate-900 mt-1">
                Support Our Mission
              </h3>
              <p className="text-sm text-slate-500 mt-1">
                Every contribution creates real impact.
              </p>
              {amount && Number(amount) > 0 && (
                <div className="mt-3 inline-flex items-center gap-2 rounded-full bg-blue-600 text-white px-4 py-1.5 text-sm font-semibold shadow-md shadow-blue-200">
                  Donation Amount: ₹{amount}
                </div>
              )}
            </div>
            <div className="p-6">
              <div className="grid gap-3">
                <input
                  className="w-full rounded-xl border border-slate-200 bg-slate-50/70 px-4 py-3 text-sm text-slate-800 placeholder:text-slate-400 focus:border-blue-500 focus:ring-2 focus:ring-blue-200"
                  placeholder="Donor Name"
                  onChange={(e) => setName(e.target.value)}
                />
                <input
                  className="w-full rounded-xl border border-slate-200 bg-slate-50/70 px-4 py-3 text-sm text-slate-800 placeholder:text-slate-400 focus:border-blue-500 focus:ring-2 focus:ring-blue-200"
                  placeholder="Mobile Number"
                  onChange={(e) => setMobileNumber(e.target.value)}
                />
                <input
                  className="w-full rounded-xl border border-slate-200 bg-slate-50/70 px-4 py-3 text-sm text-slate-800 placeholder:text-slate-400 focus:border-blue-500 focus:ring-2 focus:ring-blue-200"
                  placeholder="Email (optional)"
                  onChange={(e) => setEmail(e.target.value)}
                />
                <input
                  type="number"
                  className="w-full rounded-xl border border-slate-200 bg-slate-50/70 px-4 py-3 text-sm text-slate-800 placeholder:text-slate-400 focus:border-blue-500 focus:ring-2 focus:ring-blue-200"
                  placeholder="Donation Amount (INR)"
                  onChange={(e) => setAmount(e.target.value)}
                />
              </div>
              {donationStatus && <p className="text-sm mt-3 text-blue-700">{donationStatus}</p>}
              {pendingDonationId && (
                <div className="mt-3 p-3 rounded-xl bg-amber-50 border border-amber-200">
                  <p className="text-xs text-amber-800 font-medium">
                    Paid via QR or UPI but page didn’t update?
                  </p>
                  <button
                    type="button"
                    onClick={checkPaymentStatus}
                    disabled={checkingStatus}
                    className="mt-2 px-3 py-1.5 rounded-lg bg-amber-600 text-white text-sm font-medium hover:bg-amber-700 disabled:opacity-60"
                  >
                    {checkingStatus ? "Checking…" : "Check payment status"}
                  </button>
                </div>
              )}
              <p className="text-xs text-slate-400 mt-4">
                Payments are processed securely via Razorpay.
              </p>
            </div>
            <div className="px-6 pb-6 flex items-center justify-between gap-3">
              <button
                onClick={() => {
                  setIsOneTimeOpen(false);
                  setDonationStatus("");
                  setPendingDonationId(null);
                }}
                className="px-4 py-2 rounded-xl border border-slate-200 text-slate-600 hover:bg-slate-50"
              >
                Close
              </button>
              <button
                onClick={donateOnce}
                className="px-5 py-2.5 rounded-xl bg-blue-600 text-white font-semibold shadow-lg shadow-blue-200 hover:bg-blue-700"
              >
                Donate Now
              </button>
            </div>
          </div>
        </div>
      )}

      {/* SUBSCRIBE */}
      {isSubscribeOpen && selectedPlan && (
        <div className="fixed inset-0 bg-black/60 backdrop-blur-sm flex items-center justify-center z-50 px-4">
          <div className="bg-white rounded-3xl shadow-2xl w-full max-w-lg border border-slate-200/70 overflow-hidden">
            <div className="px-6 py-5 bg-gradient-to-r from-orange-50 via-white to-amber-50 border-b border-orange-100">
              <p className="text-xs uppercase tracking-[0.2em] text-orange-600 font-semibold">
                Monthly Subscription
              </p>
              <h3 className="text-2xl font-extrabold text-slate-900 mt-1">
                Subscribe to {selectedPlan.name}
              </h3>
              <p className="text-sm text-slate-500 mt-1">
                Auto-debit monthly
              </p>
              <div className="mt-3 inline-flex items-center gap-2 rounded-full bg-orange-600 text-white px-4 py-1.5 text-sm font-semibold shadow-md shadow-orange-200">
                ₹{selectedPlan.amount} / month
              </div>
            </div>
            <div className="p-6">
              <div className="grid gap-3">
                <input
                  className="w-full rounded-xl border border-slate-200 bg-slate-50/70 px-4 py-3 text-sm text-slate-800 placeholder:text-slate-400 focus:border-orange-500 focus:ring-2 focus:ring-orange-200"
                  placeholder="Donor Name"
                  onChange={(e) => setSubName(e.target.value)}
                />
                <input
                  className="w-full rounded-xl border border-slate-200 bg-slate-50/70 px-4 py-3 text-sm text-slate-800 placeholder:text-slate-400 focus:border-orange-500 focus:ring-2 focus:ring-orange-200"
                  placeholder="Mobile Number"
                  onChange={(e) => setSubMobile(e.target.value)}
                />
                <input
                  className="w-full rounded-xl border border-slate-200 bg-slate-50/70 px-4 py-3 text-sm text-slate-800 placeholder:text-slate-400 focus:border-orange-500 focus:ring-2 focus:ring-orange-200"
                  placeholder="Email (optional)"
                  onChange={(e) => setSubEmail(e.target.value)}
                />
              </div>
              {subscriptionStatus && <p className="text-sm mt-3 text-orange-700">{subscriptionStatus}</p>}
              {pendingSubscriptionId && (
                <div className="mt-3 p-3 rounded-xl bg-amber-50 border border-amber-200">
                  <p className="text-xs text-amber-800 font-medium">
                    Paid via QR or UPI but page didn’t update?
                  </p>
                  <button
                    type="button"
                    onClick={checkSubscriptionPaymentStatus}
                    disabled={checkingSubStatus}
                    className="mt-2 px-3 py-1.5 rounded-lg bg-amber-600 text-white text-sm font-medium hover:bg-amber-700 disabled:opacity-60"
                  >
                    {checkingSubStatus ? "Checking…" : "Check payment status"}
                  </button>
                </div>
              )}
              <p className="text-xs text-slate-400 mt-4">
                Cancel anytime from your bank or UPI app.
              </p>
              <p className="text-xs text-amber-700 mt-2 bg-amber-50 border border-amber-200 rounded-lg px-3 py-2">
                If UPI autopay is declined by your bank, try paying with <strong>Card</strong> or use a different UPI app (e.g. GPay, PhonePe, BHIM).
              </p>
            </div>
            <div className="px-6 pb-6 flex items-center justify-between gap-3">
              <button
                onClick={() => {
                  setIsSubscribeOpen(false);
                  setSubscriptionStatus("");
                  setPendingSubscriptionId(null);
                }}
                className="px-4 py-2 rounded-xl border border-slate-200 text-slate-600 hover:bg-slate-50"
              >
                Close
              </button>
              <button
                onClick={() => subscribePlan(selectedPlan.id)}
                disabled={!canSubscribe || subscriptionLoading}
                className="px-5 py-2.5 rounded-xl bg-orange-600 text-white font-semibold shadow-lg shadow-orange-200 hover:bg-orange-700 disabled:opacity-50 disabled:cursor-not-allowed"
              >
                {subscriptionLoading ? "Subscribing…" : "Subscribe Now"}
              </button>
            </div>
          </div>
        </div>
      )}

      {/* 80G, Transparency, CTA — shown when monthly or one-time is selected */}
      {donateMode !== DONATE_MODES.CHOICE && (
        <div className="max-w-7xl mx-auto px-0">
      <motion.div whileHover={{ y: -4 }} transition={{ type: "spring", stiffness: 120 }}
    className="bg-white rounded-2xl shadow-lg border border-gray-200 p-8 md:p-12 mb-20 relative">
    <div className="absolute left-0 top-0 h-full w-2 bg-orange-500 rounded-l-2xl" />
    <div className="flex items-center gap-3 mb-8 text-orange-600">
      <FaFileInvoice className="text-3xl" />
      <h3 className="text-2xl md:text-3xl font-bold text-gray-900">
        80G Tax Exemption / 80G வரிவிலக்கு
      </h3>
    </div>
    <div className="grid md:grid-cols-2 gap-8 text-lg leading-relaxed">
      <div className="bg-orange-50 rounded-xl p-6 border border-orange-200">
        <p className="text-gray-700">
          80G வரிவிலக்கு தமிழ் அந்தாதி தொண்டு அறக்கட்டளைக்கு வழங்கப்படும்
          நன்கொடைகள் Income Tax Act – Section 80G கீழ்
          வரிவிலக்கு பெற தகுதியானவை.
        </p>
      </div>
      <div className="bg-blue-50 rounded-xl p-6 border border-blue-200">
        <p className="text-gray-700">
          Donations made to Tamil Andhathi Charitable Trust are eligible
          for tax exemption under Section 80G of the Income Tax Act.
        </p>
      </div>
    </div>
    <div className="mt-8 flex items-center justify-center flex-col md:flex-row gap-6">
      <div className="flex items-center gap-3 bg-orange-100 border border-orange-300 rounded-xl px-20 py-4">
        <span className="font-semibold text-gray-800">PAN</span>
        <span className="font-mono text-orange-700">AAFTT2960H</span>
      </div>
      <div className="flex items-center gap-3 bg-blue-100 border border-blue-300 rounded-xl px-4 py-4">
        <span className="font-semibold text-gray-800">80G Approval No</span>
        <span className="font-mono text-blue-700">AAFTT2960HF2025101</span>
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
      )}
    </div>
  );
}
