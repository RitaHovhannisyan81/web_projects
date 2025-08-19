var dzax=document.getElementById("Slice_1__dzax");
var aj=document.getElementById("Slice_2__aj");

document.getElementById("Mobil_elements_2").style.display="none";

aj.addEventListener("click", function () {
    document.getElementById("Mobil_elements").style.display="none";
    document.getElementById("Mobil_elements_2").style.display="flex";
});

dzax.addEventListener("click", function () {
    document.getElementById("Mobil_elements").style.display="flex";
    document.getElementById("Mobil_elements_2").style.display="none";
});