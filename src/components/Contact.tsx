import { useEffect, useRef, useState, type ChangeEvent, type FormEvent } from 'react';
import { ArrowUpRight, Check, Copy } from 'lucide-react';
import { profile } from '../data/projects';

const empty = { name: '', email: '', message: '' };
type Field = keyof typeof empty;

function check(form: typeof empty) {
  const errors: Partial<Record<Field, string>> = {};
  if (!form.name.trim()) errors.name = 'Write your name';
  if (!form.email.trim()) errors.email = 'Write your email address';
  else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(form.email.trim())) errors.email = 'Write a full address, like name@company.com';
  if (!form.message.trim()) errors.message = 'Write a short message';
  return errors;
}

/** The site has no server, so the form writes the email and hands it to the visitor's own mail app. */
function compose(form: typeof empty) {
  const subject = `Portfolio message from ${form.name.trim()}`;
  const body = `Hi Anthony,\n\n${form.message.trim()}\n\n${form.name.trim()}\n${form.email.trim()}`;
  const s = encodeURIComponent(subject);
  const b = encodeURIComponent(body);
  return {
    mailto: `mailto:${profile.email}?subject=${s}&body=${b}`,
    gmail: `https://mail.google.com/mail/?view=cm&fs=1&to=${profile.email}&su=${s}&body=${b}`,
    text: `To: ${profile.email}\nSubject: ${subject}\n\n${body}`,
  };
}

export function Contact() {
  const [form, setForm] = useState(empty);
  const [errors, setErrors] = useState<Partial<Record<Field, string>>>({});
  const [email, setEmail] = useState<ReturnType<typeof compose> | null>(null);
  const [copied, setCopied] = useState(false);
  const formRef = useRef<HTMLFormElement>(null);
  const readyRef = useRef<HTMLHeadingElement>(null);

  useEffect(() => {
    if (email) readyRef.current?.focus();
  }, [email]);

  const onChange = (event: ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    const field = event.target.name as Field;
    setForm((current) => ({ ...current, [field]: event.target.value }));
    setErrors((current) => ({ ...current, [field]: undefined }));
  };

  const onSubmit = (event: FormEvent) => {
    event.preventDefault();
    const found = check(form);
    setErrors(found);
    const first = Object.keys(found)[0];
    if (first) {
      (formRef.current?.elements.namedItem(first) as HTMLElement | null)?.focus();
      return;
    }
    const ready = compose(form);
    setEmail(ready);
    window.location.href = ready.mailto;
  };

  const onCopy = async () => {
    if (!email) return;
    await navigator.clipboard.writeText(email.text);
    setCopied(true);
    setTimeout(() => setCopied(false), 3000);
  };

  const field = (name: Field) => ({
    id: name,
    name,
    value: form[name],
    onChange,
    'aria-invalid': Boolean(errors[name]),
    'aria-describedby': errors[name] ? `${name}-error` : undefined,
  });
  const error = (name: Field) =>
    errors[name] && (
      <p id={`${name}-error`} className="field__error">
        {errors[name]}
      </p>
    );

  return (
    <section id="contact" className="night night--end">
      <div className="wrap">
        <h2>Write to me about a project or a role</h2>
        <div className="contact">
          <div>
            <p className="lead">I am available for work and based in Baguio City, Philippines.</p>
            <ul className="contact__ways">
              <li>
                <a href={`mailto:${profile.email}`}>{profile.email}</a>
              </li>
              <li>
                <a href={profile.linkedin} target="_blank" rel="noopener noreferrer">
                  LinkedIn <ArrowUpRight size={18} aria-hidden="true" />
                </a>
              </li>
              <li>
                <a href={profile.github} target="_blank" rel="noopener noreferrer">
                  GitHub <ArrowUpRight size={18} aria-hidden="true" />
                </a>
              </li>
            </ul>
          </div>

          {email ? (
            <div className="form">
              <h3 ref={readyRef} tabIndex={-1}>
                Your email is ready to send
              </h3>
              <p>
                Your mail app should have opened with the message filled in. Press send there and it reaches me. If nothing
                opened, use one of these.
              </p>
              <a className="button button--ink" href={email.gmail} target="_blank" rel="noopener noreferrer">
                Open in Gmail
              </a>
              <button type="button" className="button button--line" onClick={onCopy}>
                {copied ? <Check size={18} aria-hidden="true" /> : <Copy size={18} aria-hidden="true" />}
                <span aria-live="polite">{copied ? 'Copied' : 'Copy the message'}</span>
              </button>
              <button type="button" className="form__back" onClick={() => setEmail(null)}>
                Edit the message
              </button>
            </div>
          ) : (
            <form ref={formRef} className="form" onSubmit={onSubmit} noValidate>
              <div className="field">
                <label htmlFor="name">Name</label>
                <input type="text" autoComplete="name" {...field('name')} />
                {error('name')}
              </div>
              <div className="field">
                <label htmlFor="email">Email</label>
                <input type="email" autoComplete="email" {...field('email')} />
                {error('email')}
              </div>
              <div className="field">
                <label htmlFor="message">Message</label>
                <textarea rows={5} {...field('message')} />
                {error('message')}
              </div>
              <button type="submit" className="button button--ink">
                Open in your mail app
              </button>
            </form>
          )}
        </div>
      </div>
    </section>
  );
}
