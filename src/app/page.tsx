import Link from "next/link";
import Image from "next/image";

export default function Home() {
  return (
    <>
      <div className="vida-bg-pattern" />
      <div className="vida-bg-glow" />
      <main className="relative z-10 min-h-screen flex flex-col items-center justify-center px-5 pb-10">
        <header className="text-center py-10 md:py-14 relative">
          <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 pointer-events-none opacity-[0.04]">
            <Image
              src="/logo-runners.webp"
              alt=""
              width={400}
              height={400}
              className="rounded-full blur-[2px]"
              priority
              aria-hidden="true"
            />
          </div>
          <div className="relative flex justify-center mb-4">
            <Image
              src="/logo-runners-sm.webp"
              alt="Vida Runners Logo"
              width={120}
              height={120}
              className="rounded-full"
              priority
            />
          </div>
          <span className="inline-flex items-center gap-2.5 bg-white text-vida-deep px-4 py-1.5 rounded font-poppins text-sm font-bold tracking-[2px] -rotate-[1.5deg] shadow-lg">
            VR · IGLESIA VIDA
          </span>
          <h1 className="font-poppins font-extrabold text-[clamp(40px,9vw,72px)] tracking-[3px] mt-3 mb-1 leading-[0.95]">
            VIDA RUNNERS
          </h1>
        </header>

        <div className="vida-panel max-w-md w-full text-center">
          <p className="vida-eyebrow">BIENVENIDO/A</p>
          <h2 className="font-poppins font-bold text-[28px] tracking-[1px] mb-5">Unite a la carrera</h2>
          <Link href="/register" className="vida-btn-primary inline-block no-underline">
            IR A INSCRIPCION
          </Link>
          <div className="mt-5">
            <Link
              href="/admin"
              className="vida-pill-btn inline-block no-underline"
            >
              Soy administrador/a
            </Link>
          </div>
        </div>

        <footer className="mt-auto pt-10 pb-6 text-center px-5">
          <div className="max-w-lg mx-auto border-t border-vida-line/40 pt-6">
            <p className="text-white/85 text-[13px] italic leading-relaxed font-light">
              "Corramos sin fallar la carrera que tenemos por delante. Quitemos de nuestra vida cualquier cosa que nos impida avanzar, especialmente el pecado que nos hace caer tan fácilmente. Fijemos nuestra mirada en Jesús, en quien inicia y termina nuestra fe."
            </p>
            <p className="text-white/60 text-[11px] mt-2 font-semibold tracking-[1px]">HEBREOS 12:1-2</p>
          </div>
        </footer>
      </main>
    </>
  );
}
