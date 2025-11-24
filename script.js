const container = document.querySelector("#container");

let grid = document.createElement("div");
grid.classList.add("box");

for (i = 0;i<16;i++){
    for(j=0;j<16;j++){
    container.appendChild(grid.cloneNode(true));
    }
}

let box = document.querySelectorAll(".box");

box.forEach((e)=>{
e.addEventListener("mouseover",function() {
     e.style.background = "yellow";
 });
});
   
   
