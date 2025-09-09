import gsap from "gsap";

{/*** 
    
    

// Create a timeline
  const tl = gsap.timeline();

  // Animate
tl.to(".box", { y: 200, duration: 1 })
   .to(".circle", { y: 100, duration: 1 });



You’re not limited to .to() — you can also use .from() and .fromTo()!



tl.from(".box", { opacity: 0, duration: 1 });
tl.fromTo(".circle", { scale: 0 }, { scale: 1, duration: 1 });


Everything still plays in sequence — no need to juggle delays or timing.





------AN Example showcasing fromTo
import "./styles.css";
import gsap from "gsap";

// Create the timeline
const tl = gsap.timeline();

// Add tweens
tl.fromTo(".box", { x: -300 }, { x: 300, duration: 5 });






-----------2nd Example 
// Create the timeline
const tl = gsap.timeline();

// Add tweens
tl.fromTo(".box", { x: -300 }, { x: 300, duration: 5 }); 

// let's do a fromTo() animation and give a long duration so that we can notice different options



---MANUALLY CONTROLLING THE ANIMATIONS----- 

import "./styles.css";
import gsap from "gsap";

// Create the timeline
const tl = gsap.timeline({ paused: true }); // Start in paused mode!

tl.fromTo(".box", { x: -300 }, { x: 300, duration: 5 });

// Button triggers
document.querySelector(".play-btn").addEventListener("click", () => tl.play());
document
  .querySelector(".pause-btn")
  .addEventListener("click", () => tl.pause());
document
  .querySelector(".reverse-btn")
  .addEventListener("click", () => tl.reverse());
document
  .querySelector(".restart-btn")
  .addEventListener("click", () => tl.restart());


    */}


    // Create the timeline
const tl = gsap.timeline({ paused: true }); // Start in paused mode!

tl.fromTo(".box", { x: -300 }, { x: 300, duration: 5 });

// Button triggers
// The Play button triggers the timeline to start playing
document.querySelector(".play-btn").addEventListener("click", () => tl.play());
// The Pause button stops the animation right where it is:
document.querySelector(".pause-btn").addEventListener("click", () => tl.pause());
// The Reverse button plays the timeline backwards from the current position:
document.querySelector(".reverse-btn").addEventListener("click", () => tl.reverse());
// And the Restart button takes the timeline back to the start and plays it from the beginning:
document.querySelector(".restart-btn").addEventListener("click", () => tl.restart());