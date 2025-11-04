import { initializeApp } from "https://www.gstatic.com/firebasejs/12.5.0/firebase-app.js";
import { getFirestore, collection, addDoc } from "https://www.gstatic.com/firebasejs/12.5.0/firebase-firestore.js";
import { 
  getAuth, 
  onAuthStateChanged, 
  setPersistence, 
  browserLocalPersistence 
} from "https://www.gstatic.com/firebasejs/12.5.0/firebase-auth.js";

const firebaseConfig = {
  apiKey: "AIzaSyAJesn5qcGOhMF81kQMnQc2AAhTQ21yJsw",
  authDomain: "patientappointment-application.firebaseapp.com",
  projectId: "patientappointment-application",
  storageBucket: "patientappointment-application.appspot.com",
  messagingSenderId: "500139849667",
  appId: "1:500139849667:web:471aef6bb353dee61c2f76",
  measurementId: "G-KCRGH57RZN"
};

const app = initializeApp(firebaseConfig);
const db = getFirestore(app);
const auth = getAuth(app);

setPersistence(auth, browserLocalPersistence)
  .then(() => console.log("Auth persistence set successfully!"))
  .catch((error) => console.error("Persistence error:", error));

onAuthStateChanged(auth, (user) => {
  if (!user) {
    alert("Please login first!");
    window.location.href = "login.html";
  } else {
    console.log("User logged in:", user.email);

    const bookingForm = document.getElementById("bookingForm");
    if (!bookingForm) {
      console.error("Booking form not found in DOM!");
      return;
    }

    bookingForm.addEventListener("submit", (e) => {
      e.preventDefault();

      const patientName = document.getElementById("patientName").value.trim();
      const hospital = document.getElementById("hospital").value;
      const doctorName = document.getElementById("doctorName").value;
      const appointmentTime = document.getElementById("appointmentTime").value;

      if (!patientName || !hospital || !doctorName || !appointmentTime) {
        alert("Please fill in all fields!");
        return;
      }

      addDoc(collection(db, "bookings"), {
        userId: user.uid,
        patientName,
        hospital,
        doctorName,
        appointmentTime,
        createdAt: new Date().toISOString(),
      })
        .then(() => {
          alert("Appointment booked successfully!");
          bookingForm.reset();
        })
        .catch((error) => {
          console.error("Error adding document:", error);
          alert("Error  appointment: " + error.message);
        });
    });
  }
});
