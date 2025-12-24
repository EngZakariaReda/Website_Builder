interface Iprops {
    imageURL: string;
    classsName: string;
}
export default function Image({imageURL , classsName}: Iprops) {
  return (
    <img 
        className={`${classsName} object-fill rounded-2xl`}
        src={imageURL} 
        alt="product item" 
    />
  )
}