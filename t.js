let boxes=document.querySelectorAll(".box");
let resetbtn=document.querySelectorAll(".reset");
let startbtn=document.querySelector(".btn");
let start=document.querySelector(".start");
let reset=document.querySelector(".reset");
let msg=document.querySelector(".msg");
let show=document.querySelector(".winning");
let winsound=document.querySelector(".winsound");
let playsound=document.querySelector(".clicksound");
let turnx=true;
let turnindicator=document.querySelector(".turnindicator");
let player1input=document.querySelector(".player1");
let player2input=document.querySelector(".player2");
 let player1="player1";
 let player2="player2";
 let gamestarted=false;
let winpatterns=[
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
    for(let box of boxes){
        box.disabled=false;
    }
}
let disabledboxes=()=>{
    for(let box of boxes){
        box.disabled=true;
    }
}
if(gamestarted){
enabledboxes();
}else{
    disabledboxes();
}
let showwinner=(winner)=>{
    console.log("iam winner");
    show.classList.add("show");
    msg.innerText=`Congratulations the winner is ${winner}`;
    winsound.play();
    disabledboxes();
}
//check winner
let checkwinner=()=>{
    for(let pattern of winpatterns){
        let pos1=boxes[pattern[0]].innerText;
        let pos2=boxes[pattern[1]].innerText;//2d array representation in js 
        let pos3=boxes[pattern[2]].innerText;
        if(pos1!="" && pos2!="" && pos3!=""){
    
            if(pos1==pos2 && pos2==pos3){
                 showwinner(pos1);
                }
           }
    }
}

for(let box of boxes){
    box.addEventListener("click",()=>{
        player1= player1input.value.trim() || "player1";
         player2=player2input.value.trim() || "player2";
        if(turnx){
           playsound.play();
           turnindicator.innerText=`${player2}'s turn (O)`;
           turnindicator.classList.remove("hide");
           box.innerText="X";
           turnx=false;
        }else{
             playsound.play();
            turnindicator.classList.remove("hide");
            turnindicator.innerText=`${player1}'s turn (X)`;
            box.innerText="O";
            turnx=true;
        }
        box.disabled=true;
        checkwinner();
    });
   
    let startgame=()=>{
        playsound.play();
        player1= player1input.value.trim() || "player1";
         player2=player2input.value.trim() || "player2";
         gamestarted=true;
        resetgame();
         turnindicator.classList.remove("hide");
         turnindicator.innerText = `${player1}'s turn (X)`;
        
    }
    
    let resetgame=()=>{
        playsound.play();
        player1= player1input.value.trim() || "player1";
         player2=player2input.value.trim() || "player2";
         gamestarted=true;
          
         turnindicator.innerText = `${player1}'s turn (X)`;
        for(let box of boxes){
            box.innerText="";
            box.disabled=false;

        }
        
       show.classList.remove("show");
        turnx=true;
    }
    startbtn.addEventListener("click",startgame);
    reset.addEventListener("click",resetgame);
    start.addEventListener("click",startgame);
}