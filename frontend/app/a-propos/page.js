import GoldDivider from "@/components/GoldDivider";

export const metadata = {
  title: "À propos",
  description:
    "Mission et cœur de Christ Ma Réponse — évangélisation et Parole de Dieu.",
};

export default function AboutPage() {
  return (
    <div className="mx-auto max-w-3xl px-4 py-12 sm:px-6 sm:py-16">
      <h1 className="font-display text-4xl text-ink">À propos</h1>
      <GoldDivider className="my-10" />
      <div className="space-y-6 font-body text-base leading-relaxed text-ink/90">
        <p>
          Christ Ma Réponse est né d’un désir simple : faire entendre la voix
          du Seigneur avec clarté, tendresse et fidélité à l’Écriture.
        </p>
        <p>
          Nous croyons que la Parole de Dieu est vivante : elle console,
          corrige, éclaire et envoie. Cette plateforme veut être un lieu de
          ressourcement pour prier, méditer et partager la foi au quotidien.
        </p>
        <p>
          Les articles proposent une lecture patiente, accessible à tous, sans
          bruit inutile — comme une page de magazine spirituel que l’on relit le
          dimanche matin.
        </p>
      </div>
    </div>
  );
}
