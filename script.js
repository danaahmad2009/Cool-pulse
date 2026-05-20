const slides = document.querySelectorAll(".slide");

let current = 0;

function showSlide(index){

    slides.forEach((slide)=>{
        slide.classList.remove("active");
    });

    slides[index].classList.add("active");
}

// السهم اليمين أو المسافة → الصفحة التالية
document.addEventListener("keydown",(e)=>{

    if(e.code === "Space" || e.code === "ArrowLeft"){

        current++;

        if(current >= slides.length){
            current = 0;
        }

        showSlide(current);
    }

});