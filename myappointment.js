import { db, auth } from "./firebase.js";
import { getDocs, collection, query, where } from "https://www.gstatic.com/firebasejs/12.5.0/firebase-firestore.js";
import { onAuthStateChanged } from "https://www.gstatic.com/firebasejs/12.5.0/firebase-auth.js";

const appointmentsDiv = document.getElementById("appointments");

onAuthStateChanged(auth, (user) => {
  if (!user) {
    alert("Please login first!");
    window.location.href = "login.html";
    return;
  }

  console.log("Fetching appointments for:", user.email);
  const q = query(collection(db, "bookings"), where("userId", "==", user.uid));

  getDocs(q)
    .then((snapshot) => {
      if (snapshot.empty) {
        appointmentsDiv.innerHTML = `<p class="text-center text-gray-500">No appointments found.</p>`;
        return;
      }

      snapshot.forEach((doc) => {
        const data = doc.data();
        const div = document.createElement("div");
        div.classList.add("border", "p-4", "rounded-xl", "shadow-md", "bg-blue-50");

        div.innerHTML = `
          <p><strong>Patient:</strong> ${data.patientName}</p>
          <p><strong>Hospital:</strong> ${data.hospital}</p>
          <p><strong>Doctor:</strong> ${data.doctorName}</p>
          <p><strong>Time:</strong> ${new Date(data.appointmentTime).toLocaleString()}</p>
        `;

        appointmentsDiv.appendChild(div);
      });
    })
    .catch((error) => {
      console.error("Error fetching appointments:", error);
      appointmentsDiv.innerHTML = `<p class="text-red-500">Error loading appointments: ${error.message}</p>`;
    });
});

import { signOut } from "https://www.gstatic.com/firebasejs/12.5.0/firebase-auth.js";
const logoutBtn = document.getElementById("logoutBtn");
logoutBtn.addEventListener("click", () => {
  signOut(auth)
    .then(() => {
      alert("You have logged out!");
      window.location.href = "login.html";
    })
    .catch((error) => {
      alert("Logout failed: " + error.message);
    });
});