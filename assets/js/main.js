let title = document.querySelector('.title');
let ul = document.querySelector('ul');
let p = document.querySelector('p');
let bottom = document.querySelector('.bottom');
let reload = document.querySelector('.reload');




window.onload = function() {
    if(window.navigator.onLine) {
        onLine()
    }else {
        offLine()
    }
}

window.addEventListener("online" , function(){
    onLine();
});


window.addEventListener("offline" , function(){
    offLine();
});


reload.onclick = function() {
    window.location.reload();
}



function onLine() {
    title.innerHTML = 'OnLine Now';
    title.style.color = 'green';
    ul.classList.add('hide');
    p.classList.add('hide');
    bottom.classList.add('hide');
    reload.classList.add('hide');
}

function offLine() {
    title.innerHTML = 'OffLine Now';
    title.style.color = '#666';
    ul.classList.remove('hide');
    p.classList.add('hide');
    bottom.classList.add('hide');
    reload.classList.remove('hide');

}