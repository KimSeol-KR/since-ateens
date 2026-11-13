/**
 * Shiny Button — tween-ui 호환 (CSS). cta-starfall이 사용.
 * 공식 버전으로 교체: npx shadcn@latest add @tween-ui/shiny-button --overwrite
 */
import type { ButtonHTMLAttributes } from 'react';
import { cn } from '@/lib/utils';

export default function ShinyButton({ className, children, type = 'button', ...rest }: ButtonHTMLAttributes<HTMLButtonElement>) {
  return (
    <button
      type={type}
      className={cn(
        'group relative inline-flex items-center justify-center overflow-hidden rounded-full border border-white/40 bg-white/10 px-6 py-3 text-sm font-medium uppercase tracking-wide text-white backdrop-blur transition-colors hover:bg-white/20',
        className,
      )}
      {...rest}
    >
      <span
        aria-hidden
        className="pointer-events-none absolute inset-y-0 -left-1/2 w-1/2 -skew-x-12 bg-gradient-to-r from-transparent via-white/60 to-transparent opacity-80 motion-safe:animate-[shine_3.2s_ease-in-out_infinite]"
      />
      <span className="relative">{children}</span>
      <style>{`@keyframes shine{0%,60%{transform:translateX(0) skewX(-12deg)}100%{transform:translateX(320%) skewX(-12deg)}}`}</style>
    </button>
  );
}
