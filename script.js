const shayariData = {
  love: [
    "Mohabbat sirf lafzon se nahi hoti ❤️",
    "Tum mil gaye ho, ye kismat ka karishma hai 💕"
  ],
  sad: [
    "Khamoshi bhi dard bayan karti hai 💔",
    "Akele rehna ab aadat ban chuki hai 😔"
  ],
  attitude: [
    "Hum jhukte nahi kisi ke saamne 😎",
    "Apni value khud banao 🔥"
  ],
  motivation: [
    "Mehnat kabhi dhokha nahi deti ✨",
    "Aaj ka dard kal ki jeet hai 💪"
  ],
  dosti: [
    "Sachi dosti naseeb walon ko milti hai 🤝"
  ],
  breakup: [
    "Alvida kehna bhi ek himmat hoti hai 😢"
  ],
  night: [
    "Raat khamosh hai par yaadein bol rahi hai 🌙"
  ]
};

function loadShayari(type) {
  let random =
    shayariData[type][Math.floor(Math.random() * shayariData[type].length)];
  document.querySelector(".shayari-box p").innerText = random;
}

function copyShayari() {
  navigator.clipboard.writeText(
    document.querySelector(".shayari-box p").innerText
  );
  alert("Shayari Copy Ho Gayi ❤️");
}

function shareWhatsApp() {
  let text = document.querySelector(".shayari-box p").innerText;
  window.open(`https://wa.me/?text=${encodeURIComponent(text)}`);
}

/* Comment system */
let adminPassword = "ansh123"; // change kar sakte ho

function submitComment() {
  let name = document.getElementById("name").value;
  let comment = document.getElementById("comment").value;

  if (!name || !comment) {
    alert("Sab fields bharo 🙂");
    return;
  }

  let all = JSON.parse(localStorage.getItem("comments") || "[]");
  all.push({ name, comment });
  localStorage.setItem("comments", JSON.stringify(all));

  alert("Comment submit ho gaya ❤️");
  document.getElementById("name").value = "";
  document.getElementById("comment").value = "";
}

function viewComments() {
  let pass = prompt("Admin Password dalo");
  if (pass !== adminPassword) {
    alert("Galat password ❌");
    return;
  }

  let all = JSON.parse(localStorage.getItem("comments") || "[]");
  let box = document.getElementById("comments");
  box.innerHTML = "";

  all.forEach(c => {
    box.innerHTML += `<p><b>${c.name}</b>: ${c.comment}</p>`;
  });
}
