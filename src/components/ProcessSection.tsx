import Reveal from "@/components/Reveal";
import SectionHeader from "@/components/SectionHeader";

const steps = [
  { title: "Écoute", text: "Nous prenons le temps de comprendre votre besoin, votre budget et vos objectifs." },
  { title: "Proposition", text: "Vous recevez un plan clair avec les étapes, les délais et le devis." },
  { title: "Réalisation", text: "Notre équipe met en œuvre votre projet et vous tient informé à chaque étape." },
  { title: "Suivi", text: "Nous mesurons les résultats et restons disponibles pour vous accompagner." },
];

const ProcessSection = () => {
  return (
    <section className="bg-background py-20 md:py-28">
      <div className="container px-5 md:px-10 lg:px-16">
        <SectionHeader
          eyebrow="Notre méthode"
          title="Une démarche simple en 4 étapes"
          description="Un fonctionnement clair et transparent, du premier échange jusqu'au résultat."
        />
        <ol className="grid gap-10 sm:grid-cols-2 lg:grid-cols-4 lg:gap-0">
          {steps.map((s, i) => (
            <li key={s.title}>
              <Reveal delay={i * 100}>
                <div className="relative mb-7 flex items-center">
                  <span className="flex h-14 w-14 shrink-0 items-center justify-center rounded-full border-2 border-primary bg-card font-display text-lg font-semibold text-primary">
                    {String(i + 1).padStart(2, "0")}
                  </span>
                  <span className="hidden h-0.5 flex-1 bg-primary/30 lg:block" />
                </div>
                <h3 className="mb-2 text-xl font-display font-semibold text-foreground">{s.title}</h3>
                <p className="pr-6 text-[0.95rem] text-muted-foreground">{s.text}</p>
              </Reveal>
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
};

export default ProcessSection;
