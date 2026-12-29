import { useState } from "react";
import IconFolder from "../components/iconFolder";

// Ganti nama, jabatan, dan foto di bawah ini.
// Foto sendiri: taruh di public/tim/ lalu tulis image: "/tim/nama-file.jpg"
const person = (name, role, img) => ({
  name,
  role,
  image: img,
});

const advisors = [
  person("Herry Intan K., S.Pd.", "Pembina", "/example/girl.png"),
  person("Ardiva Dwi Zahara", "Pembimbing", "/example/girl.png"),
];

const core = [
  person("Rifky Aldiansyah", "Ketua", "/example/boy.png"),
  person("Quinsha Qori Putri", "Wakil Ketua", "/example/girl.png"),
  person("Aliya Diva Shauman", "Sekretaris", "/example/girl.png"),
  person("Dzakiyya Salma", "Wakil Sekretaris", "/example/girl.png"),
  person("Syawalin Nurul H.", "Bendahara", "/example/girl.png"),
  person("Rahmadania M.", "Wakil Bendahara", "/example/girl.png"),
];

const divisions = [
  {
    title: "Divisi Litbang",
    members: [
      person("Ilyasya Ramadhani", "Litbang", "/example/boy.png"),
      person("Nadia Khansa R.", "Litbang", "/example/girl.png"),
      person("Faishal Fakhri Aufa", "Litbang", "/example/boy.png"),
      person("Jihan Lutfiyah P. G.", "Litbang", "/example/girl.png"),
    ],
  },
  {
    title: "Divisi Peralatan",
    members: [
      person("Nazma Khaila H.", "Peralatan", "/example/girl.png"),
      person("Hervidya F. D.", "Peralatan", "/example/girl.png"),
      person("Azhira Shafa A.", "Peralatan", "/example/girl.png"),
      person("Regina Destianti A.", "Peralatan", "/example/girl.png"),
    ],
  },
  {
    title: "Divisi PDD",
    members: [
      person("Hazira Huwaina", "PDD", "/example/girl.png"),
      person("Ferisha Putri M.", "PDD", "/example/girl.png"),
      person("Kansyah Khoirul A.", "PDD", "/example/boy.png"),
      person("Gabriel Badai R.", "PDD", "/example/boy.png"),
    ],
  },
];

function MemberCard({ member }) {
  const [isFlipped, setIsFlipped] = useState(false);

  return (
    <button
      type="button"
      className="h-[190px] w-full max-w-[138px] cursor-pointer transition-transform duration-300 [perspective:900px] hover:-translate-y-2"
      onClick={() => setIsFlipped(!isFlipped)}
      aria-pressed={isFlipped}
      aria-label={`${member.name}, ${member.role}`}
    >
      <div
        className={`relative h-full w-full transition-transform duration-700 ease-in-out [transform-style:preserve-3d] ${
          isFlipped ? "[transform:rotateY(180deg)]" : ""
        }`}
      >
        {/* Depan */}
        <div className="absolute inset-0 flex flex-col items-center overflow-hidden rounded-xl border border-purple-200 bg-white shadow-md [backface-visibility:hidden] dark:border-purple-900 dark:bg-[#211936]">
          <div className="h-2 w-full bg-sc-purple" />

          <div className="mt-5 h-[88px] w-[88px] overflow-hidden rounded-lg border-2 border-sc-lavender">
            <img
              src={member.image}
              alt=""
              className="h-full w-full object-cover"
            />
          </div>

          <div className="mt-3 w-full px-2 text-center">
            <h4 className="truncate text-xs font-bold text-sc-violet dark:text-white">
              {member.name}
            </h4>
            <p className="mt-1 text-[10px] font-medium text-sc-purple dark:text-sc-lavender">
              {member.role}
            </p>
          </div>

          <div className="absolute bottom-0 flex h-6 w-full items-center justify-center bg-sc-violet">
            <span className="text-[8px] font-bold tracking-[0.2em] text-white">
              SCIENTIFIC CLUB
            </span>
          </div>
        </div>

        {/* Belakang */}
        <div className="absolute inset-0 flex flex-col items-center justify-center rounded-xl bg-sc-violet p-4 text-center text-white shadow-md [backface-visibility:hidden] [transform:rotateY(180deg)]">
          <p className="text-xs font-bold">{member.name}</p>
          <p className="mt-2 text-[10px] text-sc-lavender">{member.role}</p>
          <p className="mt-4 text-[8px] tracking-widest text-sc-lavender">
            SCIENTIFIC CLUB
          </p>
        </div>
      </div>
    </button>
  );
}

function Row({ title, members, className }) {
  return (
    <div>
      {title && (
        <h3 className="mb-4 text-center text-sm font-bold text-sc-violet dark:text-white">
          {title}
        </h3>
      )}
      <div className={`mx-auto grid justify-items-center gap-5 ${className}`}>
        {members.map((member) => (
          <MemberCard key={member.name} member={member} />
        ))}
      </div>
    </div>
  );
}

export default function TeamSection() {
  const [openFolder, setOpenFolder] = useState(null);
  const folders = [
    { title: "Koordinator", members: core },
    ...divisions.map((d) => ({ title: d.title.replace("Divisi ", ""), members: d.members })),
  ];
  const selected = folders.find((f) => f.title === openFolder);

  return (
    <section
      id="pengurus"
      className="bg-[#F8F6FC] px-4 py-20 dark:bg-[#110D1B]"
    >
      <div className="mx-auto max-w-6xl">
        <div className="mb-12 text-center">
          <h2 className="text-3xl font-bold text-sc-violet sm:text-4xl dark:text-white">
            Struktur Organisasi<span className="text-sc-cyan">.</span>
          </h2>
        </div>

        <div className="space-y-10">
          <Row members={advisors} className="max-w-xs grid-cols-2" />
          {/* Khusus HP: folder */}
          <div className="md:hidden">
            <IconFolder folders={folders} Card={MemberCard} />
          </div>

          {/* Layar lebar: tampilan biasa */}
          <div className="hidden space-y-10 md:block">
          <Row
            members={core}
            className="grid-cols-2 sm:grid-cols-3 lg:grid-cols-6"
          />
          {divisions.map((division) => (
            <Row
              key={division.title}
              title={division.title}
              members={division.members}
              className="max-w-2xl grid-cols-2 md:grid-cols-4"
            />
          ))}
          </div>
        </div>
      </div>
    </section>
  );
}