const myCount = document.getElementById("myCount");
const Increase = document.getElementById("Increase");
const Reset = document.getElementById("Reset");
const Decrease = document.getElementById("Decrease");

let count = 0;

//increase
Increase.onclick = function(){
    count++;
    myCount.textContent = count;
}

//reset
Reset.onclick = function(){
    count = 0;
    myCount.textContent = count;
}

//decrease
Decrease.onclick = function(){
    count--;
    myCount.textContent = count;
}