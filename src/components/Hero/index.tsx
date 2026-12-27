import Image from "next/image";
import PFP from "@/assets/pfp.jpg";
import TypingTitles from "@/components/TypingTitles";
import { titles } from "@/data/titles";

export default function Hero() {
  return (
    <section
      id="home"
      className="mx-auto grid w-full max-w-6xl items-center gap-12 px-6 pb-20 pt-10 md:grid-cols-[1.35fr_1fr] md:gap-16 md:pb-28 md:pt-16"
    >
      <div>
        <h1 className="font-title text-5xl leading-[1.1] sm:text-6xl lg:text-7xl">
          &lt;Hey, I&apos;m Alvin/&gt;
        </h1>
        <div className="mt-4">
          <TypingTitles titles={titles} />
        </div>
        <p className="mt-8 max-w-[46ch] text-xl leading-relaxed text-muted">
          I&apos;m wrapping up my Computer Science degree at the University of Toronto, passionate
          about software and eager to learn.
        </p>
        <div className="mt-10 flex flex-wrap items-center gap-x-8 gap-y-4">
          <a href="/resume.pdf" target="_blank" rel="noopener noreferrer" className="button">
            View resume
          </a>
          <a href="#Projects" className="link">
            See my projects
          </a>
        </div>
      </div>

      {/* Loading-screen card */}
      <div className="frame unveil mx-auto w-full max-w-xs md:max-w-sm">
        <div className="frame-inner relative aspect-[3/4] bg-panel">
          <Image
            src={PFP}
            alt="Alvin taking a photo in a mirror"
            fill
            priority
            sizes="(min-width: 768px) 384px, 320px"
            className="unveil-image object-cover"
          />
          <div className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-[#07151d] via-[#07151dcc] to-transparent px-6 pb-7 pt-20 text-center text-[#f0e9d8]">
            <p className="font-title text-3xl">Alvin Cao</p>
            <p className="mt-1">Toronto, Ontario</p>
          </div>
        </div>
      </div>
    </section>
  );
}
