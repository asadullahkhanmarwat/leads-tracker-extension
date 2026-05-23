let myLeads = []  //on every refresh array becomes empty
let inputEl = document.getElementById("input-el")
let inputBtn = document.getElementById("input-btn")
let ulEL = document.getElementById("ul-el")
let deleteBtn = document.getElementById("delete-btn")
let tabBtn = document.getElementById("tab-btn")
const leadsFromLocalStorage = JSON.parse(localStorage.getItem("myLeads"))
//it's for backup as we open browser again get data from localStorage

if (leadsFromLocalStorage) { //checks if something is inside localStorage
  myLeads = leadsFromLocalStorage //save it in myLeads array
  render(myLeads)   //show it on screen

}


tabBtn.addEventListener("click", function () {

  chrome.tabs.query({ active: true, currentWindow: true }, function (tabs) {
    myLeads.push(tabs[0].url)
    localStorage.setItem("myLeads", JSON.stringify(myLeads))
    render(myLeads) //it renders from array
 

  })

}
)

function render(leads) {
  let listItems = ""
  for (let i = 0; i < leads.length; i++) {

    listItems += `
    <li> 
    <a target='_blank' href='${leads[i]}'>
    ${leads[i]}
    </a>
    </li>`
  }
  ulEL.innerHTML = listItems  //show leads on screen
}

deleteBtn.addEventListener("dblclick", function () {
  localStorage.clear()
  myLeads = [] //empty array
  ulEL.innerHTML = "" //clear showing on screen

})


inputBtn.addEventListener("click", function () {
  if (inputEl.value) {
    myLeads.push(inputEl.value)  //save in array

    inputEl.value = ""  //clears input box
    localStorage.setItem("myLeads", JSON.stringify(myLeads))
    render(myLeads)
  }
})



