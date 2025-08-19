document.getElementById("model_41").onmouseover=function (event) {
    var target = event.target;
    if (target.className=="menu-item"){
        var s = target.getElementsByClassName("submenu");
        closeMenu();
        s[0].style.display="block";
    }
}
document.getElementById("model_42").onmouseover=function (event) {
    var target = event.target;
    if (target.className=="menu-item"){
        var s = target.getElementsByClassName("submenu");
        closeMenu();
        s[0].style.display="block";
    }
}
document.getElementById("model_43").onmouseover=function (event) {
    var target = event.target;
    if (target.className=="menu-item"){
        var s = target.getElementsByClassName("submenu");
        closeMenu();
        s[0].style.display="block";
    }
}
document.getElementById("model_44").onmouseover=function (event) {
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
