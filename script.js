let hh = document.querySelector(".hour-hand");
let mh = document.querySelector(".minute-hand");
const sh = document.querySelector(".seconds-hand");
console.log(hh);

let audio = document.body.querySelector("audio");






function rotate() {
    const now = new Date();
    const sec = now.getSeconds();
    const min = now.getMinutes();
    const hour = now.getHours();
    const localtime = now.toLocaleTimeString();
    console.log(sec);
    console.log(min);
    console.log(hour);
    console.log(localtime);

    let sdeg = ((sec/60)*360)+90;

    let mdeg = ((min/60)*360);
    let hdeg =((hour/12)*360)+90;
    sh.style.transform = `rotate(${sdeg}deg)`;
    hh.style.transform = `rotate(${hdeg}deg)`;
    mh.style.transform = `rotate(${mdeg}deg)`;
    if(sdeg>0){
          audio.play();
    }
  
    
}
rotate();
setInterval(rotate, 1000);
