{/**
    power1 (gentle)
    power2 (medium)
    power3 (strong)
    power4 (aggressive)    



🧀 Tip
    If something needs quick feedback → Use power1 or power2
    If it’s a main UI element entering → Use power3 or power4
    For balanced, natural flows → Use power2.inOut


ease: "power2.in"    // starts slow, ends fast  
ease: "power2.out"   // starts fast, ends slow  
ease: "power2.inOut" // slow → fast → slow


    */}
gsap.to(".btn", {
  y: -20,
  duration: 0.4,
  ease: "power4.out"
})

gsap.from(".toast", {
  x: -300,
  duration: 1.2,
  ease: "power2.out"
});

gsap.from(".card", {
  scale: 0.5,
  opacity: 0,
  duration: 1,
  ease: "power3.inOut"
});

