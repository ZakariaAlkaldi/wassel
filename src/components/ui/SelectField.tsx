import type { ReactNode } from "react";
import { ChevronDownIcon } from "./icons";

interface SelectOption<T extends string> {
  value: T;
  label: string;
}

interface SelectFieldProps<T extends string> {
  id: string;
  ariaLabel: string;
  value: T;
  options: readonly SelectOption<T>[];
  onChange: (value: T) => void;
  icon?: ReactNode;
  className?: string;
}

export function SelectField<T extends string>({
  id,
  ariaLabel,
  value,
  options,
  onChange,
  icon,
  className = "",
}: SelectFieldProps<T>) {
  return (
    <div className={`relative ${className}`}>
      {icon ? (
        <span className="pointer-events-none absolute inset-y-0 inset-s-3 flex items-center text-ink-soft">
          {icon}
        </span>
      ) : null}
      <select
        id={id}
        aria-label={ariaLabel}
        value={value}
        onChange={(event) => onChange(event.target.value as T)}
        className={`h-10 w-full cursor-pointer appearance-none rounded-md border border-line bg-surface text-label-sm text-ink shadow-card transition-colors hover:border-line-strong focus:border-brand focus:outline-none focus:ring-[3px] focus:ring-brand/12 md:text-label-md ${
          icon ? "ps-9 pe-9" : "ps-3 pe-9"
        }`}
      >
        {options.map((option) => (
          <option key={option.value} value={option.value}>
            {option.label}
          </option>
        ))}
      </select>
      <span className="pointer-events-none absolute inset-y-0 inset-e-3 flex items-center text-ink-soft">
        <ChevronDownIcon className="size-4" />
      </span>
    </div>
  );
}
