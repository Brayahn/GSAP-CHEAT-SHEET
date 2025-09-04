{/**
 Not every animation needs to be dramatic or punchy.

Sometimes, you want transitions that feel gentle. You want things to move like they’re gliding across a smooth surface, effortless, calm, elegant.

That’s exactly what sine easing is for.

ease: "sine.in"     // slow start, then speeds up (like a sine wave rising)  
ease: "sine.out"    // starts fast, then slows down softly  
ease: "sine.inOut"  // smooth ease in and out, very natural flow


Use sine easings when you want the animation to support the interface and not steal attention.

You can use it for modals, side panels or drawers, tabs, carousels, hover transitions, or any subtle looping effect.
*/}

import gsap from 'gsap';

const button = document.querySelector('.scroll-to-top');

let isFloating = false;

window.addEventListener('scroll',()=>{
    if (window.scrollY >500){
        button.classList.add('show');


        if (!isFloating) {
            gsap.to(button, {
                y:-10,
                duration:2,
                repeat: -1,
                yoyo:true,
                ease:'sine.in'
            })
            isFloating = true;
        }

    }else {
        button.classList.remove('show')
    }
}) 

button.addEventListener('mouseenter',()=>{
    gsap.to(button, {scale:1.4, duration:0.2})
})

button.addEventListener('mouseleave', ()=>{
    gsap.to(button, {scale:1, duration:0.2})
})


button.addEventListener('click', ()=>{
  window.scrollTo(0,0)
})
