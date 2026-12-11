export type ProductType = 
  {
    id: number,
    title: string,
    price: number,
    description: string,
    category: string,
    thumbnail: string,
    stock: number,
    sku: string
    };

    export const getProducts  = async(): Promise<ProductType[]>=>{
    const data = await fetch("https://dummyjson.com/products");
    const res = await data.json();
        return res.products;
}