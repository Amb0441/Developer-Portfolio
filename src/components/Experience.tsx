const path = [
  {
    role: 'Full-Stack and Mobile Developer, AI and Automation',
    place: 'DMHandlers and CallHandlers',
    period: 'November 2026 – Present',
    detail:
      'Lead developer of DMHandlers, from the web and iPhone apps to the AI agent. At CallHandlers, I work alongside the team to improve the website and client portal.',
  },
  {
    role: 'Web Developer',
    place: 'Freelance',
    period: 'August – November 2026',
    detail: 'Designed and launched responsive client websites, from first layout to production.',
  },
  {
    role: 'BS Information Technology, ERP major',
    place: 'University of the Cordilleras',
    period: 'September 2026',
    detail: 'Capstone: Likharrio, a community app for Cordilleran artists.',
  },
  {
    role: 'Full Stack Developer Intern',
    place: 'Moneytrees',
    period: 'July – August 2026',
    detail: 'Built SafeClinic, a React CRM and React Native app for intake, scheduling and clinical records.',
  },
  {
    role: 'PC Building and Troubleshooting',
    place: 'Freelance',
    period: 'April 2020 – December 2022',
    detail: 'Assembled custom PCs, upgraded hardware and fixed hardware and software faults.',
  },
];

export function Experience() {
  return (
    <ol id="experience" className="path">
      {path.map((step) => (
        <li key={step.role}>
          <p className="path__period">{step.period}</p>
          <div>
            <h3>{step.role}</h3>
            <p className="path__place">{step.place}</p>
            <p className="path__detail">{step.detail}</p>
          </div>
        </li>
      ))}
    </ol>
  );
}
