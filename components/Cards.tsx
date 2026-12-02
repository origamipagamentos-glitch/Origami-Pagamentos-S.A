import { cards, type SmallIcon } from "@/lib/content";
import { Halftone } from "./Halftone";
import { ScrambleText } from "./Scramble";
import { Icon, Mark } from "./Sprite";

export function Cards() {
  return (
    <section className="sec" id="cartoes">
      <div className="wrap">
        <div className="sh">
          <div>
            <p className="lbl">
              <ScrambleText text={cards.label} />
            </p>
            <h2>
              {cards.title[0]} <span className="m">{cards.title[1]}</span>
            </h2>
          </div>
          <p className="sp">{cards.intro}</p>
        </div>

        <div className="big2">
          <article className="bc a">
            <Halftone field="soft" />
            <div className="flow" aria-hidden="true">
              <svg viewBox="0 0 100 100" preserveAspectRatio="none">
                <path d="M50 22C60 22 60 50 69 50" />
                <path d="M50 50H69" />
                <path d="M50 78C60 78 60 50 69 50" />
                <path d="M75 50H100" />
              </svg>
              <span className="node" style={{ top: "22%", transform: "translateY(-50%)" }}>
                Cartão físico<b>•••• 0736</b>
              </span>
              <span className="node" style={{ top: "50%", transform: "translateY(-50%)" }}>
                Cartão virtual<b>•••• 1592</b>
              </span>
              <span className="node" style={{ top: "78%", transform: "translateY(-50%)" }}>
                Carteira móvel<b>•••• 4821</b>
              </span>
              <span className="hub">
                <Mark />
              </span>
            </div>
            <div className="bcap">
              <p className="cl">{cards.physical.title}</p>
              <p className="cd">{cards.physical.text}</p>
            </div>
          </article>

          <article className="bc b">
            <Halftone field="soft" />
            <div aria-hidden="true">
              <div className="ph">
                <div className="phs">
                  <div className="mc">
                    <Mark className="s" />
                    <Mark className="big" />
                    <span>•••• 4821</span>
                  </div>
                  <p className="phl">Aproxime para pagar</p>
                  <div className="phn">
                    <i className="rng" />
                    <i className="rng" />
                    <span>
                      <Icon name="nfc" />
                    </span>
                  </div>
                </div>
              </div>
              <span className="node ndr" style={{ top: "20%" }}>
                Carteira móvel<b>Cartão Origami</b>
              </span>
              <span className="node" style={{ top: "44%", left: "6%", width: "auto" }}>
                Pagamento<b>Kz 8 500,00</b>
              </span>
            </div>
            <div className="bcap">
              <p className="cl">{cards.wallet.title}</p>
              <p className="cd">{cards.wallet.text}</p>
            </div>
          </article>
        </div>

        <div className="small3">
          {cards.small.map((c) => (
            <article className="sc" key={c.title}>
              <span className="sci">
                <SmallGlyph name={c.icon} />
              </span>
              <p className="cl">{c.title}</p>
              <p className="cd">{c.text}</p>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}

function SmallGlyph({ name }: { name: SmallIcon }) {
  return (
    <svg className="ic" viewBox="0 0 24 24" aria-hidden="true">
      {name === "shield" && (
        <>
          <path d="M12 3l7 3v5.5c0 4.4-3 8-7 9.5-4-1.5-7-5.1-7-9.5V6z" />
          <path d="M9 12l2 2 4-4" />
        </>
      )}
      {name === "panel" && (
        <>
          <rect x="3" y="4" width="18" height="16" rx="2.5" />
          <path d="M3 9h18M8 14h3M8 17h6" />
        </>
      )}
      {name === "sliders" && (
        <>
          <path d="M4 7h10M18 7h2M4 17h4M12 17h8" />
          <circle cx="16" cy="7" r="2" />
          <circle cx="10" cy="17" r="2" />
        </>
      )}
    </svg>
  );
}
