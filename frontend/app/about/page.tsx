import { getAllProducts } from '@/services/productServices'

export default async function AboutPage() {
  const [data] = await Promise.all([getAllProducts()]);
  
  return(
    <>
      <div>
        {
          data.map((product)=> 
            <>
              <h1>{product.id}</h1>
              <h1>{product.name}</h1>
              <h1>{product.price}</h1>
              <h1>{product.nutritionalInfo}</h1>
              <h1>{product.brand.libelle}</h1>
              <h1>{product.category.libelle}</h1>
              <h1>{product.picture}</h1>
            </>
          )
        }
        
      </div>
    </>
  );
}
