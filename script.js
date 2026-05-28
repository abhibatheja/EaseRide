import { initializeApp } from "https://www.gstatic.com/firebasejs/12.3.0/firebase-app.js";
import { getDatabase, ref, push } from "https://www.gstatic.com/firebasejs/12.3.0/firebase-database.js";

// FIREBASE CONFIG
const firebaseConfig = {
  apiKey: "AIzaSyCO-oelrPcIbTB4vGxEK_yHB13P-nsID10",
  authDomain: "easeride-eeb85.firebaseapp.com",
  databaseURL: "https://easeride-eeb85-default-rtdb.asia-southeast1.firebasedatabase.app/",
  projectId: "easeride-eeb85",
  storageBucket: "easeride-eeb85.firebasestorage.app",
  messagingSenderId: "989012658868",
  appId: "1:989012658868:web:6d5ee58efdbc59338265e1"
};

// INITIALIZE FIREBASE
const app = initializeApp(firebaseConfig);
const database = getDatabase(app);

// ===================================================
// UPGRADE 1: INTERACTIVE MOBILE NAVIGATION ENGINE
// ===================================================
const mobileMenu = document.querySelector("#mobile-menu");
const navList = document.querySelector("#nav-list");

if (mobileMenu && navList) {
    mobileMenu.addEventListener("click", () => {
        navList.classList.toggle("active");
    });

    // Close the navigation tray smoothly when a link is clicked
    document.querySelectorAll(".nav-links a").forEach(link => {
        link.addEventListener("click", () => {
            navList.classList.remove("active");
        });
    });
}

// ===================================================
// BASE FUNCTIONALITY: SMOOTH SCROLL EXPLORE NAVIGATION
// ===================================================
const exploreBtn = document.querySelector("#exploreBtn");

if (exploreBtn) {
    exploreBtn.addEventListener("click", () => {
        const plannerSection = document.querySelector("#planner");
        if (plannerSection) {
            plannerSection.scrollIntoView({
                behavior: "smooth"
            });
        }
    });
}

// ===================================================
// UPGRADE 2: SEARCH DATA DISPATCH WITH LIVE FEEDBACK
// ===================================================
const searchBtn = document.querySelector("#searchBtn");

if (searchBtn) {
    searchBtn.addEventListener("click", () => {
        const fromInput = document.querySelector("#from");
        const toInput = document.querySelector("#to");
        const transportSelect = document.querySelector("#transport");

        const from = fromInput ? fromInput.value.trim() : "";
        const to = toInput ? toInput.value.trim() : "";
        const transport = transportSelect ? transportSelect.value : "Transport Type";

        // Input Validation
        if (from === "" || to === "" || transport === "Transport Type") {
            alert("Please fill all details and choose a transport type.");
            return;
        }

        // Apply visual layout loading state adjustments
        searchBtn.innerText = "Searching...";
        searchBtn.disabled = true;

        // Push search records into Firebase Realtime Database
        push(ref(database, "searches"), {
            from: from,
            to: to,
            transport: transport,
            time: new Date().toLocaleString()
        })
        .then(() => {
            alert("Route search saved successfully!");
            
            // Clear input fields for clean user feedback after a successful submit
            if (fromInput) fromInput.value = "";
            if (toInput) toInput.value = "";
            if (transportSelect) transportSelect.value = "Transport Type";
        })
        .catch((error) => {
            console.error("Firebase Error: ", error);
            alert("Failed to save search. Check your database rules.");
        })
        .finally(() => {
            // Restore button visual profiles completely regardless of execution outcome
            searchBtn.innerText = "Find Routes";
            searchBtn.disabled = false;
        });
    });
}