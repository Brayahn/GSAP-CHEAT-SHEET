import gsap from "gsap";

const showToast = ()=>{

    gsap.to('.toast two',{
        opacity: 1,
       y: -210,
    })
}


showToast();