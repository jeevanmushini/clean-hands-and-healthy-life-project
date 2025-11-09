import { motion } from "framer-motion";
import { Link } from "react-router-dom";
import heroBg from "../assets/containers/kids-hygiene-concept-happy-children-brushing-vector-43656668.webp"; // ✅ your local image
import { unsplashList } from "../utils/unsplash.js";

const stats = [
  { emoji: "🧼", text: "80% of infections spread through unwashed hands." },
  { emoji: "🍱", text: "Proper food storage reduces food waste by 30%." },
];

export default function Home() {
  const [heroImg] = unsplashList(["handwashing hygiene clean water"], 1600, 900);

  return (
    <div>
      {/* 🌟 Hero Section */}
      <section
        className="relative overflow-hidden min-h-[70vh] bg-cover bg-center bg-no-repeat flex items-center"
        style={{
          backgroundImage: `url(${heroBg})`,
        }}
      >
        <div className="absolute inset-0 bg-gradient-to-b from-black/50 via-black/30 to-black/70"></div>

        <div className="relative container-responsive z-10 text-center text-white py-16">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            className="max-w-3xl mx-auto"
          >
            <h1 className="text-3xl md:text-5xl font-bold mb-4 drop-shadow-lg">
              Clean Hands, Healthy Life – Store Food Right, Stay Safe!
            </h1>
            <p className="text-lg md:text-xl mb-8 opacity-95">
              Build healthy habits with proper handwashing and safe food storage. Learn, act, and share to
              keep your community safe.
            </p>

            <div className="flex flex-wrap justify-center gap-3">
              <Link to="/handwashing" className="btn-primary">
                Learn Handwashing
              </Link>
              <Link to="/foodstorage" className="btn-accent">
                Food Storage Tips
              </Link>
              <Link
                to="/signup"
                className="inline-flex items-center justify-center rounded-lg bg-white text-primary px-5 py-3 font-semibold shadow-soft hover:shadow-lg hover:-translate-y-0.5 transition"
              >
                Join / Sign up
              </Link>
            </div>
          </motion.div>
        </div>
      </section>

      {/* 🌿 New About Hygiene Awareness Section */}
      <section className="bg-gradient-to-b from-green-50 to-white py-16 text-center">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8 }}
          className="max-w-4xl mx-auto px-4"
        >
          <h2 className="text-2xl md:text-4xl font-bold mb-4 text-green-700">
            Why Hygiene Awareness Matters 🌍
          </h2>
          <p className="text-gray-700 text-lg leading-relaxed mb-6">
            Every small step toward cleanliness has a big impact. Washing your hands properly can prevent
            diseases, protect your loved ones, and save lives. Storing food safely keeps our families
            healthy and reduces waste. Together, we can build a cleaner, healthier tomorrow by adopting
            simple habits that protect everyone.
          </p>
          <p className="text-gray-600 text-base italic">
            “A clean habit today shapes a healthy future for generations to come.” ✨
          </p>
        </motion.div>
      </section>

      {/* 📊 Stats Section */}
      <section className="container-responsive section-pad bg-white">
        <div className="grid sm:grid-cols-2 gap-6">
          {stats.map((s, i) => (
            <motion.div
              key={i}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.2 }}
              transition={{ delay: i * 0.1 }}
              className="card-polished p-6"
            >
              <div className="text-3xl mb-2">{s.emoji}</div>
              <p className="text-lg font-semibold">{s.text}</p>
            </motion.div>
          ))}
        </div>
      </section>
    </div>
  );
}
