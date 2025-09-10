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



-----N/B
.play()	Starts or resumes the animation from the current point.
.pause()	Stops the animation where it is.
.reverse()	Plays it backwards from the current point.
.restart()	Starts the animation from the very beginning.








------ABSOLUTE TIMINGS -------------
const tl = gsap.timeline();

tl.to(".box", { x: 300, duration: 1 }, 0); // starts at 0s
tl.to(".circle", { y: 300, duration: 1 }, 2); // starts at 2s

//The third parameter (like 0 or 2 above) is the absolute time (in seconds).





------RELATIVE TIMINGS -------------
import "./styles.css";
import gsap from "gsap";

const tl = gsap.timeline();

tl.to(".box", { x: 300, duration: 1 }).to(
  ".circle",
  { y: 300, duration: 1 },
  "+=3"
); // starts 3s after .box finishes


    */}

