// const questionObj = 
//     {
//       category: 'Food & Drink',
//       id: 'qa-1',
//       correctAnswer: 'Three',
//       options: ['Two', 'Three ', 'Four', 'Five'],
//       question:
//         "How many pieces of bun are in a Mcdonald's Big Mac?",
//     };
//     const {correctAnswer, options , question} = questionObj;
//     let score = 0;
//     const questionEl = document.getElementById('question');
//     const optionEl= document.getElementById('options');
//     const scoreEl = document.getElementById('score');
//     // questionEl.textContent = questionObj.question;
//     questionEl.textContent = question;
//     //polpulating the option div with buttons
//     const shuffledOptions = shuffleOptions(options);
//     // options.forEach((opt) => 
//       shuffledOptions.forEach((opt) =>{
//       const btn =document.createElement('button');
//       btn.textContent = opt;
//       optionEl.appendChild(btn);
//       btn.addEventListener(('click'), ()=>{
//         if(opt= correctAnswer){
//           score++;
//         }
//         else{
//           score = score - 0.25;
//         }
//         scoreEl.textContent = `Score: ${score}`;
//         questionEl.textContent = `Quiz completed`;
//         optionEl.textContent = '';
//       });
//     });
    // Shuffle Option (fix shuffle)
    // function shuffleOptions(options){
    //   [options[3], options[0]] = [options[0], options[3]]; //swapped  index 3 and 0 to 0 and 3
    //   console.log(options);
    // }
    // shuffleOptions([1,2,3,4,5,6,7,8]);

    // NOW RANDOM SHUFFLE
    // function shuffleOptions(options){
    //  for(let i=options.length-1; i>=0; i--){
    //   const j = Math.floor(Math.random()*i+1);
    //   [options[i], options[j]] = [options[j], options[i]];
    //  } 
    //  console.log(options);
    // }
    // shuffleOptions([1,2,3,4,5,6,7,8,9]);
    // function shuffleOptions(options){
    //  for(let i=options.length-1; i>=0; i--){
    //   const j = Math.floor(Math.random()*i+1);
    //   [options[i], options[j]] = [options[j], options[i]];
    //  } 
    //  return options;
    // }
    
// the above program to run a single questions


const quesJSON = [
  {
    correctAnswer: 'Three',
    options: ['Two', 'Three' , 'Four', 'Five'],
    question: "How many pieces of bun in a Mcdonald's Big Mac?",
  },
  {
    correctAnswer: 'L. Frank Baum',
    options: [
      'Suzanne Collins',
      'James Fenimore Cooper',
      'L. Frank Baum',
      'Donna Leon',
    ],
    question: 
    "Which author wrote 'The Wonderful Wizard of Oz'?",
  },
  {
    correctAnswer:'Atlanta United',
    options: [
      'Atlanta United',
      'Atlanta Impact',
      'Atlanta Bulls',
      'Atlanta Stars',
    ],
    question:
    'when of these is a soccer team based in Atlanta?',
  },
  {
    correctAnswer:'A Nanny',
    options:[
      'A Sow',
      'A Lioness',
      'A Hen',
      'A Nanny',
    ],
     question: 'A female goat is known as what?',
  },
  {
    correctAnswer: 'P. L. Travers',
    options: [
      'J. R. R. Tolkien',
      'P. L. Travers',
      'Lewis Carroll',
      'Enid Blyton',
    ],
    question:
      "Which author wrote 'Mary Poppins'?",
  },
];

let score = 0;
let currentQuestion = 0;
const totalScore = quesJSON.length;

// Accessing all the element
const questionEl = document.getElementById('question');
const optionEl= document.getElementById('options');
const scoreEl = document.getElementById('score');
const nextEl = document.getElementById('next');
// const submitEl = document.getElementById('submit');
// const previousEl = document.getElementById('previous');
 showQuestion();

nextEl.addEventListener('click', () => {
  scoreEl.textContent=`Score: ${score}/ ${totalScore}`;
  nextQuestion();
} );

function showQuestion(){
//desstructure the obje0ct 
const {correctAnswer, options , question} = quesJSON[currentQuestion];
//setting question text context
questionEl.textContent = question;

const shuffledOptions = shuffleOptions(options);

//populating the option div with the button
shuffledOptions.forEach((opt) => {
  const btn = document.createElement('button');
  btn.textContent = opt;
  optionEl.appendChild(btn);
  //event handing on the button;
  btn.addEventListener('click', ()=>{
    if(opt === correctAnswer){
      score++;
    }
    else{
      score = score - 0.25;
    }
    // console.log(score);
    scoreEl.textContent = `Score: ${score} / ${totalScore}`;
    nextQuestion();
  });
});

}
function nextQuestion(){
  currentQuestion++;
  optionEl.textContent = '';
  if(currentQuestion > quesJSON.length){
    questionEl.textContent = 'Quiz Completed!';
    nextEl.remove();
  }
  else{
    showQuestion();
  }
}

function shuffleOptions(options){
  for (let i = options.length - 1; i>= 0; i--){
    const j= Math.floor(Math.random()*i+1);
    [options[i],options[j]]=[options[j], options[i]]; 
  }
  return options;
}





// function shuffle option
