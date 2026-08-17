// Create a product object and print the price.
const product ={
    id:101,
    name:"Macbook M5",
    price:320000,
    category:"laptop",
    brand:"Apple",
    description:"Apple MacBook is a powerful and premium laptop designed for work, study, creativity, and everyday use."
}


for(let key in product){
    if(key === "price"){
        console.log(`Mackbook M5 Price: ${product['price']}`);
        break;
    }
}

