let container1 = document.getElementById("container1");
let container2 = document.getElementById("container2");
let container3 = document.getElementById("container3");

//  1- Move the item 3 to the second container
// YOUR CODE !!
const item3=document.querySelector("#container1 .item:nth-child(3)");
container2.appendChild(item3);
//  2- Remove item 4
// YOUR CODE !!
const item4=document.querySelector("#container2 .item:nth-child(1)");
container2.removeChild(item4);
   
// 3- Create a new item 10 and add it to container 3
// YOUR CODE !!
const item10=document.createElement("div");
item10.textContent="10";
item10.className="item";
container3.appendChild(item10);


//  4- Set all items located in a blue container to red
// YOUR CODE !!
const red=document.querySelectorAll(".containerBlue .item");
red.forEach((item)=>{
    item.style.color="red";
})