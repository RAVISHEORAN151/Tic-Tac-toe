
let boxes = document.querySelectorAll(".box");
let resetbnt = document.querySelector(".resetbnt");
let newbnt = document.querySelector(".newbnt");
let result = document.querySelector(".msgcontent");
let msgresult = document.querySelector("#msg") ;
let game = document.querySelector(".game");
let count = 0 ;
let winnerpatt = [
    [0,1,2],
    [3,4,5],
    [6,7,8],
    [0,3,6],
    [1,4,7],
    [2,5,8],
    [0,4,8],
    [2,4,6]
];

let turnO = true ;

const resetbutton = () => {
    turnO = true;
    count = 0;   
    result.classList.add("hide");
    for(let box of boxes){
        box.innerText = "" ;
        box.disabled = false ;
    }

    game.classList.remove("hide");
};
const disableboxes = () => {
    for(let box of boxes){
        box.disabled = true ;
    }
};

const showing = (winner) => {
    msgresult.innerText = `Congratulation Winner is ${winner}` ;
    result.classList.remove("hide");
    game.classList.add("hide");
    disableboxes();
};

const checkwinner = () => {
    for(let pattern of winnerpatt){
        let valpos0 = boxes[pattern[0]].innerText ;
        let valpos1 = boxes[pattern[1]].innerText ;
        let valpos2 = boxes[pattern[2]].innerText ;
       if(valpos0 != "" && valpos1 != "" && valpos2  != ""){
        if(valpos0 == valpos1 && valpos1 == valpos2){
            showing(valpos0) ;
            return ;
        }
       }
    }
    if (count === 9){
        msgresult.innerText = "Game Draw";
        result.classList.remove("hide");
        game.classList.add("hide");
     }
}

boxes.forEach((box)=>{
    box.addEventListener(("click"),() => {
       if(turnO){
        box.innerText = "O" ;
        turnO = false ;
       }
       else {
        box.innerText = "X" ;
        turnO = true ;
       }
       box.disabled = true ;
       count ++ ;
       checkwinner() ;
    });
});

resetbnt.addEventListener(("click"),(resetbutton)) ;
newbnt.addEventListener(("click"),(resetbutton)) ;
