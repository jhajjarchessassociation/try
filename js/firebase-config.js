// Firebase Configuration
// TODO: Replace the following config with your YOUR OWN Firebase project config
// 1. Go to https://console.firebase.google.com/
// 2. Create a New Project
// 3. Go to Project Settings > General > Your Apps > Web App (</>)
// 4. Copy the "const firebaseConfig = {...}" part and paste it below

const firebaseConfig = {
    apiKey: "AIzaSyD-YOUR-API-KEY-HERE",
    authDomain: "your-project.firebaseapp.com",
    projectId: "your-project-id",
    storageBucket: "your-project.appspot.com",
    messagingSenderId: "123456789",
    appId: "1:123456789:web:abcdef123456"
};

// Initialize Firebase
firebase.initializeApp(firebaseConfig);
const db = firebase.firestore(); // Database
const auth = firebase.auth();    // Authentication (Login)
const storage = firebase.storage(); // Storage (Images)
