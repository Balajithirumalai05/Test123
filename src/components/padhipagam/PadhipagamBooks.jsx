import { useState, useEffect, useRef } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { ShoppingCart, X, Plus, Minus, BookOpen, Star, Tag, Search, Filter, CheckCircle } from "lucide-react";
import { API_BASE } from "../../utils/api";

const RAZORPAY_KEY = "rzp_test_RjdIgd5Es8IxCn";

/* ── Cart stored in localStorage ── */
const CART_KEY = "padhipagam_cart";

const getCart = () => {
  try { return JSON.parse(localStorage.getItem(CART_KEY) || "[]"); } catch { return []; }
};

const saveCart = (cart) => {
  localStorage.setItem(CART_KEY, JSON.stringify(cart));
  window.dispatchEvent(new Event("padhipagam_cart_updated"));
};

/* ── Use Razorpay ── */
const loadRazorpay = () =>
  new Promise((resolve) => {
    if (window.Razorpay) return resolve(true);
    const s = document.createElement("script");
    s.src = "https://checkout.razorpay.com/v1/checkout.js";
    s.onload = () => resolve(true);
    s.onerror = () => resolve(false);
    document.body.appendChild(s);
  });

export default function PadhipagamBooks() {
  const [books, setBooks] = useState([]);
  const [loading, setLoading] = useState(true);
  const [cart, setCart] = useState(getCart());
  const [cartOpen, setCartOpen] = useState(false);
  const [search, setSearch] = useState("");
  const [selectedBook, setSelectedBook] = useState(null);
  const [showConfetti, setShowConfetti] = useState(false);
  const [successName, setSuccessName] = useState("");
  const confettiRef = useRef(null);

  // Checkout form state
  const [checkoutOpen, setCheckoutOpen] = useState(false);
  const [checkoutMode, setCheckoutMode] = useState("cart"); // cart | buy_now
  const [buyNowBook, setBuyNowBook] = useState(null);
  const [buyerName, setBuyerName] = useState("");
  const [buyerPhone, setBuyerPhone] = useState("");
  const [buyerEmail, setBuyerEmail] = useState("");
  const [buyerAddress, setBuyerAddress] = useState("");
  const [checkoutLoading, setCheckoutLoading] = useState(false);
  const [checkoutStatus, setCheckoutStatus] = useState("");
  const [pendingOrderId, setPendingOrderId] = useState(null);
  const [checkingStatus, setCheckingStatus] = useState(false);

  useEffect(() => {
    (async () => {
      try {
        const res = await fetch(`${API_BASE}/padhipagam/books`);
        const data = await res.json();
        setBooks(Array.isArray(data) ? data : []);
      } catch { setBooks([]); }
      finally { setLoading(false); }
    })();
  }, []);

  // Sync cart from localStorage
  useEffect(() => {
    const sync = () => setCart(getCart());
    window.addEventListener("padhipagam_cart_updated", sync);
    return () => window.removeEventListener("padhipagam_cart_updated", sync);
  }, []);

  // Confetti animation
  useEffect(() => {
    if (!showConfetti) return;
    const canvas = confettiRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext("2d");
    let running = true;
    let raf;
    const dpr = Math.min(2, window.devicePixelRatio || 1);
    const resize = () => {
      canvas.width = window.innerWidth * dpr;
      canvas.height = window.innerHeight * dpr;
      canvas.style.width = `${window.innerWidth}px`;
      canvas.style.height = `${window.innerHeight}px`;
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    };
    resize();
    window.addEventListener("resize", resize, { passive: true });
    const palette = ["#16a34a", "#4ade80", "#166534", "#bbf7d0", "#15803d"];
    const particles = [];
    for (let i = 0; i < 150; i++) {
      const angle = Math.random() * Math.PI * 2;
      const speed = 2 + Math.random() * 5;
      particles.push({
        x: window.innerWidth / 2, y: window.innerHeight * 0.3,
        vx: Math.cos(angle) * speed, vy: Math.sin(angle) * speed - 3,
        rot: Math.random() * 6.28, vr: (Math.random() - 0.5) * 0.3,
        size: 5 + Math.random() * 10, alpha: 1,
        color: palette[i % palette.length],
      });
    }
    const tick = () => {
      if (!running) return;
      ctx.clearRect(0, 0, window.innerWidth, window.innerHeight);
      particles.forEach((p, i) => {
        p.vy += 0.08; p.x += p.vx; p.y += p.vy; p.rot += p.vr; p.alpha -= 0.005;
        if (p.alpha <= 0) return;
        ctx.save(); ctx.translate(p.x, p.y); ctx.rotate(p.rot); ctx.globalAlpha = p.alpha;
        ctx.fillStyle = p.color;
        ctx.fillRect(-p.size / 2, -p.size / 2, p.size, p.size);
        ctx.restore();
      });
      raf = requestAnimationFrame(tick);
    };
    tick();
    setTimeout(() => { running = false; setShowConfetti(false); }, 4000);
    return () => { running = false; if (raf) cancelAnimationFrame(raf); window.removeEventListener("resize", resize); };
  }, [showConfetti]);

  const cartCount = cart.reduce((s, i) => s + i.qty, 0);
  const cartTotal = cart.reduce((s, i) => s + i.price * i.qty, 0);

  const addToCart = (book) => {
    const current = getCart();
    const existing = current.find(i => i.id === book.id);
    if (existing) {
      existing.qty += 1;
    } else {
      current.push({ id: book.id, title: book.title, author: book.author, price: book.price, cover_image: book.cover_image, qty: 1 });
    }
    saveCart(current);
    setCart([...current]);
  };

  const removeFromCart = (id) => {
    const c = getCart().filter(i => i.id !== id);
    saveCart(c);
    setCart(c);
  };

  const changeQty = (id, delta) => {
    const c = getCart().map(i => i.id === id ? { ...i, qty: Math.max(1, i.qty + delta) } : i);
    saveCart(c);
    setCart(c);
  };

  const isInCart = (id) => cart.some(i => i.id === id);

  const filtered = books.filter(b =>
    b.title.toLowerCase().includes(search.toLowerCase()) ||
    b.author.toLowerCase().includes(search.toLowerCase()) ||
    (b.genre || "").toLowerCase().includes(search.toLowerCase())
  );

  /* ── Checkout / Payment ── */
  const openBuyNow = (book) => {
    setBuyNowBook(book);
    setCheckoutMode("buy_now");
    setCheckoutOpen(true);
    setCheckoutStatus("");
  };

  const openCartCheckout = () => {
    setCheckoutMode("cart");
    setCheckoutOpen(true);
    setCheckoutStatus("");
  };

  const doCheckout = async () => {
    setCheckoutStatus("");
    if (!buyerName.trim() || !buyerPhone.trim()) {
      setCheckoutStatus("பெயர் மற்றும் கைபேசி எண்ணை உள்ளிடவும்.");
      return;
    }

    const items = checkoutMode === "buy_now"
      ? [{ book_id: buyNowBook.id, qty: 1 }]
      : cart.map(i => ({ book_id: i.id, qty: i.qty }));

    setCheckoutLoading(true);
    try {
      const loaded = await loadRazorpay();
      if (!loaded) { setCheckoutStatus("Razorpay ஏற்ற முடியவில்லை."); setCheckoutLoading(false); return; }

      const res = await fetch(`${API_BASE}/padhipagam/order/create`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          buyer_name: buyerName.trim(),
          phone: buyerPhone.trim(),
          email: buyerEmail.trim() || undefined,
          address: buyerAddress.trim() || undefined,
          items,
          order_type: checkoutMode,
        }),
      });
      const data = await res.json();
      if (!res.ok) { setCheckoutStatus(data.message || "பிழை ஏற்பட்டது."); setCheckoutLoading(false); return; }

      setPendingOrderId(data.internal_order_id);

      const options = {
        key: data.key || RAZORPAY_KEY,
        amount: data.total_amount * 100,
        currency: "INR",
        order_id: data.order_id,
        name: "தமிழ் அந்தாதி பதிப்பகம்",
        description: "நூல் கொள்முதல்",
        handler: async (response) => {
          const verifyRes = await fetch(`${API_BASE}/padhipagam/order/verify`, {
            method: "POST",
            headers: { "Content-Type": "application/json" },
            body: JSON.stringify({
              internal_order_id: data.internal_order_id,
              razorpay_order_id: response.razorpay_order_id,
              razorpay_payment_id: response.razorpay_payment_id,
              razorpay_signature: response.razorpay_signature,
            }),
          });
          if (verifyRes.ok) {
            setPendingOrderId(null);
            setCheckoutOpen(false);
            setSuccessName(buyerName);
            setShowConfetti(true);
            if (checkoutMode === "cart") { saveCart([]); setCart([]); }
          } else {
            setCheckoutStatus("சரிபார்ப்பு தோல்வியுற்றது.");
          }
        },
        prefill: { name: buyerName, email: buyerEmail, contact: buyerPhone },
        theme: { color: "#16a34a" },
      };
      new window.Razorpay(options).open();
    } catch {
      setCheckoutStatus("சேவையகம் அணுக முடியவில்லை.");
    } finally {
      setCheckoutLoading(false);
    }
  };

  const checkOrderStatus = async () => {
    if (!pendingOrderId) return;
    setCheckingStatus(true);
    try {
      const res = await fetch(`${API_BASE}/padhipagam/order/check-status`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ internal_order_id: pendingOrderId }),
      });
      const data = await res.json();
      if (data.success) {
        setPendingOrderId(null);
        setCheckoutOpen(false);
        setSuccessName(buyerName);
        setShowConfetti(true);
        if (checkoutMode === "cart") { saveCart([]); setCart([]); }
      } else { alert("பணம் இன்னும் பெறப்படவில்லை."); }
    } catch { alert("பிழை ஏற்பட்டது."); }
    finally { setCheckingStatus(false); }
  };

  return (
    <div className="relative min-h-screen bg-[#f0fdf4] pt-28 pb-20 px-4 md:px-8 lg:px-16">

      {/* Confetti overlay */}
      {showConfetti && (
        <div className="fixed inset-0 z-[100] pointer-events-none">
          <canvas ref={confettiRef} className="absolute inset-0 w-full h-full" />
          <div className="absolute inset-0 flex items-center justify-center">
            <motion.div
              initial={{ scale: 0.8 }}
              animate={{ scale: 1 }}
              className="bg-white/95 p-10 rounded-3xl shadow-2xl text-center border border-green-200 max-w-md mx-4"
            >
              <CheckCircle className="w-16 h-16 text-green-600 mx-auto mb-4" />
              <p className="text-green-700 font-bold uppercase tracking-widest text-xs mb-2">வெற்றிகரமான கொள்முதல்</p>
              <h2 className="text-3xl font-black text-slate-800 mb-2">மிக்க நன்றி{successName ? `, ${successName}` : ""}!</h2>
              <p className="text-slate-500 text-sm">உங்கள் நூல்கள் விரைவில் வீட்டிற்கு வரும்.</p>
            </motion.div>
          </div>
        </div>
      )}

      {/* Floating Cart Button */}
      <button
        onClick={() => setCartOpen(true)}
        className="fixed bottom-8 right-8 z-50 w-16 h-16 bg-green-700 text-white rounded-full shadow-2xl shadow-green-900/30 flex items-center justify-center hover:bg-green-800 transition-colors"
      >
        <ShoppingCart className="w-6 h-6" />
        {cartCount > 0 && (
          <span className="absolute -top-1 -right-1 w-6 h-6 bg-red-500 text-white text-xs font-bold rounded-full flex items-center justify-center">
            {cartCount}
          </span>
        )}
      </button>

      <div className="max-w-7xl mx-auto">
        {/* Header */}
        <header className="mb-12 text-center">
          <div className="flex justify-center mb-4"><div className="w-20 h-1 bg-green-600 rounded-full" /></div>
          <h1 className="text-4xl md:text-5xl font-black text-slate-900 mb-4">நூல் தொகுப்பு</h1>
          <p className="text-slate-500 text-lg max-w-2xl mx-auto">சிறந்த தமிழ் நூல்களை தேர்ந்தெடுத்து வாங்குங்கள்</p>
        </header>

        {/* Search */}
        <div className="flex items-center gap-3 bg-white rounded-2xl border border-slate-200 shadow-sm px-5 py-3 max-w-xl mx-auto mb-12">
          <Search className="w-5 h-5 text-slate-400 flex-shrink-0" />
          <input
            type="text"
            placeholder="நூல் தலைப்பு, ஆசிரியர் அல்லது வகை தேடவும்..."
            className="flex-1 bg-transparent outline-none text-slate-700 text-sm"
            value={search}
            onChange={e => setSearch(e.target.value)}
          />
        </div>

        {/* Books Grid */}
        {loading ? (
          <div className="flex justify-center py-20">
            <div className="w-12 h-12 border-4 border-green-600 border-t-transparent rounded-full animate-spin" />
          </div>
        ) : filtered.length === 0 ? (
          <div className="text-center py-20">
            <BookOpen className="w-16 h-16 text-green-200 mx-auto mb-4" />
            <p className="text-slate-400 font-medium">
              {books.length === 0 ? "இன்னும் நூல்கள் சேர்க்கப்படவில்லை." : "நூல்கள் கிடைக்கவில்லை."}
            </p>
          </div>
        ) : (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
            {filtered.map((book, idx) => {
              const discount = book.mrp && book.mrp > book.price ? Math.round((1 - book.price / book.mrp) * 100) : null;
              const inCart = isInCart(book.id);
              return (
                <motion.div
                  key={book.id}
                  initial={{ opacity: 0, y: 30 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  transition={{ delay: idx * 0.05, duration: 0.5 }}
                  viewport={{ once: true }}
                  className="group bg-white rounded-3xl border border-slate-100 shadow-sm hover:shadow-xl hover:shadow-green-900/10 hover:border-green-200 transition-all duration-500 overflow-hidden flex flex-col"
                >
                  {/* Cover */}
                  <div
                    className="relative h-64 bg-gradient-to-br from-green-50 to-emerald-100 flex items-center justify-center overflow-hidden cursor-pointer"
                    onClick={() => setSelectedBook(book)}
                  >
                    {book.cover_image ? (
                      <img src={book.cover_image} alt={book.title} className="h-full w-full object-cover group-hover:scale-105 transition-transform duration-700" />
                    ) : (
                      <div className="flex flex-col items-center gap-3 p-8 text-center">
                        <BookOpen className="w-16 h-16 text-green-400" />
                        <span className="text-green-700 font-bold text-sm leading-snug">{book.title}</span>
                      </div>
                    )}
                    {book.is_featured && (
                      <div className="absolute top-3 left-3 bg-amber-500 text-white text-[10px] font-black px-3 py-1 rounded-full uppercase tracking-wide">
                        சிறப்பு தேர்வு
                      </div>
                    )}
                    {discount && (
                      <div className="absolute top-3 right-3 bg-green-600 text-white text-[10px] font-black px-2 py-1 rounded-full">
                        {discount}% OFF
                      </div>
                    )}
                  </div>

                  {/* Details */}
                  <div className="p-5 flex flex-col flex-1">
                    <div className="flex items-center gap-2 mb-2">
                      {book.genre && (
                        <span className="text-[9px] font-black text-green-700 uppercase tracking-widest bg-green-50 px-2 py-0.5 rounded-full border border-green-100">
                          {book.genre}
                        </span>
                      )}
                      <span className="text-[9px] text-slate-400 uppercase tracking-widest">{book.language}</span>
                    </div>

                    <h3
                      className="text-base font-black text-slate-900 leading-snug mb-1 group-hover:text-green-700 transition-colors cursor-pointer line-clamp-2"
                      onClick={() => setSelectedBook(book)}
                    >
                      {book.title}
                    </h3>
                    <p className="text-sm text-slate-500 mb-4">by {book.author}</p>

                    <div className="mt-auto">
                      <div className="flex items-baseline gap-2 mb-4">
                        <span className="text-2xl font-black text-green-700">₹{book.price}</span>
                        {book.mrp && book.mrp > book.price && (
                          <span className="text-sm text-slate-400 line-through">₹{book.mrp}</span>
                        )}
                      </div>

                      <div className="flex gap-2">
                        <button
                          onClick={() => inCart ? setCartOpen(true) : addToCart(book)}
                          className={`flex-1 py-3 rounded-xl text-xs font-bold transition-all ${
                            inCart
                              ? "bg-green-50 text-green-700 border-2 border-green-400"
                              : "bg-slate-100 text-slate-700 hover:bg-slate-200"
                          }`}
                        >
                          {inCart ? "✓ கார்ட்டில் உள்ளது" : "கார்ட்டில் சேர்"}
                        </button>
                        <button
                          onClick={() => openBuyNow(book)}
                          className="flex-1 py-3 rounded-xl text-xs font-bold bg-green-700 text-white hover:bg-green-800 transition-colors shadow-sm"
                        >
                          இப்போதே வாங்கு
                        </button>
                      </div>
                    </div>
                  </div>
                </motion.div>
              );
            })}
          </div>
        )}
      </div>

      {/* ── CART SIDEBAR ── */}
      <AnimatePresence>
        {cartOpen && (
          <>
            <motion.div
              initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}
              onClick={() => setCartOpen(false)}
              className="fixed inset-0 bg-black/50 backdrop-blur-sm z-[60]"
            />
            <motion.div
              initial={{ x: "100%" }} animate={{ x: 0 }} exit={{ x: "100%" }}
              transition={{ type: "spring", damping: 30, stiffness: 300 }}
              className="fixed right-0 top-0 h-full w-full max-w-md bg-white z-[70] shadow-2xl flex flex-col"
            >
              {/* Cart Header */}
              <div className="flex items-center justify-between p-6 border-b border-slate-100">
                <div>
                  <h2 className="text-xl font-black text-slate-900">கார்ட்</h2>
                  <p className="text-xs text-slate-400 mt-0.5">{cartCount} பொருட்கள்</p>
                </div>
                <button onClick={() => setCartOpen(false)} className="w-10 h-10 rounded-full bg-slate-100 hover:bg-slate-200 flex items-center justify-center transition-colors">
                  <X className="w-5 h-5 text-slate-600" />
                </button>
              </div>

              {/* Cart Items */}
              <div className="flex-1 overflow-y-auto p-6 space-y-4">
                {cart.length === 0 ? (
                  <div className="flex flex-col items-center justify-center h-full gap-4">
                    <ShoppingCart className="w-16 h-16 text-slate-200" />
                    <p className="text-slate-400 font-medium">கார்ட் காலி.</p>
                    <button onClick={() => setCartOpen(false)} className="text-sm text-green-700 font-bold underline underline-offset-2">
                      நூல்களை தேர்வு செய்யுங்கள்
                    </button>
                  </div>
                ) : (
                  cart.map(item => (
                    <div key={item.id} className="flex items-start gap-4 p-4 bg-slate-50 rounded-2xl border border-slate-100">
                      <div className="w-16 h-20 rounded-xl overflow-hidden bg-green-50 flex-shrink-0 flex items-center justify-center">
                        {item.cover_image ? (
                          <img src={item.cover_image} alt={item.title} className="w-full h-full object-cover" />
                        ) : (
                          <BookOpen className="w-8 h-8 text-green-400" />
                        )}
                      </div>
                      <div className="flex-1 min-w-0">
                        <h4 className="font-black text-slate-900 text-sm line-clamp-2 leading-snug">{item.title}</h4>
                        <p className="text-xs text-slate-500 mb-3">{item.author}</p>
                        <div className="flex items-center justify-between">
                          <div className="flex items-center gap-2 bg-white rounded-xl border border-slate-200 overflow-hidden">
                            <button onClick={() => changeQty(item.id, -1)} className="p-2 hover:bg-slate-50 transition-colors">
                              <Minus className="w-3.5 h-3.5 text-slate-600" />
                            </button>
                            <span className="px-2 font-bold text-sm">{item.qty}</span>
                            <button onClick={() => changeQty(item.id, 1)} className="p-2 hover:bg-slate-50 transition-colors">
                              <Plus className="w-3.5 h-3.5 text-slate-600" />
                            </button>
                          </div>
                          <span className="font-black text-green-700">₹{item.price * item.qty}</span>
                          <button onClick={() => removeFromCart(item.id)} className="w-8 h-8 rounded-full bg-red-50 hover:bg-red-100 flex items-center justify-center transition-colors">
                            <X className="w-4 h-4 text-red-500" />
                          </button>
                        </div>
                      </div>
                    </div>
                  ))
                )}
              </div>

              {/* Cart Footer */}
              {cart.length > 0 && (
                <div className="p-6 border-t border-slate-100 space-y-4">
                  <div className="flex justify-between items-center">
                    <span className="font-bold text-slate-700">மொத்தம்</span>
                    <span className="text-2xl font-black text-green-700">₹{cartTotal}</span>
                  </div>
                  <button
                    onClick={() => { setCartOpen(false); openCartCheckout(); }}
                    className="w-full py-4 bg-green-700 text-white font-black rounded-2xl hover:bg-green-800 transition-colors shadow-lg shadow-green-900/20 text-sm uppercase tracking-wide"
                  >
                    கொள்முதல் செய்யுங்கள்
                  </button>
                </div>
              )}
            </motion.div>
          </>
        )}
      </AnimatePresence>

      {/* ── BOOK DETAIL MODAL ── */}
      <AnimatePresence>
        {selectedBook && (
          <div className="fixed inset-0 z-[80] flex items-center justify-center p-4">
            <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} onClick={() => setSelectedBook(null)} className="absolute inset-0 bg-black/70 backdrop-blur-sm" />
            <motion.div
              initial={{ opacity: 0, y: 60 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: 60 }}
              transition={{ type: "spring", damping: 30, stiffness: 300 }}
              className="relative w-full max-w-2xl bg-white rounded-3xl overflow-hidden shadow-2xl max-h-[90vh] overflow-y-auto"
            >
              <button onClick={() => setSelectedBook(null)} className="absolute top-4 right-4 w-10 h-10 rounded-full bg-white/80 backdrop-blur-sm flex items-center justify-center text-slate-500 z-10 shadow-sm border border-slate-100">✕</button>
              <div className="h-72 bg-gradient-to-br from-green-50 to-emerald-100 flex items-center justify-center">
                {selectedBook.cover_image ? (
                  <img src={selectedBook.cover_image} alt={selectedBook.title} className="h-full w-full object-cover" />
                ) : (
                  <BookOpen className="w-24 h-24 text-green-300" />
                )}
              </div>
              <div className="p-8">
                <div className="flex items-center gap-2 mb-3">
                  {selectedBook.genre && <span className="text-[10px] font-black text-green-700 bg-green-50 px-3 py-1 rounded-full border border-green-100 uppercase tracking-widest">{selectedBook.genre}</span>}
                  <span className="text-[10px] text-slate-400 uppercase tracking-widest">{selectedBook.language}</span>
                </div>
                <h2 className="text-3xl font-black text-slate-900 mb-2">{selectedBook.title}</h2>
                <p className="text-lg text-slate-500 mb-6">by {selectedBook.author}</p>
                {selectedBook.description && <p className="text-slate-600 leading-relaxed mb-6">{selectedBook.description}</p>}
                <div className="grid grid-cols-2 gap-4 mb-8 p-4 bg-slate-50 rounded-2xl">
                  {selectedBook.pages && <div><p className="text-[9px] font-bold text-slate-400 uppercase tracking-widest mb-1">பக்கங்கள்</p><p className="font-black text-slate-800">{selectedBook.pages}</p></div>}
                  {selectedBook.isbn && <div><p className="text-[9px] font-bold text-slate-400 uppercase tracking-widest mb-1">ISBN</p><p className="font-black text-slate-800">{selectedBook.isbn}</p></div>}
                  {selectedBook.publisher && <div><p className="text-[9px] font-bold text-slate-400 uppercase tracking-widest mb-1">வெளியீட்டாளர்</p><p className="font-black text-slate-800">{selectedBook.publisher}</p></div>}
                  {selectedBook.published_year && <div><p className="text-[9px] font-bold text-slate-400 uppercase tracking-widest mb-1">ஆண்டு</p><p className="font-black text-slate-800">{selectedBook.published_year}</p></div>}
                </div>
                <div className="flex items-baseline gap-3 mb-6">
                  <span className="text-4xl font-black text-green-700">₹{selectedBook.price}</span>
                  {selectedBook.mrp && selectedBook.mrp > selectedBook.price && (
                    <span className="text-xl text-slate-400 line-through">₹{selectedBook.mrp}</span>
                  )}
                </div>
                <div className="flex gap-3">
                  <button
                    onClick={() => { addToCart(selectedBook); setSelectedBook(null); }}
                    className="flex-1 py-4 rounded-2xl font-bold text-sm bg-slate-100 text-slate-700 hover:bg-slate-200 transition-colors"
                  >
                    {isInCart(selectedBook.id) ? "✓ கார்ட்டில் உள்ளது" : "கார்ட்டில் சேர்"}
                  </button>
                  <button
                    onClick={() => { setSelectedBook(null); openBuyNow(selectedBook); }}
                    className="flex-1 py-4 rounded-2xl font-bold text-sm bg-green-700 text-white hover:bg-green-800 transition-colors shadow-lg"
                  >
                    இப்போதே வாங்கு
                  </button>
                </div>
              </div>
            </motion.div>
          </div>
        )}
      </AnimatePresence>

      {/* ── CHECKOUT MODAL ── */}
      <AnimatePresence>
        {checkoutOpen && (
          <div className="fixed inset-0 bg-black/60 backdrop-blur-sm z-[90] flex items-center justify-center p-4">
            <motion.div
              initial={{ scale: 0.9 }} animate={{ scale: 1 }} exit={{ scale: 0.9 }}
              className="bg-white rounded-3xl w-full max-w-md shadow-2xl relative overflow-y-auto max-h-[90vh]"
            >
              <button onClick={() => setCheckoutOpen(false)} className="absolute top-4 right-4 text-slate-300 hover:text-slate-500 text-xl">✕</button>
              <div className="p-8">
                <h3 className="text-2xl font-black text-slate-800 mb-1">கொள்முதல் விவரங்கள்</h3>
                {checkoutMode === "buy_now" && buyNowBook && (
                  <p className="text-green-700 font-bold text-sm mb-6">{buyNowBook.title} — ₹{buyNowBook.price}</p>
                )}
                {checkoutMode === "cart" && (
                  <p className="text-green-700 font-bold text-sm mb-6">{cartCount} நூல்கள் — மொத்தம் ₹{cartTotal}</p>
                )}
                <div className="space-y-3">
                  <input placeholder="பெயர் *" className="w-full p-4 rounded-2xl border border-slate-100 bg-slate-50 text-sm" value={buyerName} onChange={e => setBuyerName(e.target.value)} />
                  <input placeholder="கைபேசி *" className="w-full p-4 rounded-2xl border border-slate-100 bg-slate-50 text-sm" value={buyerPhone} onChange={e => setBuyerPhone(e.target.value)} />
                  <input placeholder="மின்னஞ்சல் (விருப்பமானது)" className="w-full p-4 rounded-2xl border border-slate-100 bg-slate-50 text-sm" value={buyerEmail} onChange={e => setBuyerEmail(e.target.value)} />
                  <textarea placeholder="முகவரி (விருப்பமானது)" rows={3} className="w-full p-4 rounded-2xl border border-slate-100 bg-slate-50 text-sm resize-none" value={buyerAddress} onChange={e => setBuyerAddress(e.target.value)} />
                </div>
                {checkoutStatus && <p className="text-xs text-red-600 mt-4 font-bold">{checkoutStatus}</p>}
                {pendingOrderId && (
                  <div className="mt-4 p-4 bg-slate-50 rounded-2xl">
                    <p className="text-[10px] uppercase font-black text-slate-400 mb-2">துண்டிப்பு ஏற்பட்டதா?</p>
                    <button onClick={checkOrderStatus} className="w-full py-2 bg-green-100 text-green-800 rounded-xl text-xs font-bold">
                      {checkingStatus ? "சரிபார்க்கப்படுகிறது..." : "பண நிலையைச் சரிபார்"}
                    </button>
                  </div>
                )}
                <button
                  onClick={doCheckout}
                  disabled={checkoutLoading}
                  className="w-full mt-6 py-4 rounded-2xl bg-green-700 text-white font-black shadow-xl hover:bg-green-800 transition-colors disabled:opacity-60"
                >
                  {checkoutLoading ? "ஏற்றப்படுகிறது..." : "கொடுப்பனவு செய்யுங்கள்"}
                </button>
              </div>
            </motion.div>
          </div>
        )}
      </AnimatePresence>
    </div>
  );
}
