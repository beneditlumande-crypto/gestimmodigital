import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import Seo from "@/components/Seo";
import PortfolioSection from "@/components/PortfolioSection";

const Realisations = () => (
  <div className="min-h-screen bg-background pt-16 lg:pt-[4.5rem]">
    <Seo title="Sites web à Kinshasa : réalisations & démos | Gestimmo Digital" description="Démonstrations de sites web conçus par Gestimmo Digital à Kinshasa : immobilier, e-commerce, restauration, hôtellerie, entreprise et formation." path="/realisations" breadcrumb="Réalisations" keywords="création site web Kinshasa, site e-commerce RDC, site restaurant Kinshasa, site hôtel Kinshasa, portfolio agence digitale Kinshasa" />
    <Navbar />
    <main><PortfolioSection standalone /></main>
    <Footer />
  </div>
);

export default Realisations;