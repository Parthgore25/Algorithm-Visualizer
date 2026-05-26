
  // Import the functions you need from the SDKs you need
  import { initializeApp } from "https://www.gstatic.com/firebasejs/11.6.0/firebase-app.js";
  import { getAnalytics } from "https://www.gstatic.com/firebasejs/11.6.0/firebase-analytics.js";
  // TODO: Add SDKs for Firebase products that you want to use
  // https://firebase.google.com/docs/web/setup#available-libraries

  // Your web app's Firebase configuration
  // For Firebase JS SDK v7.20.0 and later, measurementId is optional
  const firebaseConfig = {
    apiKey: "AIzaSyBZJEZ0TLx2JNDEn81KGNS5RN_MW62bA4c",
    authDomain: "vizalgo-d2782.firebaseapp.com",
    projectId: "vizalgo-d2782",
    storageBucket: "vizalgo-d2782.firebasestorage.app",
    messagingSenderId: "639962557806",
    appId: "1:639962557806:web:5239eb45e555505bcf657f",
    measurementId: "G-F0X4PPVKWX"
  };

  // Initialize Firebase
  const app = initializeApp(firebaseConfig);
  
  const email = document.getElementByID('email').value;
  const fullname = document.getElementByID('email').value;
  const password = document.getElementByID('email').value;
  const confirmpassword = document.getElementByID('email').value;

  const submit = document.getElementById('submit');
  submit.addEventListener("click",function(event) {
    event.preventDefault()
    alert(5)
  }
)