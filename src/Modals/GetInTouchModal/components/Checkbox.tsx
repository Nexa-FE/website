import CheckedSvg from "@/assets/images/get-in-touch/checked.svg";
import classNames from "classnames";

interface GetInTouchCheckboxProps {
  title: string;
  checked: boolean;
  onChange: (checked: boolean) => void;
}

const GetInTouchCheckbox = (props: GetInTouchCheckboxProps) => {
  const { title, checked, onChange } = props;

  return (
    <label
      htmlFor="need-dev"
      className="flex items-center web:gap-[8px] mobile:vw-gap-6 cursor-pointer select-none w-fit"
    >
      <input
        type="checkbox"
        id="need-dev"
        checked={checked}
        onChange={(e) => onChange(e.target.checked)}
        className="sr-only"
      />
      <span className={classNames(
        'bg-white/20',
        'web:w-[24px] web:h-[24px] web:rounded-[6px]',
        'mobile:vw-size-20 mobile:vw-rounded-6',
      )}>
        <CheckedSvg className={classNames({ 'opacity-0': !checked })} />
      </span>
      <span className="text-white/60 web:text-[16px] mobile:vw-text-14 font-[500]">
        {title}
      </span>
    </label>
  )
}

export default GetInTouchCheckbox;