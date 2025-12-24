import type { HTMLAttributes } from "react";

interface Iprops extends HTMLAttributes<HTMLDivElement>{
    color: string;
}
export default function Circlecolor({ color , ...rest }: Iprops) {
  return (
    <div className={`w-5 h-5 rounded-full cursor-pointer`} style={{backgroundColor:color}} {...rest} />
  )
}
