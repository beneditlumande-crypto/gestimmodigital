import { useState } from "react";
import { Link, useSearchParams } from "react-router-dom";
import { ArrowUpRight, Building2, ShoppingCart, Utensils, Hotel, BriefcaseBusiness, GraduationCap, Send, BadgeCheck } from "lucide-react";
import { Dialog, DialogContent, DialogTitle, DialogDescription } from "@/components/ui/dialog";
import immobilier from "@/assets/portfolio/immobilier.webp.asset.json";
import ecommerce from "@/assets/portfolio/ecommerce.webp.asset.json";
import restaurant from "@/assets/portfolio/restaurant.webp.asset.json";
import hotel from "@/assets/portfolio/hotel.webp.asset.json";
import entreprise from "@/assets/portfolio/entreprise.webp.asset.json";
import formation from "@/assets/portfolio/formation.webp.asset.json";

const projects = [
  { id: "immobilier", category: "Immobilier", icon: Building2, title: "Site Agence Immobilière", description: "Plateforme de vente, location et gestion de biens immobiliers à Kinshasa.", image: immobilier.url, options: ["Vente", "Location", "Gestion"], details: ["Une sélection de biens présentée avec photos, caractéristiques et demande de visite.", "Un catalogue de locations avec filtres et prise de contact rapide.", "Un espace pensé pour le suivi des biens et des demandes des locataires."] },
  { id: "ecommerce", category: "E-commerce", icon: ShoppingCart, title: "Boutique E-commerce", description: "Présentation de produits, catalogue et parcours d’achat en ligne.", image: ecommerce.url, options: ["Catalogue", "Panier", "Paiement"], details: ["Des fiches produits claires, des catégories et une sélection de nouveautés.", "Un aperçu du panier et du récapitulatif de commande.", "Un exemple de parcours de paiement. Aucun paiement réel n’est effectué ici."] },
  { id: "restaurant", category: "Restauration", icon: Utensils, title: "Site Restaurant", description: "Présentation du restaurant, menu et demandes de réservation.", image: restaurant.url, options: ["Menu", "Restaurant", "Réservation"], details: ["Une carte mettant à l’honneur les saveurs congolaises et les spécialités du chef.", "Une présentation chaleureuse de l’établissement, de son équipe et de son ambiance.", "Un exemple de demande de table avec date, horaire et nombre de personnes."] },
  { id: "hotel", category: "Hôtellerie", icon: Hotel, title: "Site Hôtel & Hôtel Resort", description: "Présentation des chambres, services et expériences personnalisées.", image: hotel.url, options: ["Chambres", "Services", "Séjour"], details: ["Des chambres et suites présentées avec photos, équipements et confort.", "Une mise en valeur du restaurant, de la piscine et des services de l’hôtel.", "Un aperçu du parcours de demande de disponibilité pour un séjour."] },
  { id: "entreprise", category: "Entreprise", icon: BriefcaseBusiness, title: "Site d’Entreprise", description: "Site vitrine professionnel pour présenter une entreprise et son équipe.", image: entreprise.url, options: ["Expertises", "Équipe", "Contact"], details: ["Une présentation structurée des services et des domaines d’expertise.", "Un espace dédié aux équipes, aux valeurs et à l’identité de l’entreprise.", "Un parcours simple pour demander un devis ou contacter l’entreprise."] },
  { id: "formation", category: "Formation", icon: GraduationCap, title: "Plateforme de Formation", description: "Présentation des cours, parcours d’apprentissage et espace étudiant.", image: formation.url, options: ["Cours", "Parcours", "Étudiant"], details: ["Un catalogue de formations digitales organisé par thématique et niveau.", "Un aperçu des modules et étapes d’un parcours d’apprentissage.", "Une présentation de l’espace de suivi de progression des étudiants."] },
];
const categories = ["Tous", ...projects.map((project) => project.category)];

const PortfolioSection = ({ standalone = false }: { standalone?: boolean }) => {
  const [params, setParams] = useSearchParams();
  const selectedCategory = params.get("secteur") || "Tous";
  const category = categories.includes(selectedCategory) ? selectedCategory : "Tous";
  const [selected, setSelected] = useState<(typeof projects)[number] | null>(null);
  const [tab, setTab] = useState(0);
  const Title = standalone ? "h1" : "h2";

  return (
    <section id="realisations" aria-label="Portfolio Gestimmo Digital" className="scroll-mt-24 bg-tint/60 bg-glow py-16 md:py-24">
      <div className="container max-w-6xl px-5 md:px-10">
        <div className="mx-auto mb-9 max-w-4xl text-center">
          <span className="eyebrow mb-5">Notre Portfolio</span>
          <Title className="text-3xl font-bold leading-tight sm:text-4xl lg:text-5xl">Nos réalisations <span className="text-primary">& démonstrations</span></Title>
          <p className="mx-auto mt-5 max-w-3xl text-muted-foreground md:text-lg">Découvrez des concepts créatifs et des aperçus de sites proposés par Gestimmo Digital pour différents secteurs d’activités.</p>
          <p className="mt-3 text-xs text-muted-foreground">Projets de démonstration — visuels illustratifs, sans résultats clients revendiqués.</p>
        </div>
        <div className="mb-8 flex flex-wrap justify-center gap-2 sm:gap-3" role="group" aria-label="Filtrer les démonstrations">
          {categories.map((item) => <button key={item} aria-pressed={category === item} onClick={() => setParams((previous) => { const next = new URLSearchParams(previous); item === "Tous" ? next.delete("secteur") : next.set("secteur", item); return next; }, { preventScrollReset: true })} className={`rounded-xl border px-4 py-3 text-sm font-medium transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary ${category === item ? "border-primary bg-primary text-primary-foreground" : "border-border bg-card/60 text-foreground hover:border-primary hover:text-primary"}`}>{item}</button>)}
        </div>
        <div className="grid gap-5 sm:grid-cols-2 md:gap-6" data-testid="portfolio-grid">
          {projects.filter((project) => category === "Tous" || project.category === category).map((project) => (
            <article key={project.id} className="group overflow-hidden rounded-2xl border border-border bg-card/75 shadow-card transition-all duration-300 hover:-translate-y-1 hover:shadow-elegant">
              <button onClick={() => { setSelected(project); setTab(0); }} aria-label={`Voir la démonstration : ${project.title}`} className="relative block w-full overflow-hidden text-left focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-inset focus-visible:ring-primary">
                <img src={project.image} alt={`Maquette ${project.category} sur ordinateur et téléphone`} width={512} height={512} loading="eager" className="aspect-[1.9/1] w-full object-cover object-center transition-transform duration-500 group-hover:scale-105" />
                <span className="absolute left-4 top-4 inline-flex items-center gap-2 rounded-full bg-card/95 px-3 py-2 text-xs font-semibold text-primary shadow-card"><project.icon size={15} />{project.category}</span>
              </button>
              <div className="p-5 sm:p-6">
                <h3 className="text-lg font-semibold sm:text-xl">{project.title}</h3>
                <p className="mt-2 min-h-[3rem] text-sm text-muted-foreground">{project.description}</p>
                <button onClick={() => { setSelected(project); setTab(0); }} className="mt-4 inline-flex items-center gap-1 text-sm font-semibold text-primary hover:underline">Voir la démonstration <ArrowUpRight size={17} /></button>
              </div>
            </article>
          ))}
        </div>
        <div className="mt-8 flex flex-col items-start justify-between gap-6 rounded-2xl border border-border bg-accent p-6 sm:flex-row sm:items-center md:p-8">
          <div className="flex items-center gap-4"><span className="hidden rounded-full bg-primary/10 p-3 text-primary sm:block"><BadgeCheck size={28} /></span><div><h3 className="text-xl font-semibold">Un projet similaire ?</h3><p className="mt-1 text-sm text-muted-foreground">Parlons de vos besoins et donnons vie à votre idée.</p></div></div>
          <Link to="/devis" className="btn-primary w-full shrink-0 !rounded-full sm:w-auto"><Send size={18} />Demander un devis</Link>
        </div>
      </div>
      <Dialog open={!!selected} onOpenChange={(open) => { if (!open) setSelected(null); }}>
        {selected && <DialogContent className="max-h-[90dvh] w-[calc(100%-2rem)] max-w-3xl overflow-y-auto rounded-2xl p-5 sm:p-7">
          <DialogTitle className="pr-6 text-xl">{selected.title}</DialogTitle>
          <DialogDescription>Aperçu de concept Gestimmo Digital. Les options ci-dessous illustrent le contenu du site, sans commande ni réservation réelle.</DialogDescription>
          <img src={selected.image} alt={`Aperçu ${selected.category}`} className="max-h-72 w-full rounded-xl object-cover" />
          <div className="flex flex-wrap gap-2" role="group" aria-label="Explorer la démonstration">{selected.options.map((option, index) => <button key={option} aria-pressed={tab === index} onClick={() => setTab(index)} className={`rounded-lg border px-4 py-2 text-sm font-medium ${tab === index ? "bg-primary text-primary-foreground border-primary" : "bg-tint border-border"}`}>{option}</button>)}</div>
          <p aria-live="polite" className="rounded-xl bg-tint p-5 text-sm text-muted-foreground">{selected.details[tab]}</p>
          <Link to="/devis" onClick={() => setSelected(null)} className="btn-primary">Créer mon projet <ArrowUpRight size={18} /></Link>
        </DialogContent>}
      </Dialog>
    </section>
  );
};

export default PortfolioSection;