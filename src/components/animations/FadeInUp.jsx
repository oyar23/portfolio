/**
 * FadeInUp — Reusable animation wrapper component.
 * Wraps children in a div that animates from below with a fade.
 *
 * @param {React.ReactNode} children - Content to animate
 * @param {number} delay - Animation delay in seconds (default 0)
 * @param {number} duration - Animation duration in seconds (default 0.5)
 *
 * ⚠️ Usage: wrap any element — pass index * 0.1 as delay when mapping arrays
 */
import { useEffect, useRef, useState } from "react";

export default function FadeInUp({ children, delay = 0, duration = 0.5 }) {
  const [visible, setVisible] = useState(false);
  const ref = useRef(null);

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setVisible(true);
          observer.disconnect();
        }
      },
      { threshold: 0.1 }
    );
    if (ref.current) observer.observe(ref.current);
    return () => observer.disconnect();
  }, []);

  return (
    <div
      ref={ref}
      style={{
        opacity: visible ? undefined : 0,
        animationDelay: `${delay}s`,
        animationDuration: `${duration}s`,
      }}
      className={visible ? "animate-fade-in-up" : ""}
    >
      {children}
    </div>
  );
}

export function useFadeInUp(delay = 0) {
  const [visible, setVisible] = useState(false);
  const ref = useRef(null);

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setVisible(true);
          observer.disconnect();
        }
      },
      { threshold: 0.1 }
    );
    if (ref.current) observer.observe(ref.current);
    return () => observer.disconnect();
  }, []);

  const style = {
    opacity: visible ? undefined : 0,
    animationDelay: `${delay}s`,
  };

  const className = visible ? "animate-fade-in-up" : "";

  return { ref, style, className };
}
