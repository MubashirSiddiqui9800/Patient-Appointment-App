 // Import the functions you need from the SDKs you need
  import { initializeApp } from "https://www.gstatic.com/firebasejs/12.5.0/firebase-app.js";
  import { getAuth, createUserWithEmailAndPassword, signInWithEmailAndPassword } from "https://www.gstatic.com/firebasejs/12.5.0/firebase-auth.js";
  import { getFirestore } from "https://www.gstatic.com/firebasejs/12.5.0/firebase-firestore.js";

  import { getAnalytics } from "https://www.gstatic.com/firebasejs/12.5.0/firebase-analytics.js";
  // TODO: Add SDKs for Firebase products that you want to use
  // https://firebase.google.com/docs/web/setup#available-libraries

  // Your web app's Firebase configuration
  // For Firebase JS SDK v7.20.0 and later, measurementId is optional
  const firebaseConfig = {
    apiKey: "AIzaSyAJesn5qcGOhMF81kQMnQc2AAhTQ21yJsw",
    authDomain: "patientappointment-application.firebaseapp.com",
    projectId: "patientappointment-application",
    storageBucket: "patientappointment-application.appspot.com",
    messagingSenderId: "500139849667",
    appId: "1:500139849667:web:471aef6bb353dee61c2f76",
    measurementId: "G-KCRGH57RZN"
  };

  // Initialize Firebase
  const app = initializeApp(firebaseConfig);
  // const analytics = getAnalytics(app);
  const auth = getAuth(app);
  const db = getFirestore(app);
export{
  app,
  auth,
  db
};