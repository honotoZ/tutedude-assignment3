const header=document.getElementById('headers')

let color=false;

const btnclick=()=>{
    const name=document.getElementById('inputs').value
    header.innerText=` ${name}`
}
const redbtn=()=>{
    const red=document.getElementById('reds')
    if(color){
        red.style.color="black";
        red.style.backgroundColor="white";
        color=false;
    }
    else{
        red.style.color="white";
        red.style.backgroundColor="red";
        color=true;
    }
}
const bluebtn=()=>{
    const blue=document.getElementById('blues')
    if(color){
        blue.style.backgroundColor="white"
        blue.style.color="black"
        color=false
    }
    else{
        blue.style.backgroundColor="blue"
        blue.style.color="white"
        color=true
    }
}
const greenbtn=()=>{
    const green=document.getElementById('greens')
    if(color){
        green.style.backgroundColor="white"
        green.style.color="black"
        color=false
    }
    else{
        green.style.backgroundColor="green"
        green.style.color="white"
        color=true
    }
}
const yellowbtn=()=>{
    const yellow=document.getElementById('yellows')
    if(color){
        yellow.style.backgroundColor="white"
        yellow.style.color="black"
        color=false
    }
    else{
        yellow.style.backgroundColor="yellow"
        yellow.style.color="white"
        color=true
    }
}