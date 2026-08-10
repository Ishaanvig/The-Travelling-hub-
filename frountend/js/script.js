/* ==========================================
   THE TRAVELLING HUB
   JAVASCRIPT PART 1/5

   Loader
   Mobile Menu
   Navbar Effects
========================================== */



// ==========================
// PAGE LOADER
// ==========================


window.addEventListener("load", function(){


    const loader = document.querySelector(".loader");


    if(loader){

        setTimeout(()=>{

            loader.style.opacity="0";


            setTimeout(()=>{

                loader.style.display="none";

            },500);


        },800);

    }


});







// ==========================
// MOBILE MENU
// ==========================


const menuBtn = document.querySelector(".menu-btn");

const navLinks = document.querySelector(".nav-links");



if(menuBtn){


    menuBtn.addEventListener("click",()=>{


        navLinks.classList.toggle("active");


        menuBtn.classList.toggle("open");


    });


}







// CLOSE MOBILE MENU AFTER CLICK
// ==========================


const navItems = document.querySelectorAll(".nav-links a");



navItems.forEach(link=>{


    link.addEventListener("click",()=>{


        navLinks.classList.remove("active");


        menuBtn.classList.remove("open");


    });


});







// ==========================
// NAVBAR BACKGROUND CHANGE
// ==========================


const navbar = document.querySelector(".navbar");



window.addEventListener("scroll",()=>{


    if(window.scrollY > 100){


        navbar.style.background="rgba(17,24,39,0.95)";


        navbar.style.padding="15px 5%";


    }

    else{


        navbar.style.background="transparent";


        navbar.style.padding="25px 5%";


    }



});






// ==========================
// MOBILE MENU STYLE CONTROL
// ==========================


const style = document.createElement("style");


style.innerHTML = `


@media(max-width:768px){


.nav-links.active{


position:absolute;

top:80px;

left:0;

width:100%;

background:#111827;

display:flex;

flex-direction:column;

align-items:center;

padding:30px 0;

gap:25px;

}



.menu-btn.open span:nth-child(1){

transform:rotate(45deg) translate(5px,5px);

}



.menu-btn.open span:nth-child(2){

opacity:0;

}



.menu-btn.open span:nth-child(3){

transform:rotate(-45deg) translate(6px,-6px);

}



}



`;



document.head.appendChild(style);







/* ==================================
        END JS PART 1
================================== */
/* ==========================================
   JAVASCRIPT PART 2/5

   Counter Animation
   Smooth Scroll
   Active Navigation
========================================== */





// ==========================
// COUNTER ANIMATION
// ==========================


const counters = document.querySelectorAll(".counter-card h2");



let counterStarted = false;



function startCounter(){


    if(counterStarted) return;


    const counterSection = document.querySelector(".counter");


    if(!counterSection) return;



    const sectionTop = counterSection.offsetTop - window.innerHeight + 200;



    if(window.scrollY > sectionTop){



        counterStarted = true;



        counters.forEach(counter=>{


            let value = counter.innerText;


            // Skip 24/7 counter

            if(value.includes("/")) return;



            let target = parseInt(value);


            let count = 0;


            let speed = target / 100;



            function update(){


                if(count < target){


                    count += speed;


                    counter.innerText =
                    Math.ceil(count)+"+";


                    setTimeout(update,20);


                }


                else{


                    counter.innerText =
                    target+"+";


                }


            }



            update();



        });


    }


}




window.addEventListener("scroll",startCounter);










// ==========================
// SMOOTH SCROLL
// ==========================


document.querySelectorAll('a[href^="#"]').forEach(anchor=>{


    anchor.addEventListener("click",function(e){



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








// ==========================
// ACTIVE NAVIGATION LINK
// ==========================


const sections =
document.querySelectorAll("section");

const navLinks2 =
document.querySelectorAll(".nav-links a");



window.addEventListener("scroll",()=>{


    let current="";



    sections.forEach(section=>{


        const sectionTop =
        section.offsetTop - 150;



        if(scrollY >= sectionTop){


            current =
            section.getAttribute("id");


        }



    });





    navLinks2.forEach(link=>{


        link.classList.remove("active");



        if(link.getAttribute("href")
        === "#"+current){


            link.classList.add("active");


        }



    });



});







// Add Active Link CSS

const activeStyle =
document.createElement("style");

activeStyle.innerHTML=`


.nav-links a.active{


color:#00b4d8 !important;


}


`;

document.head.appendChild(activeStyle);






/* ==================================
        END JS PART 2
================================== */
/* ==========================================
   JAVASCRIPT PART 3/5

   Scroll Reveal Animation
   Section Entrance Effects
========================================== */





// ==========================
// ADD REVEAL CLASS
// ==========================


const revealElements = document.querySelectorAll(
    
    ".about-wrapper, \
    .counter-card, \
    .destination-card, \
    .package-card, \
    .why-card, \
    .testimonial-card, \
    .gallery-item, \
    .experience-wrapper, \
    .faq-item, \
    .contact-wrapper"

);





revealElements.forEach(element=>{


    element.classList.add("reveal");


});







// ==========================
// REVEAL ON SCROLL
// ==========================


function revealOnScroll(){



    const windowHeight =
    window.innerHeight;



    revealElements.forEach(element=>{


        const elementTop =
        element.getBoundingClientRect().top;



        const revealPoint =
        120;



        if(elementTop < windowHeight - revealPoint){


            element.classList.add("active");


        }



    });



}





window.addEventListener(
"scroll",
revealOnScroll
);



revealOnScroll();







// ==========================
// STAGGER ANIMATION
// ==========================


const grids = document.querySelectorAll(
    
".counter-grid, \
.destination-grid, \
.package-grid, \
.why-grid, \
.testimonial-grid, \
.gallery-grid"

);



grids.forEach(grid=>{


    const items =
    grid.children;



    Array.from(items).forEach(
    (item,index)=>{


        item.style.transitionDelay =
        `${index * 0.15}s`;



    });



});







/* ==================================
        END JS PART 3
================================== */
/* ==========================================
   JAVASCRIPT PART 4/5

   FAQ Accordion
   Contact Form Validation
   Newsletter Form
========================================== */





// ==========================
// FAQ ACCORDION
// ==========================


const faqItems = document.querySelectorAll(".faq-item");



faqItems.forEach(item=>{


    const question =
    item.querySelector(".faq-question");



    question.addEventListener("click",()=>{


        // close other FAQ items

        faqItems.forEach(other=>{


            if(other !== item){


                other.classList.remove("active");


            }


        });




        // toggle current item

        item.classList.toggle("active");



    });



});







// ==========================
// CONTACT FORM VALIDATION
// ==========================


const travelForm =
document.querySelector(".travel-form");



if(travelForm){



travelForm.addEventListener(
"submit",
function(e){



    e.preventDefault();



    const name =
    document.getElementById("name").value.trim();



    const email =
    document.getElementById("email").value.trim();



    const phone =
    document.getElementById("phone").value.trim();



    const destination =
    document.getElementById("destination").value.trim();



    const message =
    document.querySelector(".form-message");




    if(
        name === "" ||
        email === "" ||
        phone === "" ||
        destination === ""
    ){


        message.innerHTML =
        "Please fill all required fields.";


        message.style.color="red";


        return;


    }






    if(!email.includes("@")){


        message.innerHTML =
        "Please enter a valid email address.";


        message.style.color="red";


        return;


    }







    message.innerHTML =
    "Thank you! Our travel expert will contact you soon.";


    message.style.color="green";



    travelForm.reset();



});



}









// ==========================
// NEWSLETTER FORM
// ==========================


const newsletterForm =
document.querySelector(".newsletter-form");



if(newsletterForm){



newsletterForm.addEventListener(
"submit",
function(e){


    e.preventDefault();



    const email =
    newsletterForm.querySelector("input").value;



    if(email===""){


        alert(
        "Please enter your email address"
        );


        return;


    }





    alert(
    "Thank you for subscribing to travel updates!"
    );



    newsletterForm.reset();



});



}






/* ==================================
        END JS PART 4
================================== */
/* ==========================================
   JAVASCRIPT PART 5/5

   Back To Top Button
   Custom Cursor
   Final Effects
========================================== */





// ==========================
// BACK TO TOP BUTTON
// ==========================


const backToTop =
document.getElementById("backToTop");



if(backToTop){



window.addEventListener("scroll",()=>{


    if(window.scrollY > 500){


        backToTop.style.display="flex";


        backToTop.style.alignItems="center";

        backToTop.style.justifyContent="center";


    }

    else{


        backToTop.style.display="none";


    }


});






backToTop.addEventListener("click",()=>{


    window.scrollTo({

        top:0,

        behavior:"smooth"

    });



});



}









// ==========================
// CUSTOM CURSOR
// ==========================


const cursor =
document.querySelector(".cursor");



if(cursor){



document.addEventListener(
"mousemove",
(e)=>{


    cursor.style.left =
    e.clientX + "px";


    cursor.style.top =
    e.clientY + "px";



});






// cursor hover effect


const hoverElements =
document.querySelectorAll(
"a,button,.destination-card,.package-card"
);



hoverElements.forEach(element=>{


    element.addEventListener(
    "mouseenter",
    ()=>{


        cursor.style.transform =
        "translate(-50%,-50%) scale(2)";


        cursor.style.opacity="0.4";


    });



    element.addEventListener(
    "mouseleave",
    ()=>{


        cursor.style.transform =
        "translate(-50%,-50%) scale(1)";


        cursor.style.opacity="0.7";


    });



});



}









// ==========================
// IMAGE LAZY EFFECT
// ==========================


const images =
document.querySelectorAll("img");



images.forEach(img=>{


    img.addEventListener(
    "load",
    ()=>{


        img.classList.add("loaded");


    });


});








// ==========================
// PREVENT EMPTY HASH ERROR
// ==========================


document.querySelectorAll(
'a[href="#"]'
).forEach(link=>{


    link.addEventListener(
    "click",
    e=>{


        e.preventDefault();


    });


});








/* ==================================
        COMPLETE JAVASCRIPT FINISHED
================================== */