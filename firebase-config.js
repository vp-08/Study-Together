import { initializeApp } from "https://www.gstatic.com/firebasejs/10.12.0/firebase-app.js";
import { getAuth, GoogleAuthProvider, signInWithPopup, signOut, onAuthStateChanged } from "https://www.gstatic.com/firebasejs/10.12.0/firebase-auth.js";

const firebaseConfig = {
    apiKey: "AIzaSyDVFIxX6LAWbMh-j_bj6d1J244iTRoLCtM",
    authDomain: "study-together-2ebb3.firebaseapp.com",
    projectId: "study-together-2ebb3",
    storageBucket: "study-together-2ebb3.firebasestorage.app",
    messagingSenderId: "170365778776",
    appId: "1:170365778776:web:d04c4f35aa3a9e3b33c32d"
};

const app = initializeApp(firebaseConfig);
const auth = getAuth(app);
const provider = new GoogleAuthProvider();

function loginWithGoogle() {
    signInWithPopup(auth, provider)
        .then((result) => {
            console.log("تم تسجيل الدخول:", result.user.displayName);
        })
        .catch((error) => {
            console.error("خطأ:", error);
        });
}

function logout() {
    signOut(auth);
}

onAuthStateChanged(auth, (user) => {
    const loginBtn = document.getElementById("loginBtn");
    const userInfo = document.getElementById("userInfo");
    const userName = document.getElementById("userName");
    const userPhoto = document.getElementById("userPhoto");

    if (user) {
        if (loginBtn) loginBtn.style.display = "none";
        if (userInfo) userInfo.style.display = "flex";
        if (userName) userName.textContent = user.displayName;
        if (userPhoto) userPhoto.src = user.photoURL;
    } else {
        if (loginBtn) loginBtn.style.display = "block";
        if (userInfo) userInfo.style.display = "none";
    }
});

window.loginWithGoogle = loginWithGoogle;
window.logout = logout;



window.toggleLanguage = function(){

    const currentLang = localStorage.getItem("lang") || "ar";

    if(currentLang === "ar"){

        localStorage.setItem("lang", "en");

    } else {

        localStorage.setItem("lang", "ar");

    }

    location.reload();

}