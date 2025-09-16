let textReavl = document.querySelectorAll(".text-reveal")
textReavl.forEach(function(elem){
let parent = document.createElement("span");
let child = document.createElement("span");
parent.classList.add("parent");
child.classList.add("child");
child.textContent = elem.textContent
parent.appendChild(child)
elem.innerHTML = ""
elem.appendChild(parent)
});


let now = new Date();
let currentTime = now.toLocaleTimeString();

const time = document.querySelector(".time")

time.innerHTML = `My local Time ${currentTime}`


const tl = gsap.timeline();

tl.from(".loader-text-bottom h2 span", {
    x: 100,
    duration: 0.5,
    ease: "power2.inOut" ,
    stagger: 0.2
});

function textReval (){
    tl.to("#loader .text-reveal .child", {
        y: "-100%",
        duration: 0.5
    }," rev");
}

textReval();

tl.to(".loader-text-bottom h2 span", {
    y: "-100%",
    duration: 0.5,
    ease: "power2.inOut" ,
    stagger: 0.2
}," rev");

tl.to("#loader", {
    y:"-100%",
    duration: 0.5
})



tl.to("#theme-loader-overlay", {
    height:"100vh",
    duration: 0.5,
    delay: -3
})

tl.to("#white-loader-overlay", {
    height:"100vh",
    duration: 0.5,
})

tl.to("#loader-main",{
    y:"-100%",
    duration: 0.5
})

tl.from(".top-grid h1 .child, .btm-grid h2 .child",{
    y:"100%",
    scaleY:0.5,
    duration: 0.5
})


document.querySelectorAll("#Visual path, #Visual polyline").forEach((path, i) => {
  let length = path.getTotalLength();

  gsap.set(path, { strokeDasharray: length, strokeDashoffset: length });

  tl.to(path, {
    strokeDashoffset: 0,
    duration: 1.5,
    delay:0.5,
    ease: "power2.inOut"
  }, i * 0.3); 
});


gsap.to(".images-continer", { 
      rotate: 0,                  // end (tilted right)
      duration: 2,
      ease: "power2.inOut",
      scrollTrigger: {
        trigger: ".text-with-img",
        // markers:true,
        start: "top 80%",
        end: "bottom bottom",
        scrub: 2
      }
    }
  );
  

  
gsap.registerPlugin(ScrollTrigger)

gsap.from('.projects .grid',{
  height: "150px",
  stagger:{
    amount: 0.5
  },
  scrollTrigger:{
    trigger: '.projects .grid',
    // markers: true,
    start: 'top 50%',
    end: 'top -150%',
    scrub: true
  }
})
