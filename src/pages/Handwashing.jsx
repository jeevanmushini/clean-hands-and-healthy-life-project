import { motion } from "framer-motion";
import RemoteLottie from "../components/RemoteLottie.jsx";

const steps = [
  {
    title: "Step 1: Wet Hands",
    desc: "Rinse your hands thoroughly with clean running water.",
    img: "https://imgs.search.brave.com/V-JQssCQprv5qaMv7KUX7E6X9BUGDSfRf9GFr2Zo5Xw/rs:fit:860:0:0:0/g:ce/aHR0cHM6Ly9zdGF0/aWMudmVjdGVlenku/Y29tL3N5c3RlbS9y/ZXNvdXJjZXMvdGh1/bWJuYWlscy8wMzUv/NjMxLzU3NS9zbWFs/bC9oYW5kcy11bmRl/ci1mYWxsaW5nLXdh/dGVyLW91dC1vZi10/YXAtbWFuLXdhc2hl/cy1oYW5kcy1oeWdp/ZW5lLXdhdGVyLXBy/ZXNlcnZhdGlvbi1p/bGx1c3RyYXRpb24t/aW4tZmxhdC1zdHls/ZS12ZWN0b3IuanBn",
  },
  {
    title: "Step 2: Apply Soap",
    desc: "Apply enough soap to cover all hand surfaces.",
    img: "https://imgs.search.brave.com/mxmIpk8v71wYy92oN3znVtB6VXUT7_6iEew7oI2VfFc/rs:fit:860:0:0:0/g:ce/aHR0cHM6Ly9pbWcu/ZnJlZXBpay5jb20v/ZnJlZS12ZWN0b3Iv/d2F0ZXJjb2xvci1n/bG9iYWwtaGFuZHdh/c2hpbmctZGF5LWJh/Y2tncm91bmRfMjMt/MjE0OTA2MzQyNS5q/cGc_c2VtdD1haXNf/aHlicmlkJnc9NzQw",
  },
  {
    title: "Step 3: Rub Palms",
    desc: "Rub your palms together to create a rich lather.",
    img: "https://imgs.search.brave.com/vWeoYc86yqRHCmRWD-CPAvtEWVTlzXuTiUZSgCaxOTY/rs:fit:860:0:0:0/g:ce/aHR0cHM6Ly9jZG4u/Y3JlYXRlLnZpc3Rh/LmNvbS9hcGkvbWVk/aWEvc21hbGwvMzc1/MTc2NTk2L3N0b2Nr/LXZlY3Rvci1oeWdp/ZW5lLWNsZWFuaW5n/LWhhbmRzLXdhc2hp/bmctaGFuZHMtd2l0/aC1zb2Fw",
  },
  {
    title: "Step 4: Rub Back of Hands",
    desc: "Clean the back of each hand with your palm.",
    img: "https://imgs.search.brave.com/eVVnpqoV0Lgz-nwbVo9Rp9g2opw0skZjA-3RE04kMII/rs:fit:860:0:0:0/g:ce/aHR0cHM6Ly9jZG4u/Y3JlYXRlLnZpc3Rh/LmNvbS9hcGkvbWVk/aWEvc21hbGwvNTY3/NTc2NTAwL3N0b2Nr/LXZlY3Rvci1oYW5k/LXdhc2hpbmctc29h/cC1idWJibGVzLWhh/bmQtd2FzaC1jYXJ0/b29uLWNsaXAtYXJ0/LWN1dGU",
  },
  {
    title: "Step 5: Between Fingers",
    desc: "Interlace your fingers and rub to remove dirt and germs.",
    img: "https://imgs.search.brave.com/b_BhsC7_xSosvF6A1otGGscqqkHWl8gEVShzNEVITSI/rs:fit:860:0:0:0/g:ce/aHR0cHM6Ly9zdGF0/aWMudmVjdGVlenku/Y29tL3N5c3RlbS9y/ZXNvdXJjZXMvdGh1/bWJuYWlscy8wMDEv/OTE1LzcxOC9zbWFs/bC93YXNoaW5nLWhh/bmRzLXdpdGgtd2F0/ZXItYW5kLXNvYXAt/b24td2hpdGUtYmFj/a2dyb3VuZC1mcmVl/LXZlY3Rvci5qcGc",
  },
  {
    title: "Step 6: Clean Thumbs & Nails",
    desc: "Rub your thumbs and clean under your nails carefully.",
    img: "https://previews.123rf.com/images/sayu/sayu2002/sayu200200033/140309585-hand-washing-process-thumb.jpg",
  },
  {
    title: "Step 7: Rinse & Dry",
    desc: "Rinse thoroughly and dry with a clean towel or air dry.",
    img: "https://imgs.search.brave.com/oggnRkBXw5TUR9JUbTxGw6u-siVTTqMwm_kjh9nBC9U/rs:fit:860:0:0:0/g:ce/aHR0cHM6Ly90aHVt/YnMuZHJlYW1zdGlt/ZS5jb20vYi9wcm9w/ZXItY2FyZS1oYW5k/cy13YXNoaW5nLXBy/ZXZlbnRpdmUtbWFp/bnRlbmFuY2UtYmFj/dGVyaWEtd2lwZS10/b3dlbC1wcm9jZWR1/cmUtY2xlYW4tZHJ5/LWhhbmRzLXdhc2hp/bmctMTA5MzcyMzE4/LmpwZw",
  },
];

const whenToWash = [
  "Before eating or cooking",
  "After using the toilet",
  "After coughing or sneezing",
  "After handling garbage",
  "After touching animals",
];

const lottieUrl = "https://assets1.lottiefiles.com/packages/lf20_q5pk6p1k.json";

export default function Handwashing() {
  return (
    <div className="w-full bg-gradient-to-b from-blue-50 to-white pb-20">
      {/* Title Section */}
      <motion.section
        initial={{ opacity: 0, y: 30 }}
        whileInView={{ opacity: 1, y: 0 }}
        className="py-16 text-center"
      >
        <motion.h1
          className="text-5xl md:text-6xl font-bold mb-4 text-blue-700"
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          transition={{ delay: 0.3 }}
        >
          Handwashing Awareness
        </motion.h1>

        <p className="max-w-2xl mx-auto text-gray-600 text-lg md:text-xl">
          Proper handwashing is one of the most effective ways to stay healthy and stop the spread of germs.
          Follow these simple steps to keep your hands clean and safe 💧
        </p>
      </motion.section>

      {/* Steps Section */}
      <section className="max-w-6xl mx-auto px-6 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8">
        {steps.map((step, i) => (
          <motion.div
            key={i}
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ delay: i * 0.1 }}
            className="bg-white rounded-2xl overflow-hidden shadow-md hover:shadow-2xl transform hover:-translate-y-1 transition-all"
          >
            <div className="overflow-hidden">
              <img
                src={step.img}
                alt={step.title}
                className="w-full h-56 object-cover object-center hover:scale-105 transition-transform duration-500"
                onError={(e) => {
                  e.currentTarget.onerror = null;
                  e.currentTarget.src =
                    "https://images.unsplash.com/photo-1587502536263-3b9dfc1a1f5b?w=600&auto=format&fit=crop";
                }}
              />
            </div>
            <div className="p-5 text-center">
              <h2 className="text-xl font-semibold text-blue-700 mb-2">
                {step.title}
              </h2>
              <p className="text-gray-600 text-sm leading-relaxed">{step.desc}</p>
            </div>
          </motion.div>
        ))}
      </section>

      {/* When to wash section */}
      <section className="py-20 bg-white text-center mt-20">
        <h2 className="text-3xl md:text-4xl font-bold mb-8 text-blue-700">
          When Should You Wash Your Hands?
        </h2>

        <div className="max-w-4xl mx-auto grid sm:grid-cols-2 gap-6 px-6">
          {whenToWash.map((item, i) => (
            <motion.div
              key={i}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ delay: i * 0.1 }}
              className="p-6 bg-blue-50 shadow-md rounded-2xl font-medium text-gray-700 hover:bg-blue-100 transition-colors"
            >
              {item}
            </motion.div>
          ))}
        </div>
      </section>

      {/* Lottie animation */}
      <section className="py-20 text-center">
        <h2 className="text-3xl md:text-4xl font-bold mb-6 text-blue-700">
          Watch the Proper Technique
        </h2>
        <div className="card-polished p-4 max-w-2xl mx-auto">
          <RemoteLottie src={lottieUrl} className="max-w-xl mx-auto" />
        </div>
      </section>
    </div>
  );
}
