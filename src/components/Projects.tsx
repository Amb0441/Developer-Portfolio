import { ArrowUpRight } from 'lucide-react';
import { current, duties, products, type Project } from '../data/projects';

export function ProjectLinks({ project }: { project: Project }) {
  if (!project.links.length) return null;
  return (
    <ul className="links">
      {project.links.map((link) => (
        <li key={link.url}>
          <a href={link.url} target="_blank" rel="noopener noreferrer">
            {link.label}
            <span className="sr-only"> for {project.title}, opens in a new tab</span>
            <ArrowUpRight size={16} strokeWidth={2} aria-hidden="true" />
          </a>
        </li>
      ))}
    </ul>
  );
}

function Product({ project, lead }: { project: Project; lead?: boolean }) {
  return (
    <article
      className={lead ? 'product product--lead' : 'product'}
      data-product={project.id}
    >
      <div className="product__stage">
        <img
          className="product__screen"
          src={project.image}
          alt={`${project.title} on a desktop screen`}
          loading="lazy"
        />
        {project.phone && (
          <img className="product__phone" src={project.phone} alt={`${project.title} on a phone`} loading="lazy" />
        )}
      </div>
      <div className="product__text">
        <h3>{project.title}</h3>
        <p className="product__kind">{project.kind}</p>
        <p className="product__description">{project.description}</p>
        <ProjectLinks project={project} />
      </div>
    </article>
  );
}

export function Projects() {
  return (
    <>
      <section id="projects" className="section section--first">
        <div className="wrap">
          <h2>What I work on now</h2>
          <div className="products">
            {current.map((project) => (
              <Product key={project.id} project={project} lead />
            ))}
            <div className="duties">
              <h3>What I do</h3>
              <dl>
                {duties.map((duty) => (
                  <div key={duty.name}>
                    <dt>{duty.name}</dt>
                    <dd>{duty.tools}</dd>
                  </div>
                ))}
              </dl>
            </div>
          </div>
        </div>
      </section>
      <section id="products" className="section">
        <div className="wrap">
          <h2>Three more <span className="whitespace-nowrap">full-stack</span> products</h2>
          <div className="products products--three">
            {products.map((project) => (
              <Product key={project.id} project={project} />
            ))}
          </div>
        </div>
      </section>
    </>
  );
}
