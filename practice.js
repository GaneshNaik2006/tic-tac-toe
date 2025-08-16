let boxes=document.querySelectorAll(".box");
let resetbtn=document.querySelector(".reset");
let msg=document.querySelector("p");
let msgcontainer=document.querySelector(".msgcontainer");
let newbtn=document.querySelector(".newbtn");


let turnx=true; 

const winpattern=[
    [0,1,2],
    [0,3,6],
    [0,4,8],
    [1,4,7],
    [2,5,8],
    [2,4,6],
    [3,4,5],
    [6,7,8],
];
let enabledboxes=()=>{
    for(box of boxes){
        box.disabled=false;
        box.classList.remove("xbox");
        box.classList.remove("obox");
        box.innerText="";

    }
}

let resetgame=()=>{
    turnx=true;
    enabledboxes();
    msgcontainer.classList.add("hide");
    

}



let disabledboxes=()=>{
    for(box of boxes){
        box.disabled=true;
    }
}
let showwinner=(posval1)=>{
    msg.innerText=`congratualtions the winner is ${posval1}`;
    msgcontainer.classList.remove("hide");
    disabledboxes();
}

let checkwinner=()=>{
      for(pattern of winpattern){
        let posval1=boxes[pattern[0]].innerText;
        let posval2=boxes[pattern[1]].innerText;
        let posval3=boxes[pattern[2]].innerText;

        if(posval1!="" && posval1==posval2 && posval2==posval3){
            showwinner(posval1);
        }
      }
}

for(let box of boxes){
    box.addEventListener("click",()=>{
        console.log("yes");
        if(turnx){
            box.innerText='X';
            turnx=false;
            
             box.classList.add("xbox");
             box.classList.remove("obox");
        }
        else{
            box.innerText='O';
            turnx=true;
           
            box.classList.add("obox");
            box.classList.remove("xbox");


        }

         box.disabled=true;
          checkwinner();
        

    });
}

newbtn.addEventListener("click",resetgame);
resetbtn.addEventListener("click",resetgame);

