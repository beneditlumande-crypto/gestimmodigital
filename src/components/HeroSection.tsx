import { Link } from "react-router-dom";
import { ArrowRight } from "lucide-react";
import heroImage from "@/assets/hero-gratte-ciels.webp";
import heroImageSmall from "@/assets/hero-gratte-ciels-800.webp";

const HeroSection = () => {
  return (
    <section className="relative flex min-h-[86vh] items-center justify-center overflow-hidden md:min-h-[92vh]">
      <div className="absolute inset-0">
        <img
          src={heroImage}
          srcSet={`${heroImageSmall} 800w, ${heroImage} 1600w`}
          sizes="100vw"
          width={1600}
          height={1067}
          decoding="async"
          alt="Gratte-ciels modernes illustrant l’agence immobilière et digitale Gestimmo Digital à Kinshasa"
          className="h-full w-full object-cover object-center animate-fade-in"
          loading="eager"
          fetchPriority="high"
        />
        <div className="absolute inset-0 bg-dark/35" />
        <div className="absolute inset-0 bg-gradient-to-b from-dark/65 via-dark/30 to-dark/75" />
      </div>
      <div className="container relative z-10 px-5 pb-20 pt-32 text-center md:px-10 md:pb-28 md:pt-44 lg:px-16">
        <p className="eyebrow !bg-card mb-7 animate-fade-in-up">Immobilier &amp; Marketing Digital à Kinshasa</p>
        <h1 className="mx-auto mb-7 max-w-4xl text-balance text-[2.4rem] font-display font-semibold leading-[1.08] text-dark-foreground animate-fade-in-up sm:text-[3.6rem] lg:text-[4.6rem]">
          Votre partenaire en Immobilier &amp; Solutions Digitales à Kinshasa
        </h1>
        <p className="mx-auto mb-10 max-w-2xl text-base text-dark-foreground/90 animate-fade-in-up md:text-xl">
          Nous accompagnons particuliers, professionnels et entreprises dans leurs projets
          immobiliers et leur transformation digitale à Kinshasa et en RDC.
        </p>
        <div className="flex flex-col justify-center gap-3.5 animate-fade-in-up sm:flex-row sm:gap-4">
          <Link to="/devis" className="btn-primary group">
            Demander un devis
            <ArrowRight size={18} className="transition-transform group-hover:translate-x-1" />
          </Link>
          <Link to="/services" className="btn-outline">
            Découvrir nos services
          </Link>
        </div>
      </div>
    </section>
  );
};

export default HeroSection;
