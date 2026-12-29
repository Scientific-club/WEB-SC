import PictureRailGallery from "../components/PictureRailGallery";

const galery = [
  // [judul, nama file, rasio lebar/tinggi]
  ["I", "DMALM.jpeg", 1.8],
  ["II", "DMDIVA.jpeg", 1.3],
  ["III", "DMAMI.jpg", 1.25],
  ["IV", "LTG25.jpeg", 1.55],
  ["V", "LTG2611.jpeg", 1.5],
  ["VI", "LTGAZM.jpg", 1.55],
  ["VII", "LTGDIV.jpg", 1.5],
  ["VIII", "PMKAI.jpeg", 1.45],
  ["IX", "PMSEP.jpg", 1.5],
  ["X", "STJB25.jpeg", 1.6],
  // tambah foto baru di sini
];

const frames = ["black", "oak", "white"];

const items = galery.map(([title, file, aspect], i) => ({
  id: String(i + 1),
  title,
  image: `/galery/${file}`,
  aspect,
  frame: frames[i % frames.length],
  mat: true,
}));

export default function Gallery() {
  return (
    <section
      id="gallery"
      className="bg-[#F8F6FC] dark:bg-[#110D1B]"
    >
      <PictureRailGallery
        items={items}
        eyebrow="OUR GALLERY"
        heading={
          <>
            Activity Recap<span className="text-sc-cyan">.</span>
          </>
        }
        caption="Hover or tap one of the frames."
        autoplay
        labels={{ front: "Front", back: "Back", close: "Close", open: "Click" }}
      />
    </section>
  );
}