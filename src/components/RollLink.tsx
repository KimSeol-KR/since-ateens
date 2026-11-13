import { useRef, type AnchorHTMLAttributes } from 'react';
import gsap from 'gsap';
import { SplitText } from 'gsap/SplitText';
import { useGSAP } from '@gsap/react';
import { cn, prefersReducedMotion } from '@/lib/utils';

gsap.registerPlugin(SplitText, useGSAP);

/** TextRollButton과 같은 롤 효과를 <a>에 적용한 버전 (버튼 안에 링크를 중첩하지 않기 위해) */
export default function RollLink({ children, className, ...rest }: AnchorHTMLAttributes<HTMLAnchorElement> & { children: string }) {
  const root = useRef<HTMLAnchorElement>(null);
  useGSAP(
    () => {
      if (prefersReducedMotion()) return;
      const [t, b] = gsap.utils.toArray<HTMLElement>('[data-roll]', root.current);
      const a = SplitText.create(t, { type: 'chars' });
      const c = SplitText.create(b, { type: 'chars' });
      gsap.set(c.chars, { yPercent: 100 });
      const tl = gsap
        .timeline({ paused: true, defaults: { duration: 0.4, ease: 'power2.inOut', stagger: 0.0125 } })
        .to(a.chars, { yPercent: -100, opacity: 0 }, 0)
        .to(c.chars, { yPercent: 0 }, 0);
      const el = root.current!;
      const on = () => tl.play();
      const off = () => tl.reverse();
      el.addEventListener('mouseenter', on);
      el.addEventListener('focus', on);
      el.addEventListener('mouseleave', off);
      el.addEventListener('blur', off);
      return () => {
        el.removeEventListener('mouseenter', on);
        el.removeEventListener('focus', on);
        el.removeEventListener('mouseleave', off);
        el.removeEventListener('blur', off);
      };
    },
    { scope: root },
  );
  return (
    <a ref={root} className={cn('relative inline-flex items-center', className)} {...rest}>
      <span className="relative block overflow-hidden">
        <span data-roll className="block whitespace-pre leading-[1.2]">
          {children}
        </span>
        <span data-roll aria-hidden className="absolute left-0 top-0 block whitespace-pre leading-[1.2]">
          {children}
        </span>
      </span>
    </a>
  );
}
