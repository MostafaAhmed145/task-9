let row = document.querySelector(".container .contentRow")

let purchasingDiv = document.querySelector(".purchasing")

let alertUser = document.querySelector(".alertUser")

let btnScroll = document.querySelector(".toScrollTop")


let allProduct = [ 
        {name : " Dell لاب توب" , brice : "15000" , hent : "لابتوب عالي الاداء للالعاب والبرمجه"} ,
        {name : " HB لاب توب" , brice : "13500" , hent : "لابتوب بشكل مميز واداء عالي"} ,
        {name : "موبايل سامسونج" , brice : "7500" , hent : "تليفون سامسونج بزاكره قويه وشكل فريد"} ,
        {name : "ساعه ذكيه " , brice : "1500" , hent : "ساعه تدعم الاتصال بالتلبفون"}
    ]

function displayProduct() {
    let product = ""
    for (let i = 0; i < allProduct.length; i++) {
        let { name , brice , hent } = allProduct[i]
        product += `
            <div class="col-lg-3 col-md-6 col-sm-12 colammn">
                <div class="innarContent shadow rounded border text-end p-2">
                    <h2 class=" text-info h4"> ${name} </h2>
                    <h3 class=" h5 ">السعر : ${brice} جنيه</h3>
                    <p>${hent}</p>
                    <button onclick='addProduct(${i})' class=" btn btn-secondary mb-1 text-white w-100">اضف الي المشتريات</button>
                </div>
            </div>
        `
    }
    row.innerHTML = product
}

let purchasing = JSON.parse(localStorage.getItem("purchasing")) || []


function displayPurchasing() {

    let contant_purchasing = ""

    for (let idx = 0; idx < purchasing.length; idx++) {

        contant_purchasing += `

        <div class="col-lg-3 col-md-6 col-sm-12 colammn mb-2">
        <div class="innarContent  rounded border text-end p-2">
        <h2 class="  h4"> ${purchasing[idx]["name"]} <h2>
        <h3 class=" h5 ">السعر : ${purchasing[idx]["brice"]} جنيه</h3>
        <p>${purchasing[idx]["hent"]}</p>
        <button class=" btn btn-secondary mb-1 text-white w-100 mb-2">تابع الدفع</button>
        <button onclick='clearProduct(${[idx]})' class="btn btn-danger mb-1 text-white w-100">حذف</button>
        </div>
        </div>
        `
    }

    purchasingDiv.innerHTML = contant_purchasing

    if (purchasing.length !== 0) {
        alertUser.style.display = "none"
    }else{
        alertUser.style.display = "block"
    }

    
}



displayProduct()
displayPurchasing()


function addProduct(idx) {

    let product_purchasing = allProduct[idx]

    purchasing.push(product_purchasing)
    localStorage.setItem("purchasing" , JSON.stringify(purchasing))
    displayPurchasing()

}



function clearProduct(idx) {

    purchasing.splice( idx , 1 )

    localStorage.setItem("purchasing" , JSON.stringify(purchasing))

    displayPurchasing()

}



window.addEventListener("scroll" , ()=>{
    if ( scrollY >= 200) {
        btnScroll.style.display = "block"
    }else{
        btnScroll.style.display = "none"
    }
})
btnScroll.addEventListener("click" , ()=>{
    window.scrollTo({
        top : 0 ,
        behavior : "smooth"
    })
})