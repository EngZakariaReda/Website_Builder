import type { InputHTMLAttributes } from "react";

interface IProps extends InputHTMLAttributes<HTMLInputElement>{
    type: string ;
    id: string ;
    name: string ;
}
export default function Input({type, id, name, ...rest}: IProps) {
  return (
    <input 
        {...rest}
        type={type} 
        id={id} 
        name={name} 
        className='border border-gray-300 shadow-md focus:border-indigo-500 focus:outline-none focus:ring-1 focus:ring-indigo-500 rounded-lg px-3 py-3 text-md'
    />
  )
}
