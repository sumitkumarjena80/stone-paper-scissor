let userScore=0;
let compScore=0;

let userscore=document.querySelector("#user-score");
let compscore=document.querySelector("#computer-score");
const msg=document.querySelector("#msg");
const choices=document.querySelectorAll(".choice");
const genCompChoice=()=>{
    const options=["stone","paper","scissor"];
    let idx=Math.floor(Math.random()*3);
    return options[idx];
}
const draw=()=>{
    console.log("The Game is Draw");
    msg.innerText="THIS IS A DRAW,PLAY AGAIN!";
    msg.style.backgroundColor="#081B31";   
}
const playGame=(userChoice)=>{
    console.log("your choice=",userChoice);
    //generate computer choice
    const compChoice=genCompChoice();
    console.log("computer-choice=",compChoice);

    if(compChoice===userChoice){
        //match draw
        draw();
    }else{
        let userWin=true;
        if(userChoice==="stone")
        {
            userWin=compChoice==="paper"?false:true;
        }
        else if(userChoice==="paper")
        {
            userWin=compChoice==="scissor"?false:true;
        }
        else {
            userWin=compChoice==="stone"?false:true;          
        }
        if(userWin===true){
            userScore++;
            userscore.innerText=userScore;
            console.log("you win");
            msg.innerText="YOU WON THIS ROUND";
            msg.style.backgroundColor="green";
        }
        else{
            compScore++;
            compscore.innerText=compScore;
            console.log("computer win");
            msg.innerText="YOU LOSS THIS ROUND";
            msg.style.backgroundColor="red";
        }
    }
}
choices.forEach((choice)=>{
    choice.addEventListener("click",()=>{
        const userChoice=choice.getAttribute("id");
    console.log("choice was clicked",userChoice);
    playGame(userChoice);

});
})