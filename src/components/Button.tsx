import classNames from "classnames";
import { forwardRef } from "react";

interface ButtonProps {
  children: React.ReactNode;
  onClick?: () => void;
  className?: string;
  disabled?: boolean;
  loading?: boolean;
  type?: 'primary' | 'secondary' | 'tertiary';
  size?: 'small' | 'medium' | 'large';
  variant?: 'contained' | 'outlined' | 'text';
  block?: boolean;
}

const Button = forwardRef<HTMLDivElement, ButtonProps>((props, ref) => {
  const { children, onClick, className, disabled, loading, type = 'primary', size = 'medium', variant, block = false } = props;

  return (
    <div
      ref={ref}
      className={classNames(
        className,
        'flex-row-center web:rounded-[100px] mobile:vw-rounded-100',
        block ? 'w-full' : 'w-fit',
        'font-[600]',
        disabled? 'cursor-not-allowed' : 'cursor-pointer duration-300',
        {
          'web:h-[48px] mobile:vw-h-48': type !== 'tertiary' && size === 'medium',
          'web:h-[32px] mobile:vw-h-32': type === 'tertiary' || size === 'small',
          'web:text-[16px] mobile:vw-text-16': size === 'medium',
          'web:text-[12px] mobile:vw-text-12': size === 'small',
          'text-[black]': type === 'primary',
          'web:px-[32px] mobile:vw-px-24': type === 'primary' && size === 'medium',
          'web:px-[20px] mobile:vw-px-20': type === 'primary' && size === 'small',
          'bg-white hover:bg-[#E1E1E1]': type === 'primary' && !disabled,
          'bg-white/40': type === 'primary' && disabled,
          'text-white/80 border-solid border-white/20': type === 'secondary',
          'px-[20px] border-[2px]': type === 'secondary',
          'hover:bg-white/4 hover:text-white': type === 'secondary' && !disabled,
        }
      )}
      onClick={onClick}
    >
      {children}
    </div>
  )
})

export default Button;