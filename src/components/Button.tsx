import type { AnchorHTMLAttributes, ButtonHTMLAttributes, ReactNode } from 'react';

type ButtonVariant = 'primary' | 'secondary' | 'tertiary' | 'primaryOnDark' | 'secondaryOnDark';

interface BaseProps {
  variant?: ButtonVariant;
  children: ReactNode;
  className?: string;
}

type LinkButtonProps = BaseProps &
  AnchorHTMLAttributes<HTMLAnchorElement> & {
    href: string;
  };

type ActionButtonProps = BaseProps &
  ButtonHTMLAttributes<HTMLButtonElement> & {
    href?: undefined;
  };

export type ButtonProps = LinkButtonProps | ActionButtonProps;

const variantClasses: Record<ButtonVariant, string> = {
  primary:
    'bg-[#051A24] text-white hover:bg-[#0D212C] shadow-[0_1px_2px_0_rgba(5,26,36,0.1),0_4px_4px_0_rgba(5,26,36,0.09),0_9px_6px_0_rgba(5,26,36,0.05),0_17px_7px_0_rgba(5,26,36,0.01),0_26px_7px_0_rgba(5,26,36,0),inset_0_2px_8px_0_rgba(255,255,255,0.5)]',
  secondary:
    'bg-white text-[#051A24] hover:bg-slate-50 shadow-[0_0_0_0.5px_rgba(0,0,0,0.05),0_4px_30px_rgba(0,0,0,0.08)]',
  tertiary:
    'bg-white text-[#051A24] hover:bg-slate-50 shadow-[0_0_0_0.5px_rgba(0,0,0,0.06),0_4px_24px_rgba(5,26,36,0.09)]',
  primaryOnDark:
    'bg-[#F6FCFF] text-[#051A24] hover:bg-white shadow-[0_4px_20px_rgba(0,0,0,0.22),inset_0_1px_2px_rgba(255,255,255,0.8)]',
  secondaryOnDark:
    'bg-white/10 text-[#F6FCFF] hover:bg-white/15 shadow-[inset_0_1px_0_rgba(255,255,255,0.18)]',
};

const baseClasses =
  'inline-flex items-center justify-center gap-2.5 rounded-full px-7 py-3 text-sm font-medium whitespace-nowrap shrink-0 transition-all duration-200 active:scale-[0.98] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#051A24] cursor-pointer';

export function Button(props: ButtonProps) {
  const { variant = 'primary', children, className = '' } = props;
  const classes = `${baseClasses} ${variantClasses[variant]} ${className}`.trim();

  if ('href' in props && props.href !== undefined) {
    const { variant: _v, children: _c, className: _cl, ...anchorProps } = props;
    return (
      <a className={classes} {...anchorProps}>
        {children}
      </a>
    );
  }

  const { variant: _v, children: _c, className: _cl, type = 'button', ...buttonProps } = props;
  return (
    <button type={type} className={classes} {...buttonProps}>
      {children}
    </button>
  );
}
