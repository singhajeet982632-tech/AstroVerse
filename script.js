/* AstroVerse: single script for all pages. Each feature runs only if its elements exist. */
const $ = (s) => document.querySelector(s);
const $$ = (s) => document.querySelectorAll(s);

/* Mobile menu */
const menuBtn = $(".menu-btn");
menuBtn.addEventListener("click", () => {
  const open = $(".nav-links").classList.toggle("show");
  menuBtn.setAttribute("aria-expanded", open);
});

/* Star background */
const canvas = $("#stars");
const ctx = canvas.getContext("2d");
function drawStars() {
  canvas.width = window.innerWidth;
  canvas.height = window.innerHeight;
  for (let i = 0; i < 160; i++) {
    ctx.fillStyle = `rgba(255,255,255,${Math.random() * 0.7 + 0.1})`;
    ctx.beginPath();
    ctx.arc(Math.random() * canvas.width, Math.random() * canvas.height, Math.random() * 1.3, 0, Math.PI * 2);
    ctx.fill();
  }
}
drawStars();
window.addEventListener("resize", drawStars);

/* Footer year */
$("#year").textContent = new Date().getFullYear();

/* Show / hide details on cards */
$$(".link-btn").forEach((btn) => {
  btn.addEventListener("click", () => {
    const open = btn.closest(".card").classList.toggle("open");
    btn.textContent = open ? "Show less" : "Read more";
    btn.setAttribute("aria-expanded", open);
  });
});

/* Search and category filter (missions, satellites, astronauts) */
const search = $("#search");
if (search) {
  let category = "all";
  const items = $$(".item");
  const apply = () => {
    const text = search.value.trim().toLowerCase();
    let shown = 0;
    items.forEach((item) => {
      const match = (category === "all" || item.dataset.category === category) &&
        item.textContent.toLowerCase().includes(text);
      item.classList.toggle("hidden", !match);
      if (match) shown++;
    });
    $("#empty").classList.toggle("hidden", shown > 0);
  };
  search.addEventListener("input", apply);
  $$(".filter").forEach((btn) => {
    btn.addEventListener("click", () => {
      $$(".filter").forEach((b) => b.classList.remove("active"));
      btn.classList.add("active");
      category = btn.dataset.filter;
      apply();
    });
  });
}

/* Space fact generator (home page) */
const factBtn = $("#factBtn");
if (factBtn) {
  const facts = [
    "A day on Venus (one spin) is longer than its year.",
    "Light from the Sun takes about 8 minutes and 20 seconds to reach Earth.",
    "The International Space Station circles Earth about every 90 minutes.",
    "Space is silent because sound needs a material medium to travel through.",
    "Jupiter is more massive than all the other planets combined.",
    "The Moon moves about 3.8 cm farther from Earth every year."
  ];
  let index = 0;
  factBtn.addEventListener("click", () => {
    index = (index + 1) % facts.length;
    $("#fact").textContent = facts[index];
  });
}

/* Weight on other worlds (learn page) */
const weightForm = $("#weightForm");
if (weightForm) {
  weightForm.addEventListener("submit", (e) => {
    e.preventDefault();
    const kg = Number($("#weight").value);
    const select = $("#planet");
    const out = $("#weightResult");
    if (!(kg > 0)) {
      out.textContent = "Please enter a weight greater than 0.";
      return;
    }
    const name = select.options[select.selectedIndex].text;
    out.textContent = `On ${name}, a scale calibrated on Earth would read about ${(kg * Number(select.value)).toFixed(1)} kg. Your mass stays ${kg} kg.`;
  });
}

/* Quiz (learn page) */
const quiz = $("#quiz");
if (quiz) {
  const questions = [
    { q: "What was the first artificial satellite?", o: ["Aryabhata", "Sputnik 1", "Explorer 1", "Hubble"], a: 1 },
    { q: "Who was the first human in space?", o: ["Neil Armstrong", "Rakesh Sharma", "Yuri Gagarin", "John Glenn"], a: 2 },
    { q: "Who was the first Indian citizen in space?", o: ["Rakesh Sharma", "Kalpana Chawla", "Shubhanshu Shukla", "Sunita Williams"], a: 0 },
    { q: "Chandrayaan-3 landed on the Moon in which year?", o: ["2019", "2021", "2023", "2025"], a: 2 },
    { q: "A geostationary satellite orbits at about what height?", o: ["400 km", "2,000 km", "20,200 km", "35,786 km"], a: 3 }
  ];
  let current = 0;
  let score = 0;
  const nextBtn = $("#nextBtn");

  const show = () => {
    const item = questions[current];
    $("#question").textContent = `Q${current + 1}. ${item.q}`;
    $("#options").innerHTML = "";
    $("#quizResult").textContent = "";
    $("#bar").style.width = `${(current / questions.length) * 100}%`;
    nextBtn.classList.add("hidden");
    item.o.forEach((text, i) => {
      const b = document.createElement("button");
      b.type = "button";
      b.className = "option";
      b.textContent = text;
      b.addEventListener("click", () => answer(i));
      $("#options").appendChild(b);
    });
  };

  const answer = (choice) => {
    const correct = questions[current].a;
    const buttons = $$(".option");
    buttons.forEach((b) => (b.disabled = true));
    buttons[correct].classList.add("correct");
    if (choice === correct) {
      score++;
      $("#quizResult").textContent = "Correct!";
    } else {
      buttons[choice].classList.add("wrong");
      $("#quizResult").textContent = "Not quite. The right answer is highlighted.";
    }
    nextBtn.textContent = current === questions.length - 1 ? "See score" : "Next question";
    nextBtn.classList.remove("hidden");
  };

  let finished = false;
  nextBtn.addEventListener("click", () => {
    if (finished) {
      current = 0; score = 0; finished = false;
      show();
      return;
    }
    current++;
    if (current < questions.length) return show();
    finished = true;
    $("#question").textContent = "Quiz complete";
    $("#options").innerHTML = "";
    $("#bar").style.width = "100%";
    $("#quizResult").textContent = `You scored ${score} out of ${questions.length}.`;
    nextBtn.textContent = "Try again";
  });
  show();
}
