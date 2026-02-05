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
  const { children, onClick, className, disabled, loading, type = 'primary', size, variant, block = false } = props;

  return (
    <div
      ref={ref}
      className={classNames(
        className,
        'flex-row-center rounded-[100px]',
        type === 'tertiary'? 'h-[32px]' : 'h-[48px]',
        block ? 'w-full' : 'w-fit',
        'text-[16px] font-[600]',
        disabled? 'cursor-not-allowed' : 'cursor-pointer duration-300',
        {
          'text-[black]': type === 'primary',
          'px-[32px]': type === 'primary',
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