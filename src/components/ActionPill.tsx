import React from 'react';
import { ArrowRight, ArrowUpRight } from 'lucide-react';

interface ActionPillProps {
  children: React.ReactNode;
  variant?: 'primary' | 'accent' | 'glass';
  icon?: 'right' | 'up-right' | 'custom';
  customIcon?: React.ReactNode;
  href?: string;
  target?: string;
  rel?: string;
  onClick?: () => void;
  className?: string;
  size?: 'sm' | 'md' | 'lg';
  type?: 'button' | 'submit';
}

export function ActionPill({
  children,
  variant = 'primary',
  icon = 'right',
  customIcon,
  href,
  target,
  rel,
  onClick,
  className = '',
  size = 'md',
  type = 'button',
}: ActionPillProps) {
  const baseClasses =
    'group inline-flex items-center justify-between gap-3 rounded-full font-semibold tracking-[-0.01em] whitespace-nowrap shrink-0 transition-all duration-200 ease-[cubic-bezier(0.16,1,0.3,1)] active:scale-[0.98] cursor-pointer';

  const variantClasses =
    variant === 'primary'
      ? 'bg-white text-[#0A0A0A] hover:bg-[#F5F5F4] shadow-[0_8px_24px_-12px_rgba(255,255,255,0.4)]'
      : variant === 'accent'
        ? 'bg-gradient-to-r from-[#FF6A2B] to-[#E8501A] text-white hover:brightness-110 shadow-[0_10px_28px_-12px_rgba(255,106,43,0.65)]'
        : 'bg-white/10 text-white border border-white/25 backdrop-blur-md hover:bg-white/18 hover:border-white/40';

  const sizeClasses =
    size === 'sm'
      ? 'pl-4 pr-1.5 py-1.5 text-[13px] min-h-[40px]'
      : size === 'lg'
        ? 'pl-6 pr-2 py-2 text-[15px] min-h-[50px]'
        : 'pl-5 pr-1.5 py-1.5 text-[14px] min-h-[44px]';

  const circleClasses =
    variant === 'primary'
      ? 'bg-[#FF6A2B] text-white'
      : variant === 'accent'
        ? 'bg-white text-[#E8501A]'
        : 'bg-white/15 text-white group-hover:bg-[#FF6A2B]';

  const circleSize = size === 'sm' ? 'h-7 w-7' : size === 'lg' ? 'h-9 w-9' : 'h-8 w-8';

  const renderedIcon =
    icon === 'custom' && customIcon ? (
      customIcon
    ) : icon === 'up-right' ? (
      <ArrowUpRight className="h-4 w-4 transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
    ) : (
      <ArrowRight className="h-4 w-4 transition-transform duration-200 group-hover:translate-x-0.5" />
    );

  const inner = (
    <>
      <span>{children}</span>
      <span
        className={`inline-flex ${circleSize} items-center justify-center rounded-full shrink-0 transition-colors duration-200 ${circleClasses}`}
        aria-hidden="true"
      >
        {renderedIcon}
      </span>
    </>
  );

  if (href) {
    return (
      <a
        href={href}
        target={target}
        rel={rel ?? (target === '_blank' ? 'noopener noreferrer' : undefined)}
        onClick={onClick}
        className={`${baseClasses} ${variantClasses} ${sizeClasses} ${className}`}
      >
        {inner}
      </a>
    );
  }

  return (
    <button
      type={type}
      onClick={onClick}
      className={`${baseClasses} ${variantClasses} ${sizeClasses} ${className}`}
    >
      {inner}
    </button>
  );
}
