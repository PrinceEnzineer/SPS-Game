let choices = document.querySelectorAll(".choice");
let msg = document.querySelector(".msgContainer");
let userCountpara = document.querySelector("#user");
let compCountpara = document.querySelector("#comp");

//now the user and comp count is 0.
let user = 0;
let comp = 0;

const gencompChoice = () => {
    const options = ["rock", "paper", "scissor"];
    //in math.random class it genrate the decimal value in between 0 to 1 , So we multipled by 3 to genrate the value in between 0 to 2, so now it check the the array index from  0 to 2, becoz we have three value.
    //also we write the math.floor to remove the unnecessary decimal value , Now it will use the the value only. 
    const randomIdx = Math.floor(Math.random(options) * 3);
    return options[randomIdx];
}

const drawGame = () => {
    msg.innerText = "Game was draw ! play again..."
    msg.style.backgroundColor = "black"

}

const showWinner = (userWin, userChoice, compChoice) =>{
    if(userWin){
        //here the cont win be increased if the user win 
        user++;
        //accessing the id of user para tag
        userCountpara.innerText = user;
        msg.innerText =  "You win!";
        msg.style.backgroundColor = "#55ff21"
        
    }else{
         //here the cont win be increased if the comp win 
        comp++
         //accessing the id of comp para tag
        compCountpara.innerText = comp;
        console.log("comp Win");
        msg.innerText =  "You Lose!";
        msg.style.backgroundColor = "#ee0606"
    }
};

const playGame = (userChoice) => {
    console.log("user choice :", userChoice);

    const compChoice = gencompChoice();
    console.log("Comp choice :", compChoice);
    if (userChoice == compChoice) {
        drawGame();
    } else {
        let userWin = true;
        if (userChoice === "rock") {
            //compChoice will be paper , scissor
            userWin = compChoice === "paper" ? false : true;
            //user have paper choice
        } else if (userChoice === "paper") {
            //compChoice will be rock and scissor
            userWin = compChoice === "scissor" ? false : true;
            //user have scissor choice
        } else {
            //compchoice will be rock and paper
            userWin = compChoice === "rock" ? false : true;
        }
        //here i am providing the access to show winner to get the value in the function because they all are block level elements 
        showWinner(userWin, compChoice, userChoice);
    }
};



//created a function forEach beacuse it will be go on each index
choices.forEach((choice) => {
    choice.addEventListener("click", () => {
        //through the getattribute i can access the images id.
        const userChoice = choice.getAttribute("id");
        //here we are providing the access to the play game to get the userChoice 
        playGame(userChoice);
    })
});

