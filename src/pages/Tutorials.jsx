import { motion } from "framer-motion";

// ✅ Working YouTube video IDs
const videos = [
  {
    title: "How to Handwash? With Soap and Water | WHO",
    id: "3PmVJQUCm4E",
  },
  {
    title: "Fight Germs. Wash Your Hands! | CDC",
    id: "eZw4Ga3jg3E",
  },
  {
    title: "Proper Food Storage at Home | Health Education",
    id: "TD_UjfrPmDw",
  },
  {
    title: "Expert Tips for Safe Home Food Storage",
    id: "RF031R1TSeY",
  },
  {
    title: "When and How to Wash Hands | WHO",
    id: "seA1wbXUQTs",
  },
  {
    title: "Healthy Handwashing Habits | Awareness Video",
    id: "IisgnbMfKvI",
  },
];

// ✅ Importing your own poster images
import poster1 from "../assets/posters/5-Moments-for-Hand-Hygiene-Surgery-Center-Poster-main.jpg";
import poster2 from "../assets/posters/csl00558.png";
import poster3 from "../assets/posters/il_fullxfull.5366673853_mw0x.avif";

const posters = [poster1, poster2, poster3];

const facts = [
  "Handwashing with soap can reduce diarrheal diseases by up to 40%.",
  "Keeping leftovers chilled slows bacterial growth significantly.",
  "Drying hands is as important as washing them to prevent germs.",
  "Using clean water for food prep prevents cross-contamination.",
  "Cover your food properly to avoid dust and insects.",
];

export default function Tutorials() {
  return (
    <div className="container-responsive section-pad">
      <h1 className="text-3xl md:text-5xl font-bold mb-6 text-green-700">
        Hygiene Tutorials & Learning Center
      </h1>

      {/* 🎞️ Videos Section */}
      <section className="mb-10">
        <h2 className="text-2xl font-bold mb-4">
          Handwashing & Food Hygiene Videos
        </h2>
        <div className="grid lg:grid-cols-3 md:grid-cols-2 sm:grid-cols-1 gap-6">
          {videos.map((v) => (
            <motion.div
              key={v.id}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.4 }}
              className="card-polished p-3"
            >
              <div className="aspect-video">
                <iframe
                  className="w-full h-full rounded-xl"
                  src={`https://www.youtube.com/embed/${v.id}`}
                  title={v.title}
                  allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
                  allowFullScreen
                ></iframe>
              </div>
              <div className="p-2 font-semibold text-gray-800">{v.title}</div>
              <a
                href={`https://www.youtube.com/watch?v=${v.id}`}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-block mt-2 text-sm text-blue-600 hover:underline"
              >
                ▶ Watch on YouTube
              </a>
            </motion.div>
          ))}
        </div>
      </section>

      {/* 🧾 Posters Section */}
      <section className="mb-10">
        <h2 className="text-2xl font-bold mb-4">
          Downloadable Hygiene Posters
        </h2>
        <div className="grid md:grid-cols-3 sm:grid-cols-2 gap-6">
          {posters.map((src, i) => (
            <div key={i} className="card-polished overflow-hidden">
              <img
                src={src}
                alt="Hygiene poster"
                className="h-56 w-full object-cover object-center rounded-t-xl"
              />
              <div className="p-4 text-center">
                <a
                  href={src}
                  download
                  className="btn-primary inline-block text-sm px-4 py-2 rounded-lg"
                >
                  ⬇ Download Poster
                </a>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* 💡 Facts Carousel */}
      <section className="mb-8">
        <h2 className="text-2xl font-bold mb-4">Did You Know?</h2>
        <div className="card-polished p-6 overflow-hidden">
          <motion.div
            initial={{ x: "100%" }}
            animate={{ x: ["100%", "0%", "-100%"] }}
            transition={{ repeat: Infinity, duration: 18, ease: "linear" }}
            className="whitespace-nowrap"
          >
            {facts.map((f, i) => (
              <span key={i} className="inline-block mr-10 text-lg">
                💡 {f}
              </span>
            ))}
          </motion.div>
        </div>
      </section>
    </div>
  );
}
