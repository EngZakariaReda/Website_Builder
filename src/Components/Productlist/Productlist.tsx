import type { Iproduct } from "../../Interfaces/Interfaces"
import Circlecolor from "../Circlecolor/Circlecolor"
import Image from "../Image/Image"
import Button from "../Ui/Button"

interface Iprops {
  product: Iproduct;
  indx: number;
  setindex:(val :number)=>void;
  seteditproduct:(val :Iproduct)=>void;
  setisOpenedit:(val :boolean)=>void;
  setisOpendelete:(val :boolean)=>void;
  settempcolors:(val :string[])=>void;
}

export default function Productlist({ product, seteditproduct, settempcolors, setisOpenedit, setisOpendelete, indx, setindex }: Iprops) {
    const {title , description, price, imageURL , category} = product

    const edithandler = () =>{
      seteditproduct(product)
      settempcolors(product.colors)
      setisOpenedit(true)
      setindex(indx)
    }
    const deletehandler = () =>{
      seteditproduct(product)
      setisOpendelete(true)
    }
  return (
    <div className="flex flex-col gap-2 w-full p-2 border-2 border-gray-300 rounded-2xl capitalize">
        <Image imageURL={imageURL} classsName="w-full h-[200px] rounded-2xl"/>
        <h3 className="text-xl font-bold">{title}</h3>
        <p>
            {description.length >200 
               ?  `${description.substring(0,120)}...`
               :
                description
              }
        </p>
        <div className="flex justify-between items-center">
            <span className="text-blue-500 text-2xl">${price}</span>
            <Image imageURL={category.imageURL} classsName="w-10 h-10 rounded-full"/>
        </div>
        <div className="flex space-x-1.5">
          {
            product.colors.map((color, index)=> <Circlecolor color={color}  key={index}/>)
          }
          {
            product.colors.length === 0 && <span className="h-5">
              edit to add colors
            </span>
          }
        </div>
        
        <div className="flex space-x-2">
            <Button className=" bg-blue-500 w-full" onClick={edithandler}>
              Edit
            </Button>
            <Button className=" bg-red-500 w-full" onClick={deletehandler}>
              Delete
            </Button>
            
        </div>
    </div>
  )
}
 