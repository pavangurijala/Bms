import { useState, useEffect, useRef } from "react";

// ── DATA ──────────────────────────────────────────────────────────
const MATERIALS = [
  { id: 1, name: "River Sand", type: "sand", unit: "ton", price: 1800, minQty: 1, maxQty: 20, icon: "🏖️", desc: "Premium quality river sand, ideal for plastering & concrete mixing", tag: "BESTSELLER", color: "#C8A96E" },
  { id: 2, name: "M-Sand", type: "sand", unit: "ton", price: 1400, minQty: 1, maxQty: 30, icon: "🟫", desc: "Manufactured sand — eco-friendly, consistent quality for RCC work", tag: "ECO", color: "#A0785A" },
  { id: 3, name: "Blue Metal Gravel", type: "aggregate", unit: "ton", price: 2200, minQty: 1, maxQty: 25, icon: "🪨", desc: "20mm gravel for foundation & concrete structures", tag: "HEAVY DUTY", color: "#5A6A7A" },
  { id: 4, name: "Stone Dust", type: "aggregate", unit: "ton", price: 900, minQty: 2, maxQty: 40, icon: "💠", desc: "Fine stone dust for flooring bedding & backfill work", tag: null, color: "#8C8C8C" },
  { id: 5, name: "Red Soil", type: "soil", unit: "load", price: 1200, minQty: 1, maxQty: 10, icon: "🧱", desc: "Good quality red laterite soil for landscaping & filling", tag: null, color: "#C0522A" },
  { id: 6, name: "Concrete Mix", type: "concrete", unit: "cubic_feet", price: 280, minQty: 10, maxQty: 200, icon: "🏗️", desc: "Ready-mix M20 grade concrete for slabs & beams", tag: "PREMIUM", color: "#7A7A7A" },
  { id: 7, name: "Crushed Stone", type: "aggregate", unit: "ton", price: 1600, minQty: 1, maxQty: 30, icon: "⛰️", desc: "40mm crushed stone for road base & drainage layers", tag: null, color: "#6A7A5A" },
  { id: 8, name: "Black Cotton Soil", type: "soil", unit: "load", price: 800, minQty: 1, maxQty: 15, icon: "⬛", desc: "Black cotton soil for agricultural and levelling purposes", tag: null, color: "#2A2A2A" },
];

const ORDER_STATUSES = [
  { key: "placed", label: "Order Placed", icon: "✅", desc: "We've received your order" },
  { key: "confirmed", label: "Confirmed", icon: "📋", desc: "Order confirmed by supplier" },
  { key: "loading", label: "Loading Material", icon: "🏗️", desc: "Material being loaded on truck" },
  { key: "transit", label: "In Transit", icon: "🚚", desc: "Your order is on the way" },
  { key: "delivered", label: "Delivered", icon: "🎉", desc: "Order delivered successfully" },
];

const HYDERABAD_AREAS = ["Uppal", "LB Nagar", "Hayathnagar", "Dilsukhnagar", "Malakpet", "Mehdipatnam", "Kukatpally", "Madhapur", "Gachibowli", "Secunderabad", "Begumpet", "Ameerpet", "KPHB", "Miyapur", "Kompally"];

const SLOTS = ["Morning (7AM–11AM)", "Afternoon (11AM–3PM)", "Evening (3PM–7PM)"];

const formatINR = (n) => "₹" + n.toLocaleString("en-IN");

// ── ICONS ─────────────────────────────────────────────────────────
const Icon = ({ name, size = 18 }) => {
  const icons = {
    home: <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><path d="M3 9l9-7 9 7v11a2 2 0 01-2 2H5a2 2 0 01-2-2z"/><polyline points="9,22 9,12 15,12 15,22"/></svg>,
    shop: <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><circle cx="9" cy="21" r="1"/><circle cx="20" cy="21" r="1"/><path d="M1 1h4l2.68 13.39a2 2 0 002 1.61h9.72a2 2 0 002-1.61L23 6H6"/></svg>,
    track: <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><circle cx="12" cy="12" r="10"/><polyline points="12,6 12,12 16,14"/></svg>,
    admin: <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><rect x="3" y="3" width="7" height="7"/><rect x="14" y="3" width="7" height="7"/><rect x="14" y="14" width="7" height="7"/><rect x="3" y="14" width="7" height="7"/></svg>,
    plus: <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5"><line x1="12" y1="5" x2="12" y2="19"/><line x1="5" y1="12" x2="19" y2="12"/></svg>,
    minus: <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5"><line x1="5" y1="12" x2="19" y2="12"/></svg>,
    cart: <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><path d="M6 2L3 6v14a2 2 0 002 2h14a2 2 0 002-2V6l-3-4z"/><line x1="3" y1="6" x2="21" y2="6"/><path d="M16 10a4 4 0 01-8 0"/></svg>,
    trash: <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><polyline points="3,6 5,6 21,6"/><path d="M19 6v14a2 2 0 01-2 2H7a2 2 0 01-2-2V6m3 0V4a1 1 0 011-1h4a1 1 0 011 1v2"/></svg>,
    truck: <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><rect x="1" y="3" width="15" height="13"/><polygon points="16,8 20,8 23,11 23,16 16,16 16,8"/><circle cx="5.5" cy="18.5" r="2.5"/><circle cx="18.5" cy="18.5" r="2.5"/></svg>,
    check: <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5"><polyline points="20,6 9,17 4,12"/></svg>,
    location: <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><path d="M21 10c0 7-9 13-9 13s-9-6-9-13a9 9 0 0118 0z"/><circle cx="12" cy="10" r="3"/></svg>,
    phone: <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><path d="M22 16.92v3a2 2 0 01-2.18 2 19.79 19.79 0 01-8.63-3.07A19.5 19.5 0 013.07 8.81 19.79 19.79 0 01.02 4.22 2 2 0 012 2.02h3a2 2 0 012 1.72c.127.96.361 1.903.7 2.81a2 2 0 01-.45 2.11L6.09 9.91a16 16 0 006 6l1.27-1.27a2 2 0 012.11-.45c.907.339 1.85.573 2.81.7A2 2 0 0122 16.92z"/></svg>,
    star: <svg width={size} height={size} viewBox="0 0 24 24" fill="currentColor"><polygon points="12,2 15.09,8.26 22,9.27 17,14.14 18.18,21.02 12,17.77 5.82,21.02 7,14.14 2,9.27 8.91,8.26"/></svg>,
    warning: <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><path d="M10.29 3.86L1.82 18a2 2 0 001.71 3h16.94a2 2 0 001.71-3L13.71 3.86a2 2 0 00-3.42 0z"/><line x1="12" y1="9" x2="12" y2="13"/><line x1="12" y1="17" x2="12.01" y2="17"/></svg>,
    upi: <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><rect x="2" y="5" width="20" height="14" rx="2"/><line x1="2" y1="10" x2="22" y2="10"/></svg>,
  };
  return icons[name] || null;
};

// ── MAIN APP ──────────────────────────────────────────────────────
export default function BMSApp() {
  const [page, setPage] = useState("home");
  const [cart, setCart] = useState([]);
  const [orders, setOrders] = useState([]);
  const [activeOrder, setActiveOrder] = useState(null);
  const [notification, setNotification] = useState(null);

  const totalItems = cart.reduce((s, i) => s + i.qty, 0);
  const totalPrice = cart.reduce((s, i) => s + i.qty * i.price, 0);

  const notify = (msg, type = "success") => {
    setNotification({ msg, type });
    setTimeout(() => setNotification(null), 3000);
  };

  const addToCart = (material, qty) => {
    setCart(prev => {
      const ex = prev.find(i => i.id === material.id);
      if (ex) return prev.map(i => i.id === material.id ? { ...i, qty: i.qty + qty } : i);
      return [...prev, { ...material, qty }];
    });
    notify(`${material.name} added to cart!`);
  };

  const removeFromCart = (id) => setCart(prev => prev.filter(i => i.id !== id));
  const updateQty = (id, qty) => {
    if (qty <= 0) { removeFromCart(id); return; }
    setCart(prev => prev.map(i => i.id === id ? { ...i, qty } : i));
  };

  const placeOrder = (orderData) => {
    const order = {
      id: `BMS-${Date.now().toString().slice(-6)}`,
      ...orderData,
      items: [...cart],
      total: totalPrice + orderData.deliveryCharge + orderData.gst,
      status: 0,
      placedAt: new Date(),
    };
    setOrders(prev => [order, ...prev]);
    setActiveOrder(order);
    setCart([]);
    setPage("track");
    notify("Order placed successfully! 🎉");
    // Simulate status progression
    let step = 0;
    const interval = setInterval(() => {
      step++;
      setOrders(prev => prev.map(o => o.id === order.id ? { ...o, status: step } : o));
      setActiveOrder(prev => prev ? { ...prev, status: step } : null);
      if (step >= 4) clearInterval(interval);
    }, 4000);
  };

  const S = styles;

  return (
    <div style={S.root}>
      <style>{globalStyles}</style>

      {/* Notification Toast */}
      {notification && (
        <div style={{ ...S.toast, background: notification.type === "error" ? "#D4380D" : "#F5A623" }}>
          {notification.msg}
        </div>
      )}

      {/* Nav */}
      <nav style={S.nav}>
        <div style={S.navLogo} onClick={() => setPage("home")}>
          <span style={S.navLogoIcon}>⬛</span>
          <div>
            <div style={S.navBrand}>BMS</div>
            <div style={S.navTagline}>Building Material Supply</div>
          </div>
        </div>
        <div style={S.navLinks}>
          {[
            { id: "home", label: "Home", icon: "home" },
            { id: "shop", label: "Order Now", icon: "shop" },
            { id: "track", label: "Track", icon: "track" },
            { id: "admin", label: "Admin", icon: "admin" },
          ].map(link => (
            <button
              key={link.id}
              onClick={() => setPage(link.id)}
              style={{ ...S.navLink, ...(page === link.id ? S.navLinkActive : {}) }}
            >
              <Icon name={link.icon} size={15} />
              <span>{link.label}</span>
            </button>
          ))}
          <button onClick={() => setPage("cart")} style={S.cartBtn}>
            <Icon name="cart" size={17} />
            {totalItems > 0 && <span style={S.cartBadge}>{totalItems}</span>}
          </button>
        </div>
      </nav>

      {/* Pages */}
      <div style={S.pageWrap}>
        {page === "home" && <HomePage setPage={setPage} />}
        {page === "shop" && <ShopPage addToCart={addToCart} cart={cart} setPage={setPage} />}
        {page === "cart" && <CartPage cart={cart} removeFromCart={removeFromCart} updateQty={updateQty} totalPrice={totalPrice} placeOrder={placeOrder} notify={notify} setPage={setPage} />}
        {page === "track" && <TrackPage orders={orders} activeOrder={activeOrder} setActiveOrder={setActiveOrder} />}
        {page === "admin" && <AdminPage orders={orders} materials={MATERIALS} />}
      </div>
    </div>
  );
}

// ── HOME PAGE ─────────────────────────────────────────────────────
function HomePage({ setPage }) {
  return (
    <div>
      {/* Hero */}
      <div style={styles.hero}>
        <div style={styles.heroGrain} />
        <div style={styles.heroContent}>
          <div style={styles.heroEyebrow}>🏗️ Hyderabad's #1 Building Material Platform</div>
          <h1 style={styles.heroTitle}>
            BUILD WITH<br />
            <span style={styles.heroTitleAccent}>CONFIDENCE</span>
          </h1>
          <p style={styles.heroDesc}>
            Premium sand, gravel, and aggregates delivered to your construction site.<br />
            Anywhere in Hyderabad — same day delivery available.
          </p>
          <div style={styles.heroBtns}>
            <button onClick={() => setPage("shop")} style={styles.btnPrimary}>
              Order Materials Now →
            </button>
            <button onClick={() => setPage("track")} style={styles.btnOutline}>
              Track My Order
            </button>
          </div>
        </div>
        <div style={styles.heroStats}>
          {[["500+", "Orders Delivered"], ["15+", "Material Types"], ["2hr", "Avg Delivery"], ["4.9★", "Customer Rating"]].map(([v, l]) => (
            <div key={l} style={styles.heroStat}>
              <div style={styles.heroStatVal}>{v}</div>
              <div style={styles.heroStatLabel}>{l}</div>
            </div>
          ))}
        </div>
      </div>

      {/* Why BMS */}
      <section style={styles.section}>
        <div style={styles.sectionLabel}>WHY CHOOSE BMS</div>
        <h2 style={styles.sectionTitle}>Built for Construction Sites</h2>
        <div style={styles.featureGrid}>
          {[
            { icon: "🚚", title: "Same-Day Delivery", desc: "Order before 12PM, receive by evening. Available across all Hyderabad zones." },
            { icon: "⚖️", title: "Accurate Quantity", desc: "Calibrated trucks and verified loads. You pay for exactly what you get." },
            { icon: "💳", title: "UPI & COD", desc: "Pay via GPay, PhonePe, UPI, or cash on delivery. Your choice." },
            { icon: "📡", title: "Live Tracking", desc: "Track your truck in real-time. Know exactly when your material arrives." },
            { icon: "🏆", title: "Quality Certified", desc: "All materials tested and certified. River sand, M-Sand, gravel — all premium grade." },
            { icon: "📞", title: "24/7 Support", desc: "Telugu & English support. Call us anytime — we're always on site with you." },
          ].map(f => (
            <div key={f.title} style={styles.featureCard}>
              <div style={styles.featureIcon}>{f.icon}</div>
              <div style={styles.featureTitle}>{f.title}</div>
              <div style={styles.featureDesc}>{f.desc}</div>
            </div>
          ))}
        </div>
      </section>

      {/* Materials Preview */}
      <section style={{ ...styles.section, background: "#111" }}>
        <div style={styles.sectionLabel}>OUR CATALOGUE</div>
        <h2 style={styles.sectionTitle}>Popular Materials</h2>
        <div style={styles.previewGrid}>
          {MATERIALS.slice(0, 4).map(m => (
            <div key={m.id} style={styles.previewCard}>
              <div style={{ ...styles.previewIcon, background: m.color + "22" }}>{m.icon}</div>
              <div style={styles.previewName}>{m.name}</div>
              <div style={styles.previewPrice}>{formatINR(m.price)} / {m.unit}</div>
            </div>
          ))}
        </div>
        <div style={{ textAlign: "center", marginTop: 32 }}>
          <button onClick={() => setPage("shop")} style={styles.btnPrimary}>View All Materials →</button>
        </div>
      </section>

      {/* CTA */}
      <section style={styles.ctaSection}>
        <div style={styles.ctaInner}>
          <div style={styles.ctaTitle}>Ready to Start Building?</div>
          <div style={styles.ctaDesc}>Join 500+ contractors and home builders across Hyderabad who trust BMS.</div>
          <button onClick={() => setPage("shop")} style={styles.btnPrimary}>Place Your First Order →</button>
        </div>
      </section>
    </div>
  );
}

// ── SHOP PAGE ─────────────────────────────────────────────────────
function ShopPage({ addToCart, cart, setPage }) {
  const [filter, setFilter] = useState("all");
  const [qtys, setQtys] = useState({});
  const [search, setSearch] = useState("");

  const types = ["all", "sand", "aggregate", "soil", "concrete"];
  const filtered = MATERIALS.filter(m =>
    (filter === "all" || m.type === filter) &&
    m.name.toLowerCase().includes(search.toLowerCase())
  );

  const qty = (id) => qtys[id] || MATERIALS.find(m => m.id === id)?.minQty || 1;
  const setQty = (id, v, min, max) => {
    const clamped = Math.min(Math.max(v, min), max);
    setQtys(prev => ({ ...prev, [id]: clamped }));
  };

  const inCart = (id) => cart.find(i => i.id === id);

  return (
    <div style={styles.shopWrap}>
      {/* Header */}
      <div style={styles.shopHeader}>
        <h1 style={styles.shopTitle}>Order Materials</h1>
        <div style={styles.shopControls}>
          <input
            placeholder="🔍 Search materials..."
            value={search}
            onChange={e => setSearch(e.target.value)}
            style={styles.searchInput}
          />
          {cart.length > 0 && (
            <button onClick={() => setPage("cart")} style={styles.btnPrimary}>
              View Cart ({cart.length}) →
            </button>
          )}
        </div>
      </div>

      {/* Filters */}
      <div style={styles.filterRow}>
        {types.map(t => (
          <button key={t} onClick={() => setFilter(t)}
            style={{ ...styles.filterBtn, ...(filter === t ? styles.filterBtnActive : {}) }}>
            {t.charAt(0).toUpperCase() + t.slice(1)}
          </button>
        ))}
      </div>

      {/* Grid */}
      <div style={styles.materialGrid}>
        {filtered.map(m => (
          <div key={m.id} style={{ ...styles.materialCard, ...(inCart(m.id) ? styles.materialCardInCart : {}) }}>
            {m.tag && <div style={styles.materialTag}>{m.tag}</div>}
            {inCart(m.id) && <div style={styles.inCartBadge}>✓ IN CART</div>}
            <div style={{ ...styles.materialEmoji, background: m.color + "18" }}>{m.icon}</div>
            <div style={styles.materialName}>{m.name}</div>
            <div style={styles.materialDesc}>{m.desc}</div>
            <div style={styles.materialPriceRow}>
              <div style={styles.materialPrice}>{formatINR(m.price)}</div>
              <div style={styles.materialUnit}>per {m.unit}</div>
            </div>
            <div style={styles.qtyRow}>
              <button onClick={() => setQty(m.id, qty(m.id) - 1, m.minQty, m.maxQty)} style={styles.qtyBtn}>
                <Icon name="minus" size={14} />
              </button>
              <input
                type="number"
                value={qty(m.id)}
                onChange={e => setQty(m.id, Number(e.target.value), m.minQty, m.maxQty)}
                style={styles.qtyInput}
              />
              <button onClick={() => setQty(m.id, qty(m.id) + 1, m.minQty, m.maxQty)} style={styles.qtyBtn}>
                <Icon name="plus" size={14} />
              </button>
              <span style={styles.qtyUnit}>{m.unit}s</span>
            </div>
            <button onClick={() => addToCart(m, qty(m.id))} style={styles.addBtn}>
              <Icon name="plus" size={14} /> Add to Cart
            </button>
          </div>
        ))}
      </div>
    </div>
  );
}

// ── CART PAGE ─────────────────────────────────────────────────────
function CartPage({ cart, removeFromCart, updateQty, totalPrice, placeOrder, notify, setPage }) {
  const [step, setStep] = useState(1); // 1=cart, 2=details, 3=payment
  const [form, setForm] = useState({ name: "", phone: "", area: "", address: "", date: "", slot: "", payment: "upi" });
  const [errors, setErrors] = useState({});

  const deliveryCharge = totalPrice > 5000 ? 0 : 500;
  const gst = Math.round(totalPrice * 0.18);
  const grandTotal = totalPrice + deliveryCharge + gst;

  const validate = () => {
    const e = {};
    if (!form.name.trim()) e.name = "Name required";
    if (!form.phone.match(/^[6-9]\d{9}$/)) e.phone = "Valid 10-digit phone required";
    if (!form.area) e.area = "Select area";
    if (!form.address.trim()) e.address = "Address required";
    if (!form.date) e.date = "Select delivery date";
    if (!form.slot) e.slot = "Select time slot";
    setErrors(e);
    return Object.keys(e).length === 0;
  };

  const handleOrder = () => {
    if (!validate()) { notify("Please fill all required fields", "error"); return; }
    placeOrder({ ...form, deliveryCharge, gst, subtotal: totalPrice });
  };

  if (cart.length === 0 && step === 1) return (
    <div style={styles.emptyCart}>
      <div style={{ fontSize: 64 }}>🛒</div>
      <div style={styles.emptyCartTitle}>Your cart is empty</div>
      <div style={styles.emptyCartDesc}>Add materials from the catalogue to get started</div>
      <button onClick={() => setPage("shop")} style={styles.btnPrimary}>Browse Materials →</button>
    </div>
  );

  return (
    <div style={styles.cartWrap}>
      {/* Steps */}
      <div style={styles.steps}>
        {["Cart", "Details", "Payment"].map((s, i) => (
          <div key={s} style={styles.stepItem}>
            <div style={{ ...styles.stepCircle, ...(step > i + 1 ? styles.stepDone : step === i + 1 ? styles.stepActive : {}) }}>
              {step > i + 1 ? "✓" : i + 1}
            </div>
            <div style={{ ...styles.stepLabel, ...(step === i + 1 ? { color: "#F5A623" } : {}) }}>{s}</div>
            {i < 2 && <div style={styles.stepLine} />}
          </div>
        ))}
      </div>

      <div style={styles.cartLayout}>
        {/* Left */}
        <div style={styles.cartLeft}>
          {step === 1 && (
            <>
              <div style={styles.cartSectionTitle}>Your Cart ({cart.length} items)</div>
              {cart.map(item => (
                <div key={item.id} style={styles.cartItem}>
                  <div style={{ fontSize: 28 }}>{item.icon}</div>
                  <div style={{ flex: 1 }}>
                    <div style={styles.cartItemName}>{item.name}</div>
                    <div style={styles.cartItemPrice}>{formatINR(item.price)} × {item.qty} {item.unit}s</div>
                  </div>
                  <div style={styles.qtyRow}>
                    <button onClick={() => updateQty(item.id, item.qty - 1)} style={styles.qtyBtn}><Icon name="minus" size={12} /></button>
                    <span style={{ color: "#F5A623", fontWeight: 700, minWidth: 28, textAlign: "center" }}>{item.qty}</span>
                    <button onClick={() => updateQty(item.id, item.qty + 1)} style={styles.qtyBtn}><Icon name="plus" size={12} /></button>
                  </div>
                  <div style={styles.cartItemTotal}>{formatINR(item.price * item.qty)}</div>
                  <button onClick={() => removeFromCart(item.id)} style={styles.trashBtn}><Icon name="trash" size={15} /></button>
                </div>
              ))}
              <button onClick={() => setStep(2)} style={{ ...styles.btnPrimary, width: "100%", marginTop: 20 }}>
                Proceed to Delivery Details →
              </button>
            </>
          )}

          {step === 2 && (
            <>
              <div style={styles.cartSectionTitle}>Delivery Details</div>
              <div style={styles.formGrid}>
                {[
                  { key: "name", label: "Full Name", placeholder: "Your name", type: "text" },
                  { key: "phone", label: "Mobile Number", placeholder: "10-digit phone", type: "tel" },
                ].map(f => (
                  <div key={f.key} style={styles.formGroup}>
                    <label style={styles.formLabel}>{f.label} <span style={{ color: "#F5A623" }}>*</span></label>
                    <input type={f.type} placeholder={f.placeholder} value={form[f.key]}
                      onChange={e => setForm(p => ({ ...p, [f.key]: e.target.value }))}
                      style={{ ...styles.formInput, ...(errors[f.key] ? styles.formInputError : {}) }} />
                    {errors[f.key] && <div style={styles.formError}>{errors[f.key]}</div>}
                  </div>
                ))}
                <div style={styles.formGroup}>
                  <label style={styles.formLabel}>Area <span style={{ color: "#F5A623" }}>*</span></label>
                  <select value={form.area} onChange={e => setForm(p => ({ ...p, area: e.target.value }))}
                    style={{ ...styles.formInput, ...(errors.area ? styles.formInputError : {}) }}>
                    <option value="">Select Hyderabad area</option>
                    {HYDERABAD_AREAS.map(a => <option key={a}>{a}</option>)}
                  </select>
                  {errors.area && <div style={styles.formError}>{errors.area}</div>}
                </div>
                <div style={{ ...styles.formGroup, gridColumn: "1 / -1" }}>
                  <label style={styles.formLabel}>Site Address <span style={{ color: "#F5A623" }}>*</span></label>
                  <textarea placeholder="Plot no., street name, landmark..." value={form.address}
                    onChange={e => setForm(p => ({ ...p, address: e.target.value }))} rows={3}
                    style={{ ...styles.formInput, resize: "vertical", ...(errors.address ? styles.formInputError : {}) }} />
                  {errors.address && <div style={styles.formError}>{errors.address}</div>}
                </div>
                <div style={styles.formGroup}>
                  <label style={styles.formLabel}>Delivery Date <span style={{ color: "#F5A623" }}>*</span></label>
                  <input type="date" value={form.date} min={new Date().toISOString().split("T")[0]}
                    onChange={e => setForm(p => ({ ...p, date: e.target.value }))}
                    style={{ ...styles.formInput, ...(errors.date ? styles.formInputError : {}) }} />
                  {errors.date && <div style={styles.formError}>{errors.date}</div>}
                </div>
                <div style={styles.formGroup}>
                  <label style={styles.formLabel}>Time Slot <span style={{ color: "#F5A623" }}>*</span></label>
                  <select value={form.slot} onChange={e => setForm(p => ({ ...p, slot: e.target.value }))}
                    style={{ ...styles.formInput, ...(errors.slot ? styles.formInputError : {}) }}>
                    <option value="">Select slot</option>
                    {SLOTS.map(s => <option key={s}>{s}</option>)}
                  </select>
                  {errors.slot && <div style={styles.formError}>{errors.slot}</div>}
                </div>
              </div>
              <div style={{ display: "flex", gap: 12, marginTop: 20 }}>
                <button onClick={() => setStep(1)} style={styles.btnOutline}>← Back</button>
                <button onClick={() => { if (validate()) setStep(3); else notify("Fix errors first", "error"); }}
                  style={{ ...styles.btnPrimary, flex: 1 }}>Continue to Payment →</button>
              </div>
            </>
          )}

          {step === 3 && (
            <>
              <div style={styles.cartSectionTitle}>Payment Method</div>
              <div style={styles.paymentOptions}>
                {[
                  { val: "upi", label: "UPI / GPay / PhonePe", icon: "💸", desc: "Pay instantly via any UPI app" },
                  { val: "card", label: "Debit / Credit Card", icon: "💳", desc: "Visa, Mastercard, RuPay" },
                  { val: "netbanking", label: "Net Banking", icon: "🏦", desc: "All major Indian banks" },
                  { val: "cod", label: "Cash on Delivery", icon: "💵", desc: "Pay when material arrives" },
                ].map(opt => (
                  <div key={opt.val} onClick={() => setForm(p => ({ ...p, payment: opt.val }))}
                    style={{ ...styles.payOpt, ...(form.payment === opt.val ? styles.payOptActive : {}) }}>
                    <span style={{ fontSize: 24 }}>{opt.icon}</span>
                    <div>
                      <div style={{ fontWeight: 700, fontSize: 14, color: "#F0EDE8" }}>{opt.label}</div>
                      <div style={{ fontSize: 12, color: "#777" }}>{opt.desc}</div>
                    </div>
                    <div style={{ marginLeft: "auto", width: 18, height: 18, borderRadius: "50%", border: `2px solid ${form.payment === opt.val ? "#F5A623" : "#444"}`, background: form.payment === opt.val ? "#F5A623" : "transparent" }} />
                  </div>
                ))}
              </div>
              <div style={{ display: "flex", gap: 12, marginTop: 20 }}>
                <button onClick={() => setStep(2)} style={styles.btnOutline}>← Back</button>
                <button onClick={handleOrder} style={{ ...styles.btnPrimary, flex: 1, fontSize: 16 }}>
                  🏗️ Place Order — {formatINR(grandTotal)}
                </button>
              </div>
            </>
          )}
        </div>

        {/* Right — Summary */}
        <div style={styles.cartRight}>
          <div style={styles.summarCard}>
            <div style={styles.cartSectionTitle}>Order Summary</div>
            {cart.map(i => (
              <div key={i.id} style={{ display: "flex", justifyContent: "space-between", marginBottom: 8, fontSize: 13 }}>
                <span style={{ color: "#aaa" }}>{i.icon} {i.name} × {i.qty}</span>
                <span style={{ color: "#F0EDE8" }}>{formatINR(i.price * i.qty)}</span>
              </div>
            ))}
            <div style={styles.summaryDivider} />
            {[
              ["Subtotal", formatINR(totalPrice)],
              ["Delivery", deliveryCharge === 0 ? "FREE 🎉" : formatINR(deliveryCharge)],
              ["GST (18%)", formatINR(gst)],
            ].map(([l, v]) => (
              <div key={l} style={{ display: "flex", justifyContent: "space-between", marginBottom: 8, fontSize: 13 }}>
                <span style={{ color: "#888" }}>{l}</span>
                <span style={{ color: deliveryCharge === 0 && l === "Delivery" ? "#4CAF50" : "#F0EDE8" }}>{v}</span>
              </div>
            ))}
            <div style={styles.summaryDivider} />
            <div style={{ display: "flex", justifyContent: "space-between", fontSize: 18, fontWeight: 700 }}>
              <span style={{ color: "#F0EDE8" }}>Grand Total</span>
              <span style={{ color: "#F5A623" }}>{formatINR(grandTotal)}</span>
            </div>
            {deliveryCharge === 0 && (
              <div style={styles.freeDeliveryBadge}>✅ Free delivery applied!</div>
            )}
            {deliveryCharge > 0 && (
              <div style={styles.freeDeliveryHint}>Add {formatINR(5000 - totalPrice)} more for free delivery</div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}

// ── TRACK PAGE ─────────────────────────────────────────────────────
function TrackPage({ orders, activeOrder, setActiveOrder }) {
  const [inputId, setInputId] = useState("");
  const [searched, setSearched] = useState(null);

  const displayOrder = searched || activeOrder;

  const search = () => {
    const found = orders.find(o => o.id === inputId.trim().toUpperCase());
    setSearched(found || null);
    if (!found) alert("Order not found. Check the ID.");
  };

  return (
    <div style={styles.trackWrap}>
      <div style={styles.trackHeader}>
        <h1 style={styles.shopTitle}>Track Your Order</h1>
        <div style={styles.trackSearchRow}>
          <input placeholder="Enter Order ID (e.g. BMS-123456)" value={inputId}
            onChange={e => setInputId(e.target.value)}
            style={{ ...styles.searchInput, width: 260 }} />
          <button onClick={search} style={styles.btnPrimary}>Track</button>
        </div>
      </div>

      {orders.length > 0 && (
        <div style={styles.orderList}>
          <div style={{ fontSize: 12, color: "#666", fontWeight: 700, letterSpacing: "0.1em", marginBottom: 12 }}>RECENT ORDERS</div>
          {orders.map(o => (
            <div key={o.id} onClick={() => setActiveOrder(o)} style={{ ...styles.orderCard, ...(displayOrder?.id === o.id ? styles.orderCardActive : {}) }}>
              <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center" }}>
                <div>
                  <div style={{ fontSize: 14, fontWeight: 700, color: "#F5A623" }}>{o.id}</div>
                  <div style={{ fontSize: 12, color: "#888", marginTop: 2 }}>
                    {o.items.length} item(s) · {formatINR(o.total)}
                  </div>
                </div>
                <div style={{ ...styles.statusPill, background: o.status === 4 ? "#2d5a3d" : "#3d3d1a" }}>
                  {ORDER_STATUSES[o.status]?.icon} {ORDER_STATUSES[o.status]?.label}
                </div>
              </div>
            </div>
          ))}
        </div>
      )}

      {displayOrder && (
        <div style={styles.trackCard}>
          <div style={styles.trackCardHeader}>
            <div>
              <div style={{ fontSize: 20, fontWeight: 900, color: "#F5A623" }}>{displayOrder.id}</div>
              <div style={{ fontSize: 13, color: "#888" }}>Delivery to: {displayOrder.area}, Hyderabad</div>
            </div>
            <div style={{ textAlign: "right" }}>
              <div style={{ fontSize: 20, fontWeight: 700, color: "#F0EDE8" }}>{formatINR(displayOrder.total)}</div>
              <div style={{ fontSize: 12, color: "#888" }}>{displayOrder.items.length} item(s)</div>
            </div>
          </div>

          {/* Progress Bar */}
          <div style={styles.progressWrap}>
            <div style={{ ...styles.progressBar, width: `${(displayOrder.status / 4) * 100}%` }} />
          </div>

          {/* Status Steps */}
          <div style={styles.statusSteps}>
            {ORDER_STATUSES.map((s, i) => (
              <div key={s.key} style={styles.statusStep}>
                <div style={{ ...styles.statusDot, ...(i <= displayOrder.status ? styles.statusDotActive : {}), ...(i === displayOrder.status ? styles.statusDotCurrent : {}) }}>
                  {i < displayOrder.status ? <Icon name="check" size={12} /> : s.icon}
                </div>
                <div style={{ marginTop: 8 }}>
                  <div style={{ fontSize: 12, fontWeight: 700, color: i <= displayOrder.status ? "#F5A623" : "#555" }}>{s.label}</div>
                  <div style={{ fontSize: 10, color: "#555", marginTop: 2 }}>{s.desc}</div>
                </div>
              </div>
            ))}
          </div>

          {/* Items in order */}
          <div style={styles.trackItems}>
            {displayOrder.items.map(item => (
              <div key={item.id} style={styles.trackItem}>
                <span style={{ fontSize: 20 }}>{item.icon}</span>
                <span style={{ color: "#F0EDE8", fontSize: 13 }}>{item.name}</span>
                <span style={{ color: "#888", fontSize: 12 }}>{item.qty} {item.unit}(s)</span>
                <span style={{ color: "#F5A623", marginLeft: "auto", fontSize: 13, fontWeight: 700 }}>{formatINR(item.price * item.qty)}</span>
              </div>
            ))}
          </div>

          {/* Driver info (shown when in transit) */}
          {displayOrder.status >= 3 && (
            <div style={styles.driverCard}>
              <div style={styles.driverAvatar}>🚚</div>
              <div>
                <div style={{ fontWeight: 700, color: "#F0EDE8" }}>Ravi Kumar</div>
                <div style={{ fontSize: 12, color: "#888" }}>TS-09 AB 1234 · Medium Truck · 8 tons</div>
              </div>
              <button style={styles.callBtn}><Icon name="phone" size={16} /> Call Driver</button>
            </div>
          )}
        </div>
      )}

      {orders.length === 0 && !displayOrder && (
        <div style={styles.emptyCart}>
          <div style={{ fontSize: 64 }}>📦</div>
          <div style={styles.emptyCartTitle}>No orders yet</div>
          <div style={styles.emptyCartDesc}>Place an order to track it here in real-time</div>
        </div>
      )}
    </div>
  );
}

// ── ADMIN PAGE ─────────────────────────────────────────────────────
function AdminPage({ orders, materials }) {
  const [tab, setTab] = useState("overview");
  const totalRevenue = orders.reduce((s, o) => s + o.total, 0);
  const delivered = orders.filter(o => o.status === 4).length;

  return (
    <div style={styles.adminWrap}>
      <div style={styles.adminHeader}>
        <div>
          <h1 style={styles.shopTitle}>Admin Dashboard</h1>
          <div style={{ fontSize: 13, color: "#666" }}>BMS Operations Centre · Hyderabad</div>
        </div>
        <div style={styles.adminBadge}>🟢 LIVE</div>
      </div>

      {/* Tabs */}
      <div style={styles.adminTabs}>
        {["overview", "orders", "materials"].map(t => (
          <button key={t} onClick={() => setTab(t)}
            style={{ ...styles.adminTab, ...(tab === t ? styles.adminTabActive : {}) }}>
            {t.charAt(0).toUpperCase() + t.slice(1)}
          </button>
        ))}
      </div>

      {tab === "overview" && (
        <>
          {/* KPI Cards */}
          <div style={styles.kpiGrid}>
            {[
              { label: "Total Revenue", val: formatINR(totalRevenue), icon: "💰", color: "#F5A623" },
              { label: "Total Orders", val: orders.length, icon: "📦", color: "#C3A6FF" },
              { label: "Delivered", val: delivered, icon: "✅", color: "#98FB98" },
              { label: "Active Orders", val: orders.filter(o => o.status > 0 && o.status < 4).length, icon: "🚚", color: "#87CEEB" },
              { label: "Materials Listed", val: materials.length, icon: "🪨", color: "#FF8C94" },
              { label: "Avg Order Value", val: orders.length ? formatINR(Math.round(totalRevenue / orders.length)) : "₹0", icon: "📊", color: "#FFB347" },
            ].map(k => (
              <div key={k.label} style={styles.kpiCard}>
                <div style={{ fontSize: 28 }}>{k.icon}</div>
                <div style={{ fontSize: 28, fontWeight: 900, color: k.color, marginTop: 8 }}>{k.val}</div>
                <div style={{ fontSize: 12, color: "#666", marginTop: 4 }}>{k.label}</div>
              </div>
            ))}
          </div>

          {/* Material breakdown */}
          <div style={{ marginTop: 32 }}>
            <div style={styles.cartSectionTitle}>Top Materials by Price</div>
            <div style={styles.barChart}>
              {[...materials].sort((a, b) => b.price - a.price).slice(0, 5).map(m => (
                <div key={m.id} style={styles.barRow}>
                  <div style={{ width: 100, fontSize: 12, color: "#aaa", textAlign: "right", paddingRight: 12 }}>{m.icon} {m.name}</div>
                  <div style={styles.barTrack}>
                    <div style={{ ...styles.barFill, width: `${(m.price / 2200) * 100}%`, background: m.color }} />
                  </div>
                  <div style={{ fontSize: 12, color: "#F5A623", paddingLeft: 10, minWidth: 70 }}>{formatINR(m.price)}/{m.unit}</div>
                </div>
              ))}
            </div>
          </div>
        </>
      )}

      {tab === "orders" && (
        <div>
          {orders.length === 0 ? (
            <div style={styles.emptyCart}>
              <div style={{ fontSize: 48 }}>📋</div>
              <div style={styles.emptyCartTitle}>No orders yet</div>
            </div>
          ) : (
            <div style={{ display: "flex", flexDirection: "column", gap: 12 }}>
              {orders.map(o => (
                <div key={o.id} style={styles.adminOrderRow}>
                  <div style={{ minWidth: 120 }}>
                    <div style={{ color: "#F5A623", fontWeight: 700, fontSize: 14 }}>{o.id}</div>
                    <div style={{ color: "#777", fontSize: 12 }}>{o.placedAt?.toLocaleTimeString?.() || "Just now"}</div>
                  </div>
                  <div style={{ flex: 1 }}>
                    <div style={{ color: "#F0EDE8", fontSize: 13 }}>{o.name}</div>
                    <div style={{ color: "#777", fontSize: 12 }}>{o.area} · {o.slot}</div>
                  </div>
                  <div style={{ color: "#F5A623", fontWeight: 700 }}>{formatINR(o.total)}</div>
                  <div style={{ ...styles.statusPill, background: o.status === 4 ? "#2d5a3d" : o.status >= 3 ? "#1a3a4a" : "#3d3d1a" }}>
                    {ORDER_STATUSES[o.status]?.icon} {ORDER_STATUSES[o.status]?.label}
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>
      )}

      {tab === "materials" && (
        <div style={styles.materialGrid}>
          {materials.map(m => (
            <div key={m.id} style={{ ...styles.materialCard }}>
              <div style={{ ...styles.materialEmoji, background: m.color + "18" }}>{m.icon}</div>
              <div style={styles.materialName}>{m.name}</div>
              <div style={styles.materialPrice}>{formatINR(m.price)} <span style={styles.materialUnit}>/ {m.unit}</span></div>
              <div style={styles.materialDesc}>{m.desc}</div>
              <div style={{ display: "flex", gap: 8, marginTop: 12 }}>
                <div style={{ ...styles.statusPill, background: "#1a3a1a", color: "#7fff7f", fontSize: 10 }}>✅ Active</div>
                <div style={{ ...styles.statusPill, background: "#1a1a3a", color: "#9fa0ff", fontSize: 10 }}>Min: {m.minQty} {m.unit}</div>
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}

// ── STYLES ────────────────────────────────────────────────────────
const C = {
  bg: "#0D0D0D",
  surface: "#141414",
  surface2: "#1A1A1A",
  border: "#2A2A2A",
  amber: "#F5A623",
  gold: "#E8C547",
  text: "#F0EDE8",
  muted: "#888",
  danger: "#D4380D",
};

const styles = {
  root: { background: C.bg, color: C.text, minHeight: "100vh", fontFamily: "'DM Sans', 'Segoe UI', sans-serif" },
  toast: { position: "fixed", top: 80, right: 24, padding: "12px 20px", borderRadius: 10, color: "#000", fontWeight: 700, fontSize: 14, zIndex: 9999, boxShadow: "0 8px 24px rgba(0,0,0,0.4)", animation: "fadeIn 0.3s" },
  nav: { position: "sticky", top: 0, zIndex: 100, background: "rgba(13,13,13,0.95)", backdropFilter: "blur(20px)", borderBottom: `1px solid ${C.border}`, padding: "0 32px", display: "flex", alignItems: "center", justifyContent: "space-between", height: 64 },
  navLogo: { display: "flex", alignItems: "center", gap: 10, cursor: "pointer" },
  navLogoIcon: { fontSize: 24, filter: "drop-shadow(0 0 8px #F5A623)" },
  navBrand: { fontSize: 22, fontWeight: 900, color: C.amber, letterSpacing: "0.12em", lineHeight: 1 },
  navTagline: { fontSize: 9, color: C.muted, letterSpacing: "0.2em", marginTop: 1 },
  navLinks: { display: "flex", alignItems: "center", gap: 4 },
  navLink: { display: "flex", alignItems: "center", gap: 6, background: "none", border: "none", color: C.muted, fontSize: 13, padding: "8px 14px", borderRadius: 8, cursor: "pointer", fontFamily: "inherit", transition: "all 0.2s" },
  navLinkActive: { background: `${C.amber}18`, color: C.amber },
  cartBtn: { position: "relative", background: `${C.amber}18`, border: `1px solid ${C.amber}44`, color: C.amber, borderRadius: 8, padding: "8px 14px", cursor: "pointer", marginLeft: 8 },
  cartBadge: { position: "absolute", top: -6, right: -6, background: C.danger, color: "#fff", borderRadius: "50%", width: 18, height: 18, fontSize: 10, fontWeight: 700, display: "flex", alignItems: "center", justifyContent: "center" },
  pageWrap: { minHeight: "calc(100vh - 64px)" },
  hero: { position: "relative", background: `linear-gradient(135deg, #1A1200 0%, #0D0D0D 50%, #0A0A14 100%)`, padding: "80px 48px 0", overflow: "hidden", borderBottom: `1px solid ${C.border}` },
  heroGrain: { position: "absolute", inset: 0, backgroundImage: "url(\"data:image/svg+xml,%3Csvg viewBox='0 0 200 200' xmlns='http://www.w3.org/2000/svg'%3E%3Cfilter id='n'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='0.75' numOctaves='4' stitchTiles='stitch'/%3E%3C/filter%3E%3Crect width='100%25' height='100%25' filter='url(%23n)' opacity='0.04'/%3E%3C/svg%3E\")", opacity: 0.5, pointerEvents: "none" },
  heroContent: { maxWidth: 700, position: "relative", zIndex: 1 },
  heroEyebrow: { fontSize: 12, color: C.amber, fontWeight: 700, letterSpacing: "0.15em", marginBottom: 20, background: `${C.amber}15`, display: "inline-block", padding: "6px 14px", borderRadius: 20, border: `1px solid ${C.amber}30` },
  heroTitle: { fontSize: "clamp(52px, 8vw, 88px)", fontWeight: 900, lineHeight: 0.95, margin: "0 0 24px", letterSpacing: "-0.02em", color: C.text },
  heroTitleAccent: { color: C.amber, display: "block" },
  heroDesc: { fontSize: 16, color: "#999", lineHeight: 1.7, marginBottom: 40, maxWidth: 500 },
  heroBtns: { display: "flex", gap: 16, flexWrap: "wrap" },
  heroStats: { display: "flex", gap: 0, marginTop: 64, borderTop: `1px solid ${C.border}`, marginLeft: -48, marginRight: -48, padding: "0 48px" },
  heroStat: { flex: 1, padding: "28px 24px", borderRight: `1px solid ${C.border}` },
  heroStatVal: { fontSize: 28, fontWeight: 900, color: C.amber },
  heroStatLabel: { fontSize: 12, color: C.muted, marginTop: 4 },
  section: { padding: "72px 48px" },
  sectionLabel: { fontSize: 11, color: C.amber, fontWeight: 700, letterSpacing: "0.2em", marginBottom: 12 },
  sectionTitle: { fontSize: 40, fontWeight: 900, color: C.text, marginBottom: 48, margin: "0 0 48px" },
  featureGrid: { display: "grid", gridTemplateColumns: "repeat(auto-fill, minmax(260px, 1fr))", gap: 20 },
  featureCard: { background: C.surface, border: `1px solid ${C.border}`, borderRadius: 16, padding: 28, transition: "border-color 0.2s" },
  featureIcon: { fontSize: 32, marginBottom: 16 },
  featureTitle: { fontSize: 16, fontWeight: 700, color: C.text, marginBottom: 8 },
  featureDesc: { fontSize: 14, color: C.muted, lineHeight: 1.6 },
  previewGrid: { display: "grid", gridTemplateColumns: "repeat(auto-fill, minmax(200px, 1fr))", gap: 16 },
  previewCard: { background: C.surface2, border: `1px solid ${C.border}`, borderRadius: 16, padding: 24, textAlign: "center" },
  previewIcon: { fontSize: 40, marginBottom: 12, display: "inline-block", padding: 16, borderRadius: 16 },
  previewName: { fontSize: 15, fontWeight: 700, color: C.text, marginBottom: 6 },
  previewPrice: { fontSize: 13, color: C.amber },
  ctaSection: { background: `linear-gradient(135deg, #1A1000 0%, #1A0A00 100%)`, padding: "72px 48px", borderTop: `1px solid ${C.border}` },
  ctaInner: { maxWidth: 600 },
  ctaTitle: { fontSize: 40, fontWeight: 900, color: C.text, marginBottom: 16 },
  ctaDesc: { fontSize: 16, color: C.muted, marginBottom: 32, lineHeight: 1.6 },
  btnPrimary: { background: C.amber, color: "#000", border: "none", borderRadius: 10, padding: "12px 24px", fontWeight: 800, fontSize: 14, cursor: "pointer", fontFamily: "inherit", letterSpacing: "0.02em", transition: "all 0.2s" },
  btnOutline: { background: "transparent", color: C.amber, border: `1.5px solid ${C.amber}`, borderRadius: 10, padding: "12px 24px", fontWeight: 700, fontSize: 14, cursor: "pointer", fontFamily: "inherit", transition: "all 0.2s" },
  shopWrap: { padding: "40px 48px" },
  shopHeader: { display: "flex", justifyContent: "space-between", alignItems: "flex-end", marginBottom: 28, flexWrap: "wrap", gap: 16 },
  shopTitle: { fontSize: 36, fontWeight: 900, color: C.text, margin: 0 },
  shopControls: { display: "flex", gap: 12, alignItems: "center" },
  searchInput: { background: C.surface2, border: `1px solid ${C.border}`, borderRadius: 10, padding: "10px 16px", color: C.text, fontSize: 14, fontFamily: "inherit", outline: "none" },
  filterRow: { display: "flex", gap: 8, marginBottom: 28, flexWrap: "wrap" },
  filterBtn: { background: C.surface2, border: `1px solid ${C.border}`, color: C.muted, borderRadius: 20, padding: "7px 18px", fontSize: 13, cursor: "pointer", fontFamily: "inherit", fontWeight: 600, transition: "all 0.2s" },
  filterBtnActive: { background: `${C.amber}22`, color: C.amber, border: `1px solid ${C.amber}` },
  materialGrid: { display: "grid", gridTemplateColumns: "repeat(auto-fill, minmax(240px, 1fr))", gap: 20 },
  materialCard: { background: C.surface, border: `1px solid ${C.border}`, borderRadius: 16, padding: 20, position: "relative", transition: "border-color 0.2s" },
  materialCardInCart: { border: `1.5px solid ${C.amber}55`, background: `${C.amber}08` },
  materialTag: { position: "absolute", top: 14, right: 14, fontSize: 9, background: `${C.amber}22`, color: C.amber, padding: "3px 8px", borderRadius: 8, fontWeight: 800, letterSpacing: "0.1em" },
  inCartBadge: { position: "absolute", top: 14, left: 14, fontSize: 9, background: "#2d5a2d", color: "#7fff7f", padding: "3px 8px", borderRadius: 8, fontWeight: 800 },
  materialEmoji: { fontSize: 36, marginBottom: 12, display: "inline-block", padding: 12, borderRadius: 12 },
  materialName: { fontSize: 16, fontWeight: 700, color: C.text, marginBottom: 6 },
  materialDesc: { fontSize: 12, color: C.muted, lineHeight: 1.5, marginBottom: 14, minHeight: 36 },
  materialPriceRow: { display: "flex", alignItems: "baseline", gap: 6, marginBottom: 14 },
  materialPrice: { fontSize: 22, fontWeight: 900, color: C.amber },
  materialUnit: { fontSize: 12, color: C.muted },
  qtyRow: { display: "flex", alignItems: "center", gap: 8, marginBottom: 12 },
  qtyBtn: { background: C.surface2, border: `1px solid ${C.border}`, color: C.text, borderRadius: 8, width: 32, height: 32, display: "flex", alignItems: "center", justifyContent: "center", cursor: "pointer", flexShrink: 0 },
  qtyInput: { background: C.surface2, border: `1px solid ${C.border}`, color: C.amber, borderRadius: 8, width: 54, height: 32, textAlign: "center", fontWeight: 700, fontSize: 14, fontFamily: "inherit" },
  qtyUnit: { fontSize: 12, color: C.muted },
  addBtn: { width: "100%", background: `${C.amber}18`, border: `1px solid ${C.amber}44`, color: C.amber, borderRadius: 10, padding: "10px", fontWeight: 700, cursor: "pointer", fontFamily: "inherit", fontSize: 13, display: "flex", alignItems: "center", justifyContent: "center", gap: 6, transition: "all 0.2s" },
  emptyCart: { display: "flex", flexDirection: "column", alignItems: "center", justifyContent: "center", padding: "100px 24px", gap: 16, textAlign: "center" },
  emptyCartTitle: { fontSize: 24, fontWeight: 700, color: C.text },
  emptyCartDesc: { fontSize: 15, color: C.muted },
  cartWrap: { padding: "40px 48px" },
  steps: { display: "flex", alignItems: "center", justifyContent: "center", gap: 0, marginBottom: 40 },
  stepItem: { display: "flex", alignItems: "center", gap: 0 },
  stepCircle: { width: 36, height: 36, borderRadius: "50%", background: C.surface2, border: `2px solid ${C.border}`, color: C.muted, fontSize: 14, fontWeight: 700, display: "flex", alignItems: "center", justifyContent: "center" },
  stepActive: { background: `${C.amber}22`, border: `2px solid ${C.amber}`, color: C.amber },
  stepDone: { background: "#2d5a2d", border: "2px solid #4CAF50", color: "#4CAF50" },
  stepLabel: { fontSize: 13, color: C.muted, marginLeft: 10, marginRight: 10 },
  stepLine: { width: 48, height: 2, background: C.border },
  cartLayout: { display: "grid", gridTemplateColumns: "1fr 340px", gap: 32 },
  cartLeft: { background: C.surface, border: `1px solid ${C.border}`, borderRadius: 16, padding: 28 },
  cartRight: { },
  cartSectionTitle: { fontSize: 18, fontWeight: 800, color: C.text, marginBottom: 20 },
  cartItem: { display: "flex", alignItems: "center", gap: 16, padding: "14px 0", borderBottom: `1px solid ${C.border}` },
  cartItemName: { fontSize: 15, fontWeight: 700, color: C.text },
  cartItemPrice: { fontSize: 12, color: C.muted, marginTop: 3 },
  cartItemTotal: { fontSize: 16, fontWeight: 700, color: C.amber, minWidth: 80, textAlign: "right" },
  trashBtn: { background: "none", border: "none", color: "#D4380D", cursor: "pointer", padding: 4 },
  summarCard: { background: C.surface, border: `1px solid ${C.border}`, borderRadius: 16, padding: 24, position: "sticky", top: 80 },
  summaryDivider: { height: 1, background: C.border, margin: "16px 0" },
  freeDeliveryBadge: { marginTop: 12, background: "#1a3a1a", color: "#7fff7f", borderRadius: 8, padding: "8px 12px", fontSize: 13, textAlign: "center" },
  freeDeliveryHint: { marginTop: 12, background: "#2a1a00", color: "#F5A623", borderRadius: 8, padding: "8px 12px", fontSize: 12, textAlign: "center" },
  formGrid: { display: "grid", gridTemplateColumns: "1fr 1fr", gap: 16 },
  formGroup: { display: "flex", flexDirection: "column", gap: 6 },
  formLabel: { fontSize: 12, color: C.muted, fontWeight: 700, letterSpacing: "0.05em" },
  formInput: { background: C.surface2, border: `1px solid ${C.border}`, borderRadius: 10, padding: "10px 14px", color: C.text, fontSize: 14, fontFamily: "inherit", outline: "none" },
  formInputError: { border: "1px solid #D4380D" },
  formError: { fontSize: 11, color: "#D4380D" },
  paymentOptions: { display: "flex", flexDirection: "column", gap: 12 },
  payOpt: { display: "flex", alignItems: "center", gap: 14, background: C.surface2, border: `1px solid ${C.border}`, borderRadius: 12, padding: 16, cursor: "pointer", transition: "all 0.2s" },
  payOptActive: { border: `1.5px solid ${C.amber}`, background: `${C.amber}0a` },
  trackWrap: { padding: "40px 48px" },
  trackHeader: { display: "flex", justifyContent: "space-between", alignItems: "flex-end", marginBottom: 28, flexWrap: "wrap", gap: 16 },
  trackSearchRow: { display: "flex", gap: 10 },
  orderList: { display: "flex", flexDirection: "column", gap: 10, marginBottom: 28 },
  orderCard: { background: C.surface, border: `1px solid ${C.border}`, borderRadius: 12, padding: "14px 18px", cursor: "pointer", transition: "all 0.2s" },
  orderCardActive: { border: `1.5px solid ${C.amber}`, background: `${C.amber}08` },
  statusPill: { fontSize: 11, fontWeight: 700, padding: "5px 10px", borderRadius: 20, color: "#E8C547", background: "#3d3d1a", whiteSpace: "nowrap" },
  trackCard: { background: C.surface, border: `1px solid ${C.amber}44`, borderRadius: 20, padding: 28 },
  trackCardHeader: { display: "flex", justifyContent: "space-between", alignItems: "flex-start", marginBottom: 24 },
  progressWrap: { height: 4, background: C.surface2, borderRadius: 4, marginBottom: 32 },
  progressBar: { height: 4, background: `linear-gradient(90deg, ${C.amber}, ${C.gold})`, borderRadius: 4, transition: "width 0.8s ease" },
  statusSteps: { display: "flex", justifyContent: "space-between", marginBottom: 28 },
  statusStep: { display: "flex", flexDirection: "column", alignItems: "center", flex: 1, textAlign: "center" },
  statusDot: { width: 36, height: 36, borderRadius: "50%", background: C.surface2, border: `2px solid ${C.border}`, display: "flex", alignItems: "center", justifyContent: "center", fontSize: 14, color: C.muted, transition: "all 0.5s" },
  statusDotActive: { background: "#2d3a1a", border: `2px solid ${C.amber}`, color: C.amber },
  statusDotCurrent: { background: `${C.amber}22`, border: `2px solid ${C.amber}`, color: C.amber, boxShadow: `0 0 12px ${C.amber}55` },
  trackItems: { display: "flex", flexDirection: "column", gap: 8, marginBottom: 20, background: C.surface2, borderRadius: 12, padding: 16 },
  trackItem: { display: "flex", alignItems: "center", gap: 12, fontSize: 14 },
  driverCard: { display: "flex", alignItems: "center", gap: 16, background: "#1a1a2a", border: "1px solid #2a2a4a", borderRadius: 12, padding: 16, marginTop: 8 },
  driverAvatar: { fontSize: 32, background: "#2a2a4a", borderRadius: 12, padding: "8px 12px" },
  callBtn: { marginLeft: "auto", background: `${C.amber}18`, border: `1px solid ${C.amber}44`, color: C.amber, borderRadius: 8, padding: "8px 16px", cursor: "pointer", fontFamily: "inherit", fontWeight: 700, fontSize: 13, display: "flex", alignItems: "center", gap: 6 },
  adminWrap: { padding: "40px 48px" },
  adminHeader: { display: "flex", justifyContent: "space-between", alignItems: "flex-start", marginBottom: 28 },
  adminBadge: { background: "#1a3a1a", color: "#7fff7f", padding: "6px 14px", borderRadius: 20, fontSize: 12, fontWeight: 700, border: "1px solid #2d5a2d" },
  adminTabs: { display: "flex", gap: 4, background: C.surface, borderRadius: 12, padding: 4, marginBottom: 32, width: "fit-content" },
  adminTab: { background: "none", border: "none", color: C.muted, padding: "8px 20px", borderRadius: 9, cursor: "pointer", fontFamily: "inherit", fontWeight: 600, fontSize: 14, transition: "all 0.2s" },
  adminTabActive: { background: `${C.amber}22`, color: C.amber },
  kpiGrid: { display: "grid", gridTemplateColumns: "repeat(auto-fill, minmax(160px, 1fr))", gap: 16 },
  kpiCard: { background: C.surface, border: `1px solid ${C.border}`, borderRadius: 16, padding: 24, textAlign: "center" },
  barChart: { display: "flex", flexDirection: "column", gap: 14 },
  barRow: { display: "flex", alignItems: "center", gap: 0 },
  barTrack: { flex: 1, height: 28, background: C.surface2, borderRadius: 6, overflow: "hidden" },
  barFill: { height: "100%", borderRadius: 6, transition: "width 1s ease", opacity: 0.75 },
  adminOrderRow: { display: "flex", alignItems: "center", gap: 20, background: C.surface, border: `1px solid ${C.border}`, borderRadius: 12, padding: "16px 20px" },
};

const globalStyles = `
  @import url('https://fonts.googleapis.com/css2?family=DM+Sans:wght@400;500;600;700;800;900&display=swap');
  * { box-sizing: border-box; margin: 0; padding: 0; }
  input[type=number]::-webkit-inner-spin-button { -webkit-appearance: none; }
  select option { background: #1A1A1A; color: #F0EDE8; }
  @keyframes fadeIn { from { opacity: 0; transform: translateY(-10px); } to { opacity: 1; transform: translateY(0); } }
  button:hover { opacity: 0.88; }
  ::-webkit-scrollbar { width: 6px; } ::-webkit-scrollbar-track { background: #0D0D0D; } ::-webkit-scrollbar-thumb { background: #333; border-radius: 3px; }
`;
