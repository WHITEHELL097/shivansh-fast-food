export default function ShivanshFastFoodWebsite() {
  const fastFoodItems = [
    {
      name: "Momos",
      image:
        "https://images.unsplash.com/photo-1626804475297-41608ea09aeb?q=80&w=1200&auto=format&fit=crop",
      price: "₹80 onwards",
    },
    {
      name: "Chowmein",
      image:
        "https://images.unsplash.com/photo-1617093727343-374698b1b08d?q=80&w=1200&auto=format&fit=crop",
      price: "₹100 onwards",
    },
    {
      name: "Spring Roll",
      image:
        "https://images.unsplash.com/photo-1603360946369-dc9bb6258143?q=80&w=1200&auto=format&fit=crop",
      price: "₹90 onwards",
    },
    {
      name: "Soup",
      image:
        "https://images.unsplash.com/photo-1547592180-85f173990554?q=80&w=1200&auto=format&fit=crop",
      price: "₹70 onwards",
    },
  ];

  const menu = {
    breakfast: [
      ["Tea", "₹20"],
      ["Special Tea", "₹30"],
      ["Coffee", "₹40"],
      ["Bread Pakoda", "₹40"],
      ["Veg Maggi", "₹40"],
      ["Masala Maggi", "₹50"],
      ["Veg Chowmein", "₹70"],
      ["Paneer Chowmein", "₹80"],
    ],
    paratha: [
      ["Aloo Paratha", "₹50"],
      ["Paneer Paratha", "₹80"],
      ["Onion Paratha", "₹60"],
      ["Butter Naan", "₹35"],
      ["Roti", "₹10"],
      ["Butter Roti", "₹12"],
    ],
    mainCourse: [
      ["Shahi Paneer", "₹260"],
      ["Palak Paneer", "₹240"],
      ["Kadai Paneer", "₹280"],
      ["Matar Paneer", "₹240"],
      ["Dal Fry", "₹120"],
      ["Dal Tadka", "₹130"],
      ["Mix Veg", "₹180"],
      ["Chana Masala", "₹150"],
    ],
    nonVeg: [
      ["Chicken Curry", "₹280"],
      ["Mutton Curry", "₹380"],
      ["Butter Chicken", "₹650"],
      ["Chicken Fried Rice", "₹200"],
      ["Omelette", "₹40"],
    ],
  };

  return (
    <div className="min-h-screen bg-gradient-to-b from-red-950 via-red-900 to-orange-950 text-white overflow-hidden">
      {/* Hero Section */}
      <section
        className="relative min-h-screen flex items-center justify-center px-6"
        style={{
          backgroundImage:
            "url('https://images.unsplash.com/photo-1552566626-52f8b828add9?q=80&w=1800&auto=format&fit=crop')",
          backgroundSize: "cover",
          backgroundPosition: "center",
        }}
      >
        <div className="absolute inset-0 bg-black/60 backdrop-blur-sm"></div>

        <div className="relative z-10 max-w-6xl text-center">
          <div className="inline-block px-5 py-2 rounded-full bg-yellow-400/20 border border-yellow-300 mb-6 shadow-2xl">
            <p className="text-yellow-300 font-semibold tracking-widest uppercase text-sm">
              Delicious Meals Delivered to Your Doorstep
            </p>
          </div>

          <h1 className="text-6xl md:text-8xl font-black leading-none mb-6 drop-shadow-[0_10px_30px_rgba(255,0,0,0.7)]">
            <span className="text-white">Shivansh</span>
            <br />
            <span className="bg-gradient-to-r from-yellow-300 via-orange-400 to-yellow-500 bg-clip-text text-transparent">
              FAST FOOD
            </span>
          </h1>

          <p className="text-lg md:text-2xl text-orange-100 max-w-3xl mx-auto mb-10">
            Freshly cooked breakfast, lunch, dinner & tasty fast food with free home delivery within a 20 KM radius.
          </p>

          <div className="flex flex-wrap justify-center gap-5">
            <a
              href="#menu"
              className="px-8 py-4 rounded-2xl bg-gradient-to-r from-yellow-400 to-orange-500 text-red-950 font-bold text-lg shadow-[0_10px_40px_rgba(255,180,0,0.6)] hover:scale-105 transition-all duration-300"
            >
              View Menu
            </a>

            <a
              href="https://maps.app.goo.gl/UW6y438gkGy7D1yW8?g_st=aw"
              target="_blank"
              className="px-8 py-4 rounded-2xl border border-white/20 bg-white/10 backdrop-blur-lg text-white font-bold text-lg hover:bg-white/20 transition-all duration-300"
            >
              Find Us
            </a>
          </div>
        </div>
      </section>

      {/* Fast Food Section */}
      <section className="py-24 px-6 relative">
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-14">
            <h2 className="text-5xl font-black text-yellow-300 mb-4">
              Fast Food Specials
            </h2>
            <p className="text-orange-100 text-lg">
              Hot • Fresh • Delicious • Fast Delivery
            </p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">
            {fastFoodItems.map((item, index) => (
              <div
                key={index}
                className="group relative rounded-[30px] overflow-hidden bg-gradient-to-b from-red-700 to-red-950 border border-orange-500/40 shadow-[0_15px_50px_rgba(255,80,0,0.4)] hover:-translate-y-3 transition-all duration-500"
              >
                <div className="overflow-hidden h-64">
                  <img
                    src={item.image}
                    alt={item.name}
                    className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-700"
                  />
                </div>

                <div className="p-6 text-center">
                  <h3 className="text-3xl font-black text-white mb-2">
                    {item.name}
                  </h3>
                  <p className="text-yellow-300 font-semibold text-lg">
                    {item.price}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Main Menu */}
      <section id="menu" className="py-24 px-6 bg-black/20">
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-16">
            <h2 className="text-5xl font-black text-yellow-300 mb-4">
              Our Restaurant Menu
            </h2>
            <p className="text-orange-100 text-lg">
              Breakfast • Lunch • Dinner • Fast Food
            </p>
          </div>

          <div className="grid md:grid-cols-2 gap-10">
            <div className="space-y-10">
              <MenuCard title="Breakfast" items={menu.breakfast} />
              <MenuCard title="Paratha & Roti" items={menu.paratha} />
            </div>

            <div className="space-y-10">
              <MenuCard title="Main Course" items={menu.mainCourse} />
              <MenuCard title="Non-Veg" items={menu.nonVeg} />
            </div>
          </div>
        </div>
      </section>

      {/* Delivery Section */}
      <section className="py-24 px-6 relative">
        <div className="max-w-7xl mx-auto grid lg:grid-cols-2 gap-10 items-center">
          <div className="relative rounded-[40px] overflow-hidden shadow-[0_15px_60px_rgba(255,120,0,0.5)] border border-orange-500/30">
            <img
              src="https://images.unsplash.com/photo-1526367790999-0150786686a2?q=80&w=1400&auto=format&fit=crop"
              alt="Delivery"
              className="w-full h-full object-cover"
            />
          </div>

          <div className="bg-gradient-to-br from-red-800 to-red-950 rounded-[40px] p-10 border border-orange-500/30 shadow-[0_15px_60px_rgba(255,0,0,0.4)]">
            <h2 className="text-5xl font-black text-yellow-300 mb-6">
              Free Home Delivery
            </h2>

            <p className="text-xl text-orange-100 leading-relaxed mb-8">
              We provide FREE home delivery within a 20 KM radius from Shivansh Fast Food. Enjoy hot and fresh food at your doorstep.
            </p>

            <div className="rounded-3xl overflow-hidden border border-white/10 mb-8 shadow-xl">
              <iframe
                title="Google Maps"
                src="https://www.google.com/maps?q=29.7212,78.5220&z=13&output=embed"
                width="100%"
                height="280"
                style={{ border: 0 }}
                allowFullScreen=""
                loading="lazy"
              ></iframe>
            </div>

            <div className="flex flex-wrap gap-5">
              <a
                href="tel:7060780593"
                className="px-8 py-4 rounded-2xl bg-gradient-to-r from-yellow-400 to-orange-500 text-red-950 font-black text-lg shadow-[0_10px_30px_rgba(255,180,0,0.5)] hover:scale-105 transition-all duration-300"
              >
                Call Now
              </a>

              <a
                href="https://maps.app.goo.gl/UW6y438gkGy7D1yW8?g_st=aw"
                target="_blank"
                className="px-8 py-4 rounded-2xl border border-white/20 bg-white/10 backdrop-blur-lg text-white font-bold text-lg hover:bg-white/20 transition-all duration-300"
              >
                Get Directions
              </a>
            </div>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="border-t border-white/10 py-10 px-6 bg-black/30">
        <div className="max-w-7xl mx-auto flex flex-col md:flex-row justify-between items-center gap-6">
          <div>
            <h3 className="text-3xl font-black text-yellow-300">
              Shivansh Fast Food
            </h3>
            <p className="text-orange-100 mt-2">
              Taste the real flavor of delicious food.
            </p>
          </div>

          <div className="text-center md:text-right">
            <p className="text-lg font-semibold">📞 7060780593 / 7351676462</p>
            <p className="text-orange-100">Free Delivery within 20 KM Radius</p>
          </div>
        </div>
      </footer>
    </div>
  );
}

function MenuCard({ title, items }) {
  return (
    <div className="rounded-[35px] p-8 bg-gradient-to-br from-red-800 to-red-950 border border-orange-500/30 shadow-[0_15px_50px_rgba(255,50,0,0.35)]">
      <h3 className="text-4xl font-black text-yellow-300 mb-8">
        {title}
      </h3>

      <div className="space-y-4">
        {items.map((item, index) => (
          <div
            key={index}
            className="flex justify-between items-center bg-white/5 border border-white/10 rounded-2xl px-5 py-4 hover:bg-white/10 transition-all duration-300"
          >
            <span className="text-lg font-semibold text-white">
              {item[0]}
            </span>
            <span className="text-lg font-black text-yellow-300">
              {item[1]}
            </span>
          </div>
        ))}
      </div>
    </div>
  );
}
