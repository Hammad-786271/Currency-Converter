const Base_URL = `https://cdn.jsdelivr.net/npm/@fawazahmed0/currency-api@latest/v1/currencies`
const dropDown = document.querySelectorAll('.dropdown select')
let btn = document.querySelector('form button')
const fromCurr = document.querySelector('.from select')
const toCurr = document.querySelector('.to select')
const msg = document.querySelector('.msg')
window.addEventListener('load', () => {
   updateExchange()
})
for (const select of dropDown) {
   for (const currCode in countryList) {
      let newOption = document.createElement('option')
      newOption.innerHTML = currCode;
      newOption.value = currCode
      if (select.name === 'from' && currCode === 'USD') {
         newOption.selected = 'selected'
      }
      else if (select.name === 'to' && currCode === 'PKR') {
         newOption.selected = 'selected'
      }
      select.append(newOption)
   }
   select.addEventListener('change', (evt) => {
      updateFlag(evt.target)
   })
}
const updateFlag = (element) => {
   const currCode = element.value
   const cuntryCode = countryList[currCode]
   const newSrc = `https://flagsapi.com/${cuntryCode}/flat/64.png`
   const img = element.parentElement.querySelector('img')
   img.src = newSrc

}
btn.addEventListener('click', (evt) => {
   evt.preventDefault();
   updateExchange()
});
const updateExchange = async () => {

   let amount = document.querySelector('.amount input');
   let amtValue = amount.value;

   if (amtValue === "" || amtValue < 1) {
      amtValue = 1;
      amount.value = 1;
   }

   // Correct URL format: only base currency
   let url = `${Base_URL}/${fromCurr.value.toLowerCase()}.json`;

   let response = await fetch(url);
   let data = await response.json();
   // Access the conversion rate for the target currency
   let rate = data[fromCurr.value.toLowerCase()][toCurr.value.toLowerCase()];
   let finalAmount = amtValue * rate;
   msg.innerText = `${amtValue} ${fromCurr.value}=${finalAmount} ${toCurr.value}`
}