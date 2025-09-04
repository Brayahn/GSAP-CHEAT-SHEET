import gsap from "gsap";

gsap.to('.card', {
    opacity:1,
    scale:1,
    duration: 2,
    onComplete: ()=>{
        gsap.to ('.card', { y: -20,
            boxShadow: "0 20px 50px rgba(255, 255, 255, 0.4)",
        repeat: -1,
        yoyo: true,
        duration:0.5})
       
    }
})