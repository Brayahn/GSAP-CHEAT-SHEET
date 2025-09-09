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


💡 Think of .to() like giving your element a destination address. You’re saying, "Go there, and here’s how long you have to get there."


----------https://gsap.com/cheatsheet/-------------
gsap.to(".selector", {
  x: 100, // Move horizontally
  backgroundColor: "red", // Change color (camelCase!)
  duration: 1, // How long the animation takes (seconds)
  delay: 0.5, // Start after 0.5 seconds
  ease: "power2.inOut", // Control the speed curve
  stagger: 0.1, // Animate multiple elements with a delay between them
  paused: true, // Start paused (you can play later!)
  overwrite: "auto", // Manage conflicting animations
  repeat: 2, // Repeat the animation 2 times (-1 = infinite)
  repeatDelay: 1, // Wait 1 second between repeats
  repeatRefresh: true, // Refresh values on each repeat
  yoyo: true, // Reverse the animation (A-B-B-A)
  yoyoEase: true, // Different ease when reversing
  immediateRender: false, // Control when the animation starts calculating
  onComplete: () => {
    console.log("finished!");
  },
  // Other callbacks: onStart, onUpdate, onRepeat, onReverseComplete
});




    
    
    */}