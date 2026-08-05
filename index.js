/*======================================================
                WAIT FOR PAGE LOAD
======================================================*/

window.addEventListener("load", () => {

    document.body.classList.add("loaded");

});

/*======================================================
                SMOOTH SCROLL
======================================================*/

document.querySelectorAll('a[href^="#"]').forEach(anchor => {

    anchor.addEventListener("click", function(e){

        e.preventDefault();

        const target=document.querySelector(this.getAttribute("href"));

        if(target){

            target.scrollIntoView({

                behavior:"smooth"

            });

        }

    });

});

/*======================================================
                SCROLL REVEAL
======================================================*/

const revealElements=document.querySelectorAll("section");

function revealSection(){

    const trigger=window.innerHeight*0.85;

    revealElements.forEach(section=>{

        const top=section.getBoundingClientRect().top;

        if(top<trigger){

            section.classList.add("reveal");

            section.classList.add("active");

        }

    });

}

window.addEventListener("scroll",revealSection);

revealSection();

/*======================================================
                NAVBAR EFFECT
======================================================*/

const navbar=document.querySelector(".navbar");

window.addEventListener("scroll",()=>{

    if(window.scrollY>80){

        navbar.style.padding="14px 8%";

        navbar.style.background="rgba(255,255,255,.96)";

        navbar.style.boxShadow="0 10px 35px rgba(0,0,0,.08)";

    }

    else{

        navbar.style.padding="22px 8%";

        navbar.style.background="rgba(255,255,255,.85)";

        navbar.style.boxShadow="0 10px 30px rgba(0,0,0,.04)";

    }

});

/*======================================================
            ACTIVE NAVIGATION
======================================================*/

const sections=document.querySelectorAll("section");

const navLinks=document.querySelectorAll(".navbar ul li a");

window.addEventListener("scroll",()=>{

    let current="";

    sections.forEach(section=>{

        const top=section.offsetTop-150;

        const height=section.offsetHeight;

        if(window.scrollY>=top){

            current=section.getAttribute("id");

        }

    });

    navLinks.forEach(link=>{

        link.classList.remove("active");

        if(link.getAttribute("href")==="#"+current){

            link.classList.add("active");

        }

    });

});
const music = document.getElementById("bgMusic");

const musicBtn = document.getElementById("musicBtn");

let isPlaying = false;

musicBtn.addEventListener("click", () => {

    if(isPlaying){

        music.pause();

        musicBtn.innerHTML = "🔇";

        musicBtn.classList.remove("playing");

    }else{

        music.play();

        musicBtn.innerHTML = "🔊";

        musicBtn.classList.add("playing");

    }

    isPlaying = !isPlaying;

});
/*======================================================
            SCROLL TO TOP
======================================================*/

const scrollBtn=document.getElementById("scrollTop");

window.addEventListener("scroll",()=>{

    if(window.scrollY>500){

        scrollBtn.style.display="block";

    }

    else{

        scrollBtn.style.display="none";

    }

});

scrollBtn.addEventListener("click",()=>{

    window.scrollTo({

        top:0,

        behavior:"smooth"

    });

});