import gsap from "gsap";

const repeat = document.querySelector('.repeat');


const animation = gsap.from ('.card', {
    y:60,
    opacity: 0,
    scale: 0.95,
    duration: .6,
    delay: .2,
    ease: 'power4.out',
    stagger: .2
})

repeat.addEventListener('click', ()=>{
    animation.restart()
})



{/***
    
    ✨ That’s where stagger comes in!

When you're animating many elements, you don’t want to manually sequence them one by one.

Stagger is GSAP’s way of automatically spacing animations,
making a group of elements animate one after another beautifully — with just a single line of code.

Simple to write
Automatically spaces animation timing
Works on any number of elements
    
    
    */}