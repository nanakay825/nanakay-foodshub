import images from "next/image";
import Link from "next/link";

const menu = [
  { name: "Jollof Rice + Chicken", price: "GH₵ 65", desc: "Smoky party jollof, grilled chicken, salad", tag: "Bestseller" },
  { name: "Waakye + Fish / Meat", price: "GH₵ 55", desc: "Waakye, spaghetti, gari, stew, boiled egg", tag: "Morning Special" },
  { name: "Banku + Tilapia", price: "GH₵ 85", desc: "Hot banku, grilled tilapia, pepper, shito", tag: "Local Favourite" },
  { name: "Fried Rice + Chicken", price: "GH₵ 60", desc: "Veggie fried rice, chicken, coleslaw", tag: "" },
  { name: "Fufu + Light Soup", price: "GH₵ 70", desc: "Soft fufu, goat light soup, fresh pepper", tag: "" },
  { name: "Kenkey + Fried Fish", price: "GH₵ 50", desc: "Ga kenkey, fried fish, shito, pepper", tag: "" },
];

export default function Home() {
  return (
    <main className="bg-[#FFF8F0] text-[#2B1A12] min-h-screen">
      {/* NAVBAR */}
      <nav className="flex justify-between items-center px-6 py-4 max-w-6xl mx-auto">
        <h1 className="text-2xl font-black">NanaKay <span className="text-orange-600">FoodsHub</span></h1>
        <div className="hidden md:flex gap-6 font-medium">
          <Link href="#menu">Menu</Link>
          <Link href="#about">About</Link>
          <Link href="#contact">Contact</Link>
        </div>
        <a href="https://wa.me/233543258881?text=Hello%20NanaKay%20FoodsHub!%20I%20want%20to%20order" target="_blank" className="bg-green-600 text-white px-4 py-2 rounded-full font-bold">Order on WhatsApp</a>
      </nav>

      {/* HERO */}
      <section className="max-w-6xl mx-auto px-6 py-12 grid md:grid-cols-2 gap-10 items-center">
        <div>
          <p className="bg-orange-100 text-orange-700 px-3 py-1 rounded-full inline-block font-bold text-sm">Accra • Ashaiman-Lebanon • Delivery Available</p>
          <h2 className="text-5xl font-black leading-tight mt-4">Real Ghanaian Food,<br/>Made With Care.</h2>
          <p className="text-lg text-gray-600 mt-4">From smoky Jollof to hot Banku & Tilapia. Fresh every day. Order in 2 minutes on WhatsApp.</p>
          <div className="flex gap-3 mt-6">
            <a href="#menu" className="bg-orange-600 text-white px-6 py-3 rounded-full font-bold">View Menu</a>
            <a href="https://wa.me/233543258881" target="_blank" className="border-2 border-black px-6 py-3 rounded-full font-bold">Call: 020 000 0000</a>
          </div>
          <p className="mt-4 text-sm">⏰ Open: Mon - Sat | 8am - 9pm • Sun: 11am - 8pm</p>
        </div>
        <div className="rounded-3xl overflow-hidden shadow-2xl h-[380px] relative">
          <img src="https://images.unsplash.com/photo-1504674900247-0877df9cc836?w=1000&q=80" alt="Ghanaian food" style={{ width: '100%', height: '100%', objectFit: 'cover' }} />
        </div>
      </section>

      {/* MENU */}
      <section id="menu" className="max-w-6xl mx-auto px-6 py-12">
        <h3 className="text-3xl font-black">Our Menu</h3>
        <p className="text-gray-600 mb-6">All prices include packaging. Delivery within Accra.</p>
        <div className="grid md:grid-cols-3 gap-6">
          {menu.map((item) => (
            <div key={item.name} className="bg-white p-6 rounded-3xl shadow-sm border">
              {item.tag && <span className="bg-orange-600 text-white text-xs px-2 py-1 rounded-full font-bold">{item.tag}</span>}
              <h4 className="text-xl font-bold mt-3">{item.name}</h4>
              <p className="text-gray-600 text-sm mt-1">{item.desc}</p>
              <div className="flex justify-between items-center mt-4">
                <span className="text-2xl font-black text-orange-600">{item.price}</span>
                <a href={`https://wa.me/233543258881?text=I%20want%20to%20order%20${encodeURIComponent(item.name)}`} target="_blank" className="bg-black text-white px-4 py-2 rounded-full text-sm font-bold">Order Now</a>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* ABOUT + CONTACT */}
      <section id="about" className="max-w-6xl mx-auto px-6 py-12 grid md:grid-cols-2 gap-10">
        <div className="bg-[#2B1A12] text-white p-8 rounded-3xl">
          <h3 className="text-2xl font-black">About NanaKay FoodsHub</h3>
          <p className="mt-3 text-gray-300">We started in Accra with one pot and one dream - to serve the kind of food your mother makes. No shortcuts. Fresh ingredients from the Market every morning.</p>
          <ul className="mt-4 space-y-2"> <li>✅ Fresh daily, no frozen food</li><li>✅ Bulk orders for parties & offices</li><li>✅ Fast delivery in Ashaiman, Tema, Afienya</li></ul>
        </div>
        <div id="contact" className="bg-white p-8 rounded-3xl border">
          <h3 className="text-2xl font-black">Find Us</h3>
          <p className="mt-2">📍 Ashaiman, Manko St, GB-050-5600, Accra</p>
          <p className="mt-1">📞 054 325 8881 / 050 992 8040</p>
          <p className="mt-1">📧 hello@nanakayfoodshub.com</p>
          <a href="https://maps.google.com/?q=Ashaiman+Manko+Street+Accra" target="_blank" className="inline-block mt-4 bg-orange-600 text-white px-5 py-3 rounded-full font-bold">Get Directions on Google Maps</a>
        </div>
      </section>

      <footer className="text-center py-6 text-sm text-gray-500">© 2026 NanaKay FoodsHub • Built by Nana K'ay</footer>
    </main>
  );
}