
// DARK MODE

const themeButton = document.getElementById("theme-btn");

themeButton.addEventListener("click", function () {

    document.body.classList.toggle("dark");

    if (document.body.classList.contains("dark")) {

        themeButton.innerHTML = '<i class="fa-solid fa-sun"></i>';

    } else {

        themeButton.innerHTML = '<i class="fa-solid fa-moon"></i>';

    }

});


// MOBILE NAVIGATION

const menuButton = document.getElementById("menu-btn");
const navigation = document.getElementById("menu");

menuButton.addEventListener("click", function () {

    navigation.classList.toggle("active");

    if (navigation.classList.contains("active")) {

        menuButton.innerHTML = '<i class="fa-solid fa-xmark"></i>';

    } else {

        menuButton.innerHTML = '<i class="fa-solid fa-bars"></i>';

    }

});


// CLOSE MOBILE MENU AFTER CLICKING A LINK

const navLinks = document.querySelectorAll(".nav-links a");

navLinks.forEach(function (link) {

    link.addEventListener("click", function () {

        navigation.classList.remove("active");

        menuButton.innerHTML = '<i class="fa-solid fa-bars"></i>';

    });

});
