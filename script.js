


//menu
document.addEventListener("DOMContentLoaded" , ()=>{
    setMainPage();
});

let title = document.getElementById("title");
title.addEventListener("click" , function(){
    const quitPageConfirm = confirm("Quitter l'activité en cours ?");
    if(quitPageConfirm){
        setMainPage();
    }
    
});

//button
const multiplicationButton = document.getElementById("*button");
multiplicationButton.addEventListener("click" , ()=>{
    quizOperate = "x";
    const popupQuestionNumber = document.getElementById("questionQuizNumberPopup");
    popupQuestionNumber.showModal();
    const input = document.getElementById("questionQuizNumberInput");
    input.value = "10" ;
    
});


//page

function setMainPage(){
    quizNumberQuestion= 0 ;
    numberQuestionNow = 0 ;
    let quizDiv = document.getElementById("quizDiv");
    for(child of quizDiv.children ){
        if (child.tagName == "SECTION"){
            child.style.display = "none";
        }
    }
    const mainPage = document.getElementById("mainPage");
    mainPage.style.display = "flex" ;
}


function setQuizPage(quiz){
    if(quiz == "x"){
        const mainPage = document.getElementById("mainPage");
        mainPage.style.display = "none" ;
        const multiPage = document.getElementById("multiplicationSection");
        multiPage.style.display = "flex";
    }
}

//quiz
let quizOperate = null ;
let quizNumberQuestion = 0 ;
let numberQuestionNow = 0 ;

const popupQuestionNumberButtonCheck = document.getElementById("questionQuizNumberCheckButton");
popupQuestionNumberButtonCheck.addEventListener("click" , ()=>{
    const popupQuestionNumberInput = document.getElementById("questionQuizNumberInput");
    quizNumberQuestion = Number(popupQuestionNumberInput.value);
    numberQuestionNow = 0 ;
    takeAQuestion();
    setQuizPage(quizOperate);
    const popupQuestionNumber = document.getElementById("questionQuizNumberPopup");
    popupQuestionNumber.close();
    let progressBar = document.getElementById("questionNumberProgress");
    progressBar.max = quizNumberQuestion ;
    progressBar.value = 0 ;

    let input = document.getElementById("responseInput");
    input.value = null ;
    input.focus()
});

//multiplication
let numbers = [0 , 0];

let question = "";

let checkButton = document.getElementById("checkButton");

checkButton.addEventListener("click" , ()=>{
    if(checkResponse("x") == true){
        takeAQuestion();
        numberQuestionNow ++ ;

        let progressBar = document.getElementById("questionNumberProgress");
        progressBar.value = numberQuestionNow ;

        

        if(quizNumberQuestion <= numberQuestionNow){
            setMainPage();
        }
    }
});

function checkResponse(operate){
    let result = 0 ;
    let input = document.getElementById("responseInput");
    let response = Number(input.value) ;
    if(operate == "x"){
        console.log("multiplication")
        console.log(numbers);
        for(let i = 0 ; i < numbers.length ; i++){
            if(i == 0){
                result = numbers[i];
            }else{
                result = result * numbers[i];
            }
        }
    }
    console.log(result);
    if(result == response){
        return true ;
    }else{
        input.value = null ;
        input.focus();
        return false ;
    }
}

function takeAQuestion(){
    let input = document.getElementById("responseInput");
    input.value = null ;
    input.focus()
    let questionLabel = document.getElementById("questionLabel");

    chooseNumber();
    question = "";
    let maxIndex = numbers.length ; 
    for(let i = 0 ; i < maxIndex; i++){
        if(i == maxIndex-1){
            question += numbers[i] + "?" ;
        }else{
            question += numbers[i] + " x " ;
        }
    }
    questionLabel.textContent = question ;
}

function chooseNumber(){
    numbers = [];
    for (let i = 0 ; i< 2 ; i++){
        number = Math.floor(Math.random() * (10 - 0 +1) + 0 );
        numbers.push(number);
    }
}