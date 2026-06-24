import React, { useState, useMemo } from "react";
import logoSrc from "../src/assets/image/logo.jpg";
import bannerSrc from "../src/assets/image/banner.png";


// Menu dish photos — replace each file in src/assets/image/menu/ with your
// own photo of that dish (same filename, or update the import path here).
import smokyJollofImg from "../src/assets/image/menu/Smoky-Party-Jollof.jpeg";
import jollofChickenTrayImg from "../src/assets/image/menu/Jollof-Grilled-Chicken-Tray.jpeg";
import nativeRiceGoatImg from "../src/assets/image/menu/Native-Rice-Stewed-Goat-Meat.jpeg";
import efoRiroImg from "../src/assets/image/menu/Efo-Riro-Swallow.jpeg";
import OkoroImg from "../src/assets/image/menu/swallow-okoro.jpeg";
import catfishPepperSoupImg from "../src/assets/image/menu/cat-fish-perpper-soup.jpeg";

import wholeGrilledChickenImg from "../src/assets/image/menu/Whole-Grilled-Chicken.jpeg";
import suyaSkewersImg from "../src/assets/image/menu/Suya-Beef-Skewers.jpeg";
import grilledTurkeyWingsImg from "../src/assets/image/menu/Grilled-Turkey-Wings.jpeg";
import asunImg from "../src/assets/image/menu/Asun-Spiced-Goat-Meat.jpeg";
import chickenShawarmaImg from "../src/assets/image/menu/Classic-Chicken-Shawarma.jpeg";
import beefShawarmaImg from "../src/assets/image/menu/Beef-Shawarma-Supreme.jpeg";
import chapmanImg from "../src/assets/image/menu/Chapman.jpeg";
import zoboImg from "../src/assets/image/menu/zobo.jpeg";
import softDrinkImg from "../src/assets/image/menu/Chilled-Soft-Drink.png";


/* ---------- TYPES ---------- */

type MenuCategory = "Rice & Swallow" | "Grills" | "Shawarma" | "Drinks";
type CategoryFilter = "All" | MenuCategory;
type MenuTag = "Best Seller" | "Spicy" | "Party Pack" | null;

interface MenuItem {
  id: number;
  name: string;
  cat: MenuCategory;
  price: number;
  priceMax?: number; // when set, item is shown/ordered as a "price – priceMax" range
  tag: MenuTag;
  desc: string;
  image: string;
}

type CateringPackageId = "small" | "medium" | "large";

interface CateringPackage {
  id: CateringPackageId;
  name: string;
  range: string;
  desc: string;
  icon: string;
}

interface CateringFormState {
  name: string;
  phone: string;
  package: CateringPackageId;
  date: string;
  guests: string;
  details: string;
}

/* ---------- DATA ---------- */

const CATEGORIES: CategoryFilter[] = ["All", "Rice & Swallow", "Grills", "Shawarma", "Drinks"];

const MENU: MenuItem[] = [
  { id: 1, name: "Smoky Party Jollof", cat: "Rice & Swallow", price: 3500, tag: "Best Seller", desc: "Slow-smoked jollof rice, deep tomato base, a side of fried plantain.", image: smokyJollofImg },
  { id: 2, name: "Jollof + Grilled Chicken Tray", cat: "Rice & Swallow", price: 5500, tag: "Best Seller", desc: "Full tray jollof topped with two pieces of charcoal-grilled chicken.", image: jollofChickenTrayImg },
  { id: 3, name: "Native Rice & Stewed Goat Meat", cat: "Rice & Swallow", price: 4500, tag: null, desc: "Palm-oil native rice, slow-stewed goat meat, ata-rodo pepper sauce.", image: nativeRiceGoatImg },
  { id: 4, name: "Efo Riro + Swallow", cat: "Rice & Swallow", price: 4000, tag: null, desc: "Vegetable stew with assorted meat and fish, served with your pick of swallow.", image: efoRiroImg },
  { id: 5, name: "Okoro + Swallow", cat: "Rice & Swallow", price: 4000, tag: null, desc: "Okoro stew with fish, served with your pick of swallow.", image: OkoroImg },
  { id: 6, name: "Catfish Pepper Soup", cat: "Rice & Swallow", price: 4500, tag: "Spicy", desc: "Fresh catfish simmered in a hot, aromatic pepper soup spice blend.", image: catfishPepperSoupImg },
  { id: 7, name: "Grilled Chicken Wings", cat: "Grills", price: 2000, priceMax: 7000, tag: "Best Seller", desc: "Marinated overnight, charcoal-grilled to order, pepper sauce on the side.", image: wholeGrilledChickenImg },
  { id: 8, name: "Suya Beef Skewers (10pcs)", cat: "Grills", price: 4000, tag: null, desc: "Hand-cut beef, yaji spice, grilled and dusted fresh.", image: suyaSkewersImg },
  { id: 9, name: "Grilled Turkey Wings", cat: "Grills", price: 5000, tag: null, desc: "Smoky turkey wings, basted in pepper-chilli glaze.", image: grilledTurkeyWingsImg },
  { id: 10, name: "Asun (Spiced Goat Meat)", cat: "Grills", price: 5500, tag: "Spicy", desc: "Diced goat meat, charred and tossed in onions and scotch bonnet.", image: asunImg },
  { id: 11, name: "Classic Chicken Shawarma", cat: "Shawarma", price: 2500, tag: "Best Seller", desc: "Grilled chicken, fresh slaw, garlic sauce, wrapped hot and tight.", image: chickenShawarmaImg },
  { id: 12, name: "Beef Shawarma Supreme", cat: "Shawarma", price: 2500, tag: null, desc: "Loaded beef shawarma with extra cheese and chilli sauce.", image: beefShawarmaImg },

  { id: 13, name: "Chapman", cat: "Drinks", price: 1500, tag: null, desc: "House-mixed Chapman, chilled and garnished with fresh cucumber.", image: chapmanImg },
  { id: 14, name: "Zobo (Hibiscus Drink)", cat: "Drinks", price: 1000, tag: null, desc: "Spiced zobo, served ice cold, ginger and pineapple notes.", image: zoboImg },
  { id: 15, name: "Chilled Soft Drink", cat: "Drinks", price: 500, tag: null, desc: "Bottled soft drink, served well chilled.", image: softDrinkImg },
];

const CATERING_PACKAGES: CateringPackage[] = [
  { id: "small", name: "Small Gathering", range: "20 – 50 guests", desc: "Birthdays, naming ceremonies, small office lunches.", icon: "🎂" },
  { id: "medium", name: "Mid-Size Event", range: "50 – 150 guests", desc: "Weddings, anniversaries, church & community events.", icon: "💍" },
  { id: "large", name: "Large Event", range: "150+ guests", desc: "Corporate functions, large weddings, festivals.", icon: "🎉" },
];

const WHATSAPP_NUMBER = "+2347047689712";

const formatNaira = (n: number): string => `₦${n.toLocaleString("en-NG")}`;

const formatItemPrice = (item: MenuItem): string =>
  item.priceMax ? `${formatNaira(item.price)} – ${formatNaira(item.priceMax)}` : formatNaira(item.price);

function buildWhatsAppMenuItemMessage(item: MenuItem): string {
  const text = `Hello iFood by Chef K! I'd like to order:\n\n${item.name} — ${formatItemPrice(item)}\n\nDelivery address:`;
  return `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(text)}`;
}

function buildWhatsAppGeneralOrderMessage(): string {
  const text = "Hello iFood by Chef K! I'd like to place an order. Here's what I'm looking for:";
  return `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(text)}`;
}

function buildWhatsAppCateringMessage(form: CateringFormState): string {
  const pkg = CATERING_PACKAGES.find((p) => p.id === form.package);
  const text = [
    "Hello iFood by Chef K! I'd like to request catering for an event:",
    "",
    `Name: ${form.name}`,
    `Phone: ${form.phone}`,
    `Package: ${pkg ? pkg.name : ""}`,
    `Event date: ${form.date}`,
    `Estimated guests: ${form.guests}`,
    `Details: ${form.details}`,
  ].join("\n");
  return `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(text)}`;
}

function App() {
  const [activeCat, setActiveCat] = useState<CategoryFilter>("All");
  const [cateringForm, setCateringForm] = useState<CateringFormState>({
    name: "", phone: "", package: "small", date: "", guests: "", details: "",
  });
  const [cateringSent, setCateringSent] = useState<boolean>(false);

  const filteredMenu: MenuItem[] = useMemo(
    () => (activeCat === "All" ? MENU : MENU.filter((m) => m.cat === activeCat)),
    [activeCat]
  );

  function handleCateringSubmit(e: React.FormEvent<HTMLFormElement>): void {
    e.preventDefault();
    setCateringSent(true);
  }

  return (
    <>
      <section id="center">
        <div className="min-h-screen bg-[#FFFBF4] text-[#2B2520] font-body">
          {/* Google Fonts */}
          <style>{`
            @import url('https://fonts.googleapis.com/css2?family=Baloo+2:wght@500;600;700;800&family=Inter:wght@400;500;600;700;800&display=swap');
            .font-display { font-family: 'Baloo 2', system-ui, sans-serif; }
            .font-body { font-family: 'Inter', system-ui, sans-serif; }
            @media (prefers-reduced-motion: reduce) {
              * { animation-duration: 0.01ms !important; animation-iteration-count: 1 !important; transition-duration: 0.01ms !important; }
            }
            .leaf-spin { animation: leafSpin 6s linear infinite; }
            @keyframes leafSpin { from { transform: rotate(0deg); } to { transform: rotate(360deg); } }
          `}</style>

          {/* ---------- NAV ---------- */}
          <header className="sticky top-0 z-40 bg-[#FFFBF4]/95 backdrop-blur-sm border-b-2 border-[#F1E7D6]">
            <div className="max-w-6xl mx-auto px-4 sm:px-6 h-16 sm:h-20 flex items-center justify-between gap-3">
              <div className="flex items-center gap-2.5 min-w-0">
                <img src={logoSrc} alt="iFood by Chef K logo" className="w-11 h-11 sm:w-14 sm:h-14 rounded-full object-cover flex-shrink-0" />
                <div className="min-w-0">
                  <p className="font-display font-extrabold text-lg sm:text-xl text-[#1E7A34] leading-none truncate">iFood <span className="text-[#F5821F]">by Chef K</span></p>
                  <p className="text-[10px] sm:text-xs text-[#6B5F50] font-medium truncate">Shawarma · Grills · Rice · Drinks</p>
                </div>
              </div>

              <nav className="hidden md:flex items-center gap-7 font-semibold text-sm text-[#2B2520]">
                <a href="#menu" className="hover:text-[#F5821F] transition-colors">Menu</a>
                <a href="#catering" className="hover:text-[#F5821F] transition-colors">Catering</a>
                <a href="#about" className="hover:text-[#F5821F] transition-colors">About</a>
                <a href="#contact" className="hover:text-[#F5821F] transition-colors">Contact</a>
              </nav>

              <a
                href={`https://wa.me/${WHATSAPP_NUMBER}`}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 bg-[#1E7A34] hover:bg-[#176228] text-white font-display font-bold text-sm px-4 sm:px-5 py-2.5 rounded-full transition-colors focus:outline-none focus-visible:ring-2 focus-visible:ring-offset-2 focus-visible:ring-[#1E7A34]"
              >
                <span aria-hidden="true"><i className="fa-brands fa-whatsapp fa-lg"></i></span>
                <span className="hidden sm:inline">Order on WhatsApp</span>
                <span className="sm:hidden">Order</span>
              </a>
            </div>
          </header>

          {/* ---------- HERO ---------- */}
          <section className="relative">
            <div className="max-w-6xl mx-auto px-4 sm:px-6 pt-6 sm:pt-10">
              <div className="relative rounded-[24px] sm:rounded-[32px] overflow-hidden shadow-[0_8px_0_0_#1E7A34]">
                <img
                  src={bannerSrc}
                  alt="iFood by Chef K — grilled chicken and smoky jollof rice, now open. All kinds of foods and pastries, for any kind of occasion or event. Branch at Ikorodu Adamo, Mojoda Bus-stop."
                  className="w-full h-auto block"
                />
              </div>
            </div>

            <div className="max-w-6xl mx-auto px-4 sm:px-6 mt-6 sm:mt-8">
              <div className="flex flex-col sm:flex-row items-stretch sm:items-center gap-3 sm:gap-4">
                <a
                  href={buildWhatsAppGeneralOrderMessage()}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex-1 text-center bg-[#F5821F] hover:bg-[#E07016] text-white font-display font-bold text-base sm:text-lg px-6 py-4 rounded-2xl shadow-[0_4px_0_0_#C8631A] transition-colors focus:outline-none focus-visible:ring-2 focus-visible:ring-offset-2 focus-visible:ring-[#F5821F]"
                >
                  Order food now <span aria-hidden="true">→</span>
                </a>
                <a
                  href="#catering"
                  className="flex-1 text-center bg-white border-2 border-[#1E7A34] text-[#1E7A34] hover:bg-[#1E7A34] hover:text-white font-display font-bold text-base sm:text-lg px-6 py-4 rounded-2xl transition-colors focus:outline-none focus-visible:ring-2 focus-visible:ring-offset-2 focus-visible:ring-[#1E7A34]"
                >
                  Book catering for an event
                </a>
              </div>
            </div>
          </section>

          {/* ---------- TRUST STRIP ---------- */}
          <section className="max-w-6xl mx-auto px-4 sm:px-6 mt-10 sm:mt-14">
            <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 sm:gap-4">
              {[
                { icon: "🔥", label: "Charcoal-grilled fresh" },
                { icon: "📍", label: "Ikorodu Adamo, Mojoda" },
                { icon: "🎉", label: "Events & catering ready" },
                { icon: "⚡", label: "Fast WhatsApp ordering" },
              ].map((f) => (
                <div key={f.label} className="bg-white border-2 border-[#F1E7D6] rounded-2xl px-3 sm:px-4 py-3.5 flex items-center gap-2.5">
                  <span className="text-xl sm:text-2xl flex-shrink-0" aria-hidden="true">{f.icon}</span>
                  <span className="text-xs sm:text-sm font-semibold text-[#2B2520] leading-tight">{f.label}</span>
                </div>
              ))}
            </div>
          </section>

          {/* ---------- MENU ---------- */}
          <section id="menu" className="max-w-6xl mx-auto px-4 sm:px-6 mt-16 sm:mt-24">
            <div className="text-center max-w-2xl mx-auto">
              <p className="font-display font-bold text-[#F5821F] uppercase tracking-[0.18em] text-xs sm:text-sm mb-3 flex items-center justify-center gap-2">
                <span className="text-base">🌿</span> Fresh off the grill <span className="text-base">🌿</span>
              </p>
              <h2 className="font-display font-extrabold text-3xl sm:text-4xl md:text-5xl text-[#2B2520]">
                Our <span className="text-[#F5821F]">Menu</span>
              </h2>
              <p className="text-[#6B5F50] mt-3 text-sm sm:text-base">
                All kinds of foods and pastries — pick a category, then tap any dish to order it on WhatsApp.
              </p>
            </div>

            <div className="flex flex-wrap justify-center gap-2 sm:gap-3 mt-8">
              {CATEGORIES.map((cat) => (
                <button
                  key={cat}
                  onClick={() => setActiveCat(cat)}
                  className={`font-display font-semibold text-sm px-4 sm:px-5 py-2 rounded-full border-2 transition-colors focus:outline-none focus-visible:ring-2 focus-visible:ring-offset-2 focus-visible:ring-[#F5821F] ${
                    activeCat === cat
                      ? "bg-[#1E7A34] border-[#1E7A34] text-white"
                      : "bg-white border-[#F1E7D6] text-[#2B2520] hover:border-[#1E7A34]"
                  }`}
                >
                  {cat}
                </button>
              ))}
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5 sm:gap-6 mt-8 sm:mt-10">
              {filteredMenu.map((item) => (
                <div
                  key={item.id}
                  className="group relative bg-white rounded-[20px] border-2 border-[#F1E7D6] hover:border-[#F5821F] transition-colors duration-200 overflow-hidden shadow-[0_4px_0_0_#F1E7D6] hover:shadow-[0_4px_0_0_#F5821F]"
                >
                  {item.tag && (
                    <span
                      className={`absolute top-3 left-3 z-10 text-[10px] font-display font-bold uppercase tracking-wide px-2.5 py-1 rounded-full text-white ${
                        item.tag === "Spicy" ? "bg-[#C8222A]" : item.tag === "Party Pack" ? "bg-[#1E7A34]" : "bg-[#F5821F]"
                      }`}
                    >
                      {item.tag}
                    </span>
                  )}
                  <div className="h-44 sm:h-48 bg-[#FFF1DC] overflow-hidden flex items-center justify-center p-2">
                    <img
                      src={item.image}
                      alt={item.name}
                      className="max-w-full max-h-full w-auto h-auto object-contain group-hover:scale-105 transition-transform duration-300"
                    />
                  </div>
                  <div className="p-4 sm:p-5">
                    <h3 className="font-display font-bold text-[#2B2520] text-base sm:text-lg leading-snug">{item.name}</h3>
                    <p className="text-[#6B5F50] text-sm mt-1.5 leading-relaxed">{item.desc}</p>
                    <div className="flex items-center justify-between mt-4">
                      <span className="font-display font-extrabold text-[#1E7A34] text-lg">{formatItemPrice(item)}</span>
                      <a
                        href={buildWhatsAppMenuItemMessage(item)}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center gap-1.5 bg-[#2B2520] hover:bg-[#F5821F] text-white text-sm font-semibold px-4 py-2 rounded-full transition-colors duration-150 focus:outline-none focus-visible:ring-2 focus-visible:ring-offset-2 focus-visible:ring-[#F5821F]"
                      >
                        Order <span aria-hidden="true">→</span>
                      </a>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </section>

          {/* ---------- CATERING ---------- */}
          <section id="catering" className="mt-20 sm:mt-28 bg-[#1E7A34] relative overflow-hidden">
            <div className="absolute top-6 right-6 sm:right-10 opacity-20 leaf-spin" aria-hidden="true">
              <span className="text-7xl sm:text-9xl">🌿</span>
            </div>
            <div className="max-w-6xl mx-auto px-4 sm:px-6 py-16 sm:py-24 relative">
              <div className="text-center max-w-2xl mx-auto">
                <p className="font-display font-bold text-[#FFC93C] uppercase tracking-[0.18em] text-xs sm:text-sm mb-3">
                  For any kind of occasion or event
                </p>
                <h2 className="font-display font-extrabold text-3xl sm:text-4xl md:text-5xl text-white">
                  Catering &amp; <span className="text-[#FFC93C]">Events</span>
                </h2>
                <p className="text-white/80 mt-3 text-sm sm:text-base">
                  Weddings, birthdays, naming ceremonies, corporate functions — Chef K cooks for the whole party.
                </p>
              </div>

              <div className="grid sm:grid-cols-3 gap-4 sm:gap-5 mt-10 sm:mt-14">
                {CATERING_PACKAGES.map((pkg) => (
                  <button
                    key={pkg.id}
                    onClick={() => setCateringForm((f) => ({ ...f, package: pkg.id }))}
                    className={`text-left bg-white/10 hover:bg-white/15 border-2 rounded-2xl p-5 sm:p-6 transition-colors focus:outline-none focus-visible:ring-2 focus-visible:ring-offset-2 focus-visible:ring-white ${
                      cateringForm.package === pkg.id ? "border-[#FFC93C]" : "border-white/20"
                    }`}
                  >
                    <span className="text-3xl" aria-hidden="true">{pkg.icon}</span>
                    <p className="font-display font-bold text-white text-lg mt-2">{pkg.name}</p>
                    <p className="text-[#FFC93C] text-sm font-semibold mt-0.5">{pkg.range}</p>
                    <p className="text-white/75 text-sm mt-2 leading-relaxed">{pkg.desc}</p>
                  </button>
                ))}
              </div>

              <div className="mt-10 sm:mt-14 bg-white rounded-[24px] sm:rounded-[28px] p-5 sm:p-8 max-w-2xl mx-auto shadow-[0_6px_0_0_#176228]">
                {cateringSent ? (
                  <div className="text-center py-6">
                    <span className="text-5xl" aria-hidden="true">✅</span>
                    <h3 className="font-display font-bold text-xl text-[#2B2520] mt-3">Request ready to send</h3>
                    <p className="text-[#6B5F50] text-sm mt-2">
                      Tap below to send your event details to Chef K on WhatsApp — we usually reply within the hour.
                    </p>
                    <a
                      href={buildWhatsAppCateringMessage(cateringForm)}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-2 mt-5 bg-[#1E7A34] hover:bg-[#176228] text-white font-display font-bold px-6 py-3 rounded-full transition-colors"
                    >
                      Send on WhatsApp <span aria-hidden="true">→</span>
                    </a>
                    <button
                      onClick={() => setCateringSent(false)}
                      className="block mx-auto mt-4 text-sm text-[#6B5F50] underline hover:text-[#2B2520]"
                    >
                      Edit details
                    </button>
                  </div>
                ) : (
                  <form onSubmit={handleCateringSubmit} className="grid sm:grid-cols-2 gap-4">
                    <div className="sm:col-span-1">
                      <label htmlFor="c-name" className="block text-sm font-semibold text-[#2B2520] mb-1.5">Your name</label>
                      <input
                        id="c-name" required value={cateringForm.name}
                        onChange={(e) => setCateringForm((f) => ({ ...f, name: e.target.value }))}
                        className="w-full rounded-xl border-2 border-[#F1E7D6] px-3.5 py-2.5 text-sm focus:outline-none focus-visible:ring-2 focus-visible:ring-[#F5821F] focus:border-[#F5821F]"
                        placeholder="e.g. Tolu Adebayo"
                      />
                    </div>
                    <div className="sm:col-span-1">
                      <label htmlFor="c-phone" className="block text-sm font-semibold text-[#2B2520] mb-1.5">Phone number</label>
                      <input
                        id="c-phone" required value={cateringForm.phone}
                        onChange={(e) => setCateringForm((f) => ({ ...f, phone: e.target.value }))}
                        className="w-full rounded-xl border-2 border-[#F1E7D6] px-3.5 py-2.5 text-sm focus:outline-none focus-visible:ring-2 focus-visible:ring-[#F5821F] focus:border-[#F5821F]"
                        placeholder="08X XXX XXXX"
                      />
                    </div>
                    <div className="sm:col-span-1">
                      <label htmlFor="c-date" className="block text-sm font-semibold text-[#2B2520] mb-1.5">Event date</label>
                      <input
                        id="c-date" type="date" required value={cateringForm.date}
                        onChange={(e) => setCateringForm((f) => ({ ...f, date: e.target.value }))}
                        className="w-full rounded-xl border-2 border-[#F1E7D6] px-3.5 py-2.5 text-sm focus:outline-none focus-visible:ring-2 focus-visible:ring-[#F5821F] focus:border-[#F5821F]"
                      />
                    </div>
                    <div className="sm:col-span-1">
                      <label htmlFor="c-guests" className="block text-sm font-semibold text-[#2B2520] mb-1.5">Estimated guests</label>
                      <input
                        id="c-guests" required value={cateringForm.guests}
                        onChange={(e) => setCateringForm((f) => ({ ...f, guests: e.target.value }))}
                        className="w-full rounded-xl border-2 border-[#F1E7D6] px-3.5 py-2.5 text-sm focus:outline-none focus-visible:ring-2 focus-visible:ring-[#F5821F] focus:border-[#F5821F]"
                        placeholder="e.g. 80"
                      />
                    </div>
                    <div className="sm:col-span-2">
                      <label htmlFor="c-details" className="block text-sm font-semibold text-[#2B2520] mb-1.5">Tell us about the event</label>
                      <textarea
                        id="c-details" rows={3} value={cateringForm.details}
                        onChange={(e) => setCateringForm((f) => ({ ...f, details: e.target.value }))}
                        className="w-full rounded-xl border-2 border-[#F1E7D6] px-3.5 py-2.5 text-sm focus:outline-none focus-visible:ring-2 focus-visible:ring-[#F5821F] focus:border-[#F5821F] resize-none"
                        placeholder="Venue, preferred dishes, anything we should know..."
                      />
                    </div>
                    <div className="sm:col-span-2">
                      <button
                        type="submit"
                        className="w-full bg-[#F5821F] hover:bg-[#E07016] text-white font-display font-bold text-base px-6 py-3.5 rounded-full transition-colors focus:outline-none focus-visible:ring-2 focus-visible:ring-offset-2 focus-visible:ring-[#F5821F]"
                      >
                        Review request
                      </button>
                    </div>
                  </form>
                )}
              </div>
            </div>
          </section>

          {/* ---------- ABOUT ---------- */}
          <section id="about" className="max-w-6xl mx-auto px-4 sm:px-6 mt-20 sm:mt-28">
            <div className="grid sm:grid-cols-2 gap-8 sm:gap-12 items-center">
              <div>
                <p className="font-display font-bold text-[#F5821F] uppercase tracking-[0.18em] text-xs sm:text-sm mb-3 flex items-center gap-2">
                  <span className="text-base">🌿</span> Now open <span className="text-base">🌿</span>
                </p>
                <h2 className="font-display font-extrabold text-3xl sm:text-4xl text-[#2B2520]">
                  Made by <span className="text-[#1E7A34]">Chef K</span>, for every kind of gathering
                </h2>
                <p className="text-[#6B5F50] mt-4 text-sm sm:text-base leading-relaxed">
                  iFood started as one chef's kitchen and grew into the go-to spot for shawarma, grills,
                  jollof and pastries around Ikorodu. Whether it's a quick wrap on your way home or a full
                  spread for two hundred guests, every order leaves the kitchen the same way: fresh, hot, and
                  seasoned properly.
                </p>
                <div className="flex gap-4 mt-6">
                  <div className="relative inline-flex items-center justify-center w-24 h-24 rounded-full border-[3px] border-dashed border-[#C8222A] text-[#C8222A] font-display font-extrabold text-[11px] leading-tight text-center uppercase tracking-wide rotate-[-8deg] bg-white shadow-sm flex-shrink-0">
                    Best Quality<br />Now Open
                  </div>
                  <div className="flex-1 grid grid-cols-2 gap-3">
                    <div className="bg-[#FFF1DC] rounded-2xl p-3.5 text-center">
                      <p className="font-display font-extrabold text-2xl text-[#1E7A34]">5+</p>
                      <p className="text-xs text-[#6B5F50] font-medium">Years grilling</p>
                    </div>
                    <div className="bg-[#FFF1DC] rounded-2xl p-3.5 text-center">
                      <p className="font-display font-extrabold text-2xl text-[#1E7A34]">1000+</p>
                      <p className="text-xs text-[#6B5F50] font-medium">Happy customers</p>
                    </div>
                  </div>
                </div>
              </div>
              <div className="bg-white border-2 border-[#F1E7D6] rounded-[24px] p-6 sm:p-8">
                <p className="font-display font-bold text-[#2B2520] text-lg mb-4">Opening hours</p>
                {[
                  ["Monday – Friday", "9:00 AM – 9:00 PM"],
                  ["Saturday", "10:00 AM – 10:00 PM"],
                  ["Sunday", "12:00 PM – 9:00 PM"],
                ].map(([day, time]) => (
                  <div key={day} className="flex items-center justify-between py-2.5 border-b border-[#F1E7D6] last:border-0">
                    <span className="text-sm font-semibold text-[#2B2520]">{day}</span>
                    <span className="text-sm text-[#6B5F50]">{time}</span>
                  </div>
                ))}
                <div className="flex items-center justify-center my-2" aria-hidden="true">
                  <svg width="64" height="24" viewBox="0 0 64 24" fill="none">
                    <path d="M2 12 H54" stroke="#1E7A34" strokeWidth="3" strokeLinecap="round" strokeDasharray="1 7" />
                    <path d="M48 4 L58 12 L48 20" stroke="#1E7A34" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round" fill="none" />
                  </svg>
                </div>
                <div className="flex items-start gap-2.5 mt-2">
                  <span className="text-lg" aria-hidden="true">📍</span>
                  <p className="text-sm text-[#6B5F50] leading-relaxed">
                    Branch: Ikorodu Adamo, Mojoda Bus-stop
                  </p>
                </div>
              </div>
            </div>
          </section>

          {/* ---------- CONTACT / FOOTER ---------- */}
          <footer id="contact" className="mt-20 sm:mt-28 bg-[#2B2520] text-white">
            <div className="max-w-6xl mx-auto px-4 sm:px-6 py-12 sm:py-16">
              <div className="grid sm:grid-cols-3 gap-10">
                <div>
                  <div className="flex items-center gap-2.5">
                    <img src={logoSrc} alt="iFood by Chef K logo" className="w-12 h-12 rounded-full object-cover" />
                    <p className="font-display font-extrabold text-xl">iFood <span className="text-[#F5821F]">by Chef K</span></p>
                  </div>
                  <p className="text-white/65 text-sm mt-4 leading-relaxed">
                    All kinds of foods and pastries, for any kind of occasion or event.
                  </p>
                </div>
                <div>
                  <p className="font-display font-bold text-sm uppercase tracking-wide text-[#FFC93C] mb-3">Get in touch</p>
                  <div className="space-y-2.5 text-sm text-white/80">
                    <p className="flex items-center gap-2"><span aria-hidden="true">📞</span> 0794 768 9712</p>
                    <p className="flex items-center gap-2"><span aria-hidden="true">📞</span> 0816 111 3214</p>
                    <p className="flex items-center gap-2"><span aria-hidden="true">📍</span> Ikorodu Adamo, Mojoda Bus-stop</p>
                  </div>
                </div>
                <div>
                  <p className="font-display font-bold text-sm uppercase tracking-wide text-[#FFC93C] mb-3">Quick links</p>
                  <div className="flex flex-col gap-2 text-sm text-white/80">
                    <a href="#menu" className="hover:text-white transition-colors">View menu</a>
                    <a href="#catering" className="hover:text-white transition-colors">Book catering</a>
                    <a href={`https://wa.me/${WHATSAPP_NUMBER}`} target="_blank" rel="noopener noreferrer" className="hover:text-white transition-colors">Chat on WhatsApp</a>
                  </div>
                </div>
              </div>
              <div className="border-t border-white/10 mt-10 pt-6 text-center text-xs text-white/50">
                © {new Date().getFullYear()} iFood by Chef K. All rights reserved.
              </div>
            </div>
          </footer>

          {/* ---------- FLOATING WHATSAPP ---------- */}
          <a
            href={`https://wa.me/${WHATSAPP_NUMBER}`}
            target="_blank"
            rel="noopener noreferrer"
            className="fixed bottom-5 left-5 z-40 bg-[#1E7A34] hover:bg-[#176228] text-white rounded-full p-3.5 shadow-lg transition-colors focus:outline-none focus-visible:ring-2 focus-visible:ring-offset-2 focus-visible:ring-[#1E7A34]"
            aria-label="Chat with us on WhatsApp"
          >
            <span className="text-2xl block" aria-hidden="true"><i className="fa-brands fa-whatsapp fa-xl"></i></span>
          </a>
        </div>
      </section>
    </>
  );
}

export default App;