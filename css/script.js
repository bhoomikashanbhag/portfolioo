/* ==========================================
   DARK MODE TOGGLE
========================================== */

const themeToggle = document.getElementById("theme-toggle");

const body = document.body;


// Load saved theme when page opens

const savedTheme = localStorage.getItem("theme");


if(savedTheme === "dark"){

    body.classList.add("dark-theme");

    themeToggle.textContent = "☀️";

}
else{

    themeToggle.textContent = "🌙";

}



// Toggle theme button

themeToggle.addEventListener("click",()=>{


    body.classList.toggle("dark-theme");


    if(body.classList.contains("dark-theme")){


        themeToggle.textContent = "☀️";


        localStorage.setItem("theme","dark");


    }
    else{


        themeToggle.textContent = "🌙";


        localStorage.setItem("theme","light");


    }


});