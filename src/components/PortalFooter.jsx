import { usePortal, PORTALS } from "../context/PortalContext";
import {
  FaFacebookF, FaTwitter, FaInstagram, FaLinkedinIn,
  FaYoutube, FaPhoneAlt, FaEnvelope, FaMapMarkerAlt,
} from "react-icons/fa";

/* ── Shared social links ── */
const SOCIALS = [
  { icon: FaYoutube,    url: "https://youtube.com/channel/UC002u4FrT9edoUmnSZyNNLQ?si=eRqZh8yPdF9_BaQo" },
  { icon: FaInstagram,  url: "https://www.instagram.com/tamilandhadhi_official__/" },
  { icon: FaTwitter,    url: "https://x.com/TamilAndhadhi" },
  { icon: FaLinkedinIn, url: "https://www.linkedin.com/in/siva-isravel-2ab096394/" },
  { icon: FaFacebookF,  url: "https://www.facebook.com/profile.php?id=61580670393187" },
];

const CONTACT = {
  phone: "+91 99434 96744",
  email: "tamilandhadhingo@gmail.com",
  address: "குமார் நகர், அவிநாசி சாலை, திருப்பூர்.",
};

function SocialRow({ accent }) {
  return (
    <div className="flex gap-3 flex-wrap">
      {SOCIALS.map(({ icon: Icon, url }, i) => (
        <a
          key={i}
          href={url}
          target="_blank"
          rel="noopener noreferrer"
          className="w-9 h-9 rounded-full flex items-center justify-center text-white transition-all hover:scale-110 hover:opacity-90"
          style={{ background: accent }}
        >
          <Icon className="text-sm" />
        </a>
      ))}
    </div>
  );
}

function ContactBlock({ iconColor }) {
  return (
    <ul className="space-y-3 text-white/70 text-sm">
      <li className="flex items-start gap-3">
        <FaMapMarkerAlt className="mt-0.5 flex-shrink-0" style={{ color: iconColor }} />
        <span>{CONTACT.address}</span>
      </li>
      <li className="flex items-center gap-3">
        <FaPhoneAlt className="flex-shrink-0" style={{ color: iconColor }} />
        <a href={`tel:${CONTACT.phone.replace(/\s/g, "")}`} className="hover:text-white transition-colors">
          {CONTACT.phone}
        </a>
      </li>
      <li className="flex items-center gap-3">
        <FaEnvelope className="flex-shrink-0" style={{ color: iconColor }} />
        <a href={`mailto:${CONTACT.email}`} className="hover:text-white transition-colors break-all">
          {CONTACT.email}
        </a>
      </li>
    </ul>
  );
}

function BottomBar({ name, textColor }) {
  return (
    <div className="border-t border-white/10 mt-10 pt-8 text-center text-white/40 text-xs">
      <p>© {new Date().getFullYear()} {name} · அனைத்து உரிமைகளும் பாதுகாக்கப்பட்டவை</p>
      <p className="mt-1.5">
        Designed by{" "}
        <a href="https://imperadigitalsolution.com" target="_blank" rel="noopener noreferrer"
          className="font-semibold hover:underline" style={{ color: textColor }}>
          Impera Digital Solution
        </a>
      </p>
    </div>
  );
}

/* ══════════════════════════════════════════
   1. இலக்கிய அமைப்பு Footer  (amber/brown)
══════════════════════════════════════════ */
function IlakkiyaFooter() {
  const accent = "#92400e";
  const links = ["முகப்பு", "எங்களைப் பற்றி", "திட்டங்கள்", "வெளியீடுகள்", "விருதுகள்", "தொடர்புக்கு"];
  return (
    <footer className="bg-[#1c0a00] text-white pt-16 pb-8 px-4 md:px-10">
      <div className="max-w-6xl mx-auto grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-10">
        {/* Brand */}
        <div>
          <div className="flex items-center gap-2 mb-4">
            <span className="text-2xl">📖</span>
            <div>
              <p className="font-black text-base leading-tight">தமிழ் அந்தாதி</p>
              <p className="font-bold text-xs" style={{ color: "#f59e0b" }}>இலக்கிய அமைப்பு</p>
            </div>
          </div>
          <p className="text-white/60 text-sm leading-relaxed mb-5">
            தமிழ் இலக்கியம், கலை, மற்றும் பண்பாட்டை வளர்க்கும் ஒரு மக்கள் சார்ந்த இலக்கிய மேடை.
          </p>
          <SocialRow accent={accent} />
        </div>

        {/* Quick Links */}
        <div>
          <h4 className="font-black text-sm uppercase tracking-widest mb-5 pb-2 border-b border-amber-900/50">
            விரைவு இணைப்புகள்
          </h4>
          <ul className="space-y-2.5">
            {links.map((l) => (
              <li key={l}>
                <span className="text-white/60 hover:text-amber-400 text-sm cursor-pointer transition-colors flex items-center gap-2">
                  <span style={{ color: "#f59e0b" }}>›</span> {l}
                </span>
              </li>
            ))}
          </ul>
        </div>

        {/* Activities */}
        <div>
          <h4 className="font-black text-sm uppercase tracking-widest mb-5 pb-2 border-b border-amber-900/50">
            செயல்பாடுகள்
          </h4>
          <ul className="space-y-2.5">
            {["கவிதைப் போட்டிகள்", "இலக்கிய விருதுகள்", "கட்டுரை போட்டி", "வெளியீட்டு விழா", "படைப்பாளர் சந்திப்பு"].map((a) => (
              <li key={a} className="text-white/60 text-sm flex items-center gap-2">
                <span style={{ color: "#f59e0b" }}>✦</span> {a}
              </li>
            ))}
          </ul>
        </div>

        {/* Contact */}
        <div>
          <h4 className="font-black text-sm uppercase tracking-widest mb-5 pb-2 border-b border-amber-900/50">
            தொடர்பு
          </h4>
          <ContactBlock iconColor="#f59e0b" />
        </div>
      </div>
      <div className="max-w-6xl mx-auto">
        <BottomBar name="தமிழ் அந்தாதி இலக்கிய அமைப்பு" textColor="#f59e0b" />
      </div>
    </footer>
  );
}

/* ══════════════════════════════════════════
   2. மக்கள் இயக்கம் Footer (amber/orange)
══════════════════════════════════════════ */
function MakkalFooter() {
  const accent = "#d97706";
  const links = ["முகப்பு", "எங்களைப் பற்றி", "செயல்பாடுகள்", "உறுப்பினராக இணைக", "சாதனையாளர்கள்"];
  return (
    <footer className="bg-[#1a0f00] text-white pt-16 pb-8 px-4 md:px-10">
      <div className="max-w-6xl mx-auto grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-10">
        {/* Brand */}
        <div>
          <div className="flex items-center gap-2 mb-4">
            <span className="text-2xl">🤝</span>
            <div>
              <p className="font-black text-base leading-tight">தமிழ் அந்தாதி</p>
              <p className="font-bold text-xs" style={{ color: "#fbbf24" }}>மக்கள் இயக்கம்</p>
            </div>
          </div>
          <p className="text-white/60 text-sm leading-relaxed mb-5">
            மக்களையும் அரசையும் இணைக்கும் பாலம். அர்த்தமுள்ள மாற்றத்திற்காக நல்ல உள்ளங்கள் ஒன்று சேரும் மக்கள் இயக்கம்.
          </p>
          <SocialRow accent={accent} />
        </div>

        {/* Quick Links */}
        <div>
          <h4 className="font-black text-sm uppercase tracking-widest mb-5 pb-2 border-b border-amber-900/40">
            விரைவு இணைப்புகள்
          </h4>
          <ul className="space-y-2.5">
            {links.map((l) => (
              <li key={l}>
                <span className="text-white/60 hover:text-amber-400 text-sm cursor-pointer transition-colors flex items-center gap-2">
                  <span style={{ color: "#fbbf24" }}>›</span> {l}
                </span>
              </li>
            ))}
          </ul>
        </div>

        {/* Our Goals */}
        <div>
          <h4 className="font-black text-sm uppercase tracking-widest mb-5 pb-2 border-b border-amber-900/40">
            எங்கள் நோக்கங்கள்
          </h4>
          <ul className="space-y-2.5">
            {["சமூக நீதி", "கல்வி உரிமை", "மனித நேயம்", "சமூக விழிப்புணர்வு", "மக்கள் நலன்"].map((g) => (
              <li key={g} className="text-white/60 text-sm flex items-center gap-2">
                <span style={{ color: "#fbbf24" }}>✦</span> {g}
              </li>
            ))}
          </ul>
        </div>

        {/* Contact */}
        <div>
          <h4 className="font-black text-sm uppercase tracking-widest mb-5 pb-2 border-b border-amber-900/40">
            தொடர்பு
          </h4>
          <ContactBlock iconColor="#fbbf24" />
        </div>
      </div>
      <div className="max-w-6xl mx-auto">
        <BottomBar name="தமிழ் அந்தாதி மக்கள் இயக்கம்" textColor="#fbbf24" />
      </div>
    </footer>
  );
}

/* ══════════════════════════════════════════
   3. மாத இதழ் Footer (red/dark)
══════════════════════════════════════════ */
function MaadhaFooter() {
  const accent = "#c62828";
  const links = ["முகப்பு", "இதழ்கள்", "சமீபத்திய இதழ்", "சந்தா", "தொடர்புக்கு"];
  return (
    <footer className="bg-[#1a0000] text-white pt-16 pb-8 px-4 md:px-10">
      <div className="max-w-6xl mx-auto grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-10">
        {/* Brand */}
        <div>
          <div className="flex items-center gap-2 mb-4">
            <span className="text-2xl">📰</span>
            <div>
              <p className="font-black text-base leading-tight">தமிழ் அந்தாதி</p>
              <p className="font-bold text-xs" style={{ color: "#f87171" }}>மாத இதழ்</p>
            </div>
          </div>
          <p className="text-white/60 text-sm leading-relaxed mb-5">
            தமிழ் அந்தாதி மக்கள் இயக்கத்தின் மாதாந்திர செய்திமடல். ஒவ்வொரு மாதமும் புதிய கட்டுரைகள் மற்றும் செய்திகளுடன்.
          </p>
          <SocialRow accent={accent} />
        </div>

        {/* Quick Links */}
        <div>
          <h4 className="font-black text-sm uppercase tracking-widest mb-5 pb-2 border-b border-red-900/40">
            விரைவு இணைப்புகள்
          </h4>
          <ul className="space-y-2.5">
            {links.map((l) => (
              <li key={l}>
                <span className="text-white/60 hover:text-red-400 text-sm cursor-pointer transition-colors flex items-center gap-2">
                  <span style={{ color: "#f87171" }}>›</span> {l}
                </span>
              </li>
            ))}
          </ul>
        </div>

        {/* What we publish */}
        <div>
          <h4 className="font-black text-sm uppercase tracking-widest mb-5 pb-2 border-b border-red-900/40">
            வெளியீட்டு உள்ளடக்கம்
          </h4>
          <ul className="space-y-2.5">
            {["மாத செய்திகள்", "சிறப்புக் கட்டுரைகள்", "கலை மற்றும் இலக்கியம்", "இயக்க அறிவிப்புகள்", "சமூக விஷயங்கள்"].map((a) => (
              <li key={a} className="text-white/60 text-sm flex items-center gap-2">
                <span style={{ color: "#f87171" }}>✦</span> {a}
              </li>
            ))}
          </ul>
        </div>

        {/* Contact */}
        <div>
          <h4 className="font-black text-sm uppercase tracking-widest mb-5 pb-2 border-b border-red-900/40">
            தொடர்பு
          </h4>
          <ContactBlock iconColor="#f87171" />
        </div>
      </div>
      <div className="max-w-6xl mx-auto">
        <BottomBar name="தமிழ் அந்தாதி மாத இதழ்" textColor="#f87171" />
      </div>
    </footer>
  );
}

/* ══════════════════════════════════════════
   4. கலை கலாச்சாரம் Footer (purple)
══════════════════════════════════════════ */
function KalaiFooter() {
  const accent = "#581c87";
  const links = ["முகப்பு", "எங்களைப் பற்றி", "செயல்பாடுகள்", "கலைஞர் பதிவு", "நிகழ்வுகள்", "கலை வகைகள்"];
  return (
    <footer className="bg-[#0f0020] text-white pt-16 pb-8 px-4 md:px-10">
      <div className="max-w-6xl mx-auto grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-10">
        {/* Brand */}
        <div>
          <div className="flex items-center gap-2 mb-4">
            <span className="text-2xl">🎨</span>
            <div>
              <p className="font-black text-base leading-tight">தமிழ் அந்தாதி</p>
              <p className="font-bold text-xs" style={{ color: "#c4b5fd" }}>கலை கலாச்சார அமைப்பு™</p>
            </div>
          </div>
          <p className="text-white/60 text-sm leading-relaxed mb-5">
            கலை நமது பெருமை · கல்வி நமது வலிமை · தமிழ் நமது அடையாளம்.
            தமிழரின் கலை மற்றும் பண்பாட்டு மரபுகளை பாதுகாக்கும் மேடை.
          </p>
          <SocialRow accent={accent} />
        </div>

        {/* Quick Links */}
        <div>
          <h4 className="font-black text-sm uppercase tracking-widest mb-5 pb-2 border-b border-purple-900/40">
            விரைவு இணைப்புகள்
          </h4>
          <ul className="space-y-2.5">
            {links.map((l) => (
              <li key={l}>
                <span className="text-white/60 hover:text-violet-400 text-sm cursor-pointer transition-colors flex items-center gap-2">
                  <span style={{ color: "#c4b5fd" }}>›</span> {l}
                </span>
              </li>
            ))}
          </ul>
        </div>

        {/* Art Forms */}
        <div>
          <h4 className="font-black text-sm uppercase tracking-widest mb-5 pb-2 border-b border-purple-900/40">
            கலை வடிவங்கள்
          </h4>
          <ul className="space-y-2.5">
            {["இசை", "நடனம்", "நாடகம்", "ஓவியம்", "நாட்டுப்புற கலை", "சிற்பம்"].map((a) => (
              <li key={a} className="text-white/60 text-sm flex items-center gap-2">
                <span style={{ color: "#c4b5fd" }}>✦</span> {a}
              </li>
            ))}
          </ul>
        </div>

        {/* Contact */}
        <div>
          <h4 className="font-black text-sm uppercase tracking-widest mb-5 pb-2 border-b border-purple-900/40">
            தொடர்பு
          </h4>
          <ContactBlock iconColor="#c4b5fd" />
        </div>
      </div>
      <div className="max-w-6xl mx-auto">
        <BottomBar name="தமிழ் அந்தாதி கலை கலாச்சார அமைப்பு™" textColor="#c4b5fd" />
      </div>
    </footer>
  );
}

/* ══════════════════════════════════════════
   5. பதிப்பகம் Footer (green)
══════════════════════════════════════════ */
function PadhipagamFooter() {
  const accent = "#166534";
  const links = ["முகப்பு", "நூல்கள்", "எங்களைப் பற்றி", "தொடர்புக்கு"];
  return (
    <footer className="bg-[#021a0a] text-white pt-16 pb-8 px-4 md:px-10">
      <div className="max-w-6xl mx-auto grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-10">
        {/* Brand */}
        <div>
          <div className="flex items-center gap-2 mb-4">
            <span className="text-2xl">📚</span>
            <div>
              <p className="font-black text-base leading-tight">தமிழ் அந்தாதி</p>
              <p className="font-bold text-xs" style={{ color: "#86efac" }}>பதிப்பகம்</p>
            </div>
          </div>
          <p className="text-white/60 text-sm leading-relaxed mb-5">
            தமிழ் மொழியை வளர்க்கும் நூல்களை வெளியிடும் தமிழ் அந்தாதி பதிப்பகம். தமிழ் இலக்கியத்தை வீடுகளில் கொண்டு சேர்க்கும் முயற்சி.
          </p>
          <SocialRow accent={accent} />
        </div>

        {/* Quick Links */}
        <div>
          <h4 className="font-black text-sm uppercase tracking-widest mb-5 pb-2 border-b border-green-900/40">
            விரைவு இணைப்புகள்
          </h4>
          <ul className="space-y-2.5">
            {links.map((l) => (
              <li key={l}>
                <span className="text-white/60 hover:text-green-400 text-sm cursor-pointer transition-colors flex items-center gap-2">
                  <span style={{ color: "#86efac" }}>›</span> {l}
                </span>
              </li>
            ))}
          </ul>
        </div>

        {/* Categories */}
        <div>
          <h4 className="font-black text-sm uppercase tracking-widest mb-5 pb-2 border-b border-green-900/40">
            நூல் வகைகள்
          </h4>
          <ul className="space-y-2.5">
            {["கவிதை தொகுப்புகள்", "சிறுகதைகள்", "கட்டுரைகள்", "வரலாற்று நூல்கள்", "குழந்தை இலக்கியம்"].map((c) => (
              <li key={c} className="text-white/60 text-sm flex items-center gap-2">
                <span style={{ color: "#86efac" }}>✦</span> {c}
              </li>
            ))}
          </ul>
        </div>

        {/* Contact */}
        <div>
          <h4 className="font-black text-sm uppercase tracking-widest mb-5 pb-2 border-b border-green-900/40">
            தொடர்பு
          </h4>
          <ContactBlock iconColor="#86efac" />
        </div>
      </div>
      <div className="max-w-6xl mx-auto">
        <BottomBar name="தமிழ் அந்தாதி பதிப்பகம்" textColor="#86efac" />
      </div>
    </footer>
  );
}

/* ══════════════════════════════════════════
   EXPORT: Smart portal footer switcher
══════════════════════════════════════════ */
export default function PortalFooter() {
  const { selectedPortal } = usePortal();

  switch (selectedPortal) {
    case PORTALS.ILAKKIYA:        return <IlakkiyaFooter />;
    case PORTALS.MAKKAL_IYAKKAM:  return <MakkalFooter />;
    case PORTALS.MAADHA_ITHAL:    return <MaadhaFooter />;
    case PORTALS.KALAI_KALACHARAM: return <KalaiFooter />;
    case PORTALS.PADHIPAGAM:      return <PadhipagamFooter />;
    default:                       return null;
  }
}
