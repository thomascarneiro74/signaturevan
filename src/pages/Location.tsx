import { CalendarDays, Mail, Phone, Shield, Wrench } from "lucide-react";
import { Seo } from "@/components/Seo";
import { PageHeader } from "@/components/PageHeader";
import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/components/ui/accordion";
import { Button } from "@/components/ui/button";
import locationVanPrairie from "@/assets/location-van-prairie.png";

const infos = [
  { icon: Wrench, label: "En fabrication", value: "Nouveaux vans aménagés à l'atelier" },
  { icon: CalendarDays, label: "Disponibilité", value: "À partir d'avril 2027" },
  { icon: Mail, label: "Réservation", value: "Directe, par mail ou téléphone" },
  { icon: Shield, label: "Assurance", value: "Tous risques via notre partenaire AssurLib" },
];

const advantages = [
  {
    title: "Fabriqués à l'atelier",
    text: "Chaque van est aménagé par nos soins à Chapeiry, près d'Annecy. Vous partez avec un véhicule que nous connaissons dans le détail.",
  },
  {
    title: "Réservation directe",
    text: "Pas de plateforme ni d'intermédiaire : on échange ensemble par mail ou téléphone pour organiser vos dates et vos envies d'itinéraire.",
  },
  {
    title: "Partenaires CE",
    text: "Vous passez par un CE partenaire ? Bénéficiez de 10 % de réduction sur votre location, à préciser au moment de la demande.",
  },
];

const faq = [
  {
    q: "Quand les vans seront-ils disponibles à la location ?",
    a: "La nouvelle flotte est en cours de fabrication à l'atelier. Les premiers départs sont prévus à partir d'avril 2027.",
  },
  {
    q: "Comment être informé de l'ouverture des réservations ?",
    a: "Écrivez-nous à signature.van@gmail.com ou appelez le 06 85 38 27 05. Nous vous prévenons dès que les réservations ouvrent et pouvons déjà noter vos dates si vous les connaissez.",
  },
  {
    q: "Les partenaires CE ont-ils une réduction ?",
    a: "Oui, les partenaires CE bénéficient de 10 % de réduction sur leur location. Pensez à le préciser lors de votre demande.",
  },
  {
    q: "Quelle assurance est prévue ?",
    a: "Chaque location sera couverte par une assurance temporaire tous risques souscrite auprès de notre partenaire AssurLib : protection des personnes et du véhicule, assistance panne 0 km et véhicule de remplacement en cas d'immobilisation. Le détail vous est confirmé par mail avant validation.",
  },
];

const Location = () => {
  return (
    <>
      <Seo
        title="Location de van à Annecy — nouvelle flotte en préparation | Signature Van"
        description="Location de vans aménagés au départ d'Annecy (Chapeiry). Nouvelle flotte en fabrication à l'atelier, disponible à partir d'avril 2027. Réservez vos dates par mail ou téléphone."
        path="/location-van-annecy"
      />

      <PageHeader
        eyebrow="Location"
        title={<>Location de vans aménagés <em className="italic">à Annecy</em>.</>}
        intro="La flotte est en cours de fabrication à l'atelier. Les nouveaux vans seront disponibles à la location à partir d'avril 2027."
      />

      <section className="py-20 md:py-28 bg-background">
        <div className="container mx-auto grid md:grid-cols-12 gap-10 md:gap-14 items-end">
          <div className="md:col-span-7 overflow-hidden bg-muted">
            <div className="aspect-[16/10]">
              <img
                src={locationVanPrairie}
                alt="Van aménagé Signature Van au départ d'Annecy face aux montagnes"
                loading="lazy"
                className="h-full w-full object-cover"
              />
            </div>
          </div>
          <div className="md:col-span-5">
            <p className="text-xs uppercase tracking-[0.3em] text-secondary mb-4">— En ce moment</p>
            <h2 className="font-serif text-4xl md:text-5xl leading-[1.05] text-balance">
              Nouvelle flotte en préparation, <em className="italic">disponible en avril 2027</em>.
            </h2>
            <p className="mt-6 text-muted-foreground leading-relaxed text-lg">
              Les vans actuellement proposés à la location ont été vendus. Nous fabriquons aujourd'hui la nouvelle
              flotte à l'atelier de Chapeiry, avec le même niveau de finition. Écrivez-nous dès maintenant : nous
              vous prévenons à l'ouverture des réservations et pouvons déjà noter vos dates.
            </p>
            <div className="mt-8 grid gap-px bg-border">
              {infos.map(({ icon: Icon, label, value }) => (
                <div key={label} className="bg-background p-5 flex items-center gap-4">
                  <div className="h-10 w-10 shrink-0 bg-sage/15 text-sage flex items-center justify-center">
                    <Icon size={18} strokeWidth={1.7} />
                  </div>
                  <div>
                    <p className="text-xs uppercase tracking-[0.2em] text-muted-foreground">{label}</p>
                    <p className="mt-1 text-sm text-foreground/85">{value}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      <section className="py-20 md:py-28 bg-muted/40">
        <div className="container mx-auto">
          <div className="max-w-3xl mb-14">
            <p className="text-xs uppercase tracking-[0.3em] text-secondary mb-4">— Ce que nous préparons</p>
            <h2 className="font-serif text-4xl md:text-5xl leading-[1.05] text-balance">
              Une flotte courte, pensée pour <em className="italic">partir simplement</em>.
            </h2>
          </div>

          <div className="grid md:grid-cols-3 gap-px bg-border">
            {advantages.map((item) => (
              <article key={item.title} className="bg-background p-8 md:p-10">
                <h3 className="font-serif text-2xl md:text-3xl leading-tight">{item.title}</h3>
                <p className="mt-5 text-sm text-muted-foreground leading-relaxed">{item.text}</p>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section className="py-20 md:py-28 bg-forest text-cream">
        <div className="container mx-auto max-w-4xl text-center">
          <p className="text-xs uppercase tracking-[0.3em] text-sage-light mb-4">— Être informé</p>
          <h2 className="font-serif text-4xl md:text-5xl leading-[1.05] text-balance">
            Une envie de partir en 2027 ? <em className="italic">Écrivez-nous</em>.
          </h2>
          <p className="mt-6 text-cream/75 text-lg leading-relaxed">
            Dites-nous vos dates et la façon dont vous voyagez : nous vous recontactons dès l'ouverture des
            réservations.
            <br />
            <span className="text-cream/90">Partenaires CE : 10 % de réduction sur votre location.</span>
          </p>
          <div className="mt-10 flex flex-col sm:flex-row gap-4 justify-center">
            <Button asChild size="lg" className="bg-cream text-forest hover:bg-muted">
              <a href="mailto:signature.van@gmail.com">
                <Mail className="mr-2 h-4 w-4" />
                signature.van@gmail.com
              </a>
            </Button>
            <Button asChild size="lg" variant="outline" className="border-cream/40 bg-transparent text-cream hover:bg-cream/10 hover:text-cream">
              <a href="tel:+33685382705">
                <Phone className="mr-2 h-4 w-4" />
                06 85 38 27 05
              </a>
            </Button>
          </div>
        </div>
      </section>

      <section className="py-20 md:py-28 bg-muted/40">
        <div className="container mx-auto grid lg:grid-cols-12 gap-12 md:gap-16 items-start">
          <div className="lg:col-span-4">
            <p className="text-xs uppercase tracking-[0.3em] text-secondary mb-4">— FAQ</p>
            <h2 className="font-serif text-4xl md:text-5xl leading-[1.05] text-balance">
              Les questions que l'on nous pose <em className="italic">en ce moment</em>.
            </h2>
          </div>
          <div className="lg:col-span-8 border-t border-border">
            <Accordion type="single" collapsible>
              {faq.map((item) => (
                <AccordionItem key={item.q} value={item.q}>
                  <AccordionTrigger className="text-left text-lg font-serif hover:no-underline">{item.q}</AccordionTrigger>
                  <AccordionContent className="text-base leading-relaxed text-muted-foreground">{item.a}</AccordionContent>
                </AccordionItem>
              ))}
            </Accordion>
          </div>
        </div>
      </section>
    </>
  );
};

export default Location;
