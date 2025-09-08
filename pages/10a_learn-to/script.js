import gsap from "gsap";

const showToastLoop= ()=>{
gsap.to('.toast', {
    y: -120,
    opacity:1,
    scale:1,
    ease: 'back.inOut',
    duration:.8,
    
    // a call back can be added here - more on docs 
    onComplete: ()=>{
        gsap.to('.toast', {
            delay:2.5,
            y:0,
            opacity: 0,
            scale:.4,
            duration:.7,
            ease: 'back.out',

            //another callback can be added on this 
            onComplete: ()=>{
                //a loop every 2.5 seconds
                setTimeout(showToastLoop, 2500)
            }
        })
    }
})
}

showToastLoop();


{/**
    In GSAP, one of the most fundamental and powerful methods you'll use is .to(). Think of it as telling your element: “Hey, go from where you are right now… to this new state.” With .to(), you're defining what the end result should look like.

And GSAP takes care of animating from the element’s current position or style to the new values you provide. For example, if you want a box to move to the right and fade out, you’d use .to() to animate its x position and reduce its opacity.







    
    
    */}