//Random number genreator

// const min =50;
// const max=100;
// let randomNum2=Math.floor(Math.random()*(max-min))+min;//it give the random number between 50 to 100
// console.log(randomNum2);
// let randomNum=Math.floor(Math.random()*6)+1;//it give the random number between1 to 6
// console.log(randomNum);


const myButton=document.getElementById("myButton");
const myLabel=document.getElementById("myLabel");

const min=1;
const max=6;
let randomNum;
myButton.onclick=function(){
let randomNum=Math.floor(Math.random()*(max-min))+min;
myLabel.textContent=randomNum;
}