import { footer, site } from "@/lib/content";
import { ScrambleLink } from "./Scramble";
import { Icon, Logo } from "./Sprite";

export function Footer() {
  return (
    <footer className="foot">
      <div className="wrap">
        <div className="fgrid">
          <div>
            <Logo className="flogo" descriptor label={site.name} />
            <p className="fdesc">{footer.description}</p>
          </div>
          <div>
            <p className="fh">Navegação</p>
            <div className="fl">
              {site.nav.map((l) => (
                <ScrambleLink key={l.href} href={l.href} label={l.label} />
              ))}
              <ScrambleLink href="#contacto" label="Contacto" />
            </div>
          </div>
          <div>
            <p className="fh">Origami</p>
            <div className="fl">
              <p>{site.location}</p>
              <ScrambleLink href="#contacto" label={site.cta} />
            </div>
          </div>
        </div>
        <div className="fbar">
          <span suppressHydrationWarning>© {new Date().getFullYear()} {site.name} Todos os direitos reservados.</span>
          <span>{site.slogan}</span>
          <a href="#topo">
            Voltar ao topo
            <i>
              <Icon name="arr" style={{ transform: "rotate(-90deg)" }} />
            </i>
          </a>
        </div>
      </div>
    </footer>
  );
}
