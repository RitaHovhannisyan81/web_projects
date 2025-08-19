var dzax =document.getElementById("dzax");
var aj =document.getElementById("aj");

var id1 =document.getElementById("id1");
var id2 =document.getElementById("id2");
var id3 =document.getElementById("id3");
var id4 =document.getElementById("id4");


var arry=[id1,id2,id3,id4];


dzax.addEventListener("click",function () {
    arry[0].style.display="flex";
    arry[1].style.display="flex";
    arry[2].style.display="none";
    arry[3].style.display="none";
});

aj.addEventListener("click",function () {
    arry[0].style.display="none";
    arry[1].style.display="none";
    arry[2].style.display="flex";
    arry[3].style.display="flex";
});


// -----------anim-mobil------------


document.getElementById("mobile_model_41").onmouseover=function (event) {
    var target = event.target;
    if (target.className=="menu-item"){
        var s = target.getElementsByClassName("submenu");
        closeMenu();
        s[0].style.display="block";
    }
}
document.getElementById("mobile_model_42").onmouseover=function (event) {
    var target = event.target;
    if (target.className=="menu-item"){
        var s = target.getElementsByClassName("submenu");
        closeMenu();
        s[0].style.display="block";
    }
}
document.getElementById("mobile_model_43").onmouseover=function (event) {
    var target = event.target;
    if (target.className=="menu-item"){
        var s = target.getElementsByClassName("submenu");
        closeMenu();
        s[0].style.display="block";
    }
}
document.getElementById("mobile_model_44").onmouseover=function (event) {
    var target = event.target;
    if (target.className=="menu-item"){
        var s = target.getElementsByClassName("submenu");
        closeMenu();
        s[0].style.display="block";
    }
}

document.onmouseover=function (event) {
    var target= event.target;
    console.log(event.target);
    if (target.className != "menu-item" && target.className !="submenu" && target.className !="anim_icon" && target.className !="anim_icon1" && target.className !="fas"){
        closeMenu();
    }
}


function closeMenu() {
    var subm= document.getElementsByClassName("submenu");
    for (var i =0 ; i<subm.length; i++){
        subm[i].style.display="none";
    }

}

