const APP_NAME = "Mama Wellness"; // Replace this once the final brand name is chosen.
document.title = `${APP_NAME} | A little care for you`;
document.getElementById("brandName").textContent = APP_NAME;
document.getElementById("footerBrand").textContent = APP_NAME;

const messages = {
  Good: "We're glad today feels good. Enjoy this moment, mama. 💗",
  Okay: "Okay is enough. You don't have to make today extraordinary.",
  Tired: "Rest where you can. If possible, ask someone you trust to help.",
  Overwhelmed: "Pause and take one slow breath. Reach out to someone safe; you deserve support."
};
document.querySelectorAll(".mood").forEach(button => {
  button.addEventListener("click", () => {
    document.querySelectorAll(".mood").forEach(b => b.classList.remove("selected"));
    button.classList.add("selected");
    document.getElementById("checkinMessage").textContent = messages[button.dataset.mood];
    localStorage.setItem("mamaWellnessMood", button.dataset.mood);
  });
});
const panels = {
  wellbeing: `<p class="eyebrow">GENTLE WELLBEING</p><h2>Small steps count</h2><p>Try choosing one manageable thing today: sit outside for a few minutes, drink some water, have a nourishing snack, or ask someone to take a task off your hands.</p><p>There is no exercise prescription in this starter version. Ask your healthcare professional when and how to return to activity after birth.</p>`,
  support: `<p class="eyebrow">EMOTIONAL SUPPORT</p><h2>You deserve support, too</h2><p>Consider telling someone you trust how you're really doing. You can ask for practical help, company, rest, or support arranging a conversation with your clinic or healthcare provider.</p><p>If low mood, anxiety, frightening thoughts or distress are persistent or intense, contact a healthcare professional. If you may harm yourself or your baby, seek urgent help immediately.</p>`,
  selfcare: `<p class="eyebrow">LITTLE SELF-CARE</p><h2>Choose one kind thing</h2><ul><li>Have a glass of water.</li><li>Eat something nourishing if you can.</li><li>Send a message to someone supportive.</li><li>Take five quiet minutes.</li><li>Ask for help with one household task.</li></ul>`,
  journal: `<p class="eyebrow">MY JOURNEY</p><h2>A private note to yourself</h2><p>Write anything you want to remember about today. Your note stays in this browser on this device.</p><textarea id="journalText" placeholder="Today I'm feeling..."></textarea><button class="primary" id="saveNote">Save note on this device</button><p id="savedMessage" aria-live="polite"></p>`
};
const dialog = document.getElementById("contentDialog");
document.querySelectorAll("[data-open]").forEach(button => button.addEventListener("click", () => {
  document.getElementById("dialogContent").innerHTML = panels[button.dataset.open];
  dialog.showModal();
  const saved = localStorage.getItem("mamaWellnessJournal") || "";
  const field = document.getElementById("journalText");
  if (field) field.value = saved;
  const save = document.getElementById("saveNote");
  if (save) save.addEventListener("click", () => {
    localStorage.setItem("mamaWellnessJournal", field.value);
    document.getElementById("savedMessage").textContent = "Saved on this device. 💗";
  });
}));
document.querySelector(".close").addEventListener("click", () => dialog.close());
if ("serviceWorker" in navigator && location.protocol.startsWith("http")) {
  window.addEventListener("load", () => navigator.serviceWorker.register("./service-worker.js").catch(() => {}));
}
