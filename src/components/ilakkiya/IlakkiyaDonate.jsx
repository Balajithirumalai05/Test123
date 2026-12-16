import { useEffect, useRef, useState } from "react";
import { motion } from "framer-motion";
import {
  FaQrcode,
  FaUniversity,
  FaShieldAlt,
  FaFileInvoice,
  FaHandHoldingHeart,
  FaBookOpen,
} from "react-icons/fa";
import { API_BASE } from "../../utils/api";

const DONATE_MODES = { CHOICE: null, MONTHLY: "monthly", ONE_TIME: "one_time" };

export default function IlakkiyaDonate() {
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
  
  // These should be updated by the user for the Ilakkiya bank account
  const bankName = "State Bank of India";
  const accName = "Tamil Andhathi Literary Org";
  const accNum = "XXXXXXXXXXX";
  const ifsc = "SBINXXXXXXX";
  const upiId = "tamilandhadhi.ilakkiya@sbi"; 
  const upiPayee = "Tamil Andhathi Literary Org";
  const upiLink = `upi://pay?pa=${encodeURIComponent(upiId)}&pn=${encodeURIComponent(upiPayee)}&cu=INR`;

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

  const toRazorpayContact = (mobile) => {
    const digits = (mobile || "").replace(/\D/g, "");
    if (digits.length >= 10) return digits.slice(-10);
    return digits || mobile || "";
  };

  useEffect(() => {
    fetch(`${API_BASE}/ilakkiya-plans`)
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

  // --- Confetti Logic ---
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
    const palette = ["#d4a843", "#f59e0b", "#92400e", "#78350f"];
    const rand = (a, b) => a + Math.random() * (b - a);
    const particles = [];
    const gravity = 0.08;
    const wind = 0.04;

    const burst = (x, y) => {
      for (let i = 0; i < 150; i++) {
        const angle = rand(-Math.PI, 0);
        const speed = rand(2.5, 6.5);
        const size = rand(5, 12);
        particles.push({
          x, y, vx: Math.cos(angle) * speed, vy: Math.sin(angle) * speed - 2,
          rot: rand(0, 6.28), vr: rand(-0.2, 0.2), size, alpha: 1, tilt: rand(-0.6, 0.6),
          color: palette[i % palette.length], shape: Math.random() < 0.2 ? "stream" : "rect"
        });
      }
    };
    burst(window.innerWidth * 0.5, window.innerHeight * 0.3);
    const tick = () => {
      if (!running) return;
      ctx.clearRect(0, 0, window.innerWidth, window.innerHeight);
      for (let i = particles.length - 1; i >= 0; i--) {
        const p = particles[i];
        p.vy += gravity; p.x += p.vx; p.y += p.vy; p.rot += p.vr; p.alpha -= 0.005;
        if (p.alpha <= 0) { particles.splice(i, 1); continue; }
        ctx.save(); ctx.translate(p.x, p.y); ctx.rotate(p.rot); ctx.globalAlpha = p.alpha;
        ctx.fillStyle = p.color;
        if (p.shape === "stream") { ctx.fillRect(-p.size, -p.size/4, p.size*2, p.size/2); }
        else { ctx.fillRect(-p.size/2, -p.size/2, p.size, p.size); }
        ctx.restore();
      }
      rafId = requestAnimationFrame(tick);
    };
    tick();
    setTimeout(() => { running = false; setShowConfetti(false); }, 4000);
    return () => { running = false; if (rafId) cancelAnimationFrame(rafId); window.removeEventListener("resize", resize); };
  }, [showConfetti]);

  /* ================= SUBSCRIBE (Ilakkiya) ================= */
  const subscribePlan = async (planId) => {
    setSubscriptionStatus("");
    const nameStr = (subName || "").trim();
    const mobileStr = (subMobile || "").trim();
    if (!nameStr || !mobileStr) return setSubscriptionStatus("பெயர் மற்றும் கைபேசி எண்ணை உள்ளிடவும்.");

    setSubscriptionLoading(true);
    const fullMobile = `${subCountryCode}${mobileStr}`.replace(/\s+/g, "");

    try {
      const res = await fetch(`${API_BASE}/ilakkiya/donation/subscribe`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ plan_id: planId, donor_name: nameStr, mobile_number: fullMobile, email: subEmail || undefined }),
      });
      const data = await res.json();
      if (!res.ok) return setSubscriptionStatus(data.message || "பிழை ஏற்பட்டது.");

      const options = {
        key: data.razorpay_key,
        subscription_id: data.subscription_id,
        name: "மாதாந்திர ஆதரவு (இலக்கியம்)",
        description: "தமிழ் இலக்கிய வளர்ச்சிக்கு உங்கள் பங்களிப்பு",
        handler: async (response) => {
          const verifyRes = await fetch(`${API_BASE}/ilakkiya/donation/verify-subscription`, {
            method: "POST",
            headers: { "Content-Type": "application/json" },
            body: JSON.stringify({
              razorpay_subscription_id: response.razorpay_subscription_id,
              razorpay_payment_id: response.razorpay_payment_id,
              razorpay_signature: response.razorpay_signature,
              plan_id: planId, donor_name: nameStr, mobile_number: fullMobile, email: subEmail || undefined
            }),
          });
          if (verifyRes.ok) {
            setPendingSubscriptionId(null);
            setSubscriptionStatus("வெற்றிகரமாக பதிவு செய்யப்பட்டது.");
            setGreetingName(nameStr);
            setIsSubscribeOpen(false);
            setShowConfetti(true);
          } else {
            setSubscriptionStatus("சரிபார்ப்பு தோல்வியுற்றது.");
          }
        },
        prefill: { name: nameStr, email: subEmail || undefined, contact: toRazorpayContact(fullMobile) },
        theme: { color: "#d4a843" },
      };
      new window.Razorpay(options).open();
      setPendingSubscriptionId(data.subscription_id);
    } catch (e) {
      setSubscriptionStatus("சேவையகம் அணுக முடியவில்லை.");
    } finally {
      setSubscriptionLoading(false);
    }
  };

  const checkSubscriptionPaymentStatus = async () => {
    if (!pendingSubscriptionId) return;
    setCheckingSubStatus(true);
    try {
      const res = await fetch(`${API_BASE}/ilakkiya/donation/check-subscription-status`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          razorpay_subscription_id: pendingSubscriptionId,
          plan_id: selectedPlan?.id,
          donor_name: subName,
          mobile_number: `${subCountryCode}${subMobile}`.replace(/\s+/g, ""),
        }),
      });
      const data = await res.json();
      if (data.success) {
        setPendingSubscriptionId(null);
        setSubscriptionStatus("வெற்றிகரமாக பதிவு செய்யப்பட்டது.");
        setGreetingName(subName);
        setIsSubscribeOpen(false);
        setShowConfetti(true);
      } else {
        alert("பணம் இன்னும் பெறப்படவில்லை.");
      }
    } catch {
      alert("பிழை ஏற்பட்டது.");
    } finally {
      setCheckingSubStatus(false);
    }
  };

  /* ================= ONE TIME (Ilakkiya) ================= */
  const donateOnce = async () => {
    setDonationStatus("");
    if (!name || !mobileNumber) return setDonationStatus("பெயர் மற்றும் கைபேசி எண்ணை உள்ளிடவும்.");
    if (!amount || Number(amount) < 1) return setDonationStatus("குறைந்தபட்ச நன்கொடை ₹1.");

    try {
      const res = await fetch(`${API_BASE}/ilakkiya/donation/create-order`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ amount, donor_name: name, mobile_number: mobileNumber, email, message }),
      });
      const data = await res.json();
      if (!res.ok) return setDonationStatus(data.message || "பிழை.");

      setPendingDonationId(data.donation_id);
      const options = {
        key: data.key,
        amount: amount * 100,
        currency: "INR",
        order_id: data.order_id,
        name: "இலக்கிய நன்கொடை",
        description: "Support Tamil Literature",
        handler: async (response) => {
          const verifyRes = await fetch(`${API_BASE}/ilakkiya/donation/verify`, {
            method: "POST",
            headers: { "Content-Type": "application/json" },
            body: JSON.stringify({
              donation_id: data.donation_id,
              razorpay_order_id: response.razorpay_order_id,
              razorpay_payment_id: response.razorpay_payment_id,
              razorpay_signature: response.razorpay_signature,
            }),
          });
          if (verifyRes.ok) {
            setPendingDonationId(null);
            setDonationStatus("நன்றி. உங்கள் பங்களிப்பு பெறப்பட்டது.");
            setGreetingName(name);
            setIsOneTimeOpen(false);
            setShowConfetti(true);
          } else {
            setDonationStatus("சரிபார்ப்பு தோல்வியுற்றது.");
          }
        },
        prefill: { name, email, contact: toRazorpayContact(mobileNumber) },
        theme: { color: "#d4a843" },
      };
      new window.Razorpay(options).open();
    } catch (e) {
      setDonationStatus("பிழை ஏற்பட்டது.");
    }
  };

  const checkPaymentStatus = async () => {
    if (!pendingDonationId) return;
    setCheckingStatus(true);
    try {
      const res = await fetch(`${API_BASE}/ilakkiya/donation/check-payment-status`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ donation_id: pendingDonationId }),
      });
      const data = await res.json();
      if (data.success) {
        setPendingDonationId(null);
        setDonationStatus("நன்றி. உங்கள் பங்களிப்பு பெறப்பட்டது.");
        setGreetingName(name);
        setIsOneTimeOpen(false);
        setShowConfetti(true);
      } else {
        alert("பணம் இன்னும் பெறப்படவில்லை.");
      }
    } catch {
      alert("பிழை ஏற்பட்டது.");
    } finally {
      setCheckingStatus(false);
    }
  };

  return (
    <div className="relative min-h-screen bg-[#fdfaf5] pt-28 pb-20 px-4 md:px-8 lg:px-16">
      {showConfetti && (
        <div className="fixed inset-0 z-[100] pointer-events-none">
          <canvas ref={confettiCanvasRef} className="absolute inset-0 w-full h-full" />
          <div className="absolute inset-0 flex items-center justify-center">
            <motion.div initial={{ scale: 0.8 }} animate={{ scale: 1 }} className="bg-white/90 p-10 rounded-3xl shadow-2xl text-center border border-amber-200">
               <p className="text-amber-600 font-bold uppercase tracking-widest text-xs mb-2">தங்களின் அன்பிற்கு நன்றி</p>
               <h2 className="text-3xl font-black text-slate-800 mb-2">மிக்க நன்றி{greetingName ? `, ${greetingName}` : ""}!</h2>
               <p className="text-slate-500 text-sm">உங்கள் பங்களிப்பு தமிழ் இலக்கிய வரலாற்றில் ஒரு முக்கிய அடி.</p>
            </motion.div>
          </div>
        </div>
      )}

      <div className="max-w-7xl mx-auto">
        <header className="mb-16 text-center">
          <div className="flex justify-center mb-4"><div className="w-20 h-1 bg-amber-500 rounded-full" /></div>
          <h1 className="text-4xl md:text-6xl font-black text-slate-900 mb-6">இலக்கியப் பணிக்கு ஒரு கை கொடுப்போம்</h1>
          <p className="text-slate-600 text-lg max-w-3xl mx-auto leading-relaxed">
            பழைய சுவடிகளைப் பாதுகாக்கவும், புதிய தமிழ் நூல்களை வெளியிடவும், 
            ஆற்றல் மிக்க கவிஞர்களுக்கு மேடை அமைத்துத் தரவும் உங்கள் உதவி தேவை. 
            இது ஒரு மொழியின் எதிர்காலத்திற்கான முதலீடு.
          </p>
        </header>

        {/* CHOICE MODE */}
        {donateMode === DONATE_MODES.CHOICE && (
          <div className="mb-20">
            <p className="text-center text-slate-500 font-bold mb-8 uppercase tracking-widest text-xs">ஆதரவு முறையைத் தேர்ந்தெடுக்கவும்</p>
            <div className="grid md:grid-cols-2 gap-8 max-w-3xl mx-auto">
              <motion.button whileHover={{ y: -5 }} onClick={() => setDonateMode(DONATE_MODES.MONTHLY)} className="bg-white p-10 rounded-3xl shadow-xl border-2 border-amber-50 hover:border-amber-500 transition-all text-center">
                 <div className="w-16 h-16 bg-amber-100 rounded-full mx-auto mb-6 flex items-center justify-center text-amber-600 text-2xl font-bold">₹</div>
                 <h3 className="text-xl font-black text-slate-800">மாதாந்திர ஆதரவு</h3>
                 <p className="text-slate-500 text-sm mt-3">ஒவ்வொரு மாதமும் ஒரு சிறு தொகையை வழங்கி தமிழ் வளர்க்கலாம்.</p>
                 <span className="inline-block mt-6 text-amber-600 font-bold">தொடரவும் →</span>
              </motion.button>
              <motion.button whileHover={{ y: -5 }} onClick={() => setDonateMode(DONATE_MODES.ONE_TIME)} className="bg-white p-10 rounded-3xl shadow-xl border-2 border-amber-50 hover:border-amber-500 transition-all text-center">
                 <div className="w-16 h-16 bg-amber-100 rounded-full mx-auto mb-6 flex items-center justify-center text-amber-600 text-2xl"><FaHandHoldingHeart /></div>
                 <h3 className="text-xl font-black text-slate-800">நேரடி நன்கொடை</h3>
                 <p className="text-slate-500 text-sm mt-3">நேரடி வங்கிப் பரிமாற்றம் அல்லது உடனடி நன்கொடை வழங்கலாம்.</p>
                 <span className="inline-block mt-6 text-amber-600 font-bold">தொடரவும் →</span>
              </motion.button>
            </div>
          </div>
        )}

        {/* MONTHLY PLANS */}
        {donateMode === DONATE_MODES.MONTHLY && (
          <div className="mb-24">
            <button onClick={() => setDonateMode(DONATE_MODES.CHOICE)} className="text-xs text-slate-400 hover:text-amber-600 mb-8 font-bold uppercase tracking-wider">← மாற்றிக்கொள்ளலாம்</button>
            <div className="text-center mb-12">
               <h2 className="text-3xl font-black text-slate-900 mb-2">மாதாந்திர ஆதரவுத் திட்டங்கள்</h2>
               <p className="text-slate-500">உங்கள் வசதிக்கேற்ப ஒரு திட்டத்தை தேர்வு செய்யவும்.</p>
            </div>
            {loadingPlans ? <div className="text-center py-20">ஏற்றப்படுகிறது...</div> : (
              <div className="grid md:grid-cols-3 gap-8">
                {pagedPlans.map(plan => (
                  <motion.div key={plan.id} whileHover={{ y: -5 }} className={`bg-white p-8 rounded-3xl shadow-lg border-2 ${plan.id === mostPopularPlanId ? 'border-amber-500' : 'border-transparent'} relative text-center overflow-hidden`}>
                    <div className="text-amber-600 font-black text-3xl mb-4">₹{plan.amount} <span className="text-xs text-slate-400 font-normal">/ மாதம்</span></div>
                    <h3 className="text-lg font-black text-slate-800 mb-4">{plan.name}</h3>
                    <p className="text-xs text-slate-500 mb-8 leading-relaxed">{plan.description || "தமிழ் இலக்கிய பணிகளைத் தொய்வின்றி செய்ய ஒரு சிறு ஊக்கம்."}</p>
                    <button onClick={() => { setSelectedPlan(plan); setIsSubscribeOpen(true); }} className="w-full py-4 rounded-xl bg-slate-900 text-white font-bold text-sm shadow-lg hover:bg-slate-800 transition">தொடரவும்</button>
                    <div className="absolute -bottom-10 -right-10 w-24 h-24 bg-amber-50 rounded-full opacity-50" />
                  </motion.div>
                ))}
              </div>
            )}
          </div>
        )}

        {/* ONE TIME SECTION */}
        {donateMode === DONATE_MODES.ONE_TIME && (
          <div className="mb-20">
            <button onClick={() => setDonateMode(DONATE_MODES.CHOICE)} className="text-xs text-slate-400 hover:text-amber-600 mb-8 font-bold uppercase tracking-wider">← மாற்றிக்கொள்ளலாம்</button>
            <div className="grid lg:grid-cols-2 gap-10">
               {/* QR */}
               <motion.div whileHover={{ y: -5 }} className="bg-white p-10 rounded-3xl shadow-xl border border-amber-100 text-center">
                  <div className="text-3xl text-amber-600 mb-4 flex justify-center"><FaQrcode /></div>
                  <h3 className="text-2xl font-black text-slate-900 mb-4">உடனடி UPI நன்கொடை</h3>
                  <p className="text-slate-500 text-sm mb-8">ஏதேனும் ஒரு UPI ஆப் மூலம் இந்த QR-ஐ ஸ்கேன் செய்து உதவுங்கள்.</p>
                  <div className="flex justify-center mb-8 bg-white p-4 rounded-3xl border border-slate-50">
                     <img src="/assets/images/sbi.png" alt="QR" className="w-64 h-64 object-contain" />
                  </div>
                  <button onClick={() => setIsOneTimeOpen(true)} className="w-full py-4 rounded-xl bg-amber-600 text-white font-bold shadow-lg hover:bg-amber-700 transition">Online Payment (Card/Netbanking)</button>
               </motion.div>
               {/* BANK */}
               <motion.div whileHover={{ y: -5 }} className="bg-slate-900 p-10 rounded-3xl shadow-2xl text-white">
                  <div className="flex items-center gap-4 mb-8">
                     <FaUniversity className="text-3xl text-amber-400" />
                     <h3 className="text-2xl font-black">வங்கி விபரங்கள்</h3>
                  </div>
                  <div className="space-y-4">
                     {[["பெயர்", accName], ["வங்கி", bankName], ["கணக்கு எண்", accNum], ["IFSC", ifsc], ["UPI ID", upiId]].map(([l, v]) => (
                       <div key={l} className="flex justify-between border-b border-white/10 pb-2">
                         <span className="text-xs text-amber-200/50 font-bold uppercase tracking-widest">{l}</span>
                         <span className="font-bold text-sm tracking-wide">{v}</span>
                       </div>
                     ))}
                  </div>
                  <p className="mt-8 text-xs text-amber-100/40 italic leading-relaxed">நேரடி வங்கி பரிமாற்றம் செய்த பிறகு உங்கள் ரசீதை எங்களுக்கு பகிரவும்.</p>
               </motion.div>
            </div>
          </div>
        )}

        {/* TAX & TRANSPARENCY */}
        <div className="grid md:grid-cols-2 gap-8 mb-20">
           <div className="bg-white p-10 rounded-3xl border border-slate-100 shadow-sm relative overflow-hidden">
              <div className="absolute left-0 top-0 h-full w-2 bg-amber-500" />
              <FaFileInvoice className="text-3xl text-amber-600 mb-4" />
              <h3 className="text-xl font-black mb-4">வரிவிலக்கு (Tax Exemption)</h3>
              <p className="text-slate-500 text-sm leading-relaxed">தமிழ் அந்தாதி அமைப்பிற்கு வழங்கப்படும் நன்கொடைகள் வருமான வரிச் சட்டம் பிரிவு 80G கீழ் வரிவிலக்கு பெறத் தகுதியானவை.</p>
           </div>
           <div className="bg-white p-10 rounded-3xl border border-slate-100 shadow-sm">
              <FaShieldAlt className="text-3xl text-green-600 mb-4" />
              <h3 className="text-xl font-black mb-4">வெளிப்படைத்தன்மை</h3>
              <p className="text-slate-500 text-sm leading-relaxed">நிதி நிலவரங்கள் முறையாகப் பராமரிக்கப்பட்டு, தமிழ் கலை மற்றும் இலக்கியப் பெருகிற்கு மட்டுமே பயன்படுத்தப்படும்.</p>
           </div>
        </div>

        <div className="text-center">
           <div className="inline-flex items-center gap-3 bg-amber-600 text-white px-8 py-4 rounded-full font-bold shadow-xl shadow-amber-200">
             <FaHandHoldingHeart /> தங்களின் மேலான ஆதரவிற்கு நன்றி
           </div>
        </div>
      </div>

      {/* MODALS */}
      {/* ONE TIME MODAL */}
      {isOneTimeOpen && (
        <div className="fixed inset-0 bg-black/60 backdrop-blur-sm z-[100] flex items-center justify-center p-4">
          <motion.div initial={{ scale: 0.9 }} animate={{ scale: 1 }} className="bg-white p-8 rounded-3xl w-full max-w-md shadow-2xl relative">
            <button onClick={() => setIsOneTimeOpen(false)} className="absolute top-4 right-4 text-slate-300 hover:text-slate-500">✕</button>
            <h3 className="text-2xl font-black text-slate-800 mb-6 font-primary">பங்களிப்பு</h3>
            <div className="space-y-4">
               <input placeholder="பெயர்" className="w-full p-4 rounded-2xl border border-slate-100 bg-slate-50" value={name} onChange={e => setName(e.target.value)} />
               <input placeholder="கைபேசி" className="w-full p-4 rounded-2xl border border-slate-100 bg-slate-50" value={mobileNumber} onChange={e => setMobileNumber(e.target.value)} />
               <input placeholder="தொகை (₹)" className="w-full p-4 rounded-2xl border-2 border-amber-500 bg-amber-50 font-black text-lg" type="number" value={amount} onChange={e => setAmount(e.target.value)} />
            </div>
            {donationStatus && <p className="text-xs text-amber-700 mt-4 font-bold">{donationStatus}</p>}
            {pendingDonationId && (
              <div className="mt-4 p-4 bg-slate-50 rounded-2xl">
                 <p className="text-[10px] uppercase font-black text-slate-400 mb-2">துண்டிப்பு ஏற்பட்டதா?</p>
                 <button onClick={checkPaymentStatus} className="w-full py-2 bg-amber-100 text-amber-800 rounded-xl text-xs font-bold">{checkingStatus ? "சரிபார்க்கப்படுகிறது..." : "பண நிலையைச் சரிபார்"}</button>
              </div>
            )}
            <button onClick={donateOnce} className="w-full mt-6 py-4 rounded-2xl bg-amber-600 text-white font-bold shadow-xl">நன்கொடை செலுத்துக</button>
          </motion.div>
        </div>
      )}

      {/* SUBSCRIBE MODAL */}
      {isSubscribeOpen && selectedPlan && (
        <div className="fixed inset-0 bg-black/60 backdrop-blur-sm z-[100] flex items-center justify-center p-4">
          <motion.div initial={{ scale: 0.9 }} animate={{ scale: 1 }} className="bg-white p-8 rounded-3xl w-full max-w-md shadow-2xl relative">
            <button onClick={() => setIsSubscribeOpen(false)} className="absolute top-4 right-4 text-slate-300 hover:text-slate-500">✕</button>
            <h3 className="text-2xl font-black text-slate-800 mb-1 font-primary">திட்டப் பதிவு</h3>
            <p className="text-amber-600 font-bold mb-6 text-sm">₹{selectedPlan.amount} / மாதம் ({selectedPlan.name})</p>
            <div className="space-y-4">
               <input placeholder="பெயர்" className="w-full p-4 rounded-2xl border border-slate-100 bg-slate-50" value={subName} onChange={e => setSubName(e.target.value)} />
               <input placeholder="கைபேசி" className="w-full p-4 rounded-2xl border border-slate-100 bg-slate-50" value={subMobile} onChange={e => setSubMobile(e.target.value)} />
            </div>
            {subscriptionStatus && <p className="text-xs text-amber-700 mt-4 font-bold">{subscriptionStatus}</p>}
            {pendingSubscriptionId && (
              <div className="mt-4 p-4 bg-slate-50 rounded-2xl">
                 <button onClick={checkSubscriptionPaymentStatus} className="w-full py-2 bg-amber-100 text-amber-800 rounded-xl text-xs font-bold">{checkingSubStatus ? "சரிபார்க்கப்படுகிறது..." : "பதிவு நிலையைச் சரிபார்"}</button>
              </div>
            )}
            <button onClick={() => subscribePlan(selectedPlan.id)} className="w-full mt-6 py-4 rounded-2xl bg-slate-900 text-white font-bold shadow-xl" disabled={subscriptionLoading}>{subscriptionLoading ? "பதிவு செய்யப்படுகிறது..." : "மாதாந்திர சந்தா"}</button>
          </motion.div>
        </div>
      )}
    </div>
  );
}
