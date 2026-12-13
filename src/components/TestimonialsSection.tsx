import { Star, Quote } from "lucide-react";
import SectionHeader from "@/components/SectionHeader";
import Reveal from "@/components/Reveal";

const testimonials = [
  {
    name: "Patrick Muamba",
    role: "Propriétaire",
    text: "Gestimmo Digital a géré la vente de mon appartement avec un professionnalisme exemplaire. Je recommande vivement !",
    rating: 5,
  },
  {
    name: "Carine Kabongo",
    role: "Entrepreneuse",
    text: "Leur équipe de marketing digital a transformé la visibilité de mon entreprise en ligne. Résultats impressionnants !",
    rating: 5,
  },
  {
    name: "Jean-Pierre Lumumba",
    role: "Investisseur",
    text: "Un service fiable et transparent pour la gestion de mes propriétés à Kinshasa. Partenaire de confiance.",
    rating: 5,
  },
];

const TestimonialsSection = () => {
  return (
    <section className="bg-background py-20 md:py-28">
      <div className="container px-5 md:px-10 lg:px-16">
        <SectionHeader
          eyebrow="Témoignages"
          title="Ce que disent nos clients"
          description="Des particuliers et des entreprises qui nous font confiance à Kinshasa."
        />
        <div className="grid gap-6 md:grid-cols-3">
          {testimonials.map((t, i) => (
            <Reveal key={t.name} delay={i * 120}>
              <figure className="relative flex h-full flex-col rounded-3xl border border-primary/20 bg-card p-8 transition-all duration-300 hover:-translate-y-1 hover:shadow-elegant">
                <Quote size={40} className="absolute right-7 top-7 fill-primary/15 text-primary/15" aria-hidden />
                <div className="mb-5 flex gap-1">
                  {Array.from({ length: t.rating }).map((_, j) => (
                    <Star key={j} size={16} className="fill-primary text-primary" />
                  ))}
                </div>
                <blockquote className="mb-6 text-base text-foreground">« {t.text} »</blockquote>
                <figcaption className="mt-auto">
                  <p className="font-display text-sm font-semibold text-primary">{t.name}</p>
                  <p className="text-xs text-muted-foreground">{t.role}</p>
                </figcaption>
              </figure>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
};

export default TestimonialsSection;
