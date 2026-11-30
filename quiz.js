//quiz
let quizOperate = null ;
let quizNumberQuestion = 0 ;
let numberQuestionNow = 0 ;
let negativeResult = false ;


let quizSelect = null ;

let quizMinimumNumber = 0 ;
let quizMaximumNumber = 0 ;

let quizFactorNumber = 2 ;

let quizHistoryQuestion = [];
let quizErrorNumber = 0 ;

const popupQuestionNumberButtonCheck = document.getElementById("questionQuizNumberCheckButton");

popupQuestionNumberButtonCheck.addEventListener("click" , ()=>{

    const popupQuestionNumberInput = document.getElementById("questionQuizNumberInput");
    quizNumberQuestion = Number(popupQuestionNumberInput.value);
    numberQuestionNow = 0 ;

    quizMaximumNumber = 10 ;
    quizMinimumNumber = 0 ;

    quizFactorNumber = 2 ;

    quizHistoryQuestion = [];
    quizErrorNumber = 0 ;

    let quizMaximumNumberInput =document.getElementById("quizMaximumNumber");
    if(quizMaximumNumberInput.value !== ""){
        quizMaximumNumber = Number(quizMaximumNumberInput.value) ;
    }

    let quizMinimumNumberInput =document.getElementById("quizMinimumNumber");
    if(quizMinimumNumberInput.value !== ""){
        if(quizMaximumNumber > Number(quizMaximumNumberInput.value)){
            quizMinimumNumber = Number(quizMinimumNumberInput.value) ;
        }else{
            quizMinimumNumber = quizMaximumNumber -1 ;
        }
    }

    let quizNumberFactorInput =document.getElementById("quizNumberFactorInput");
    if(quizNumberFactorInput.value !== ""){
        var value = Number(quizNumberFactorInput.value);
        if(value > 1 ){
            quizFactorNumber = value ;
        }
    }
    

    let resultNegativeCheckbox = document.getElementById("NegativeResultCheckbox");
    negativeResult = resultNegativeCheckbox.checked ;

    takeAQuestion(quizSelect);
    setQuizPage(quizSelect);

    const popupQuestionNumber = document.getElementById("questionQuizNumberPopup");
    popupQuestionNumber.close();

    let progressBar = document.getElementById("questionNumberProgress");
    progressBar.max = quizNumberQuestion ;
    progressBar.value = 0 ;

    let input = document.getElementById("responseInput");
    input.value = null ;
    input.focus()

});

const closeButtonSettingQuizPopup = document.getElementById("closeButtonSettingQuizPopup");
closeButtonSettingQuizPopup.addEventListener("click" , ()=>{
    const popupQuestionNumber = document.getElementById("questionQuizNumberPopup");
    popupQuestionNumber.close();
});

//quiz
let numbers = [];

let question = "";

let checkButton = document.getElementById("checkButton");

checkButton.addEventListener("click" , ()=>{
    validQuizResponse();
});

let input = document.getElementById("responseInput");
input.addEventListener("keydown" , (event)=>{
    if(event.key == "Enter"){
        validQuizResponse();
    }
});


function validQuizResponse(){
    let input = document.getElementById("responseInput");
    if(input.value !== ""){
        if(checkResponse(quizSelect) == true){
            numberQuestionNow ++ ;
            if(quizNumberQuestion <= numberQuestionNow){
                
                input.classList.remove("shake-error");
                void  input.offsetWidth ;
                finishQuiz();
                return ;
            }
            takeAQuestion(quizSelect);


            let progressBar = document.getElementById("questionNumberProgress");
            progressBar.value = numberQuestionNow ;
        }else{
            console.log("false response");
            input.value = null ;
            input.focus();
            input.classList.remove("shake-error");
            void  input.offsetWidth ;
            input.classList.add("shake-error");
            quizErrorNumber ++ ;
        }
    }
}

function checkResponse(operate){
    let result = 0 ;
    let input = document.getElementById("responseInput");
    let response = Number(input.value) ;
    for(let i = 0 ; i < numbers.length ; i++){
        if(i == 0){
            result = numbers[i];
        }else{
            if(operate == "x"){
                result = result * numbers[i];
            }else if(operate =="-"){
                result = result - numbers[i];
            }else if(operate =="+"){
                result = result + numbers[i];
            }else if(operate =="/"){
                result = result / numbers[i];
            }
        }
    }
    if(result == response){
        return true ;
    }else{

        return false ;
    }
}

function takeAQuestion(operate){
    
    let input = document.getElementById("responseInput");
    input.value = null ;
    input.focus()
    let questionLabel = document.getElementById("questionLabel");

    
    question = "";
    
    if(operate == "x"){
        chooseNumber( quizFactorNumber , quizMinimumNumber  , quizMaximumNumber , null , null);
    }else if(operate == "-"){
        if(negativeResult == false){
            chooseNumber( quizFactorNumber , quizMinimumNumber  , quizMaximumNumber , "-" , true);
        }else{
            chooseNumber( quizFactorNumber , quizMinimumNumber  , quizMaximumNumber , null , null);
        }
    }else if(operate == "+"){
        chooseNumber(quizFactorNumber , quizMinimumNumber , quizMaximumNumber , null , null);
    }else{
        chooseNumber(quizFactorNumber , quizMinimumNumber , quizMaximumNumber , null , null);
    }
    let maxIndex = numbers.length ; 
    for(let i = 0 ; i < maxIndex; i++){
        if(i == maxIndex-1){
            question += numbers[i] + "?" ;
        }else{
            question += numbers[i];
            if(operate !== "/"){
                question += " " + operate + " " ;
            }else{
                question += " " + "÷" + " " ;
            }
        }
    }
    questionLabel.textContent = question ;
    quizHistoryQuestion.push(question);
}

function chooseNumber(loopNumber , min , max , operate , positive){
    numbers = [];
    if(operate == null || positive == null){
        for (let i = 0 ; i< loopNumber ; i++){
            var number = Math.floor(Math.random() * (max - min +1) + min );
            numbers.push(number);
        }
    }else{
        if(operate ==="-" && positive === true){
            let positiveResult = false ;
            let testeNumbers =  [];
            while(positiveResult != true){
                testeNumbers = [];
                let result = 0 ;
                for (let i = 0 ; i< loopNumber ; i++){
                    let number = Math.floor(Math.random() * (max - min +1) + min );
                    testeNumbers.push(number);
                }

                for(let i = 0 ; i < testeNumbers.length ; i++){
                    if(i == 0){
                        result = testeNumbers[i];
                    }else{
                        result = result - testeNumbers[i];
                    }
                }
                if(result >= 0){
                    numbers = testeNumbers ;
                    positiveResult = true ;
                }

            }
        }
    }

}


//finish


function finishQuiz(){
    var historyListResultBalise = document.getElementById("quizResultQuestionHistoryList");
    for(child of historyListResultBalise.children){
        if(child.tagName =="SPAN"){
            child.remove();
        }
    }
    for(let i = 0 ; i < quizHistoryQuestion.length ; i++){
        var newElement = document.createElement("span");
        newElement.textContent = quizHistoryQuestion[i];
        newElement.classList.add("quizHistorySpanResult");
        historyListResultBalise.appendChild(newElement);
    }
    var quizResultQuestionNumberSpan= document.getElementById("quizResultQuestionNumberSpan");
    quizResultQuestionNumberSpan.textContent = quizHistoryQuestion.length ;

    var quizResultErrorNumberSpan= document.getElementById("quizResultErrorNumberSpan");
    quizResultErrorNumberSpan.textContent = quizErrorNumber ;
    
    setQuizResultPage();

}

let quizFinishHome = document.getElementById("quizFinishHome");
quizFinishHome.addEventListener("click" , ()=>{
    setMainPage();
});


let quizReplayButton = document.getElementById("quizReplayButton");
quizReplayButton.addEventListener("click" , ()=>{
    numberQuestionNow = 0 ;
    quizHistoryQuestion = [] ;
    takeAQuestion(quizSelect);

    let progressBar = document.getElementById("questionNumberProgress");
    progressBar.max = quizNumberQuestion ;
    progressBar.value = 0 ;

    let input = document.getElementById("responseInput");
    input.value = null ;
    
    setQuizPage();
    input.focus()
    
});