import Image from "next/image";

export default function Home() {
  return (
    <div className="flex min-h-screen items-center justify-center md:bg-[linear-gradient(to_bottom,rgba(0,0,0,0.2),rgba(0,0,0,0.2)),url('/bg3.jpg')] md:bg-no-repeat md:bg-cover md:bg-center font-sans">
      <main className="flex min-h-screen w-full max-w-4/5 md:max-w-3/4 flex-col items-center justify-start py-8 md:px-16 bg-white">
        <Image
          src="/logo.jpg"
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
          <h1 className="text-3xl font-bold underline tracking-tight text-[#FC7C05]">
            The website is under construction
          </h1>
          <h2 className="text-2xl font-semibold tracking-tight text-black">
            About us
          </h2>
          <p className="text-lg leading-8 text-black">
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
            className="flex h-12 w-full items-center justify-center gap-2 rounded-full text-white bg-[#FC7C05] px-5 transition-colors hover:bg-orange-700"
            href="http://wa.me/923227359238"
          >
            Let's Connect on WhatsApp
          </a>
          <a
            className="flex justify-center text-black"
            href="mailto:info@batmakersports.com"
          >
            <strong>Email Us:&nbsp;</strong>
            <span className="text-[#FC7C05] hover:text-orange-700 underline italic">
              info@batmakersports.com
            </span>
          </a>
        </div>
      </main>
    </div>
  );
}
