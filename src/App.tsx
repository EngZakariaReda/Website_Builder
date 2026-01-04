import type { Icategory, Iproduct, Tinputname } from './Interfaces/Interfaces'
import { categories, colors, formInputsList, productList } from './Data/Data'
import { useState, type ChangeEvent, type FormEvent } from 'react'
import Productlist from './Components/Productlist/Productlist'
import Circlecolor from './Components/Circlecolor/Circlecolor'
import { validationschema } from './Validation/Schema'
import Errormsg from './Components/Errormsg/Errormsg'
import Selectmenu from './Components/Ui/Selectmenu'
import Navbar from './Components/Navbar/Navbar'
import MyModal from './Components/Ui/Modal'
import Button from './Components/Ui/Button'
import Input from './Components/Ui/Input'
import { v4 as uuid } from "uuid";
import './App.css'

function App() {
  const defaultvalue = {
    title:"",
    description:"",
    imageURL:"",
    price:"",
    colors:[],
    category:{
      name:"",
      imageURL:"",
    }
  }

  const [allproducts ,setallproducts ] = useState<Iproduct[]>(productList)
  const [product , setproduct] = useState<Iproduct>(defaultvalue)
  const [editproduct , seteditproduct] = useState<Iproduct>(defaultvalue)
  const [isOpen, setIsOpen] = useState<boolean>(false)
  const [index, setindex] = useState<number>(0)
  const [isOpenedit, setisOpenedit] = useState<boolean>(false)
  const [isOpendelete, setisOpendelete] = useState<boolean>(false)
  const [tempcolors, settempcolors] = useState<string[]>([])
  const [selected, setSelected] = useState<Icategory>(categories[0])
  const [validateerrors, setvalidateerrors] = useState({
    title:"",
    description:"",
    imageURL:"",
    price:"",
  })

  
  const open = ()=> setIsOpen(true)
  const close = ()=> setIsOpen(false)

  const openeditmodal = ()=> setisOpenedit(true)
  const closeeditmodal = ()=> setisOpenedit(false)

  const opendeletmodal = ()=> setisOpendelete(true)
  const closedeletmodal = ()=> setisOpendelete(false)
  
  const handlechange = (e :ChangeEvent<HTMLInputElement>) =>{
    setproduct((prev)=>({
      ...prev,
      [e.target.name]:e.target.value
    }))

    setvalidateerrors((prev)=>({
      ...prev,
      [e.target.name]:""
    }))

  }

  const handleeditchange = (e :ChangeEvent<HTMLInputElement>) =>{
    seteditproduct((prev)=>({
      ...prev,
      [e.target.name]:e.target.value
    }))

    setvalidateerrors((prev)=>({
      ...prev,
      [e.target.name]:""
    }))

  }

  const renderedProducts = allproducts.map((product , index) => <Productlist indx={index} key={product.id} product={product} setindex={setindex} setisOpendelete={setisOpendelete} seteditproduct={seteditproduct} settempcolors={settempcolors} setisOpenedit={setisOpenedit} />)
  const renderedinputs = formInputsList.map((input, index) => {
    return <div className='flex flex-col gap-2' key={index}>
              <label htmlFor="title">{input.name}</label>
              <Input 
                type={input.type} 
                id={input.name}
                name={input.name}
                value={product[input.name]} 
                onChange={handlechange}
                className='border border-black-600 outline-0 h-10 focus:outline-blue-500'/>
              
              <Errormsg msg={validateerrors[input.name]} />
          </div>
  })

  const handlesubmit = (e : FormEvent<HTMLFormElement>)=>{
    e.preventDefault()
    const {title , price , imageURL , description} = product
    const errors = validationschema({title, price, imageURL, description})
    
    const hasErrors = Object.values(errors).some((error) => error !== "");
    if(hasErrors){
      setvalidateerrors(errors)
      return;
    }
    setallproducts((prev)=>{
      return[{...product ,id: uuid(), category:{...selected} ,colors:tempcolors}, ...prev]
    })
    setproduct(defaultvalue)
    settempcolors([])
    close()
  }

  const handleeditsubmit = (e : FormEvent<HTMLFormElement>)=>{
    e.preventDefault()
    const {title , price , imageURL , description} = editproduct;
    const errors = validationschema({title, price, imageURL, description});
    
    const hasErrors = Object.values(errors).some((error) => error !== "");
    if(hasErrors){
      setvalidateerrors(errors)
      return;
    }
    const products = [...allproducts]
    products[index] ={...editproduct};
    setallproducts(products)
    
    seteditproduct(defaultvalue)
    settempcolors([])
    closeeditmodal()
  }

  const addinputwitherrormsg = (title: string ,label: string , name :Tinputname) => {
    return <div className='flex flex-col gap-2'>
              <label htmlFor={title}>{label}</label>
              <Input 
                type="text" 
                id={title}
                name={name}
                value={editproduct[name]} 
                onChange={handleeditchange}
                className='border border-black-600 outline-0 h-10 focus:outline-blue-500'/>
              
              <Errormsg msg={validateerrors[name]} />
          </div>
  }

  const removeproduct = () => {
    const products = allproducts.filter((item)=> item.id !== editproduct.id);
    setallproducts(products);
    closedeletmodal();
  }

  return (
    <>
      <Navbar open={open} />

      {/* render products */}
      <div className='container mx-auto px-2 md:px-4 2xl:max-w-7xl'>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-3">
          {renderedProducts}
        </div>
      </div>

      {/* modal add product */}

      <MyModal close={close} open={open} isopen={isOpen} title="add new product">
        <form className='flex flex-col gap-2' onSubmit={handlesubmit}>
          {renderedinputs}
        
          <div className='flex flex-wrap space-x-1.5 mt-3'>
            {
              colors.map((color)=>{
                return <Circlecolor key={color} color={color}
                onClick={()=>{
                  if(tempcolors.includes(color)){
                    settempcolors((prev)=> prev.filter((c)=> c !== color))
                  }else{
                    settempcolors((prev)=>[...prev , color])
                  }
                  setproduct((prev)=>({...prev , colors:tempcolors}))
                }}
              />
              })
            } 
          </div>

          <div className='flex flex-wrap space-x-1.5 mt-3'>
              {
                tempcolors.map((color, index)=>(
                <span key={index} style={{backgroundColor:color}} color={color} className='p-1 mr-1 mb-1 text-xs rounded-md text-white' >
                  {color}
                </span>))
              }
          </div>

          <Selectmenu selectedcategory={selected} setSelectedcategory={setSelected} />

          <div className='flex space-x-2 mt-3'>
            <Button className='bg-blue-500 w-full'>Add Product</Button>
            <Button className='bg-red-500 w-full' type='button'  onClick={()=>close()}>cancel</Button>
          </div>
        </form>
      </MyModal>

      {/* modal edit product */}

      <MyModal close={closeeditmodal} open={openeditmodal} isopen={isOpenedit} title="edit the product">
        <form className='flex flex-col gap-2' onSubmit={handleeditsubmit}>
          {addinputwitherrormsg("title","Title","title")}
          {addinputwitherrormsg("description","Description","description")}
          {addinputwitherrormsg("imageURL","Image URL","imageURL")}
          {addinputwitherrormsg("price","Price","price")}

          <div className='flex flex-wrap space-x-1.5 mt-3'>
            {
              colors.map((color)=>{
                return <Circlecolor key={color} color={color}
                onClick={()=>{
                  if(tempcolors.includes(color)){
                    settempcolors((prev)=> prev.filter((c)=> c !== color))
                  }else{
                    settempcolors((prev)=>[...prev , color])
                  }
                  seteditproduct((prev)=>({...prev , colors:tempcolors}))
                }}
                />
              })
            } 
          </div>

          <div className='flex flex-wrap space-x-1.5 mt-3'>
            {tempcolors.map((color, index)=>(
              <span key={index} style={{backgroundColor:color}} color={color} className='p-1 mr-1 mb-1 text-xs rounded-md text-white' >
              {color}
              </span>))
            }
          </div>

          <Selectmenu selectedcategory={editproduct.category} setSelectedcategory={(value)=> seteditproduct({...editproduct , category:value})} /> 
          <div className='flex space-x-2 mt-3'>
            <Button className='bg-blue-500 w-full'>finish edit</Button>
            <Button className='bg-red-500 w-full' type='button'  onClick={()=>closeeditmodal()}>cancel</Button>
          </div>
        </form>
      </MyModal>

      {/* modal delete product */}

      <MyModal close={closedeletmodal} open={opendeletmodal} isopen={isOpendelete} title="Are you sure you want to remove this Product from your Store?">
        <div className='capitalize text-gray-400'>
          Deleting this product will remove it permanently from your inventory. 
          Any associated data, sales history, and other related information will also be deleted. 
          Please make sure this is the intended action.
        </div>

        <div className='flex space-x-2 mt-3'>
            <Button className='bg-red-500 w-full' onClick={removeproduct}>remove item</Button>
            <Button className='bg-gray-500 w-full' onClick={()=>closedeletmodal()}>cancel</Button>
          </div>
      </MyModal>

    </>
  )
}

export default App
