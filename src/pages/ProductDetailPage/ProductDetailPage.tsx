import { ProductDetails } from "@/components/ProductDetails/ProductDetails"
import { useParams } from "react-router-dom";
import  products from '../../data/products.json';


export  const ProductDetailPage = ()=>{
    const { id } = useParams(); 
return(
  <ProductDetails productId={id || "1"} products={products} />
)
}
export default ProductDetailPage