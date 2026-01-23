import classNames from "classnames";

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

const Button = (props: ButtonProps) => {
  const { children, onClick, className, disabled, loading, type = 'primary', size, variant, block = false } = props;

  return (
    <div
      className={classNames(
        className,
        'flex-row-center rounded-[100px]',
        type === 'tertiary'? 'h-[32px]' : 'h-[48px]',
        block ? 'w-full' : 'w-fit',
        'px-[32px]',
        'text-[14px] font-[600]',
        disabled? 'cursor-not-allowed' : 'cursor-pointer',
        {
          'text-[black]': type === 'primary',
          'bg-[white] hover:bg-[#E1E1E1] duration-300': type === 'primary' && !disabled,
          'bg-[white]/40': type === 'primary' && disabled,
        }
      )}>
        {children}
    </div>
  )
}

export default Button;