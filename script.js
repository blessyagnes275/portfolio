/*==================================================
    Blessy Portfolio JavaScript
    Part 1
==================================================*/


//========================
// PAGE LOADER
//========================

window.addEventListener("load", () => {

    const loader = document.getElementById("loader");

    setTimeout(() => {

        loader.style.opacity = "0";

        setTimeout(() => {

            loader.style.display = "none";

        }, 500);


    }, 1500);


});



//========================
// MOBILE MENU
//========================


const menuBtn = document.querySelector(".menu-btn");

const navLinks = document.querySelector(".nav-links");


menuBtn.addEventListener("click",()=>{


    navLinks.classList.toggle("active");


});



document.querySelectorAll(".nav-links a").forEach(link=>{


    link.addEventListener("click",()=>{

        navLinks.classList.remove("active");

    });


});



//========================
// CUSTOM CURSOR
//========================


const cursor = document.querySelector(".cursor");

const cursor2 = document.querySelector(".cursor2");


document.addEventListener("mousemove",(e)=>{


    cursor.style.left =
    e.clientX + "px";


    cursor.style.top =
    e.clientY + "px";



    cursor2.style.left =
    e.clientX - 12 + "px";


    cursor2.style.top =
    e.clientY - 12 + "px";



});



document.querySelectorAll("a,button").forEach(item=>{


    item.addEventListener("mouseenter",()=>{


        cursor.style.transform="scale(2)";


        cursor2.style.transform="scale(1.5)";


    });



    item.addEventListener("mouseleave",()=>{


        cursor.style.transform="scale(1)";


        cursor2.style.transform="scale(1)";


    });


});



//========================
// TYPING EFFECT
//========================


const textArray=[

    "Full Stack Developer",

    "Frontend Developer",

    "Backend Developer",

    "Problem Solver"

];


let textIndex=0;

let charIndex=0;

let deleting=false;


const typingElement =
document.querySelector(".typing");



function typing(){


    let currentText =
    textArray[textIndex];


    if(!deleting){


        typingElement.textContent =
        currentText.substring(0,charIndex++);



        if(charIndex >
        currentText.length){


            deleting=true;


            setTimeout(typing,1200);


            return;


        }


    }


    else{


        typingElement.textContent =
        currentText.substring(0,charIndex--);



        if(charIndex===0){


            deleting=false;


            textIndex++;


            if(textIndex >= textArray.length){

                textIndex=0;

            }


        }


    }



    setTimeout(
        typing,
        deleting ? 50 : 100
    );


}


typing();



//========================
// THREE.JS 3D PARTICLE BACKGROUND
//========================


const canvas =
document.querySelector("#bg");



const scene =
new THREE.Scene();



const camera =
new THREE.PerspectiveCamera(

    75,

    window.innerWidth /
    window.innerHeight,

    0.1,

    1000

);



const renderer =
new THREE.WebGLRenderer({

    canvas:canvas,

    alpha:true,

    antialias:true

});



renderer.setSize(

    window.innerWidth,

    window.innerHeight

);



renderer.setPixelRatio(
window.devicePixelRatio
);



// PARTICLES


const particlesGeometry =
new THREE.BufferGeometry();


const particlesCount = 3000;


const positions =
new Float32Array(
particlesCount * 3
);



for(
let i=0;
i<particlesCount*3;
i++
){


    positions[i]=
    (Math.random()-0.5)*20;


}



particlesGeometry.setAttribute(

    "position",

    new THREE.BufferAttribute(
        positions,
        3
    )

);



const particlesMaterial =
new THREE.PointsMaterial({

    size:0.025,

    color:"#00f5ff",

    transparent:true,

    opacity:0.8

});



const particles =
new THREE.Points(

    particlesGeometry,

    particlesMaterial

);



scene.add(particles);



camera.position.z=5;



// ANIMATION


function animate(){


    requestAnimationFrame(animate);



    particles.rotation.y +=0.0008;


    particles.rotation.x +=0.0003;



    renderer.render(

        scene,

        camera

    );


}



animate();



//========================
// WINDOW RESIZE
//========================


window.addEventListener(
"resize",
()=>{


camera.aspect =
window.innerWidth /
window.innerHeight;


camera.updateProjectionMatrix();


renderer.setSize(

window.innerWidth,

window.innerHeight

);


});

/*==================================================
    JavaScript Part 2
    Animations - Scroll - Effects
==================================================*/


//========================
// SCROLL TO TOP BUTTON
//========================


const scrollBtn =
document.getElementById("scrollTop");



window.addEventListener("scroll",()=>{


    if(window.scrollY > 500){


        scrollBtn.style.display="flex";


        scrollBtn.style.alignItems="center";

        scrollBtn.style.justifyContent="center";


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




//========================
// NAVBAR BACKGROUND ON SCROLL
//========================


const navbar =
document.querySelector(".navbar");



window.addEventListener("scroll",()=>{


    if(window.scrollY > 50){


        navbar.style.background =
        "rgba(5,8,22,0.85)";


    }

    else{


        navbar.style.background =
        "rgba(255,255,255,0.08)";


    }


});




//========================
// SCROLL REVEAL ANIMATION
//========================


const revealElements =
document.querySelectorAll(

"section, .service-card, .project-card, .cert-card, .stat-card"

);



const revealObserver =
new IntersectionObserver(

(entries)=>{


entries.forEach(entry=>{


    if(entry.isIntersecting){


        entry.target.style.opacity="1";


        entry.target.style.transform=
        "translateY(0)";


        revealObserver.unobserve(
            entry.target
        );


    }


});


},

{

threshold:0.15

}

);



revealElements.forEach(el=>{


    el.style.opacity="0";


    el.style.transform=
    "translateY(50px)";


    el.style.transition=
    "all .8s ease";


    revealObserver.observe(el);


});




//========================
// SKILL BAR ANIMATION
//========================


const skillSection =
document.querySelector(".skills");



const progressBars =
document.querySelectorAll(".progress-bar");



const skillObserver =
new IntersectionObserver(

(entries)=>{


entries.forEach(entry=>{


if(entry.isIntersecting){


    progressBars.forEach(bar=>{


        const width =
        bar.style.width;


        bar.style.width="0";


        setTimeout(()=>{


            bar.style.width =
            getComputedStyle(bar)
            .getPropertyValue("width");


        },200);


    });


}


});


},

{

threshold:.3

}

);



if(skillSection){

skillObserver.observe(skillSection);

}




//========================
// CARD 3D TILT EFFECT
//========================


const cards =
document.querySelectorAll(

".project-card, .service-card, .cert-card, .about-box"

);



cards.forEach(card=>{


card.addEventListener(
"mousemove",
(e)=>{


const rect =
card.getBoundingClientRect();



const x =
e.clientX - rect.left;


const y =
e.clientY - rect.top;



const centerX =
rect.width/2;


const centerY =
rect.height/2;



const rotateX =
(y-centerY)/15;


const rotateY =
(centerX-x)/15;



card.style.transform =
`
perspective(800px)
rotateX(${rotateX}deg)
rotateY(${rotateY}deg)
scale(1.03)
`;



});



card.addEventListener(
"mouseleave",
()=>{


card.style.transform=
"perspective(800px) rotateX(0) rotateY(0) scale(1)";


});


});




//========================
// MOUSE PARALLAX HERO
//========================


const heroImage =
document.querySelector(".glass-card");



document.addEventListener(
"mousemove",
(e)=>{


if(!heroImage)
return;



const x =
(e.clientX /
window.innerWidth - .5)
*20;



const y =
(e.clientY /
window.innerHeight - .5)
*20;



heroImage.style.transform =
`
translate(${x}px,${y}px)
`;



});




//========================
// BUTTON RIPPLE EFFECT
//========================


document.querySelectorAll(".btn")
.forEach(button=>{


button.addEventListener(
"click",
function(e){


const ripple =
document.createElement("span");


ripple.className="ripple";


this.appendChild(ripple);



setTimeout(()=>{


ripple.remove();


},600);



});


});




//========================
// CONTACT FORM DEMO
//========================


const contactForm =
document.querySelector(".contact-form");



if(contactForm){


contactForm.addEventListener(
"submit",
(e)=>{


e.preventDefault();


alert(
"Thank you Blessy will contact you soon!"
);



contactForm.reset();


});


}




//========================
// SMOOTH ANCHOR SCROLL
//========================


document
.querySelectorAll(
'a[href^="#"]'
)
.forEach(anchor=>{


anchor.addEventListener(
"click",
function(e){


const target =
document.querySelector(
this.getAttribute("href")
);



if(target){


e.preventDefault();



target.scrollIntoView({

behavior:"smooth"

});


}


});


});




//========================
// PERFORMANCE OPTIMIZATION
//========================


// Pause animations when tab is hidden

document.addEventListener(
"visibilitychange",
()=>{


if(document.hidden){


    document
    .querySelector("#bg")
    .style.opacity="0";


}

else{


    document
    .querySelector("#bg")
    .style.opacity="1";


}


});



console.log(
"Blessy Portfolio Loaded Successfully 🚀"
);
