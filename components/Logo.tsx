import Image from 'next/image';
import type { Logo as LogoT } from '@/lib/content';

type Props = { logo: LogoT; width?: number; height?: number; className?: string };

export function Logo({ logo, width, height, className = '' }: Props) {
  return (
    <Image
      src={logo.src}
      alt={logo.alt}
      width={width ?? logo.w}
      height={height ?? logo.h}
      className={`logo logo--${logo.tone} ${className}`.trim()}
      unoptimized={logo.src.endsWith('.svg')}
    />
  );
}
