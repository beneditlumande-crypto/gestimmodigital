import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import Seo from "@/components/Seo";
import PortfolioSection from "@/components/PortfolioSection";

const Realisations = () => (
  <div className="min-h-screen bg-background pt-16 lg:pt-[4.5rem]">
    <Seo title="Réalisations & démonstrations | Gestimmo Digital" description="Découvrez les concepts de sites Gestimmo Digital : immobilier à Kinshasa, e-commerce, restauration, hôtellerie, entreprise et formation." path="/realisations" />
    <Navbar />
    <main><PortfolioSection standalone /></main>
    <Footer />
  </div>
);

export default Realisations;