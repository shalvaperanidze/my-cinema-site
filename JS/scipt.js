const burger = document.querySelector(".burger");
const navLinks = document.querySelector(".nav-links");

burger.addEventListener("click", () => {
    navLinks.classList.toggle("show");
    burger.classList.toggle("active");
});

const navbar = document.querySelector(".navbar");

window.addEventListener("scroll", () => {
    if (window.scrollY > 60) navbar.classList.add("scrolled");
    else navbar.classList.remove("scrolled");
});

const scrollBtn = document.getElementById("scrollTop");

window.addEventListener("scroll", () => {
    scrollBtn.style.display = window.scrollY > 500 ? "block" : "none";
});

scrollBtn.addEventListener("click", () => {
    window.scrollTo({ top: 0, behavior: "smooth" });
});

const observer = new IntersectionObserver(
    (entries) => {
        entries.forEach((entry) => {
            if (entry.isIntersecting) entry.target.classList.add("show");
        });
    },
    { threshold: 0.3 }
);

document.querySelectorAll(".fade").forEach((el) => observer.observe(el));

async function getServerInfo() {
    try {
        const res = await fetch("https://jsonplaceholder.typicode.com/posts/1");
        const data = await res.json();
        console.log("Fetched server data:", data);
    } catch (error) {
        console.error("Fetch failed:", error);
    }
}
getServerInfo();

if (!localStorage.getItem("themeSet")) {
    localStorage.setItem("themeSet", "dark");
}

if (!sessionStorage.getItem("siteVisit")) {
    console.log("First visit this session.");
    sessionStorage.setItem("siteVisit", "true");
} else {
    console.log("Welcome back this session.");
}

document.addEventListener("DOMContentLoaded", () => {
    const cookieBox = document.getElementById("cookieBox");
    const cookieAccept = document.getElementById("cookieAccept");

    if (!cookieBox || !cookieAccept) return; 

if (localStorage.getItem("cookiesAccepted")) { 
    cookieBox.style.display = "none";
} else {
    cookieBox.style.display = "flex";
}

cookieAccept.addEventListener("click", () => {
    localStorage.setItem("cookiesAccepted", "true"); 
    cookieBox.style.display = "none";
});
});

const regForm = document.getElementById("regForm");

if (regForm) {
    regForm.addEventListener("submit", (e) => {
        e.preventDefault();

        const name = document.getElementById("regName");
        const email = document.getElementById("regEmail");
        const pass = document.getElementById("regPass");
        const msg = document.getElementById("regMsg");

        let errors = [];


        if (name.value.trim() === "") errors.push("Name is required.");

        const mailReg = /^[^ ]+@[^ ]+\.[a-z]{2,}$/;
        if (!mailReg.test(email.value)) errors.push("Invalid email format.");

        if (pass.value.length < 6) errors.push("Password must be at least 6 characters.");

        if (errors.length > 0) {
            msg.style.color = "red";
            msg.innerText = errors.join("\n");
            return;
        }

        msg.style.color = "lightgreen";
        msg.innerText = "Registration Successful!";
        regForm.reset();
    });
}

const togglePass = document.getElementById("togglePass");

if (togglePass) {
    togglePass.addEventListener("click", () => {
        const pass = document.getElementById("regPass");
        if (!pass) return;
        pass.type = pass.type === "password" ? "text" : "password";
        togglePass.textContent = pass.type === "password" ? "👁" : "🙈";
    });
}
