// let h1 = document.getElementById("heading");
// let p = document.getElementById("p");

// let box = document.getElementsByClassName("box");

// let div = document.getElementsByTagName("div");

// let dd = document.getElementsByName("text");

// let head = document.querySelector("h1");
// let divs = document.querySelectorAll("div");
// console.log(head);
// console.log(div);

// console.log(dd);

// console.log(div);

// console.log(p);
// console.log(h1);
// console.log(box);
let h1 = document.querySelectorAll("h1");

h1.forEach(value => {
    console.log(value);
    let a = value.getAttribute("class");
    console.log(a);
    value.style.backgroundColor = a;
});
