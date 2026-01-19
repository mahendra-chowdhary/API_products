// console.log("html")
// setTimeout(() => {
//     console.log("css")
// },3000)
// console.log("javascript")

// let p = new Promise((resolve,reject)=> {
//     console.log("html")
//     setTimeout(() => {
//         console.log("css")
//         resolve()
//     },3000)
// }).then(()=>{
//     console.log("javascript")
// })

// console.log(p)

// let container = document.getElementById('container') 

// let products = fetch("https://dummyjson.com/products?limit=100")
// .then((response)=> {
//     return response.json()
// })
// .then((data)=>{
//     let b = data.products.map((value) => {
//         return `<div id="card">
//                     <img src="${value.thumbnail}" alt="" width=150>
//                     <h1>${value.title}</h1>
//                     <p>${value.decription}</p>
//                 </div>`
//     })
//     container.innerHTML += b.join("")
// })

// function data(){
//     return 's'
// }
// let c = data()
// console.log(c)

// async function data(){
//     return 's'
// }
// let c = data()
// console.log(c)

// let s1 = new Promise((resolve,reject)=>{
//     resolve("this is okay")
// })

// async function data(){
//     return s1
// }
// let a = data()
// .then(d=>console.log(d))

// let s1 = new Promise((resolve,reject)=>{
//     resolve("this is okay")
// })

// async function data(){
//     let a = await s1;
//     console.log(a)
// }
// data()

// let p1 = new Promise((resolve,reject)=>{
//     setTimeout(()=>{
//         resolve("promise1");
//     },20000)
// })

// let p2 = new Promise((resolve,reject)=>{
//     setTimeout(()=>{
//         resolve("promise2");
//     },50000)
// })

// async function data(){
//     console.log("html");
//     let d = await p1;
//     console.log(d);
//     console.log("js2");

//      let e = await p2;
//     console.log(e);
//     console.log("js4");
// }
// data()

//destructuring
// let heroDetails = {
//     name:"ram",
//     age:23,
//     prof:"actor"
// }
// let {name,age,prof} = heroDetails;
// console.log(name,age,prof)

// let heroes =["ram","arjun","ntr"];
// let[fh,sh,th] = heroes;
// console.log(sh);

async function fetchProducts() {
    try {
        const response = await fetch("https://dummyjson.com/products");
        const { products } = await response.json(); // destructuring

        const cards = products.map(({ thumbnail, title, description }) => {
            return `
                <div id="card">
                    <img src="${thumbnail}" alt="${title}" width="150">
                    <h1>${title}</h1>
                    <p>${description}</p>
                </div>
            `;
        });

        container.innerHTML += cards.join("");
    } catch (error) {
        console.error("Error fetching products:", error);
    }
}

fetchProducts();
