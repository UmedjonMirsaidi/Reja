console.log("Browser JS is working")
function itemTemplate(item) {
    return  `<li class="plan-item">
                <span class="item-text">
                     ${item.reja}
                </span>
                <div class="item-actions">
                    <button
                        data-id="${item._id}"
                        class="edit-me">
                        Edit
                    </button>
                    <button
                        data-id="${item._id}"
                        class="delete-me">
                        Delete
                    </button>
                </div>
            </li>`
}

let createField = document.getElementById("create-field");

document.getElementById("create-form").addEventListener("submit", function (event){
    event.preventDefault();
    axios
    .post("/create-item", {reja: createField.value})
    .then((response) => {
        console.log(response.data)
        document
        .getElementById("item-list")
        .insertAdjacentHTML("beforeend", itemTemplate(response.data));
        createField.value = "";
        createField.focus();
    })
    .catch((err)=>{
        console.log("Please, try again")
    })
});

document.addEventListener("click", function (event) {
    //delete
    console.log(event.target);
    if (event.target.classList.contains("delete-me")) {
        if (confirm("Do you really want to delete?")) {
            axios
            .post("/delete-me", {id: event.target.getAttribute("data-id")})
            .then((response)=>{
                console.log(response.data);
                event.target.parentElement.parentElement.remove();
            })
            .catch((err)=>{
                console.log("Please, try again")
            })
        }
    }
})