import { ExternalLink, Youtube } from "lucide-react";
import { Button } from "@/components/ui/button";
import { socials } from "@/lib/site";
import { useI18n } from "@/lib/i18n";

export function CommonQuestions() {
  const { t } = useI18n();
  const youtube = socials.find((social) => social.name === "YouTube");
  if (!youtube) return null;

  return (
    <section id="faq" aria-labelledby="common-questions-title" className="border-y border-border bg-card/40 py-16 sm:py-20">
      <div className="mx-auto flex max-w-3xl flex-col items-center px-5 text-center lg:px-10">
        <Youtube className="mb-4 h-7 w-7 text-gold" aria-hidden="true" />
        <p className="eyebrow">{t.faqSection.eyebrow}</p>
        <h2 id="common-questions-title" className="mt-4 text-2xl leading-tight sm:text-3xl">
          {t.faqSection.title}
        </h2>
        <p className="mt-4 max-w-2xl text-sm leading-relaxed text-muted-foreground sm:text-base">
          {t.faqSection.copy}
        </p>
        <Button asChild size="lg" variant="outline" className="mt-7 h-auto rounded-none border-gold/60 px-6 py-3 text-gold">
          <a href={youtube.href} target="_blank" rel="noreferrer">
            <Youtube aria-hidden="true" />
            {t.faqSection.cta}
            <ExternalLink aria-hidden="true" />
          </a>
        </Button>
      </div>
    </section>
  );
}