import { motion } from "framer-motion";

// ✅ Import your own activity images
import handwashingImg from "../assets/activities/maxresdefault.jpg";
import posterCompetitionImg from "../assets/activities/OIP.jpg";
import foodHygieneImg from "../assets/activities/Simran Khatri_0.jpg";

const activities = [
  {
    title: "Handwashing Demo",
    img: handwashingImg,
    desc: "Students demonstrating proper handwashing techniques.",
  },
  {
    title: "Poster-Making Competition",
    img: posterCompetitionImg,
    desc: "Creative posters promoting hygiene and cleanliness awareness.",
  },
  {
    title: "Food Hygiene Drive",
    img: foodHygieneImg,
    desc: "Community members learning about safe food handling practices.",
  },
];

export default function Activities() {
  return (
    <div className="container-responsive section-pad">
      <h1 className="text-3xl md:text-5xl font-bold mb-6 text-green-700">
        Our Awareness Activities
      </h1>
      <p className="mb-6 text-gray-700 text-lg">
        We learn by doing and sharing healthy habits with the community.
      </p>

      {/* 🧼 Activity Cards */}
      <div className="grid md:grid-cols-3 sm:grid-cols-2 gap-6">
        {activities.map((a, i) => (
          <motion.div
            key={a.title}
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.4 }}
            className="group card-polished overflow-hidden shadow-md hover:shadow-xl transition"
          >
            <div className="relative overflow-hidden">
              <img
                src={a.img}
                alt={a.title}
                className="h-48 w-full object-cover transition-transform duration-300 group-hover:scale-110"
              />
              {/* Optional hover overlay */}
              <div className="absolute inset-0 bg-green-600/20 opacity-0 group-hover:opacity-100 transition duration-300"></div>
            </div>
            <div className="p-4">
              <h3 className="font-semibold text-lg mb-1 text-gray-800">
                {a.title}
              </h3>
              <p className="text-sm text-gray-600">{a.desc}</p>
            </div>
          </motion.div>
        ))}
      </div>

      <blockquote className="mt-10 p-6 card-polished italic text-center text-lg text-gray-800">
        “Small habits, big health – let’s build a hygienic tomorrow.”
      </blockquote>
    </div>
  );
}
