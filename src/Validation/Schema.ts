import type { Ierror } from "../Interfaces/Interfaces"

export const validationschema = (product : Ierror)=>{
    const errors : Ierror ={
        title:"",
        description:"",
        imageURL:"",
        price:"",
    }

    const imgtest : boolean = /^(ftp|http|https):\/\/[^ "]+$/.test(product.imageURL)

    if(!product.title.trim() || product.title.length <8 || product.title.length >50){
        errors.title = "Title is required and should be between 8 and 50 characters"
    }
    if(!product.description.trim() || product.description.length <20 || product.description.length >900){
        errors.description = "Description is required and should be between 20 and 900 characters"
    }
    if(!product.imageURL.trim() || !imgtest){
        errors.imageURL = "Image URL is required and should be a valid URL"
    }
    if(!product.price.trim() || isNaN(Number(product.price)) || Number(product.price) <= 0){
        errors.price = "Price is required and should be a positive number"
    }
    return errors
}