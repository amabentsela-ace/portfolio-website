function toggleMenu() {
    const menu = document.querySelector(".menu-links");
    const icon = document.querySelector(".hamburger-icon");
    menu.classList.toggle("open");
    icon.classList.toggle("open");
}

document.addEventListener('DOMContentLoaded',function(){
            let btns = document.querySelectorAll('.btn-color-2');
            btns.forEach(function(btn){
                let spans = []
                for(let i=0;i<120;i++){
                    let span = document.createElement('span');
                    span.style.left = `${i * 2}px`;
                    spans.push(span);
                    btn.appendChild(span);
                    let randomDealy = (Math.random() * 1) + 0;
                    span.style.transitionDelay = randomDealy + 's';
                }
            })
        })

const typed = new Typed(".loop-type",{
    strings:["Anele Khaya Mabentsela", "a Software Developer"],
    typeSpeed: 60,
    backSpeed: 60,
    loop: true,
})