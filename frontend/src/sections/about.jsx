
import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { ChevronLeft, ChevronRight } from "lucide-react";

const aboutItems = [
  {
    id: "01",
    label: "Our History",
    title: "Sejarah Scientific Club",
    content:
      "Scientific Club didirikan pada tanggal 25 Desember 2007. Ekstrakurikuler ini dibentuk dengan tujuan untuk menciptakan wadah pembelajaran berbasis sains yang selaras dengan kemajuan teknologi bagi para siswa yang siap tumbuh menjadi ilmuwan muda.",
    detail: "THE BEGINNING",
  },
  {
    id: "02",
    label: "Our Vision",
    title: "Visi Kami",
    content:
      "Mewujudkan himpunan pelajar yang siap bersaing dalam dunia sains, berdasarkan kepada Tuhan Yang Maha Esa, serta memiliki perilaku yang amanah dan berjiwa pemimpin.",
    detail: "OUR DIRECTION",
  },
  {
    id: "03",
    label: "Our Mission",
    title: "Misi Kami",
    content:
      "Menciptakan ilmuwan muda yang mandiri, bertanggung jawab, kreatif, inovatif, serta berprestasi.",
    detail: "OUR PURPOSE",
  },
];

export default function AboutSection() {
  const [active, setActive] = useState(0);

  const current = aboutItems[active];

  const handlePrev = () => {
    setActive((prev) =>
      prev === 0 ? aboutItems.length - 1 : prev - 1
    );
  };

  const handleNext = () => {
    setActive((prev) =>
      prev === aboutItems.length - 1 ? 0 : prev + 1
    );
  };

  return (
    <section
      id="sejarah"
      className="bg-white px-6 py-24 text-sc-violet transition-colors duration-300 dark:bg-[#211735] dark:text-white"
    >
      <div className="mx-auto max-w-5xl">

        {/* Section Heading */}
        <div className="mb-12">
          <p className="mb-3 text-xs font-semibold uppercase tracking-[0.3em] text-sc-purple dark:text-sc-lavender">
            Get to Know Us
          </p>

          <h2 className="text-3xl font-bold md:text-4xl">
            About Scientific Club<span className="text-sc-cyan">.</span>
          </h2>
        </div>

        <div className="relative flex min-h-[380px] gap-6 md:gap-10">

          {/* Vertical Label */}
          <div className="flex flex-col items-center gap-4 pt-2">
            <span className="text-[10px] font-medium uppercase tracking-[0.3em] text-sc-purple/60 [writing-mode:vertical-lr] rotate-180 dark:text-sc-lavender/60">
              About Us
            </span>

            <div className="h-16 w-px bg-sc-lavender" />

            <div className="h-10 w-px bg-sc-violet dark:bg-white" />
          </div>

          {/* Divider */}
          <div className="w-px bg-sc-lavender/50 dark:bg-white/10" />

          {/* Main Content */}
          <div className="relative flex flex-1 flex-col justify-between py-2 pl-1 md:pl-6">

            {/* Watermark Number */}
            <AnimatePresence mode="wait">
              <motion.div
                key={current.id}
                initial={{ opacity: 0, scale: 0.95 }}
                animate={{ opacity: 0.06, scale: 1 }}
                exit={{ opacity: 0, scale: 1.05 }}
                transition={{ duration: 0.3 }}
                className="pointer-events-none absolute -top-10 -left-4 select-none text-[180px] font-bold leading-none text-sc-violet dark:text-white md:text-[220px]"
              >
                {current.id}
              </motion.div>
            </AnimatePresence>

            {/* Label */}
            <div aria-hidden="true" className="h-9" />

            {/* Main Text */}
            <div className="relative z-10 my-10">
              <AnimatePresence mode="wait">
                <motion.div
                  key={current.id}
                  initial={{ opacity: 0, y: 15 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -15 }}
                  transition={{ duration: 0.3 }}
                >
                  <h3 className="mb-5 max-w-2xl text-3xl font-light leading-tight tracking-tight md:text-5xl">
                    {current.title}
                  </h3>

                  <p className="max-w-2xl text-sm leading-8 text-sc-violet/70 md:text-base dark:text-white/65">
                    {current.content}
                  </p>
                </motion.div>
              </AnimatePresence>
            </div>

            {/* Bottom Content */}
            <div className="relative z-10 flex items-end justify-between gap-4">

              {/* Detail */}
              <div>
                <div className="mb-3 h-[2px] w-8 bg-sc-cyan" />

                <p className="text-xs font-semibold tracking-[0.2em] text-sc-purple dark:text-sc-lavender">
                  {current.detail}
                </p>

                <p className="mt-1 text-xs text-sc-violet/50 dark:text-white/40">
                  {current.id} / 03
                </p>
              </div>

              {/* Navigation */}
              <div className="flex gap-3">
                <button
                  onClick={handlePrev}
                  aria-label="Previous section"
                  className="flex h-11 w-11 items-center justify-center rounded-full border border-sc-lavender text-sc-violet transition hover:bg-sc-lavender/30 active:scale-95 dark:border-white/20 dark:text-white dark:hover:bg-white/10"
                >
                  <ChevronLeft size={20} />
                </button>

                <button
                  onClick={handleNext}
                  aria-label="Next section"
                  className="flex h-11 w-11 items-center justify-center rounded-full border border-sc-lavender text-sc-violet transition hover:bg-sc-lavender/30 active:scale-95 dark:border-white/20 dark:text-white dark:hover:bg-white/10"
                >
                  <ChevronRight size={20} />
                </button>
              </div>
            </div>
          </div>
        </div>

        {/* Progress Indicator */}
        <div className="mt-10 flex gap-2">
          {aboutItems.map((item, index) => (
            <button
              key={item.id}
              onClick={() => setActive(index)}
              aria-label={`Go to ${item.label}`}
              className={`h-1 rounded-full transition-all duration-300 ${
                active === index
                  ? "w-12 bg-sc-purple"
                  : "w-5 bg-sc-lavender/50"
              }`}
            />
          ))}
        </div>
      </div>
    </section>
  );
}
