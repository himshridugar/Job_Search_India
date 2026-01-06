// // Replace with your Firebase project configuration
// // Import the functions you need from the SDKs you need
// import { initializeApp } from "https://cdn.skypack.dev/firebase/app";
// import { getAnalytics } from "https://cdn.skypack.dev/firebase/analytics";
// // TODO: Add SDKs for Firebase products that you want to use
// // https://firebase.google.com/docs/web/setup#available-libraries

// // Your web app's Firebase configuration
// // For Firebase JS SDK v7.20.0 and later, measurementId is optional
// const firebaseConfig = {
//   apiKey: "AIzaSyD7B-R-10SHmEMC8Cw9Hrvn7PYDZpuZVWE",
//   authDomain: "job-search-f2a1c.firebaseapp.com",
//   projectId: "job-search-f2a1c",
//   storageBucket: "job-search-f2a1c.firebasestorage.app",
//   messagingSenderId: "1006462388200",
//   appId: "1:1006462388200:web:176b29d10d0e13c1ea465d",
//   measurementId: "G-4H8B6M332L"
// };

// // Initialize Firebase
// const app = initializeApp(firebaseConfig);
// const analytics = getAnalytics(app);

// import { initializeApp } from "https://cdn.skypack.dev/firebase/app";
// import { getAnalytics } from "https://cdn.skypack.dev/firebase/analytics";
// import { getDatabase, ref, push, get, remove } from "https://cdn.skypack.dev/firebase/database";

// const firebaseConfig = {
//   apiKey: "AIzaSyD7B-R-10SHmEMC8Cw9Hrvn7PYDZpuZVWE",
//   authDomain: "job-search-f2a1c.firebaseapp.com",
//   projectId: "job-search-f2a1c",
//   storageBucket: "job-search-f2a1c.firebasestorage.app",
//   messagingSenderId: "1006462388200",
//   appId: "1:1006462388200:web:176b29d10d0e13c1ea465d",
//   measurementId: "G-4H8B6M332L",
//   databaseURL: "https://job-search-f2a1c-default-rtdb.firebaseio.com"
// };

// const app = initializeApp(firebaseConfig);
// const analytics = getAnalytics(app);
// const db = getDatabase(app);

// // Make Firebase tools available globally
// window.db = db;
// window.ref = ref;
// window.push = push;
// window.get = get;
// window.remove = remove;


// Firebase v9 Modular CDN imports
import { initializeApp } from "https://www.gstatic.com/firebasejs/9.23.0/firebase-app.js";
import { getAnalytics } from "https://www.gstatic.com/firebasejs/9.23.0/firebase-analytics.js";
import { getDatabase, ref, push, get, remove } from "https://www.gstatic.com/firebasejs/9.23.0/firebase-database.js";

// Firebase config
const firebaseConfig = {
  apiKey: "AIzaSyD7B-R-10SHmEMC8Cw9Hrvn7PYDZpuZVWE",
  authDomain: "job-search-f2a1c.firebaseapp.com",
  projectId: "job-search-f2a1c",
  storageBucket: "job-search-f2a1c.firebasestorage.app",
  messagingSenderId: "1006462388200",
  appId: "1:1006462388200:web:176b29d10d0e13c1ea465d",
  measurementId: "G-4H8B6M332L",
  databaseURL: "https://job-search-f2a1c-default-rtdb.firebaseio.com"
};

// Initialize Firebase
const app = initializeApp(firebaseConfig);
const analytics = getAnalytics(app);
const db = getDatabase(app);

// Expose for other modules
window.db = db;
window.ref = ref;
window.push = push;
window.get = get;
window.remove = remove;

