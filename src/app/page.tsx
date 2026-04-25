import Image from "next/image";

export default function Home() {
  return (
    <div className="flex min-h-screen items-center justify-center bg-zinc-50 font-sans dark:bg-black">
      <main className="flex min-h-screen w-full max-w-3xl flex-col items-center justify-start py-8 px-16 bg-white dark:bg-black">
        <Image
          src="/haxsun-logo.png"
          alt="haxsun"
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
            <i>Haxsun</i> provides reliable on-grid & off-grid solar system
            design, installation, and maintenance across Pakistan. Switch to
            green energy, reduce electricity bills, and achieve faster ROI with
            expert solar solutions for homes and businesses.
          </p>
        </div>
        <div className="flex flex-col gap-4 mt-8 text-base font-medium">
          <a
            // className="flex h-12 w-full items-center justify-center gap-2 rounded-full bg-[#0864F9]
            className="flex h-12 w-full items-center justify-center gap-2 rounded-full bg-[#B3D338] 
            px-5 text-background transition-colors hover:bg-[#FAB60D] dark:hover:bg-[#ccc]"
            href="http://wa.me/923314643137"
          >
            Contact Us on WhatsApp
          </a>
          <a
            className="flex justify-center text-black"
            href="mailto:sales@haxsun.com"
          >
            <strong>Email Us:&nbsp;</strong>
            <span className="text-zinc-600 hover:text-[#FAB60D] underline italic">
              sales@haxsun.com
            </span>
          </a>
        </div>
      </main>
    </div>
  );
}
