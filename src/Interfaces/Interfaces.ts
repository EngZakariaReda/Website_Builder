export type Tinputname = "title" | "description" | "imageURL" | "price";

export interface Iproduct {
    id ?: string | undefined;
    title:string;
    description:string;
    imageURL:string;
    price:string;
    colors:string[];
    category:{
        name:string;
        imageURL:string;
    }
}
 
export interface IFormInputs{
    id:string;
    name:Tinputname;
    label:string;
    type:string;
}

export interface Ierror{
    title:string, 
    description:string, 
    imageURL:string, 
    price:string
}; 
export interface Icategory{
    id?:string;
    name:string;
    imageURL:string;
}