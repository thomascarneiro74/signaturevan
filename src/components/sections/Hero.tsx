import { Link } from "react-router-dom";
import heroImage from "@/assets/hero-van-2.jpg.asset.json";

export const Hero = () => {
  return (
    <section id="top" className="relative h-[100svh] min-h-[640px] w-full overflow-hidden">
      <div className="absolute inset-0">
        <img
          src={heroImage.url}
          alt="Vue depuis l'intérieur d'un van aménagé par Signature Van, avec le lac d'Annecy et les montagnes en arrière-plan"
          className="h-full w-full object-cover animate-ken-burns"
          width={1920}
          height={1280}
        />
        <div className="absolute inset-0 bg-gradient-hero" />
        <div className="absolute inset-0 bg-gradient-to-t from-forest/80 via-forest/25 to-transparent" />
        <div className="absolute inset-0 bg-gradient-to-r from-forest/70 via-forest/15 to-transparent" />
      </div>

      <div className="relative z-10 container mx-auto h-full flex flex-col justify-end pb-20 md:pb-28">
        <div className="max-w-3xl animate-drift-up">
          <p className="text-cream/80 text-xs uppercase tracking-[0.4em] mb-6 text-shadow-sm">
            — Artisan ébéniste · Chapeiry, Annecy (74)
          </p>
          <h1 className="font-serif text-cream text-5xl sm:text-6xl md:text-7xl lg:text-[5.5rem] leading-[0.95] text-balance text-shadow">
            Aménagement et location de vans <em className="italic font-serif">sur mesure</em> à Annecy.
          </h1>
          <p className="text-cream/85 text-lg md:text-xl mt-8 max-w-xl font-light leading-relaxed text-shadow-sm">
            Aménagement de vans sur mesure, légers et durables, fabriqués à la main près d’Annecy
            avec des matériaux choisis, privilégiant le local quand c’est possible.
          </p>
          <div className="mt-10 flex flex-wrap items-center gap-4">
            <Link
              to="/contact"
              className="inline-flex items-center bg-cream text-forest px-7 py-4 text-sm tracking-wide hover:bg-sand transition-colors"
            >
              Parler de mon projet d'aménagement
            </Link>
            <Link
              to="/location-van-annecy"
              className="inline-flex items-center text-cream border border-cream/40 px-7 py-4 text-sm tracking-wide hover:bg-cream/10 transition-colors text-shadow-sm"
            >
              Découvrir la location
            </Link>
          </div>
        </div>
      </div>
    </section>
  );
};
