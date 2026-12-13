import { Link } from "react-router-dom";
import { ArrowRight } from "lucide-react";
import Reveal from "@/components/Reveal";

const points = [
  { title: "Orienté résultats", text: "Chaque projet est lié à des objectifs clairs et mesurables." },
  { title: "Une seule équipe", text: "Immobilier, web et marketing réunis sous le même toit." },
  { title: "Suivi transparent", text: "Vous savez à tout moment où en est votre dossier." },
  { title: "Ancré à Kinshasa", text: "Une vraie connaissance du terrain et du marché local." },
];

const WhyUsSection = () => {
  return (
    <section className="bg-tint py-20 md:py-28">
      <div className="container grid items-center gap-12 px-5 md:px-10 lg:px-16 lg:grid-cols-2 lg:gap-16">
        <div>
          <p className="eyebrow !bg-card mb-5">À propos de Gestimmo Digital</p>
          <h2 className="mb-6 text-[2rem] font-display font-semibold leading-[1.12] text-foreground sm:text-[2.4rem] lg:text-[3.1rem]">
            L&apos;immobilier et le digital, réunis dans une seule équipe
          </h2>
          <p className="mb-9 max-w-xl text-base text-muted-foreground md:text-lg">
            Gérer un bien, le vendre ou faire connaître une entreprise demande aujourd&apos;hui
            plusieurs savoir-faire. Nous les rassemblons pour vous offrir un accompagnement
            simple, fiable et adapté à Kinshasa.
          </p>
          <Link to="/a-propos" className="btn-primary group">
            En savoir plus sur nous
            <ArrowRight size={18} className="transition-transform group-hover:translate-x-1" />
          </Link>
        </div>
        <div className="grid gap-5 sm:grid-cols-2">
          {points.map((p, i) => (
            <Reveal key={p.title} delay={i * 80}>
              <div className="h-full rounded-3xl border border-primary/15 bg-card p-7">
                <h3 className="mb-2 text-lg font-display font-semibold text-foreground">{p.title}</h3>
                <p className="text-[0.95rem] text-muted-foreground">{p.text}</p>
              </div>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
};

export default WhyUsSection;
