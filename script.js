


//menu
document.addEventListener("DOMContentLoaded" , ()=>{
    setMainPage();
});

let title = document.getElementById("title");
title.addEventListener("click" , function(){
    const quitPageConfirm = confirm("Quitter l'activité en cours ?");
    if(quitPageConfirm){
        var input = document.getElementById("responseInput");
        setMainPage();
        input.classList.remove("shake-error");
        void  input.offsetWidth ;
    }
    
});

//button
const multiplicationButton = document.getElementById("*button");
multiplicationButton.addEventListener("click" , ()=>{
    quizSelect = "x";
    let resultNegativeCheckbox = document.getElementById("NegativeResultCheckbox");
    resultNegativeCheckbox.checked = false ;
    let resultNegativeDiv = document.getElementById("negatifResultDiv");
    resultNegativeDiv.style.display = "none" ;

    let quizMinimumNumberInput =document.getElementById("quizMinimumNumber");
    if(quizMinimumNumberInput.value !== ""){
        quizMinimumNumberInput.value = "";
    }
    let quizMaximumNumberInput =document.getElementById("quizMaximumNumber");
    if(quizMaximumNumberInput.value !== ""){
        quizMaximumNumberInput.value = "";
    }


    const popupQuestionNumber = document.getElementById("questionQuizNumberPopup");
    popupQuestionNumber.showModal();
    const input = document.getElementById("questionQuizNumberInput");
    input.value = "10" ;
    quizSelect = "x" ; 
});


const soustractionButton = document.getElementById("-button");
soustractionButton.addEventListener("click" , ()=>{
    startQuiz("-");
    
});

const additionButton = document.getElementById("+button");
additionButton.addEventListener("click" , ()=>{
    startQuiz("+");
    
});

const divisionButton = document.getElementById("/button");
divisionButton.addEventListener("click" , ()=>{
    startQuiz("/");
    
});


function startQuiz(operate){
    quizSelect = operate ; 
    if(operate == "-"){
        let resultNegativeDiv = document.getElementById("negatifResultDiv");
        resultNegativeDiv.style.display = "flex" ;
        let resultNegativeCheckbox = document.getElementById("NegativeResultCheckbox");
        resultNegativeCheckbox.checked = false ;
    }else{
        let resultNegativeDiv = document.getElementById("negatifResultDiv");
        resultNegativeDiv.style.display = "none" ;
    }


    let quizMinimumNumberInput =document.getElementById("quizMinimumNumber");
    if(quizMinimumNumberInput.value !== ""){
        quizMinimumNumberInput.value = "";
    }
    let quizMaximumNumberInput =document.getElementById("quizMaximumNumber");
    if(quizMaximumNumberInput.value !== ""){
        quizMaximumNumberInput.value = "";
    }

    const input = document.getElementById("questionQuizNumberInput");
    input.value = "10" ;

    const popupQuestionNumber = document.getElementById("questionQuizNumberPopup");
    popupQuestionNumber.showModal();

}

//page

function setMainPage(){
    quizNumberQuestion= 0 ;
    numberQuestionNow = 0 ;
    quizSelect = null ;
    let quizDiv = document.getElementById("quizDiv");
    for(child of quizDiv.children ){
        if (child.tagName == "SECTION"){
            child.style.display = "none";
        }
    }
    const mainPage = document.getElementById("mainPage");
    mainPage.style.display = "flex" ;
}


function setQuizPage(){
    const mainPage = document.getElementById("mainPage");
    mainPage.style.display = "none" ;
    for(child of quizDiv.children ){
        if (child.tagName == "SECTION"){
            child.style.display = "none";
        }
    }
    const quizPage = document.getElementById("quizSection");
    quizPage.style.display = "flex";
}



function setQuizResultPage(){
    const mainPage = document.getElementById("mainPage");
    mainPage.style.display = "none" ;
    for(child of quizDiv.children ){
        if (child.tagName == "SECTION"){
            child.style.display = "none";
        }
    }
    const quizResultPage = document.getElementById("quizResult");
    quizResultPage.style.display = "flex" ;
}