const questions = [
{
question:"Which language is used to create web page structure?",
options:["HTML","Python","Java","C++"],
answer:"HTML"
},
{
question:"Which language is used for styling websites?",
options:["CSS","Java","DSA","Python"],
answer:"CSS"
},
{
question:"Which language makes websites interactive?",
options:["HTML","CSS","JavaScript","Java"],
answer:"JavaScript"
},
{
question:"Which language is popular for AI and Data Science?",
options:["Python","HTML","CSS","DSA"],
answer:"Python"
},
{
question:"What does DSA stand for?",
options:[
"Data Structures and Algorithms",
"Digital Software Application",
"Dynamic Storage Access",
"Data System Analysis"
],
answer:"Data Structures and Algorithms"
}
];

let currentQuestion = 0;
let score = 0;

const questionElement = document.getElementById("question");
const buttons = document.querySelectorAll(".option-btn");
const scoreElement = document.getElementById("score");
const resultElement = document.getElementById("result");

function loadQuestion(){

    let q = questions[currentQuestion];

    questionElement.textContent = q.question;

    buttons.forEach((btn,index)=>{
        btn.textContent = q.options[index];
    });

    resultElement.textContent = "";
}

function checkAnswer(button){

    let selected = button.textContent;

    if(selected === questions[currentQuestion].answer){
        score += 10;
        resultElement.textContent = "✅ Correct Answer!";
        resultElement.style.color = "green";
    }
    else{
        resultElement.textContent = "❌ Wrong Answer!";
        resultElement.style.color = "red";
    }

    scoreElement.textContent = score;

    currentQuestion++;

    if(currentQuestion < questions.length){
        setTimeout(loadQuestion,1000);
    }
    else{
        setTimeout(()=>{
            questionElement.innerHTML =
            "🎉 Congratulations! Game Completed!";
            document.querySelector(".options").style.display = "none";
            resultElement.innerHTML =
            "🏆 Final Score: " + score;
        },1000);
    }
}

loadQuestion();