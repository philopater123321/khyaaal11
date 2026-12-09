import { useState } from "react";
import { ExternalLink, MessageCircle } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Dialog, DialogContent, DialogTitle } from "@/components/ui/dialog";
import { BookingForm } from "./Booking";
import { catalog, type CatalogGroup } from "@/lib/site";
import { useI18n, usePrice } from "@/lib/i18n";
import { Reveal, SectionHeading } from "./Reveal";

const groups: CatalogGroup[] = ["offers", "training", "magic", "trips", "vip", "photoshoot", "saqqara"];
const tripOrder = ["buggy", "camel", "cart"];

export function Packages() {
  const { t, lang } = useI18n();
  const s = t.catalogSection;
  const price = usePrice();
  const [open, setOpen] = useState<string | null>(null);
  const openItem = catalog.find((c) => c.id === open);

  return (
    <section id="experiences" className="relative py-24 lg:py-32">
      <div className="mx-auto max-w-7xl px-5 lg:px-10">
        <SectionHeading eyebrow={s.eyebrow} title={s.title} copy={s.copy} />

        <div className="mt-16 space-y-16">
          {groups.map((group) => (
            <div key={group}>
              <div className="flex items-center gap-4">
                <h3 className="text-xl text-gold sm:text-2xl">{s.groups[group]}</h3>
                <span className="h-px flex-1 bg-[linear-gradient(to_right,var(--color-gold),transparent)]" />
              </div>
              {group === "training" ? (
                <p className="mt-4 max-w-3xl whitespace-pre-line text-sm leading-relaxed text-muted-foreground sm:text-base">
                  {s.trainingCopy}
                </p>
              ) : null}

              <div className="mt-8 grid gap-7 sm:grid-cols-2 lg:grid-cols-3">
                {catalog
                  .filter((c) => c.group === group)
                  .sort((a, b) => group === "trips" ? tripOrder.indexOf(a.id) - tripOrder.indexOf(b.id) : 0)
                  .map((item, i) => {
                    const c = item[lang];
                    const priceLabel = item.priceMax ? `${price(item.price)} - ${price(item.priceMax)}` : price(item.price);
                    return (
                      <Reveal key={item.id} delay={(i % 3) * 0.1}>
                        <article className="luxe-card group flex h-full flex-col overflow-hidden">
                          <div className="relative h-56 overflow-hidden">
                            <picture className="block h-full">
                              {item.imageHeic ? <source srcSet={item.imageHeic} type="image/heic" /> : null}
                              <img
                                src={item.image}
                                alt={c.title}
                                loading="lazy"
                                className="h-full w-full object-cover transition-transform duration-[1.2s] ease-out group-hover:scale-110"
                              />
                            </picture>
                            <div className="absolute inset-0 bg-[linear-gradient(to_top,oklch(0.16_0.008_260/0.9),transparent_60%)]" />
                          </div>

                          <div className="flex flex-1 flex-col p-7">
                            <h4 className="text-lg leading-snug sm:text-xl">{c.title}</h4>
                            <p className="mt-3 flex-1 text-sm leading-relaxed text-muted-foreground">
                              {c.copy}
                            </p>

                            {item.pricingOptions ? (
                              <ul className="mt-6 divide-y divide-border border-y border-border">
                                {item.pricingOptions.map((option) => (
                                  <li key={option.id} className="flex flex-wrap items-center justify-between gap-2 py-3 text-sm">
                                    <span className="text-muted-foreground">{option[lang]}</span>
                                    <span className="flex items-baseline gap-2 whitespace-nowrap text-gold">
                                      {price(option.price)}
                                      {option.oldPrice ? (
                                        <span className="text-xs text-muted-foreground line-through decoration-burgundy/80">
                                          {price(option.oldPrice)}
                                        </span>
                                      ) : null}
                                    </span>
                                  </li>
                                ))}
                              </ul>
                            ) : (
                              <div className="mt-6 flex flex-wrap items-baseline gap-3">
                                <span className="text-2xl text-gold">{priceLabel}</span>
                                {item.oldPrice ? (
                                  <span className="text-sm text-muted-foreground line-through decoration-burgundy/80">
                                    {price(item.oldPrice)}
                                  </span>
                                ) : null}
                              </div>
                            )}

                            {item.videoUrl ? (
                              <Button asChild variant="outline" className="mt-5 w-fit rounded-none border-gold/50 text-gold">
                                <a href={item.videoUrl} target="_blank" rel="noreferrer">
                                  <ExternalLink />
                                  {s.viewExample}
                                </a>
                              </Button>
                            ) : null}

                            <button
                              type="button"
                              onClick={() => setOpen(item.id)}
                              className="mt-6 inline-flex items-center justify-center gap-2 border border-gold/60 px-6 py-3 text-[0.68rem] uppercase tracking-[0.22em] text-gold transition-all hover:bg-gold hover:text-primary-foreground hover:shadow-[var(--shadow-gold)]"
                            >
                              <MessageCircle className="h-3.5 w-3.5" />
                              {s.bookNow}
                            </button>
                          </div>
                        </article>
                      </Reveal>
                    );
                  })}
              </div>
            </div>
          ))}
        </div>
      </div>
      <Dialog open={!!open} onOpenChange={(v) => !v && setOpen(null)}>
        <DialogContent className="max-h-[90vh] max-w-2xl overflow-y-auto border-gold/40 bg-background p-4 sm:p-6">
          <DialogTitle className="text-gold">{openItem?.[lang].title}</DialogTitle>
          {open && <BookingForm key={open} initialRide={open} />}
        </DialogContent>
      </Dialog>
    </section>
  );
}
