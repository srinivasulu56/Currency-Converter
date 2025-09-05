const base_URL = "https://cdn.jsdelivr.net/npm/@fawazahmed0/currency-api@latest/v1/currencies";

let dropdown = document.querySelectorAll(".dropdown select");
let btn = document.querySelector("form button");
let fromCur = document.querySelector(".from select");
let toCur = document.querySelector(".to select");
let msg = document.querySelector(".msg");
for (let select of dropdown){
    for(let con in countryList){
        let newOption = document.createElement("option");
        newOption.innerText = con;
        newOption.value = con;
        select.append(newOption);
        if(select.name==="from" && con==="USD"){
            newOption.selected = "selected";
        }
        else if(select.name==="to" && con==="INR"){
            newOption.selected = "selected";
        }
    }
    select.addEventListener("change",(evt)=>{
        updateFlag(evt.target);
    })
}

const updateFlag = (ele)=>{
    let currCode = ele.value;
    let countryCode = countryList[currCode];
    let newSrc = `https://flagsapi.com/${countryCode}/flat/64.png`;
    let img = ele.parentElement.querySelector("img");
    img.src = newSrc;
}

btn.addEventListener("click",async (evt)=>{
    evt.preventDefault();
    let amount = document.querySelector("form input");
    let amtVal = amount.value;
    if(amtVal==="" || amtVal<1){
        amtVal=1;
        amount.value="1";
    }
    const URL = `${base_URL}/${fromCur.value.toLowerCase()}.json`;
    let response = await fetch(URL);
    let data = await response.json();

    let rate = data[fromCur.value.toLowerCase()][toCur.value.toLowerCase()];

    let finalAmount = (rate*amtVal).toFixed(2);
    msg.innerText = `${amtVal}${fromCur.value}=${finalAmount}${toCur.value}`;
})