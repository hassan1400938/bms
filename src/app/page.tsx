import Image from "next/image";

export default function Home() {
  return (
    <div className="flex min-h-screen items-center justify-center bg-zinc-50 font-sans dark:bg-black">
      <main className="flex min-h-screen w-full max-w-3xl flex-col items-center justify-start py-8 px-16 bg-white dark:bg-black">
        <Image
          src="/bms-logo.jpg"
          alt="bat maker sports"
          width={240}
          height={240}
          priority
        />
        {/* <Image
          src="/website-under-construction.png"
          alt="Website is under construction"
          width={240}
          height={240}
          priority
        /> */}
        <div className="flex flex-col items-center gap-6 text-center">
          <h1 className="text-3xl font-bold underline tracking-tight text-black dark:text-zinc-50">
            The website is under construction
          </h1>
          <h2 className="text-xl font-semibold tracking-tight text-black dark:text-zinc-50">
            About us
          </h2>
          <p className="text-lg leading-8 text-zinc-600 dark:text-zinc-400">
            Nestled in the industrious city of Sialkot—global hub for premium
            cricket equipment—Bat Maker Sports stands as a dedicated creator of
            high-performance cricket gear. With a focus on traditional
            craftsmanship blended with modern techniques, we specialize in
            sourcing high-quality willow to produce cricket bats built for
            optimal balance and power. From the initial, delicate shaping of raw
            timber to the final application of gloss and finishing, Bat Maker
            Sports caters to players seeking tailored performance, ensuring
            every bat is match-ready for both professional and amateur formats.
          </p>
        </div>
        <div className="flex flex-col gap-4 mt-8 text-base font-medium">
          <a
            // className="flex h-12 w-full items-center justify-center gap-2 rounded-full bg-[#0864F9]
            className="flex h-12 w-full items-center justify-center gap-2 rounded-full bg-[#F15F1B] px-5 text-background transition-colors hover:bg-[#FAB60D] dark:hover:bg-[#ccc]"
            href="http://wa.me/923227359238"
          >
            Let's Connect on WhatsApp
          </a>
          <a
            className="flex justify-center text-black"
            href="mailto:info@batmakersports.com"
          >
            <strong>Email Us:&nbsp;</strong>
            <span className="text-zinc-600 hover:text-[#F15F1B] underline italic">
              info@batmakersports.com
            </span>
          </a>
        </div>
      </main>
    </div>
  );
}
