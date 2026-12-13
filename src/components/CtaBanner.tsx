import { Link } from "react-router-dom";
import { ArrowRight } from "lucide-react";

const CtaBanner = () => {
  return (
    <section className="bg-background px-4 pb-20 md:px-6 md:pb-28">
      <div className="mx-auto max-w-[1400px] rounded-[2rem] bg-tint bg-glow px-6 py-16 text-center md:py-24">
        <h2 className="mx-auto mb-5 max-w-2xl text-balance text-[2rem] font-display font-semibold leading-[1.12] text-foreground sm:text-[2.4rem] lg:text-[3.1rem]">
          Prêt à lancer votre projet ?
        </h2>
        <p className="mx-auto mb-9 max-w-xl text-base text-muted-foreground md:text-lg">
          Parlez-nous de vos objectifs et nous vous proposerons un plan adapté à votre situation.
        </p>
        <div className="flex flex-col justify-center gap-3.5 sm:flex-row sm:gap-4">
          <Link to="/rendez-vous" className="btn-primary group">
            Prendre rendez-vous
            <ArrowRight size={18} className="transition-transform group-hover:translate-x-1" />
          </Link>
          <Link to="/devis" className="btn-outline">
            Demander un devis
          </Link>
        </div>
      </div>
    </section>
  );
};

export default CtaBanner;
