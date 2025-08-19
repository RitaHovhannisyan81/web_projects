var right=document.getElementById("right");
var left=document.getElementById("left");

document.getElementById("elements_logo_txt_blog1").style.display="none";


right.addEventListener("click", function () {
    document.getElementById("elements_logo_txt_blog2").style.display="flex";
    document.getElementById("elements_logo_txt_blog1").style.display="none";
});

left.addEventListener("click", function () {
    document.getElementById("elements_logo_txt_blog1").style.display="flex";
    document.getElementById("elements_logo_txt_blog2").style.display="none";
});


// ------topSlider--------------
