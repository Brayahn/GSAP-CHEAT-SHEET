{/***
    gsap.fromTo(targets, fromVars, toVars);
    

    */}

import gsap from "gsap";


const bars = document.querySelectorAll('.bar');

bars.forEach((bar,index)=>{
    gsap.fromTo(
        //target
        bar, 
        //fromVars
        {scaleY: .4},
        //ToVars    
        {scaleY: 1.6,
        duration:.6,
        ease: 'sine.inOut',
        repeat: -1,
        yoyo:true,
        delay:index * .1        }
)
})