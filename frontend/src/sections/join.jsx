// Ganti dengan username Instagram organisasimu (tanpa @)
const INSTAGRAM = "scientificlub";

export default function JoinUs() {
  return (
    <section id="join-us" className="scroll-mt-24 bg-white px-6 py-24 text-center text-neutral-900">
      <h2 className="text-4xl font-bold md:text-5xl">Join us<span className="text-sc-cyan">.</span></h2>
      <p className="mx-auto mt-6 max-w-xl text-base leading-8 text-neutral-700">
        We’re super down to hear from anyone with talent, creativity, a passion for science, and fresh ideas. Interested? Hit us up!
      </p>
      <a
        href={`https://ig.me/m/${INSTAGRAM}`}
        target="_blank"
        rel="noopener noreferrer"
        className="mt-8 inline-block rounded-full bg-[#30204F] px-9 py-3 text-xs font-bold uppercase tracking-widest text-white hover:bg-[#281a88] focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#3322a8]"
      >
        HERE!
      </a>
    </section>
  );
}
