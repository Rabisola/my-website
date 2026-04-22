const body = document.body;
const preloader = document.getElementById("preloader");
const navLinks = document.getElementById("navLinks");
const menuToggle = document.getElementById("menuToggle");
const themeToggle = document.getElementById("themeToggle");
const serviceSearch = document.getElementById("serviceSearch");
const serviceCards = [...document.querySelectorAll(".service-card")];
const apiPosts = document.getElementById("apiPosts");
const contactForm = document.getElementById("contactForm");
const formStatus = document.getElementById("formStatus");

window.addEventListener("load", () => {
    setTimeout(() => preloader.classList.add("hidden"), 600);
    if (window.AOS) {
        AOS.init({ duration: 850, once: true, offset: 80 });
    }
    createChart();
    loadApiPosts();
});

menuToggle.addEventListener("click", () => {
    navLinks.classList.toggle("open");
});

themeToggle.addEventListener("click", () => {
    const currentTheme = body.getAttribute("data-theme");
    body.setAttribute("data-theme", currentTheme === "dark" ? "light" : "dark");
});

document.querySelectorAll(".nav-links a").forEach((link) => {
    link.addEventListener("click", () => navLinks.classList.remove("open"));
});

const sections = [...document.querySelectorAll("main section")];
const navItems = [...document.querySelectorAll(".nav-links a")];

window.addEventListener("scroll", () => {
    let current = "home";

    sections.forEach((section) => {
        if (window.scrollY >= section.offsetTop - 160) {
            current = section.id;
        }
    });

    navItems.forEach((item) => {
        item.classList.toggle("active", item.getAttribute("href") === `#${current}`);
    });
});

serviceSearch.addEventListener("input", (event) => {
    const query = event.target.value.toLowerCase().trim();

    serviceCards.forEach((card) => {
        const content = card.dataset.name + " " + card.textContent.toLowerCase();
        card.style.display = content.includes(query) ? "block" : "none";
    });
});

document.querySelectorAll("[data-modal]").forEach((button) => {
    button.addEventListener("click", () => {
        document.getElementById(button.dataset.modal).classList.add("open");
        body.classList.add("no-scroll");
    });
});

document.querySelectorAll(".modal").forEach((modal) => {
    modal.addEventListener("click", (event) => {
        if (
            event.target === modal ||
            event.target.classList.contains("close-modal") ||
            event.target.classList.contains("close-action")
        ) {
            modal.classList.remove("open");
            body.classList.remove("no-scroll");
        }
    });
});

function createChart() {
    const canvas = document.getElementById("growthChart");

    if (!window.Chart) {
        canvas.replaceWith(document.createTextNode("Chart library could not load. Check your internet connection."));
        return;
    }

    new Chart(canvas, {
        type: "line",
        data: {
            labels: ["Jan", "Feb", "Mar", "Apr", "May", "Jun"],
            datasets: [
                {
                    label: "Revenue",
                    data: [18, 28, 24, 42, 51, 68],
                    borderColor: "#ff8a00",
                    backgroundColor: "rgba(255, 138, 0, 0.16)",
                    fill: true,
                    tension: 0.42,
                },
                {
                    label: "Customers",
                    data: [14, 20, 32, 36, 48, 60],
                    borderColor: "#1167d8",
                    backgroundColor: "rgba(17, 103, 216, 0.13)",
                    fill: true,
                    tension: 0.42,
                },
            ],
        },
        options: {
            responsive: true,
            maintainAspectRatio: false,
            plugins: {
                legend: {
                    labels: {
                        color: getComputedStyle(body).getPropertyValue("--text"),
                    },
                },
            },
            scales: {
                x: { ticks: { color: "#7b8794" }, grid: { display: false } },
                y: { ticks: { color: "#7b8794" }, grid: { color: "rgba(125,135,148,0.16)" } },
            },
        },
    });
}

async function loadApiPosts() {
    apiPosts.innerHTML = "<p>Loading API data...</p>";

    try {
        const response = await fetch("https://jsonplaceholder.typicode.com/posts?_limit=3");
        const posts = await response.json();

        apiPosts.innerHTML = posts
            .map((post) => `<article class="api-post"><strong>${post.title}</strong><p>${post.body}</p></article>`)
            .join("");
    } catch (error) {
        apiPosts.innerHTML = "<p>API data could not load. Check your internet connection.</p>";
    }
}

const testimonials = [
    {
        text: "MY COMPANY gave our brand a premium website and a dashboard our team actually enjoys using.",
        name: "Anika Rao, Founder",
    },
    {
        text: "The animations, analytics, and mobile experience made the product feel enterprise-ready.",
        name: "David Chen, Product Lead",
    },
    {
        text: "Fast delivery, clear design, and smart automation. A very professional experience.",
        name: "Meera Patel, Operations Head",
    },
];

let testimonialIndex = 0;
const testimonialText = document.getElementById("testimonialText");
const testimonialName = document.getElementById("testimonialName");

function showTestimonial(index) {
    testimonialText.textContent = testimonials[index].text;
    testimonialName.textContent = testimonials[index].name;
}

document.getElementById("nextTestimonial").addEventListener("click", () => {
    testimonialIndex = (testimonialIndex + 1) % testimonials.length;
    showTestimonial(testimonialIndex);
});

document.getElementById("prevTestimonial").addEventListener("click", () => {
    testimonialIndex = (testimonialIndex - 1 + testimonials.length) % testimonials.length;
    showTestimonial(testimonialIndex);
});

setInterval(() => {
    testimonialIndex = (testimonialIndex + 1) % testimonials.length;
    showTestimonial(testimonialIndex);
}, 5000);

showTestimonial(testimonialIndex);

contactForm.addEventListener("submit", (event) => {
    event.preventDefault();

    const name = document.getElementById("name").value.trim();
    const email = document.getElementById("email").value.trim();
    const message = document.getElementById("message").value.trim();
    const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

    formStatus.className = "form-status";

    if (!name || !email || !message) {
        formStatus.textContent = "Please fill in every field.";
        formStatus.classList.add("error");
        return;
    }

    if (!emailPattern.test(email)) {
        formStatus.textContent = "Please enter a valid email address.";
        formStatus.classList.add("error");
        return;
    }

    formStatus.textContent = "Message sent successfully.";
    formStatus.classList.add("success");
    contactForm.reset();
});

const loginTab = document.getElementById("loginTab");
const signupTab = document.getElementById("signupTab");
const authButton = document.getElementById("authButton");

loginTab.addEventListener("click", () => {
    loginTab.classList.add("active");
    signupTab.classList.remove("active");
    authButton.textContent = "Login";
});

signupTab.addEventListener("click", () => {
    signupTab.classList.add("active");
    loginTab.classList.remove("active");
    authButton.textContent = "Create Account";
});
