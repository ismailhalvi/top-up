let btn = document.querySelector(".go-top");

window.addEventListener("scroll" , function(){
    if (window.scrollY >= 600){
        btn.classList.add("top-show");
    } else {
        btn.classList.remove("top-show");
    }
});


btn.addEventListener("click" , function(){
    window.scrollTo({
        top:0,
        behavior:"smooth"
    });
}); 