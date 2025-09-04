import gsap from "gsap";

gsap.to('.box',{
    opacity:1,
    rotation:360,
    background:'pink',
    borderRadius: '50%',
    scale: 1.25,
    duration: 3,
    ease: 'bounce',
   repeat: -1,
   yoyo: true,
   repeatDelay: 2
   //stagger
   //paused
})