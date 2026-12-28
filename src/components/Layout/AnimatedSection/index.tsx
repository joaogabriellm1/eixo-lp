import { useEffect, useRef, useState } from "react";

type Variant = "up" | "left" | "right" | "scale";

const HIDDEN: Record<Variant, React.CSSProperties> = {
  up: { opacity: 0, transform: "translateY(64px) scale(0.97)" },
  left: { opacity: 0, transform: "translateX(-64px)" },
  right: { opacity: 0, transform: "translateX(64px)" },
  scale: { opacity: 0, transform: "scale(0.88)" },
};

const VISIBLE: React.CSSProperties = {
  opacity: 1,
  transform: "translateY(0) translateX(0) scale(1)",
};

const EASING = "cubic-bezier(0.16, 1, 0.3, 1)";

function AnimatedSection({
  children,
  delay = 0,
  variant = "up",
  duration = 750,
}: {
  children: React.ReactNode;
  delay?: number;
  variant?: Variant;
  duration?: number;
}) {
  const ref = useRef<HTMLDivElement>(null);
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setVisible(true);
          observer.disconnect();
        }
      },
      { threshold: 0.07 }
    );
    observer.observe(el);
    return () => observer.disconnect();
  }, []);

  return (
    <div
      ref={ref}
      style={{
        ...(visible ? VISIBLE : HIDDEN[variant]),
        transition: `opacity ${duration}ms ${EASING} ${delay}ms, transform ${duration}ms ${EASING} ${delay}ms`,
      }}
    >
      {children}
    </div>
  );
}

export default AnimatedSection;
