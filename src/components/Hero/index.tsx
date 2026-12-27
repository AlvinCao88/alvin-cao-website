import Image from "next/image";
import PFP from "@/assets/pfp.jpg";
import SpinningCube from "@/components/SpinningCube";
import TypingTitles from "@/components/TypingTitles";
import { titles } from "@/data/titles";

export default function Hero() {
  return (
    <section
      id="home"
      className="flex flex-col items-center gap-10 overflow-hidden pb-12 pt-28 lg:flex-row lg:justify-between"
    >
      <div className="flex w-full flex-col gap-8 lg:w-3/5">
        <div className="flex flex-col gap-3 px-6 text-center lg:text-left">
          <h1 className="font-title text-3xl text-primary transition-all duration-300 hover:bg-gradient-to-r hover:from-secondary hover:to-accent hover:bg-clip-text hover:text-transparent lg:text-5xl xl:text-7xl">
            &lt;Hey, I&apos;m Alvin/&gt;
          </h1>
          <TypingTitles titles={titles} />
        </div>

        <p className="px-6 text-center text-xl lg:text-left">
          I&apos;m wrapping up my Computer Science degree at the University of Toronto, passionate
          about software and eager to learn.
        </p>

        <a
          href="/resume.pdf"
          target="_blank"
          rel="noopener noreferrer"
          className="mx-auto w-fit rounded-xl border-2 border-accent px-6 py-3 text-xl font-bold shadow-lg transition-all duration-300 hover:scale-105 lg:mx-6"
        >
          📄 View Resume
        </a>

        <div className="flex w-fit items-center rounded-r-full border-4 border-l-0 border-accent p-2 pl-6 text-xl font-bold shadow-inner">
          Located in Toronto
          <div className="p-2">
            <SpinningCube />
          </div>
        </div>
      </div>

      <Image
        src={PFP}
        alt="Alvin Cao"
        priority
        sizes="(min-width: 1024px) 34vw, 256px"
        className="order-first h-auto w-64 rounded-[64px] border-4 border-border lg:order-last lg:w-1/3 lg:rounded-r-none lg:border-r-0"
      />
    </section>
  );
}
