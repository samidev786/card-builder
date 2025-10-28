var clearBtn = document.getElementById("clearBtn");
var addBtn = document.getElementById("addBtn");
var titleInput = document.getElementById("titleInput");
var descriptionInput = document.getElementById("descInput");
var cardImgInput = document.getElementById("cardImgInput");
var btnTextInput = document.getElementById("btnTextInput");
var btnUrlInput = document.getElementById("btnUrlInput")
var row = document.getElementById("row")



addBtn.addEventListener("click",()=>{
    var title = titleInput.value;
    var btnText = btnTextInput.value;
    var btnUrl = btnUrlInput.value;
    var desc = descriptionInput.value;
    var cardImg = cardImgInput.value;
    var card = `
 <div class="col col-xl-3 col-lg-3 col-md-4 col-sm-6 col-12">
           <div class="card overflow-hidden p-2 mt-3" id='card' >
  <img src="${cardImg}" class="card-img-top" alt="">
  <div class="card-body">
    <h5 class="card-title">${title}</h5>
    <p class="card-text">${desc}</p>
    <a href="${btnUrl}" class="btn btn-primary">${btnText}</a>
    <button href="" class="btn btn-primary removeBtn">Delete</button>
  </div>
</div>
        </div>
`
   if(btnTextInput.value != "" && btnUrlInput.value != "" && titleInput.value != "" && descriptionInput.value != "" && cardImgInput.value != ""){
     row.innerHTML += card;
   }
   else{
    alert("All fields must be filled properly")
   }
   var removeBtns = document.querySelectorAll(".removeBtn")
   var removeArr = Array.from(removeBtns)
   removeArr.forEach((removeBtn)=>{
removeBtn.addEventListener("click",(e)=>{
  e.preventDefault();
  removeBtn.parentElement.parentElement.parentElement.remove();
})
   })

})

clearBtn.addEventListener("click",()=>{
    row.innerHTML = ""
    // console.log(row.innerHTML)
    btnTextInput.value = "" 
    btnUrlInput.value = "" 
    titleInput.value = "" 
    descriptionInput.value = "" 
    cardImgInput.value = ""
})
// console.log(removeBtn)
// removeBtn.addEventListener("click",()=>{
//     if(row.innerHTML != ""){
//     removeBtn.parentElement.parentElement.parentElement.remove();
//     }

// })