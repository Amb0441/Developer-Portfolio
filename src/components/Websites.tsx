import { useRef, useState, useSyncExternalStore, type CSSProperties, type KeyboardEvent } from 'react';
import { websites } from '../data/projects';
import { ProjectLinks } from './Projects';

const wide = matchMedia('(min-width: 1180px)');
const watchWide = (changed: () => void) => {
  wide.addEventListener('change', changed);
  return () => wide.removeEventListener('change', changed);
};

/** Wide screens get the row of strips; narrow ones get every site open, one under the other. */
export function Websites() {
  const isWide = useSyncExternalStore(watchWide, () => wide.matches);
  return (
    <section id="websites" className="night night--open">
      <div className="wrap">
        <h2>Seven websites, all live</h2>
        {isWide ? <Strips /> : <SiteList />}
      </div>
    </section>
  );
}

function Strips() {
  const [open, setOpen] = useState(0);
  const tabs = useRef<(HTMLButtonElement | null)[]>([]);
  const site = websites[open];

  const onKeyDown = (event: KeyboardEvent) => {
    const last = websites.length - 1;
    const next = {
      ArrowRight: open === last ? 0 : open + 1,
      ArrowLeft: open === 0 ? last : open - 1,
      Home: 0,
      End: last,
    }[event.key];
    if (next === undefined) return;
    event.preventDefault();
    setOpen(next);
    tabs.current[next]?.focus();
  };

  return (
    <>
      <div className="strips-frame">
        <div className="strips" role="tablist" aria-label="Websites" onKeyDown={onKeyDown}>
          {websites.map((project, i) => (
            <button
              key={project.id}
              ref={(element) => {
                tabs.current[i] = element;
              }}
              type="button"
              role="tab"
              id={`strip-${project.id}`}
              aria-selected={i === open}
              aria-controls="strip-panel"
              tabIndex={i === open ? 0 : -1}
              className="strip"
              style={{ '--i': i } as CSSProperties}
              onClick={() => setOpen(i)}
              onPointerEnter={(event) => {
                if (event.pointerType === 'mouse') setOpen(i);
              }}
            >
              <span className="strip__name">{project.title}</span>
              <img src={project.image} alt="" loading="lazy" style={{ objectPosition: project.focus }} />
            </button>
          ))}
        </div>
      </div>
      <div
        id="strip-panel"
        role="tabpanel"
        aria-labelledby={`strip-${site.id}`}
        tabIndex={0}
        className="strip-panel"
      >
        <div>
          <h3>{site.title}</h3>
          <p className="product__kind">{site.kind}</p>
        </div>
        <p className="product__description">{site.description}</p>
        <ProjectLinks project={site} />
      </div>
    </>
  );
}

function SiteList() {
  return (
    <ul className="sites">
      {websites.map((project) => (
        <li key={project.id}>
          <div className="sites__frame">
            <img src={project.image} alt={`${project.title} home page`} loading="lazy" />
          </div>
          <h3>{project.title}</h3>
          <p className="product__kind">{project.kind}</p>
          <p className="product__description">{project.description}</p>
          <ProjectLinks project={project} />
        </li>
      ))}
    </ul>
  );
}
