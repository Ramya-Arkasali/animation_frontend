// locomotive js - smooth scrolling

const scroll = new LocomotiveScroll({
    el:document.querySelector('#main'), smooth:true
});//el-main parent div(main)

//gsap to animate
gsap.from(".nlink",{
    stagger: .2,
    y:10,
    duration:1,
    ease:"power2.out",
    opacity:0
});

 
// shery js
Shery.textAnimate("#headings h1" /* Element to target.*/, {
  //Parameters are optional.
  style: 2,
  y:10,
  delay:0.3,
  duration: 2,
  ease: "cubic-bezier(0.23, 1, 0.320, 1)",
  multiplier: 0.1,
});

gsap.from("#imgntext img",{
   style:2,
   debug:true,
});















