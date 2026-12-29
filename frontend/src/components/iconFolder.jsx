import { useEffect, useState } from "react";
import { createPortal } from "react-dom";
import { AnimatePresence, MotionConfig, motion } from "framer-motion";

export default function IconFolder({ folders, Card }) {
  const [openTitle, setOpenTitle] = useState(null);
  const selected = folders.find((f) => f.title === openTitle);

  // Saat jendela terbuka: halaman tidak ikut tergulir, Esc untuk menutup
  useEffect(() => {
    if (!openTitle) return;
    const before = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    const onKey = (e) => e.key === "Escape" && setOpenTitle(null);
    document.addEventListener("keydown", onKey);
    return () => {
      document.body.style.overflow = before;
      document.removeEventListener("keydown", onKey);
    };
  }, [openTitle]);

  return (
    <div className="mx-auto w-full max-w-sm drop-shadow-lg">
      {/* Tab folder */}
      <div className="h-7 w-2/5 rounded-t-2xl bg-sc-purple" />

      {/* Badan folder */}
      <div className="overflow-hidden rounded-2xl rounded-tl-none bg-sc-purple pt-3">
        <div className="rounded-t-2xl bg-white p-3 dark:bg-[#211936]">
          <div className="grid grid-cols-2 gap-3">
            {folders.map((folder) => (
              <button
                key={folder.title}
                type="button"
                onClick={() => setOpenTitle(folder.title)}
                aria-haspopup="dialog"
                className="rounded-xl border border-purple-200 p-3 text-left active:scale-95 dark:border-purple-900"
              >
                <span className="flex -space-x-3">
                  {folder.members.slice(0, 4).map((m) => (
                    <img
                      key={m.name}
                      src={m.image}
                      alt=""
                      className="h-9 w-9 rounded-full border-2 border-sc-lavender object-cover"
                    />
                  ))}
                </span>
                <span className="mt-2 block text-sm font-bold text-sc-violet dark:text-white">
                  {folder.title}
                </span>
                <span className="block text-[11px] text-sc-purple dark:text-sc-lavender">
                  {folder.members.length} anggota
                </span>
              </button>
            ))}
          </div>
        </div>
        <div className="bg-sc-violet py-2 text-center text-[9px] font-bold tracking-[0.2em] text-white">
          SCIENTIFIC CLUB
        </div>
      </div>

      {/* Jendela melayang */}
      {createPortal(
        <MotionConfig reducedMotion="user">
          <AnimatePresence>
            {selected && (
              <motion.div
                key="popup"
                role="dialog"
                aria-modal="true"
                aria-label={selected.title}
                className="fixed inset-0 z-[100] overflow-y-auto bg-black/40 backdrop-blur-md"
                onClick={() => setOpenTitle(null)}
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                exit={{ opacity: 0, transition: { duration: 0.3 } }}
              >
                <div className="flex min-h-full flex-col items-center justify-center gap-4 p-4">
                  <h3 className="text-xl font-bold text-white">{selected.title}</h3>
                  <div
                    className="grid w-full max-w-xs grid-cols-2 justify-items-center gap-4"
                    onClick={(e) => e.stopPropagation()}
                  >
                    {selected.members.map((member, i) => (
                      <motion.div
                        key={member.name}
                        className="flex w-full justify-center"
                        initial={{ opacity: 0, scale: 0.3, y: 60 }}
                        animate={{
                          opacity: 1,
                          scale: 1,
                          y: 0,
                          transition: {
                            type: "spring",
                            stiffness: 380,
                            damping: 14, // makin kecil, makin "tuing"
                            delay: i * 0.07,
                          },
                        }}
                        exit={{ opacity: 0, scale: 0.6, y: 30, transition: { duration: 0.2 } }}
                      >
                        <Card member={member} />
                      </motion.div>
                    ))}
                  </div>
                  <button
                    type="button"
                    autoFocus
                    onClick={() => setOpenTitle(null)}
                    className="rounded-full bg-white px-6 py-2 text-sm font-bold text-sc-violet"
                  >
                    Tutup
                  </button>
                </div>
              </motion.div>
            )}
          </AnimatePresence>
        </MotionConfig>,
        document.body,
      )}
    </div>
  );
}