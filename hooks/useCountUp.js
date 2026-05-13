import { useRef, useState, useEffect } from 'react';

export function useCountUp(target, duration = 2000) {
  const ref = useRef(null);
  const [displayValue, setDisplayValue] = useState(0);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;

    const observer = new IntersectionObserver(
      ([entry]) => {
        if (!entry.isIntersecting) return;
        observer.disconnect();

        const start = performance.now();
        const isDecimal = !Number.isInteger(target);

        function animate(now) {
          const progress = Math.min((now - start) / duration, 1);
          const eased = progress < 1 ? 1 - Math.pow(1 - progress, 3) : 1;
          const current = target * eased;
          setDisplayValue(
            isDecimal ? parseFloat(current.toFixed(1)) : Math.floor(current)
          );
          if (progress < 1) requestAnimationFrame(animate);
        }

        requestAnimationFrame(animate);
      },
      { threshold: 0.5 }
    );

    observer.observe(el);
    return () => observer.disconnect();
  }, [target, duration]);

  return { ref, displayValue };
}
