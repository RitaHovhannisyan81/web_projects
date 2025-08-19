$(document).ready(function () {
    $("#MyTextbox").datepicker();
});
$(document).ready(function () {
    $("#MyTextbox2").datepicker();
});

function myFunction() {
    let x = document.getElementById("myTopnav");
    if (x.className === "topnav") {
        x.className += " responsive";
    } else {
        x.className = "topnav";
    }
};


