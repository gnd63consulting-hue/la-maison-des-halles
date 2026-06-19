import {
  ArrowRight,
  Clock3,
  ExternalLink,
  MapPin,
  Phone,
  ScrollText,
  Star,
  Ticket,
  Wifi,
  Accessibility,
  AirVent,
  CalendarHeart,
  CreditCard
} from "lucide-react";

const SITE = {
  name: "La Maison des Halles",
  strapline: "Restaurant à Tours",
  phoneDisplay: "02 47 39 96 90",
  phoneHref: "tel:+33247399690",
  email: "Lamdh_reservation@outlook.fr",
  addressLine1: "19 Place des Halles",
  addressLine2: "37000 Tours",
  mapQuery: "19 Place des Halles, 37000 Tours",
  heroImage:
    "https://cdn.website.dish.co/media/63/55/2323927/La-Maison-des-Halles-IMG-3839.jpg",
  logo:
    "https://cdn.website.dish.co/media/3b/08/2323881/La-Maison-des-Halles-logomdh.jpg",
  story:
    "Depuis bientôt 20 ans, le Chef Henri Leclerc, Céline Arnaud et son équipe régalent les Tourangeaux dans le ventre des Halles.",
  reservationNote:
    "Réservation uniquement par téléphone aux horaires d’ouverture du mardi au samedi. Pas de demandes de réservation par mail.",
  rating: "4,7 / 5",
  reviewCount: "1 064 avis Google",
  socials: {
    instagram: "https://www.instagram.com/lamaisondeshalles",
    facebook: "https://fr-fr.facebook.com/La-Maison-des-Halles-180369088644767/",
  },
  menus: [
    {
      title: "Carte de printemps",
      description: "Retrouvez la carte actuelle du restaurant au format PDF.",
      href: "https://cdn.website.dish.co/media/0d/2f/9831783/carte-de-printemps.pdf",
    },
    {
      title: "Carte des vins",
      description: "Consultez la sélection de vins mise à disposition sur le site source.",
      href: "https://cdn.website.dish.co/media/38/2a/9811504/carte-des-vins.pdf",
    },
  ],
  hours: [
    ["Lundi", "Fermé"],
    ["Mardi", "12:00–13:30 · 19:30–22:00"],
    ["Mercredi", "12:00–13:30 · 19:30–22:00"],
    ["Jeudi", "12:00–13:30 · 19:30–22:00"],
    ["Vendredi", "12:00–13:30 · 19:30–22:30"],
    ["Samedi", "12:00–13:30 · 19:30–22:30"],
    ["Dimanche", "Fermé"],
  ],
  services: [
    { icon: Accessibility, label: "Accessible" },
    { icon: AirVent, label: "Climatisation" },
    { icon: Ticket, label: "Terrasse" },
    { icon: CalendarHeart, label: "Événements privés" },
    { icon: Wifi, label: "Wifi gratuit" },
  ],
  payments: [
    "Espèces",
    "Chèque",
    "Paiement sans contact",
    "Mastercard",
    "Ticket Restaurant®",
    "VISA",
  ],
  gallery: [
    "https://cdn.website.dish.co/media/6f/4e/2323888/La-Maison-des-Halles-IMG-0295.jpg",
    "https://cdn.website.dish.co/media/13/5b/2323893/La-Maison-des-Halles-IMG-1056.jpg",
    "https://cdn.website.dish.co/media/2c/fe/2323908/La-Maison-des-Halles-IMG-6513.jpg",
    "https://cdn.website.dish.co/media/63/55/2323927/La-Maison-des-Halles-IMG-3839.jpg",
    "https://cdn.website.dish.co/media/32/76/2323957/La-Maison-des-Halles-IMG-5648.jpg",
    "https://cdn.website.dish.co/media/01/ae/2323921/La-Maison-des-Halles-IMG-0292.jpg",
  ],
};

const sectionLinkClass =
  "text-sm font-medium text-white/80 transition hover:text-white";
const primaryButtonClass =
  "inline-flex items-center justify-center gap-2 rounded-full bg-[#F39253] px-5 py-3 text-sm font-semibold text-white transition hover:brightness-105";
const secondaryButtonClass =
  "inline-flex items-center justify-center gap-2 rounded-full border border-white/20 px-5 py-3 text-sm font-semibold text-white transition hover:bg-white/10";

export default function Home() {
  return (
    <main className="min-h-screen bg-[#f8f3ef] text-[#22130d]">
      <header className="sticky top-0 z-40 border-b border-[#532418]/10 bg-[#532418]/95 text-white backdrop-blur">
        <div className="section-shell flex items-center justify-between gap-4 px-4 py-3 sm:px-6 lg:px-8">
          <a href="#top" className="flex items-center gap-3">
            <img
              src={SITE.logo}
              alt={`Logo ${SITE.name}`}
              className="h-11 w-11 rounded-full object-cover ring-1 ring-white/20"
            />
            <div>
              <p className="font-display text-xl leading-none">{SITE.name}</p>
              <p className="mt-1 text-xs uppercase tracking-[0.22em] text-white/60">
                {SITE.strapline}
              </p>
            </div>
          </a>

          <nav className="hidden items-center gap-6 md:flex">
            <a href="#maison" className={sectionLinkClass}>
              La maison
            </a>
            <a href="#cartes" className={sectionLinkClass}>
              Cartes
            </a>
            <a href="#galerie" className={sectionLinkClass}>
              Galerie
            </a>
            <a href="#infos" className={sectionLinkClass}>
              Infos pratiques
            </a>
          </nav>

          <a href={SITE.phoneHref} className={`${primaryButtonClass} shrink-0`}>
            <Phone className="h-4 w-4" />
            <span className="hidden sm:inline">Réserver</span>
            <span>{SITE.phoneDisplay}</span>
          </a>
        </div>
      </header>

      <section id="top" className="relative overflow-hidden bg-[#532418] text-white">
        <img
          src={SITE.heroImage}
          alt={`Vue du restaurant ${SITE.name}`}
          className="absolute inset-0 h-full w-full object-cover opacity-30"
        />
        <div className="absolute inset-0 bg-gradient-to-b from-[#532418]/70 via-[#532418]/82 to-[#532418]" />

        <div className="section-shell relative px-4 pb-18 pt-16 sm:px-6 sm:pb-24 sm:pt-24 lg:px-8 lg:pb-28 lg:pt-32">
          <div className="max-w-3xl">
            <p className="mb-4 text-xs uppercase tracking-[0.32em] text-[#f6c8aa]">
              Mini-site mobile-first
            </p>
            <h1 className="font-display text-balance text-5xl leading-[0.95] sm:text-6xl lg:text-7xl">
              {SITE.name}
            </h1>
            <p className="mt-6 max-w-2xl text-base leading-7 text-white/84 sm:text-lg sm:leading-8">
              Une page claire et propriétaire pour retrouver l’essentiel : réserver par téléphone,
              consulter les cartes, voir l’ambiance du lieu et préparer sa venue en quelques secondes.
            </p>
            <div className="mt-8 flex flex-col gap-3 sm:flex-row">
              <a href={SITE.phoneHref} className={primaryButtonClass}>
                <Phone className="h-4 w-4" />
                Réserver par téléphone
              </a>
              <a href="#cartes" className={secondaryButtonClass}>
                Voir les cartes
                <ArrowRight className="h-4 w-4" />
              </a>
            </div>
            <div className="mt-8 grid gap-3 sm:grid-cols-3">
              <div className="glass-card rounded-2xl border border-white/10 px-4 py-4 text-[#22130d]">
                <p className="text-sm text-[#532418]/70">Adresse</p>
                <p className="mt-1 font-medium">{SITE.addressLine1}</p>
                <p className="text-sm">{SITE.addressLine2}</p>
              </div>
              <div className="glass-card rounded-2xl border border-white/10 px-4 py-4 text-[#22130d]">
                <p className="text-sm text-[#532418]/70">Réservation</p>
                <p className="mt-1 font-medium">Par téléphone uniquement</p>
                <p className="text-sm">du mardi au samedi</p>
              </div>
              <div className="glass-card rounded-2xl border border-white/10 px-4 py-4 text-[#22130d]">
                <p className="text-sm text-[#532418]/70">Preuve sociale</p>
                <p className="mt-1 font-medium">{SITE.rating}</p>
                <p className="text-sm">{SITE.reviewCount}</p>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section id="maison" className="section-shell px-4 py-16 sm:px-6 lg:px-8 lg:py-24">
        <div className="grid gap-10 lg:grid-cols-[1.2fr_0.8fr] lg:items-start">
          <div>
            <p className="text-xs uppercase tracking-[0.3em] text-[#8c5843]">La maison</p>
            <h2 className="font-display mt-3 text-4xl text-[#532418] sm:text-5xl">
              Une table installée au cœur des Halles de Tours
            </h2>
            <p className="mt-6 text-lg leading-8 text-[#4a342a]">{SITE.story}</p>
            <p className="mt-5 max-w-2xl leading-7 text-[#5f4638]">
              Le site source met en avant une présence simple et très utilitaire. Cette maquette
              recentre l’expérience sur l’image de la maison, la lisibilité mobile et l’accès rapide
              aux informations que les clients cherchent en priorité.
            </p>
            <div className="mt-8 rounded-3xl border border-[#532418]/10 bg-white px-5 py-5 shadow-sm">
              <div className="flex items-start gap-4">
                <Phone className="mt-1 h-5 w-5 text-[#F39253]" />
                <div>
                  <p className="font-semibold text-[#532418]">Réservation uniquement par téléphone</p>
                  <p className="mt-1 text-sm leading-6 text-[#5f4638]">{SITE.reservationNote}</p>
                </div>
              </div>
            </div>
          </div>

          <aside className="rounded-[28px] bg-white p-5 shadow-[0_18px_60px_rgba(83,36,24,0.10)] ring-1 ring-[#532418]/8 sm:p-6">
            <img
              src={SITE.logo}
              alt={`Logo ${SITE.name}`}
              className="h-20 w-20 rounded-full object-cover"
            />
            <h3 className="mt-5 font-display text-3xl text-[#532418]">En un coup d’œil</h3>
            <div className="mt-6 space-y-4 text-sm text-[#5f4638]">
              <div className="flex gap-3">
                <MapPin className="mt-0.5 h-4 w-4 shrink-0 text-[#F39253]" />
                <span>
                  {SITE.addressLine1}, {SITE.addressLine2}
                </span>
              </div>
              <div className="flex gap-3">
                <Phone className="mt-0.5 h-4 w-4 shrink-0 text-[#F39253]" />
                <a href={SITE.phoneHref} className="font-medium text-[#532418] hover:underline">
                  {SITE.phoneDisplay}
                </a>
              </div>
              <div className="flex gap-3">
                <Star className="mt-0.5 h-4 w-4 shrink-0 text-[#F39253]" />
                <span>
                  {SITE.rating} · {SITE.reviewCount}
                </span>
              </div>
              <div className="flex gap-3">
                <ScrollText className="mt-0.5 h-4 w-4 shrink-0 text-[#F39253]" />
                <span>Cartes disponibles au format PDF</span>
              </div>
            </div>
          </aside>
        </div>
      </section>

      <section id="cartes" className="bg-white py-16 sm:py-20 lg:py-24">
        <div className="section-shell px-4 sm:px-6 lg:px-8">
          <div className="max-w-2xl">
            <p className="text-xs uppercase tracking-[0.3em] text-[#8c5843]">Cartes & menus</p>
            <h2 className="font-display mt-3 text-4xl text-[#532418] sm:text-5xl">
              Ouvrir les cartes en un clic
            </h2>
          </div>

          <div className="mt-10 grid gap-5 lg:grid-cols-2">
            {SITE.menus.map((menu) => (
              <a
                key={menu.title}
                href={menu.href}
                target="_blank"
                rel="noreferrer"
                className="group rounded-[28px] border border-[#532418]/10 bg-[#f8f3ef] p-6 shadow-sm transition hover:-translate-y-0.5 hover:shadow-md"
              >
                <div className="flex items-start justify-between gap-4">
                  <div>
                    <p className="text-xs uppercase tracking-[0.26em] text-[#8c5843]">PDF réel</p>
                    <h3 className="mt-3 text-2xl font-semibold text-[#532418]">{menu.title}</h3>
                    <p className="mt-3 max-w-xl leading-7 text-[#5f4638]">{menu.description}</p>
                  </div>
                  <div className="rounded-full bg-white p-3 text-[#F39253] shadow-sm transition group-hover:translate-x-0.5">
                    <ExternalLink className="h-5 w-5" />
                  </div>
                </div>
              </a>
            ))}
          </div>
        </div>
      </section>

      <section id="galerie" className="section-shell px-4 py-16 sm:px-6 lg:px-8 lg:py-24">
        <div className="flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
          <div className="max-w-2xl">
            <p className="text-xs uppercase tracking-[0.3em] text-[#8c5843]">Galerie</p>
            <h2 className="font-display mt-3 text-4xl text-[#532418] sm:text-5xl">
              L’ambiance et les assiettes de la maison
            </h2>
          </div>
          <p className="max-w-md text-sm leading-6 text-[#5f4638]">
            Visuels repris depuis la galerie existante du site source.
          </p>
        </div>

        <div className="mt-10 grid grid-cols-2 gap-3 sm:grid-cols-3 sm:gap-5">
          {SITE.gallery.map((image, index) => (
            <figure
              key={image}
              className={`overflow-hidden rounded-[22px] bg-white shadow-sm ring-1 ring-[#532418]/8 ${
                index === 0 ? "col-span-2 sm:col-span-2" : ""
              }`}
            >
              <img
                src={image}
                alt={`Vue ${index + 1} de ${SITE.name}`}
                className="h-full w-full object-cover"
              />
            </figure>
          ))}
        </div>
      </section>

      <section className="bg-[#532418] py-16 text-white sm:py-20">
        <div className="section-shell px-4 sm:px-6 lg:px-8">
          <div className="grid gap-5 lg:grid-cols-3">
            <div className="rounded-[26px] border border-white/10 bg-white/6 p-6 backdrop-blur-sm">
              <p className="text-xs uppercase tracking-[0.28em] text-[#f6c8aa]">Avis</p>
              <p className="mt-4 font-display text-4xl">{SITE.rating}</p>
              <p className="mt-2 text-white/78">{SITE.reviewCount}</p>
            </div>
            <div className="rounded-[26px] border border-white/10 bg-white/6 p-6 backdrop-blur-sm">
              <p className="text-xs uppercase tracking-[0.28em] text-[#f6c8aa]">Réservation</p>
              <p className="mt-4 text-2xl font-semibold">Téléphone uniquement</p>
              <p className="mt-2 text-white/78">Aux horaires d’ouverture du mardi au samedi</p>
            </div>
            <div className="rounded-[26px] border border-white/10 bg-white/6 p-6 backdrop-blur-sm">
              <p className="text-xs uppercase tracking-[0.28em] text-[#f6c8aa]">Signal clé</p>
              <p className="mt-4 text-2xl font-semibold">Plus de clarté, moins de friction mobile</p>
              <p className="mt-2 text-white/78">Appel, accès, cartes et horaires au même endroit</p>
            </div>
          </div>
        </div>
      </section>

      <section id="infos" className="section-shell px-4 py-16 sm:px-6 lg:px-8 lg:py-24">
        <div className="grid gap-8 lg:grid-cols-[0.9fr_1.1fr]">
          <div className="rounded-[30px] bg-white p-6 shadow-sm ring-1 ring-[#532418]/8 sm:p-8">
            <p className="text-xs uppercase tracking-[0.3em] text-[#8c5843]">Infos pratiques</p>
            <h2 className="font-display mt-3 text-4xl text-[#532418]">Préparer sa venue</h2>

            <div className="mt-8 space-y-6">
              <div>
                <div className="flex items-center gap-3">
                  <Clock3 className="h-5 w-5 text-[#F39253]" />
                  <h3 className="text-lg font-semibold text-[#532418]">Horaires</h3>
                </div>
                <div className="mt-4 space-y-2 text-sm text-[#5f4638]">
                  {SITE.hours.map(([day, hours]) => (
                    <div key={day} className="flex items-center justify-between gap-4 border-b border-[#532418]/8 pb-2 last:border-none">
                      <span className="font-medium text-[#532418]">{day}</span>
                      <span>{hours}</span>
                    </div>
                  ))}
                </div>
              </div>

              <div>
                <div className="flex items-center gap-3">
                  <CalendarHeart className="h-5 w-5 text-[#F39253]" />
                  <h3 className="text-lg font-semibold text-[#532418]">Services</h3>
                </div>
                <div className="mt-4 flex flex-wrap gap-3">
                  {SITE.services.map((service) => (
                    <div
                      key={service.label}
                      className="inline-flex items-center gap-2 rounded-full bg-[#f8f3ef] px-3 py-2 text-sm text-[#532418] ring-1 ring-[#532418]/8"
                    >
                      <service.icon className="h-4 w-4 text-[#F39253]" />
                      {service.label}
                    </div>
                  ))}
                </div>
              </div>

              <div>
                <div className="flex items-center gap-3">
                  <CreditCard className="h-5 w-5 text-[#F39253]" />
                  <h3 className="text-lg font-semibold text-[#532418]">Moyens de paiement</h3>
                </div>
                <div className="mt-4 flex flex-wrap gap-3">
                  {SITE.payments.map((item) => (
                    <span
                      key={item}
                      className="rounded-full border border-[#532418]/10 px-3 py-2 text-sm text-[#5f4638]"
                    >
                      {item}
                    </span>
                  ))}
                </div>
              </div>
            </div>
          </div>

          <div className="space-y-6">
            <div className="overflow-hidden rounded-[30px] bg-white shadow-sm ring-1 ring-[#532418]/8">
              <iframe
                title={`Carte ${SITE.name}`}
                src={`https://www.google.com/maps?q=${encodeURIComponent(SITE.mapQuery)}&output=embed`}
                className="h-[340px] w-full border-0"
                loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
              />
            </div>

            <div className="rounded-[30px] bg-white p-6 shadow-sm ring-1 ring-[#532418]/8 sm:p-8">
              <h3 className="font-display text-3xl text-[#532418]">Coordonnées</h3>
              <div className="mt-6 space-y-4 text-sm leading-7 text-[#5f4638]">
                <p>
                  <span className="font-semibold text-[#532418]">Adresse :</span> {SITE.addressLine1},{" "}
                  {SITE.addressLine2}
                </p>
                <p>
                  <span className="font-semibold text-[#532418]">Téléphone :</span>{" "}
                  <a href={SITE.phoneHref} className="text-[#532418] underline decoration-[#F39253] underline-offset-4">
                    {SITE.phoneDisplay}
                  </a>
                </p>
                <p>
                  <span className="font-semibold text-[#532418]">Email affiché :</span> {SITE.email}
                </p>
                <p className="rounded-2xl bg-[#f8f3ef] px-4 py-4 text-[#532418] ring-1 ring-[#532418]/8">
                  Réservation par téléphone uniquement. Le site source indique explicitement de ne pas envoyer de demande de réservation par mail.
                </p>
              </div>
              <div className="mt-6 flex flex-wrap gap-3">
                <a href={SITE.socials.instagram} target="_blank" rel="noreferrer" className="inline-flex items-center gap-2 rounded-full border border-[#532418]/10 px-4 py-2 text-sm font-medium text-[#532418] transition hover:bg-[#f8f3ef]">
                  <ExternalLink className="h-4 w-4 text-[#F39253]" />
                  Instagram
                </a>
                <a href={SITE.socials.facebook} target="_blank" rel="noreferrer" className="inline-flex items-center gap-2 rounded-full border border-[#532418]/10 px-4 py-2 text-sm font-medium text-[#532418] transition hover:bg-[#f8f3ef]">
                  <ExternalLink className="h-4 w-4 text-[#F39253]" />
                  Facebook
                </a>
              </div>
            </div>
          </div>
        </div>
      </section>

      <footer className="bg-[#22130d] pb-24 pt-14 text-white md:pb-14">
        <div className="section-shell px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col gap-6 rounded-[30px] border border-white/10 bg-white/6 p-6 sm:flex-row sm:items-center sm:justify-between sm:p-8">
            <div>
              <p className="text-xs uppercase tracking-[0.3em] text-[#f6c8aa]">Réserver</p>
              <h2 className="font-display mt-2 text-3xl sm:text-4xl">Appelez directement la maison</h2>
              <p className="mt-3 max-w-2xl text-sm leading-6 text-white/74">
                Le parcours le plus direct est aussi le plus clair : téléphone, horaires, cartes, accès et informations pratiques au même endroit.
              </p>
            </div>
            <a href={SITE.phoneHref} className={`${primaryButtonClass} whitespace-nowrap`}>
              <Phone className="h-4 w-4" />
              {SITE.phoneDisplay}
            </a>
          </div>
        </div>
      </footer>

      <div className="fixed inset-x-0 bottom-0 z-50 border-t border-[#532418]/10 bg-white/96 p-3 backdrop-blur md:hidden">
        <a href={SITE.phoneHref} className="flex items-center justify-center gap-2 rounded-full bg-[#F39253] px-5 py-3 text-sm font-semibold text-white shadow-lg">
          <Phone className="h-4 w-4" />
          Réserver · {SITE.phoneDisplay}
        </a>
      </div>
    </main>
  );
}
