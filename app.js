const todayDateEl = document.getElementById("todayDate");
const form = document.getElementById("bookingForm");
const formMsg = document.getElementById("formMsg");

todayDateEl.textContent = new Date().toLocaleDateString("en-IN", {
  weekday: "long",
  year: "numeric",
  month: "long",
  day: "numeric"
});

const SCRIPT_URL = "https://script.google.com/macros/s/AKfycbzuVazUH4TDrst5ywM_RSuacdlsgzEyKMrjBDIn-BTBSYjrQgUdgcrlgREqw6MRnEiN/exec";

form.addEventListener("submit", async (e) => {
  e.preventDefault();
  const data = Object.fromEntries(new FormData(form).entries());
  formMsg.textContent = "Submitting...";

  try {
    const res = await fetch(SCRIPT_URL, {
      method: "POST",
      mode: "no-cors",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(data),
    });

    form.reset();
    formMsg.textContent = "Appointment booked successfully.";
  } catch (err) {
    formMsg.textContent = "Failed to submit booking.";
  }
});
