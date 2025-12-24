import type { ButtonHTMLAttributes, ReactNode } from "react";

interface Iprops extends ButtonHTMLAttributes<HTMLButtonElement> {
    children: ReactNode;
    className: string;
}
export default function Button({children, className, ...rest}: Iprops) {
  return (
    <button {...rest} className={`outline-none cursor-pointer p-2 text-white rounded-2xl ${className}`}>
        {children}
    </button>
  )
}
