import { Link } from "@tanstack/react-router";
import { Mail, MapPin } from "lucide-react";
import { navItems, site } from "@/content/site";
import { cn } from "@/lib/utils";
import { InstagramIcon, Monogram, WhatsAppIcon } from "./icons";
import { container, externalLink } from "./styles";

const heading = "text-[0.7rem] font-semibold uppercase tracking-[0.28em] text-primary";
const link = "text-sm text-silver transition-colors duration-300 hover:text-primary";

export function SiteFooter() {
  return (
    <footer className="border-t border-gold-line bg-surface-deep">
      <div className={cn(container, "grid gap-12 py-14 sm:grid-cols-2 lg:grid-cols-[1.3fr_1fr_1fr_1fr]")}>
        <div>
          <div className="flex items-center gap-3">
            <Monogram className="text-[2.75rem]" />
            <span aria-hidden="true" className="h-10 w-px bg-gold-line" />
            <p className="font-serif text-lg uppercase leading-tight tracking-[0.1em] text-foreground">
              {site.nameLines[0]}
              <br />
              {site.nameLines[1]}
            </p>
          </div>
          <p className="mt-5 text-sm leading-relaxed text-silver">
            {site.name} — {site.practice}
            <br />
            {site.oab}
          </p>
        </div>

        <div>
          <h2 className={heading}>Escritório</h2>
          <address className="mt-5 flex gap-3 text-sm not-italic leading-relaxed text-silver">
            <MapPin className="mt-0.5 size-4 shrink-0 text-primary" strokeWidth={1.5} />
            <span>
              {site.addressLines.map((line) => (
                <span key={line} className="block">
                  {line}
                </span>
              ))}
            </span>
          </address>
        </div>

        <div>
          <h2 className={heading}>Canais de contato</h2>
          <ul className="mt-5 space-y-3">
            <li>
              <a href={site.whatsappUrl} {...externalLink} className={cn(link, "inline-flex items-center gap-3")}>
                <WhatsAppIcon className="size-4 text-primary" />
                {site.phoneDisplay}
              </a>
            </li>
            <li>
              <a href={site.instagramUrl} {...externalLink} className={cn(link, "inline-flex items-center gap-3")}>
                <InstagramIcon className="size-4 text-primary" />
                {site.instagramHandle}
              </a>
            </li>
            <li>
              <a href={site.emailUrl} className={cn(link, "inline-flex items-center gap-3 break-all")}>
                <Mail className="size-4 shrink-0 text-primary" strokeWidth={1.5} />
                {site.email}
              </a>
            </li>
          </ul>
        </div>

        <nav aria-label="Rodapé">
          <h2 className={heading}>Navegação</h2>
          <ul className="mt-5 grid grid-cols-2 gap-x-6 gap-y-3 sm:grid-cols-1">
            {navItems.map((item) => (
              <li key={item.label}>
                <Link to={item.to} {...("hash" in item ? { hash: item.hash } : {})} className={link}>
                  {item.label}
                </Link>
              </li>
            ))}
            <li>
              <Link to="/politica-de-privacidade" className={link}>
                Política de Privacidade
              </Link>
            </li>
          </ul>
        </nav>
      </div>

      <div className="border-t border-border">
        <div className={cn(container, "space-y-2 py-6 text-center text-xs leading-relaxed text-muted-foreground")}>
          <p>
            O conteúdo deste site possui caráter informativo e não substitui uma análise jurídica
            individualizada.
          </p>
          <p>
            {site.name} — {site.practice}. <span className="whitespace-nowrap">{site.oab}</span>.
          </p>
        </div>
      </div>
    </footer>
  );
}
