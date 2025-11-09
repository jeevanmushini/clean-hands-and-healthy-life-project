import { motion } from "framer-motion";

const links = [
  { name: "WHO", href: "https://www.who.int" },
  { name: "UNICEF", href: "https://www.unicef.org" },
  { name: "FSSAI", href: "https://www.fssai.gov.in" },
];

// ✅ Replaced 2nd & 3rd videos with your provided working links
const videos = [
  { title: "WHO: Clean Hands", id: "IisgnbMfKvI" },
  { title: "UNICEF: Handwashing Tips", id: "RptRjBZXeE0" }, // ✅ Replaced & working
  { title: "Food Safety Basics", id: "nGKv7l3saK4" }, // ✅ Replaced & working
];

const facts = [
  "Most germs are spread by hands; wash before touching your face.",
  "Refrigerate perishable foods within 2 hours of cooking.",
  "Use separate cutting boards for raw and cooked foods.",
];

export default function Resources() {
  return (
    <div className="container-responsive section-pad">
      <h1 className="text-3xl md:text-5xl font-bold mb-6 text-green-700">
        Learn More About Hygiene
      </h1>

      {/* 🌍 Trusted Organizations */}
      <section className="mb-8">
        <h2 className="text-2xl font-bold mb-3">Trusted Organizations</h2>
        <div className="flex flex-wrap gap-3">
          {links.map((l) => (
            <a
              key={l.href}
              className="btn-primary"
              href={l.href}
              target="_blank"
              rel="noreferrer"
            >
              {l.name}
            </a>
          ))}
        </div>
      </section>

      {/* 🎞️ Videos */}
      <section className="mb-10">
        <h2 className="text-2xl font-bold mb-4">Videos</h2>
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
              <div className="p-2 font-semibold">{v.title}</div>
            </motion.div>
          ))}
        </div>
      </section>

      {/* 💡 Facts */}
      <section className="mb-4">
        <h2 className="text-2xl font-bold mb-3">Did You Know?</h2>
        <div className="grid md:grid-cols-3 sm:grid-cols-2 gap-4">
          {facts.map((f, i) => (
            <motion.div
              key={i}
              initial={{ opacity: 0, y: 10 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.3 }}
              className="card-polished p-4 text-gray-700 text-base"
            >
              💡 {f}
            </motion.div>
          ))}
        </div>
      </section>
    </div>
  );
}
