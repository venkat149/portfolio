let moiles = [
   { id: 1, name: "Mobile", desc: "this is redmi mobile", img: "https://th.bing.com/th/id/OIP.5qGRDcIBbzeZ1QAmq8oHPwHaHa?w=263&h=198&c=7&r=0&o=7&dpr=1.3&pid=1.7&rm=3", price: 25000, rating: 4 },
   { id: 2, name: "Laptop", desc: "this is a loptop", img: "https://tse3.mm.bing.net/th/id/OIP.4Lvf-vQaZLbqCCGp5HLLDAHaEK?pid=Api&P=0&h=180", price: 55000, rating: 5 },
   { id: 3, name: "Headphones", desc: "this is a headphone", img: "https://tse3.mm.bing.net/th/id/OIP.pgzU33CxcqL3NvDutVnJTgHaI0?pid=Api&P=0&h=180", price: 2000, rating: 3 },
   { id: 4, name: "Smart Watch", desc: "this is a smart watch", img: "https://tse2.mm.bing.net/th/id/OIP.mxe_1fcbdFIiQ-m6WneubwHaHb?pid=Api&P=0&h=180", price: 8000, rating: 4 },
   { id: 5, name: "Tablet", desc: "this is a tablet", img: "https://tse1.mm.bing.net/th/id/OIP.3YUrAWaC0j6eFygO3rOr6wHaHa?pid=Api&P=0&h=180", price: 25000, rating: 4 },
   { id: 6, name: "Speaker", desc: "this is a speaker", img: "https://tse2.mm.bing.net/th/id/OIP.9afABTrGhJHyYQQenNxo4gHaJC?pid=Api&P=0&h=180", price: 3000, rating: 5 }
]
let cart = []

//mapping the data
function dataP(products) {
   document.getElementById('container').innerHTML = ""
   let a = products.map((item) => {
      return `
         <div id="card">
            <h1>${item.name}</h1>
            <img src=${item.img}/>
            <p>${item.desc}</p>
            <mark>${item.price}</mark></br ></br >
            <button onclick="add(${item.id})" style="background-color: black;color: white;">Add product</button>
         </div>
         `


   })
   document.getElementById('container').innerHTML = a.join('')
}
dataP(moiles)



//filter the products
function filterD() {
   let search = document.getElementById('input').value.toLowerCase();
   let tempData = moiles.filter(item => item.name.toLowerCase().includes(search))
   dataP(tempData)
}
//add to cart
function add(product) {
   let tempData = moiles.find(item => item.id == product)
   alert(`${tempData.name} is added to cart`)
   cart.push(tempData)
   total()
   document.getElementById('cartCount').innerHTML = cart.length
}
//totalBill
function total() {
   let sum = cart.reduce((acc, value) => acc + value.price, 0);
   document.getElementById('tb').innerHTML = sum
}