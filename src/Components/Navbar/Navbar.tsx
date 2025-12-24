import Button from "../Ui/Button";

interface Iprops {
    open:()=> void;
}
export default function Navbar({ open}:Iprops) {

  return (
    <div className="container my-6 px-2 md:px-4 mx-auto 2xl:max-w-7xl">
        <div className="flex justify-between items-center">
            <div className="logo text-4xl font-bold capitalize">
              latest product
            </div>
            <Button className="bg-blue-400" onClick={()=>open()}>
                Add product
            </Button>
        </div>
    </div>
  )
}