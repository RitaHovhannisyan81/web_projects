let isOperan = false;
let isDot = false;
let buttons =
    document.querySelectorAll(".button");
let cl = document.querySelector(".clean");
let eq = document.querySelector(".equal");
let remove = document.querySelector(".remove");
let dot = document.querySelector(".dot");
let percent=document.querySelector(".percent");
Array.from(buttons).forEach(function (i, buttons) {

    i.onclick = function () {
        if (isNaN(+i.value)) {
            if (isOperan) {
                removeLastEl();
            }
            isOperan = true;
            isDot = false;

        } else {
            isOperan = false;
        }
        insert(this.value);

    }
});
eq.addEventListener("click", function () {
    equal();
});
cl.addEventListener("click", clean);
remove.addEventListener("click", function () {
    removeLastEl()
});
dot.addEventListener("click", function () {

    //input text value
    let itv = getITV();
    if (itv.length === 0 || isOperan) {
        document.form.text.value =
            getITV() + "0.";
        isDot = true;
    }
    else {
        if (!isDot) {
            document.form.text.value = itv.concat('.');
            isDot = true
        }
    }
});
percent.addEventListener("click",function () {
 let itv=getITV();
 console.log(itv)
});
function insert(num) {
    document.form.text.value =
        getITV() + num
}

function equal() {
    var exp = getITV();
    if (exp) {
        document.form.text.value = eval(exp)
    }
}

function clean() {
    document.form.text.value = "";
}

function removeLastEl() {
    let itv = getITV();
    document.form.text.value = itv.slice(0, -1);

}

function getITV() {
    return document.form.text.value;

}