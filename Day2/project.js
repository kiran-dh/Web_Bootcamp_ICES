const read =  require("readline-sync")
let products = [
  { name: "iPhone 15", category: "Electronics", price: 79999 },
  { name: "Samsung Galaxy S24", category: "Electronics", price: 74999 },
  { name: "MacBook Air M3", category: "Laptops", price: 114999 },
  { name: "Dell XPS 13", category: "Laptops", price: 99999 },
  { name: "Sony WH-1000XM5", category: "Headphones", price: 29999 },
  { name: "Nike Air Max", category: "Footwear", price: 8999 },
  { name: "Adidas Ultraboost", category: "Footwear", price: 11999 },
  { name: "Levi's 511 Jeans", category: "Clothing", price: 3499 },
  { name: "Puma T-Shirt", category: "Clothing", price: 1499 },
  { name: "Casio G-Shock", category: "Accessories", price: 6999 },
  { name: "HP Wireless Mouse", category: "Accessories", price: 999 },
  { name: "Logitech Mechanical Keyboard", category: "Accessories", price: 5499 },
  { name: "Instant Coffee", category: "Groceries", price: 499 },
  { name: "Basmati Rice 5kg", category: "Groceries", price: 899 },
  { name: "Olive Oil 1L", category: "Groceries", price: 799 },
  { name: "Office Chair", category: "Furniture", price: 8499 },
  { name: "Study Table", category: "Furniture", price: 6499 },
  { name: "Water Bottle", category: "Home", price: 399 },
  { name: "LED Desk Lamp", category: "Home", price: 1299 },
  { name: "Backpack", category: "Bags", price: 2499 }
];


const display=(sentProducts)=>{
    console.log(sentProducts)
}

const addProduct=()=>{
    console.log("New products detail :")
    const name =read.question("enter the name of product : ")
    const category =read.question("enter the category : ")
    const price = read.questionFloat("enter the price : ")

    products.push({
        name:name,
        category:category,
        price:price
    })

    display(products)
    return
}

const removeProduct=()=>{
    const removeProductName = read.question("enter the name of product that u want to remove : ")
    const newProducts=products.filter(product=>{
        return product.name.toLocaleLowerCase()!==removeProductName.toLocaleLowerCase()
    })
    products=newProducts
    display(products)
    return
}

const filterByCategory=()=>{
    const category = read.question("enter the category")
    const newProducts = products.filter(product=>{
        return product.category.toLocaleLowerCase()==category.toLocaleLowerCase()
    })
    display(newProducts)
}

const filterByPrice=()=>{
    const lowerLimit =read.questionFloat("enter the lower limit: ")
    const upperLimit =read.questionFloat("enter the upper limit: ")
    const newProducts= products.filter(product=>{
        return (
            (product.price>=lowerLimit)&&
            (product.price<=upperLimit)
        )
    })
    display(newProducts)
}

let answer="y";

while(answer.toLowerCase()==="y"){

    const method=read.question(
        "Enter method (display/add/remove/category/price): "
    );

    switch(method.toLowerCase()){
        case"display":
            display(products);
            break;

        case"add":
            addProduct();
            break;

        case"remove":
            removeProduct();
            break;

        case"category":
            filterByCategory();
            break;

        case"price":
            filterByPrice();
            break;

        default:
            console.log("Please enter a valid method.");
    }
    answer=read.question("Do you want to continue (Y/N)? ");
}