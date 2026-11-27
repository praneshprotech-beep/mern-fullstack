const mypromise = new Promise((resolve, reject) => {

let orderplaced = true
if (orderplaced) {
    resolve("Order has been placed successfully!");
}  else {
    reject("Order placement failed. Please try again.");
}
});
mypromise.then((result) => {
    console.log(result);
}).catch((result) => {
    console.log(result);
}).finally(() => {
    console.log("Order processing completed.");
} );    
document.getElementById("s").style.color="red";
        let element = document.getElementByClassName("title");
        for(let i=0;i<elements.length;i++)
    {
      elements[i].style.backgroundColor="green";
      elements[i].style.fontSize="50px";
    }
document.getElementsByTagName("P").style.fontSize
let ele=document.querySelectorAll("h3")
for(let i=0;i<ele.length;i++){
    ele[i].style.color="green";
}
GamepadButton.addEventListener