"use strict";
// const namee:string = "Laptop"
// const price:number = 45000;
// const isAvailble:boolean = true;
const product = (namee, price, isAvailble) => {
    if (isAvailble === true) {
        return `${namee} cost ${price} and is avilable: ${isAvailble}`;
    }
};
console.log(product("Laptop", 45000, true));
