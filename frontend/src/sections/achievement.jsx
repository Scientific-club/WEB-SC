import Marquee from "../components/marquee";

const competitions = [
  ["Juara II", "LKS Chemistry Tingkat Provinsi di Bandung, November 2016", "Teh Erika"],
  ["Juara II", "LKS Chemistry Tingkat Provinsi di Bandung, 10–12 November 2015", "Teh Desi"],
  ["7 Besar", "Lomba Karya Tulis Ilmiah Nasional (LKTIN) kategori siswa, Expo Kimia Tahun 2025 HMK UPI", "Azmi, Kaila, Rifky"],
  ["12 Besar", "Lomba Karya Tulis Ilmiah Nasional (LKTIN) kategori siswa, Expo Kimia Tahun 2024 HMK UPI", "Azmi, Ersha, Maida"],
  ["Quarter Final", "Lomba Cerdas Tangkas Kimia (LCTK) Polban Tahun 2025", "Kaila, Arsyan, Tanzha"],
];

const academics = [
  ["Rifky Aldiansyah", "Juara Umum Kelas X Jurusan TKI Tahun 2025/2026"],
  ["Kaila Aryanidassler Umbara", "Juara Umum Kelas X Jurusan TKI Tahun 2024/2025"],
  ["Azmi Haneefah Wahyudin", "Juara Umum Jurusan TKI Kedua Tahun 2024/2025"],
  ["Ardiva Dwi Zahara", "Juara Umum Nilai Tertinggi Pertama Angkatan Tahun 2024/2025; Juara Umum Jurusan TKI Pertama Tahun 2022–2024"],
  ["Moch. Arka Achdiat Putra", "Juara Umum Nilai Tertinggi Ketiga Angkatan Tahun 2024/2025; Juara Umum Jurusan TKI Kedua Tahun 2022–2024"],
  ["Siti Nur Aishah", "Juara Umum Jurusan TKI Ketiga Tahun 2024/2025"],
  ["Septiani Nur Annisa", "Juara Umum Nilai Tertinggi Kedua Angkatan Tahun 2023/2024; Juara Umum Jurusan TKI Pertama Tahun 2021–2023"],
  ["Raka Fathir Arrasyid", "Juara Umum Jurusan TKI Kedua Tahun 2023/2024"],
  ["Azizah Rayvi Nurrima", "Juara Umum Jurusan TKI Ketiga Tahun 2023/2024"],
  ["Fikri Hanif", "Juara Umum Jurusan TKI Pertama Tahun 2020–2022"],
  ["Tania Febriana", "Juara Umum Jurusan TKI Kedua Tahun 2022/2023"],
  ["Zidan Aulia Rachman", "Juara Umum Jurusan TKI Ketiga Tahun 2022/2023"],
];

export default function AchievementSection() {
  const rows = [
    competitions.map(([rank, event, names]) => ({ title: rank, text: event, name: names })),
    academics.map(([name, award]) => ({ title: name, text: award })),
  ];

  return (
    <section id="prestasi" className="overflow-hidden py-14 sm:py-20">
      <div className="mb-8 px-4 text-center sm:mb-10">
        <p className="text-sm font-bold tracking-widest text-purple-500">
          OUR ACHIEVEMENTS
        </p>
        <h2 className="text-3xl font-bold text-sc-violet sm:text-4xl dark:text-white">
          Hall of Fame<span className="text-sc-cyan">.</span>
        </h2>
      </div>

      <div className="space-y-4 sm:space-y-5">
        {rows.map((cards, rowIndex) => (
          <Marquee key={rowIndex} pauseOnHover>
            {cards.map((card) => (
              <div
                key={card.title + card.text}
                className="w-[min(82vw,20rem)] shrink-0 self-stretch whitespace-normal rounded-2xl bg-purple-100 p-5 text-left text-sc-violet sm:w-80 sm:p-7 dark:bg-[#211936] dark:text-white"
              >
                <p className="text-lg font-bold sm:text-xl">{card.title}</p>
                <p className="mt-2 text-sm leading-relaxed">{card.text}</p>
                {card.name && <p className="mt-3 text-sm font-bold">{card.name}</p>}
              </div>
            ))}
          </Marquee>
        ))}
      </div>
    </section>
  );
}
