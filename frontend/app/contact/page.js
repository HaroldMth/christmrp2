import ContactForm from "@/components/ContactForm";
import GoldDivider from "@/components/GoldDivider";

export const metadata = {
  title: "Contact",
  description: "Écrivez-nous — Christ Ma Réponse.",
};

export default function ContactPage() {
  return (
    <div className="mx-auto max-w-3xl px-4 py-12 sm:px-6 sm:py-16">
      <h1 className="font-display text-4xl text-ink">Contact</h1>
      <p className="mt-3 font-body text-sm leading-relaxed text-muted">
        Une question, une suggestion, ou un témoignage ? Laissez-nous un
        message. (Formulaire de démonstration — pas encore relié au serveur.)
      </p>
      <GoldDivider className="my-10" />
      <ContactForm />
    </div>
  );
}
