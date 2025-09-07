import gsap from "gsap";

{/**
    Back easing adds a bit of rebound to the motion. It feels like the animated element overreaches its target, then gently corrects itself.

    This means that instead of going from Point A to Point B in a straight line or simple curve, it goes a little too far (forward or backward) and then comes back and settles into place.

ease: "back.in"      // pulls backward first, then moves forward  
ease: "back.out"     // moves past the destination, then comes back  
ease: "back.inOut"   // combines both: pulls back, overshoots, settles


ease: "back.out(2.5)" // higher number = more dramatic bounce

*/
}

const tabs = document.querySelectorAll('.tab');
const indicator = document.querySelector('.indicator');
const tabRow = document.querySelector('.tab-row');

const updateIndicator = (target)=>{
    const tabBounds = target.getBoundingClientRect();
    const rowBounds= tabRow.getBoundingClientRect();

    const width = tabBounds.width;
    const offset = tabBounds.left - rowBounds.left;

    gsap.to(indicator, {
        x:offset,
        width: width,
        duration:0.4,
        ease: 'back.out(4)'
    })
}



tabs.forEach((tab)=>{
    tab.addEventListener('click', ()=>{
        tabs.forEach((t)=> t.classList.remove('active'));
        tab.classList.add('active');
        updateIndicator(tab);
    })
})

updateIndicator(document.querySelector('.tab.active'));