import { useEffect, useRef, useState } from 'react';
import { startScreen } from '../lib/screen';

export function Hero({ onOpenResume }: { onOpenResume: () => void }) {
  const hero = useRef<HTMLElement>(null);
  const canvas = useRef<HTMLCanvasElement>(null);
  const photo = useRef<HTMLImageElement>(null);
  const name = useRef<HTMLHeadingElement>(null);
  // 'plain' shows the real <h1> and <img>; 'live' hands both over to the canvas. 'pending' keeps them
  // hidden for the moment before the first row lands, so the name does not flash and vanish.
  const [screen, setScreen] = useState<'pending' | 'live' | 'plain'>('pending');

  useEffect(() => {
    const surface = canvas.current!;
    const control = new AbortController();
    let stop: (() => void) | null = null;
    const slow = setTimeout(() => setScreen((now) => (now === 'pending' ? 'plain' : now)), 3000);

    const lost = () => {
      stop?.();
      setScreen('plain');
    };
    surface.addEventListener('webglcontextlost', lost, { signal: control.signal });

    startScreen(
      {
        hero: hero.current!,
        canvas: surface,
        photo: photo.current!,
        lines: Array.from(name.current!.children) as HTMLElement[],
      },
      control.signal,
    )
      .then((stopScreen) => {
        if (control.signal.aborted) return stopScreen?.();
        stop = stopScreen;
        setScreen(stopScreen ? 'live' : 'plain');
      })
      .catch((error) => {
        console.warn('The hero screen could not start, showing the plain hero.', error);
        setScreen('plain');
      });

    return () => {
      clearTimeout(slow);
      control.abort();
      stop?.();
    };
  }, []);

  return (
    <section id="hero" ref={hero} className="hero" data-screen={screen}>
      <img
        ref={photo}
        className="hero__photo"
        src="/portrait.webp"
        width="1000"
        height="1196"
        alt="Anthony Ballestra wearing an embroidered barong"
        fetchPriority="high"
      />
      <canvas ref={canvas} className="hero__canvas" aria-hidden="true" />
      <div className="wrap hero__text">
        <h1 ref={name} className="hero__name">
          <span>Anthony</span> <span>Ballestra</span>
        </h1>
        <p className="hero__lead">
          Full-stack and mobile developer in Baguio City, Philippines. I lead the development of DMHandlers, an AI
          assistant that answers salon messages and books the appointments.
        </p>
        <div className="hero__actions">
          <a href="#projects" className="button button--light">
            See the work
          </a>
          <button type="button" className="button button--outline" onClick={onOpenResume} aria-haspopup="dialog">
            View resume
          </button>
        </div>
      </div>
    </section>
  );
}
