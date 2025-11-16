let email = document.querySelector("#emaill")

let Password = document.querySelector("#pass")

let Image = document.querySelector("#icon")

let button = document.querySelector("#btn")


button.addEventListener("click", () =>{
showValues()
})


const showValues = () => {
    console.log(email.value);
    console.log(Password.value);
};


Image.addEventListener("click", () => {
    if (Password.type === "password") {
    
        Password.type = "text"; 
        Image.src = "icons/closed-eyes.png"; 

        
    } else { 
        // Hide password
        Password.type = "password"; 
        Image.src = "https://cdn-icons-png.flaticon.com/512/159/159604.png"; // eye closed

    }
});





