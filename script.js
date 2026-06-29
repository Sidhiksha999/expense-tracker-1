const todoin = document.getElementById('todoin');
    const mess = document.getElementById('message');
const sb=document.getElementById('sub')
    todoin.addEventListener('input', function(event) {
        const currtxt = event.target.value;

            sb.addEventListener("click", () => {
            mess.textContent =  currtxt;
});
      // if (currtxt.includes("mern")) {
        //     mess.textContent = "you typed mern";
        // }
        // } else {
        //     mess.textContent = ""; 
        // }
    });

let container=document.querySelector('.todo-container')
let a1 = document.querySelector(".a1");
let a2 = document.querySelector(".a2");
let a3 = document.querySelector(".a3");
let a4 = document.querySelector(".a4");

a1.addEventListener("click", () => {
    container.style.backgroundColor = "pink";
});

a2.addEventListener("click", () => {
    container.style.backgroundColor = "wheat";
});

a3.addEventListener("click", () => {
    container.style.backgroundColor = "yellow";
});

a4.addEventListener("click", () => {
    container.style.backgroundColor = "cyan";
});