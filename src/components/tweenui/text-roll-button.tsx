/**
 * Text Roll Button — tween-ui 호환 (같은 경로·같은 props)
 * 공식 버전으로 교체: npx shadcn@latest add @tween-ui/text-roll-button --overwrite
 */
import { forwardRef, useRef, type ButtonHTMLAttributes } from 'react';
import gsap from 'gsap';
import { SplitText } from 'gsap/SplitText';
import { useGSAP } from '@gsap/react';
import { cn, prefersReducedMotion } from '@/lib/utils';

gsap.registerPlugin(SplitText, useGSAP);

export interface TextRollButtonProps extends ButtonHTMLAttributes<HTMLButtonElement> {
  children: string;
}

const TextRollButton = forwardRef<HTMLButtonElement, TextRollButtonProps>(function TextRollButton(
  { children, className, type = 'button', ...rest },
  ref,
) {
  const root = useRef<HTMLButtonElement | null>(null);
  const top = useRef<HTMLSpanElement>(null);
  const bottom = useRef<HTMLSpanElement>(null);

  useGSAP(
    () => {
      if (prefersReducedMotion() || !top.current || !bottom.current || !root.current) return;
      const a = SplitText.create(top.current, { type: 'chars' });
      const b = SplitText.create(bottom.current, { type: 'chars' });
      gsap.set(b.chars, { yPercent: 100 });
      const tl = gsap
        .timeline({ paused: true, defaults: { duration: 0.4, ease: 'power2.inOut', stagger: 0.0125 } })
        .to(a.chars, { yPercent: -100, opacity: 0 }, 0)
        .to(b.chars, { yPercent: 0 }, 0);
      const el = root.current;
      const play = () => tl.play();
      const back = () => tl.reverse();
      el.addEventListener('mouseenter', play);
      el.addEventListener('focus', play);
      el.addEventListener('mouseleave', back);
      el.addEventListener('blur', back);
      return () => {
        el.removeEventListener('mouseenter', play);
        el.removeEventListener('focus', play);
        el.removeEventListener('mouseleave', back);
        el.removeEventListener('blur', back);
        a.revert();
        b.revert();
      };
    },
    { scope: root, dependencies: [children] },
  );

  return (
    <button
      ref={(node) => {
        root.current = node;
        if (typeof ref === 'function') ref(node);
        else if (ref) ref.current = node;
      }}
      type={type}
      className={cn(
        'relative inline-flex items-center justify-center overflow-hidden rounded-full bg-cherry px-5 py-2.5 text-sm font-medium text-white transition-colors',
        className,
      )}
      {...rest}
    >
      <span className="relative block overflow-hidden">
        <span ref={top} className="block whitespace-pre leading-[1.2]">
          {children}
        </span>
        <span ref={bottom} aria-hidden className="absolute left-0 top-0 block whitespace-pre leading-[1.2]">
          {children}
        </span>
      </span>
    </button>
  );
});

export default TextRollButton;
