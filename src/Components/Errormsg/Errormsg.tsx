interface Iprops {
  msg: string;
}

export default function Errormsg({ msg }: Iprops) {
  return (
    msg ? 
      <span className="text-red-500 text-sm">{msg}</span>
     : null
  );
}