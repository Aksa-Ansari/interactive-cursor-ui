var circle = document.querySelector('.circle');
var containers = document.querySelectorAll('.container');

containers.forEach(container=>{

container.addEventListener("mousemove", function(dets){

    var dimns = container.getBoundingClientRect();
    var xstart = dimns.x;
    var xend = dimns.x + dimns.width;

    var zeroOne=gsap.utils.mapRange(xstart, xend, 0, 1, dets.clientX)
    

    gsap.to(circle,{
        scale: 6
    })
    gsap.to(container.children,{
        color: "#fff",
        duration: .4,
        y: "-5vw"
    })

    gsap.to(container.children,{
        x: gsap.utils.interpolate(-50, 50, zeroOne),
        duration: .4,
    })
})

container.addEventListener("mouseleave", function(dets){
    gsap.to(circle,{
        scale: 1
    })
      gsap.to(container.children,{
        color: "#111",
        y: 0
    })
    
    gsap.to(container.children,{
        x: 0,
        duration: 0,
    })
})
})

window.addEventListener("mousemove", function(dets){
    gsap.to(circle,{
        x: dets.clientX,
        y: dets.clientY,
        duration: .2,
        ease:" expo.out"
    })
})
