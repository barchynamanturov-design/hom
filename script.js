let mus = new Audio('es.mp3');
let btn_1 = document.getElementById('_1');
btn_1.addEventListener("click", function() {
    mus.play();
});

let btn_0 = document.getElementById('_.1'); 
btn_0.addEventListener("click", function() {
    mus.pause();
});

let mus_=new Audio('ne seg.mp3');
let btn_02=document.getElementById('_2');
btn_02.addEventListener("click",function(){
    mus_.play()
})

let btn_08 =document.getElementById('_.2');
btn_08.addEventListener("click",function(){
    mus_.pause()
})

let mus_09 =new Audio('Unu.mp3');
let btn_01=document.getElementById('_3');
btn_01.addEventListener("click",function(){
    mus_09.play()
})

let btn_011=document.getElementById('_.3');
btn_011.addEventListener("click",function(){
    mus_09.pause()
})