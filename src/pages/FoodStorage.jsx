
// Import your local images
import glassImg from "../assets/containers/glass-container.jpg";
import plasticImg from "../assets/containers/plastic-bpa-free.jpg";
import steelImg from "../assets/containers/steel-container.jpg";

export default function FoodStorage() {
  const containers = [
    {
      title: "Steel Containers",
      desc: "Durable, reusable, and eco-friendly. Perfect for long-lasting freshness and safe food storage.",
      img: steelImg,
    },
    {
      title: "Glass Containers",
      desc: "Non-toxic, transparent, and keeps your food taste intact. Ideal for both storage and reheating.",
      img: glassImg,
    },
    {
      title: "Plastic (BPA-Free)",
      desc: "Lightweight and convenient. Always choose BPA-free plastic for safety and hygiene.",
      img: plasticImg,
    },
  ];

  return (
    <section className="py-16 px-6 bg-gradient-to-b from-white to-blue-50 min-h-screen">
      <h1 className="text-4xl font-bold text-center text-green-700 mb-4">
        Safe & Healthy Food Storage
      </h1>

      <p className="max-w-2xl mx-auto text-center text-gray-600 mb-12">
        Choosing the right container helps preserve freshness and prevents
        contamination. Prefer steel or glass containers over plastic whenever possible.
      </p>

      <div className="max-w-6xl mx-auto grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8">
        {containers.map((c, index) => (
          <div
            key={index}
            className="bg-white rounded-2xl overflow-hidden shadow-md hover:shadow-2xl transform hover:-translate-y-1 transition-all"
          >
            <div className="overflow-hidden h-56">
              <img
                src={c.img}
                alt={c.title}
                className="w-full h-full object-cover object-center hover:scale-105 transition-transform duration-500"
              />
            </div>
            <div className="p-5 text-center">
              <h2 className="text-xl font-semibold text-green-700 mb-2">{c.title}</h2>
              <p className="text-gray-600 text-sm leading-relaxed">{c.desc}</p>
            </div>
          </div>
        ))}
      </div>

      <div className="mt-16 text-center text-gray-500 text-sm">
        🌿 Store smart — choose materials that care for your health and the planet.
      </div>
    </section>
  );
}
