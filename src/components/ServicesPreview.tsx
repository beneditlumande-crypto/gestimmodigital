import { Link } from "react-router-dom";
import { Building2, Home, Globe, TrendingUp, Bot, Compass, ArrowRight } from "lucide-react";
import SectionHeader from "@/components/SectionHeader";

const services = [
  {
    icon: Building2,
    title: "Gestion Immobilière",
    description: "Administration complète de vos biens immobiliers avec transparence et rigueur.",
  },
  {
    icon: Home,
    title: "Location & Vente",
    description: "Trouvez le bien idéal ou vendez rapidement grâce à notre réseau étendu.",
  },
  {
    icon: Globe,
    title: "Création de Sites Web",
    description: "Des sites web modernes et performants pour donner de la visibilité à votre entreprise.",
  },
  {
    icon: TrendingUp,
    title: "Marketing Digital",
    description: "Stratégies digitales sur mesure pour booster la croissance de votre entreprise.",
  },
  {
    icon: Bot,
    title: "Automatisation & IA",
    description: "Des outils et agents intelligents qui vous font gagner du temps au quotidien.",
  },
  {
    icon: Compass,
    title: "Conseil Stratégique",
    description: "Un accompagnement personnalisé pour orienter vos décisions et vos investissements.",
  },
];

const ServicesPreview = () => {
  return (
    <section className="bg-background py-20 md:py-28">
      <div className="container px-5 md:px-10 lg:px-16">
        <SectionHeader
          eyebrow="Ce que nous faisons"
          title="Des services qui font avancer vos projets"
          description="Tout ce dont vous avez besoin pour vos biens et votre présence en ligne, géré par une seule équipe."
          action={
            <Link to="/services" className="btn-primary group">
              Voir tous les services
              <ArrowRight size={18} className="transition-transform group-hover:translate-x-1" />
            </Link>
          }
        />
      </div>
      {/* Défilement automatique : la liste est doublée pour boucler sans coupure */}
      <div className="marquee-mask overflow-hidden" data-testid="services-marquee">
        <div className="marquee-track flex w-max">
          {[0, 1].map((copy) => (
            <ul key={copy} aria-hidden={copy === 1} className="flex shrink-0">
              {services.map((s) => (
                <li
                  key={s.title}
                  className="group mr-6 flex w-[280px] shrink-0 flex-col rounded-3xl border border-border bg-tint p-8 transition-colors duration-300 hover:border-primary/50 sm:w-[340px]"
                >
                  <div className="mb-7 flex h-14 w-14 items-center justify-center rounded-2xl bg-card shadow-card">
                    <s.icon size={26} className="text-primary" />
                  </div>
                  <h3 className="mb-3 text-xl font-display font-semibold text-foreground">{s.title}</h3>
                  <p className="mb-6 text-[0.95rem] text-muted-foreground">{s.description}</p>
                  <Link
                    to="/services"
                    tabIndex={copy === 1 ? -1 : undefined}
                    className="mt-auto inline-flex items-center gap-2 text-sm font-semibold text-primary transition-all hover:gap-3"
                  >
                    En savoir plus <ArrowRight size={15} />
                  </Link>
                </li>
              ))}
            </ul>
          ))}
        </div>
      </div>
    </section>
  );
};

export default ServicesPreview;
