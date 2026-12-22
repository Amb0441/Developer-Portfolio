import { Fragment, useEffect, useRef, useState, type CSSProperties } from 'react';
import { allProjects, alsoUsed, techGroups } from '../data/projects';

/** The stack as a grid: a filled square where a project uses a tool. */
export function Skills() {
  const table = useRef<HTMLTableElement>(null);
  const [filled, setFilled] = useState(false);
  const [column, setColumn] = useState<number | null>(null);

  useEffect(() => {
    const watch = new IntersectionObserver(
      ([entry]) => {
        if (!entry.isIntersecting) return;
        setFilled(true);
        watch.disconnect();
      },
      { rootMargin: '0px 0px -25% 0px' },
    );
    watch.observe(table.current!);
    return () => watch.disconnect();
  }, []);

  let row = 0;
  return (
    <section id="skills" className="section">
      <div className="wrap">
        <h2>My stack, by project</h2>
        <div className="grid-layout">
          <div className="grid-layout__text">
            <p className="lead">
              Every filled square is a tool I used in that project, so you can see where each one was put to work.
            </p>
            <h3>Also in my resume</h3>
            <p className="also">{alsoUsed.join(', ')}</p>
          </div>
          <table
            ref={table}
            className="grid-table"
            data-filled={filled}
            onPointerLeave={() => setColumn(null)}
          >
            <caption className="sr-only">Which tools each project uses</caption>
            <thead>
              <tr>
                <td />
                {allProjects.map((project, i) => (
                  <th key={project.id} scope="col" data-lit={column === i || undefined}>
                    <span>{project.title}</span>
                  </th>
                ))}
              </tr>
            </thead>
            {techGroups.map((group) => (
              <Fragment key={group.name}>
                <tbody>
                  <tr>
                    <th scope="rowgroup" colSpan={allProjects.length + 1} className="grid-table__group">
                      {group.name}
                    </th>
                  </tr>
                  {group.items.map((tech) => {
                    const order = row++;
                    return (
                      <tr key={tech} style={{ '--row': order } as CSSProperties}>
                        <th scope="row">{tech}</th>
                        {allProjects.map((project, i) => {
                          const used = project.tech.includes(tech);
                          return (
                            <td
                              key={project.id}
                              data-lit={column === i || undefined}
                              onPointerEnter={() => setColumn(i)}
                            >
                              {used && (
                                <span
                                  className="grid-table__square"
                                  style={{ '--col': i } as CSSProperties}
                                >
                                  <span className="sr-only">Used</span>
                                </span>
                              )}
                            </td>
                          );
                        })}
                      </tr>
                    );
                  })}
                </tbody>
              </Fragment>
            ))}
          </table>
        </div>
      </div>
    </section>
  );
}
