// alert("width-"+innerWidth);
//top menu
document.getElementById("clik_but").style.display="none";
document.getElementById("no_es").style.display="none";

var clik_but=document.getElementById("clik_but");
var clik_but2=document.getElementById("clik_but2");

clik_but2.addEventListener("click" ,function () {
    document.getElementById("no_es").style.display="block";
    document.getElementById("clik_but").style.display="flex";
    document.getElementById("clik_but2").style.display="none";
});


clik_but.addEventListener("click",function () {
    document.getElementById("no_es").style.display="none";
    document.getElementById("clik_but2").style.display="flex";
    document.getElementById("clik_but").style.display="none";

});




