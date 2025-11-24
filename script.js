const container = document.querySelector("#container");

let grid = document.createElement("div");
grid.classList.add("box");

for (let i = 0;i<16;i++){
    for(let j=0;j<16;j++){
    container.appendChild((grid.cloneNode(true)));
    }
}



let box = document.querySelectorAll(".box");

box.forEach((e)=>{
e.addEventListener("mouseover",function() {
    let r = Math.floor(Math.random() * 255);
    let g = Math.floor(Math.random() * 255);
    let b = Math.floor(Math.random() * 255);
    e.style.background = `rgb(${r},${g},${b})`;
 });
});



let size = document.querySelector("#prompt");
let cbox;

function createGrid(e){

    let n = prompt("enter the size of grid","");
    n = Number(n);

    if(n>100){
        alert("Please enter a number from 0 to 100");
    }
    

    else{

      box.forEach((e)=>{
        e.remove();
    }); 

    cbox = document.querySelectorAll(".cbox");
    cbox.forEach((e)=>{
        e.remove();
    });

    let custom_grid = document.createElement("div");
    custom_grid.classList.add("cbox");

    for (let a = 0;a<n;a++){
    for(let b=0;b<n;b++){
    container.appendChild((custom_grid.cloneNode(true)));
        if(a===n && b === n){
            break;
        }
        }
        }

        cbox = document.querySelectorAll(".cbox");

    let x= 100/n;


    cbox.forEach((e)=>{

        e.style.flexGrow = '1';
        e.style.flexBasis = `${x}%`;
        e.style.aspectRatio = "1/1";
        e.style.border = "0.25px solid gray";
        e.style.boxSizing = "border-box";

        e.addEventListener("mouseover",function() {
          let r = Math.floor(Math.random() * 255);
          let g = Math.floor(Math.random() * 255);
          let b = Math.floor(Math.random() * 255);
          e.style.background = `rgb(${r},${g},${b})`;
        });

    });

    }

}

size.addEventListener("click", createGrid);

let clear = document.querySelector("#clear");

function clearAll(){
    box.forEach((e)=>{
        e.style.background="transparent";
    })

    cbox.forEach((e)=>{
        e.style.background="transparent";
    })
}

clear.addEventListener("click",clearAll);



