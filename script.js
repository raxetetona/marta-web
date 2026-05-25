const button = document.getElementById("openLetter");
const letter = document.getElementById("letter");

button.addEventListener("click", () => {
  letter.classList.toggle("hidden");
});

window.addEventListener("click", () => {
  const music = document.getElementById("music");
  if (music) {
    music.play();
  }
});

const starsContainer = document.getElementById("stars");

const symbols = ["⊹", "₊", "˚", "·", "✧", "݁"];

for (let i = 0; i < 80; i++) {
  const star = document.createElement("span");

  star.classList.add("star");
  star.textContent = symbols[Math.floor(Math.random() * symbols.length)];

  star.style.left = Math.random() * 100 + "vw";
  star.style.top = Math.random() * 100 + "vh";
  star.style.fontSize = Math.random() * 12 + 10 + "px";
  const duration = Math.random() * 25 + 25;

star.style.animationDuration = duration + "s";
star.style.animationDelay = -(Math.random() * duration) + "s";

  starsContainer.appendChild(star);
}



const memories = [
  {
    image: "fotos/foto1.jpg",
    text: "una de mis partes favoritas de mi galería"
  },
  {
    image: "fotos/foto2.jpg",
    text: "este día vive gratis en mi cabeza"
  },
  {
    image: "fotos/foto3.jpg",
    text: "ojalá poder volver aquí cinco minutos"
  },
  {
    image: "fotos/foto4.jpg",
    text: "contigo hasta los días normales se sienten especiales"
  },
  {
    image: "fotos/foto5.jpg",
    text: "gracias por hacer que todo pese un poco menos"
  },
  {
    image: "fotos/foto6.jpg",
    text: "mi persona para reírme de absolutamente todo"
  },
  {
    image: "fotos/foto7.jpg",
    text: "hay momentos que no cambiaría por nada"
  },
  {
    image: "fotos/foto8.jpg",
    text: "esta foto me da mucha nostalgia"
  },
  {
    image: "fotos/foto9.jpg",
    text: "aquí seguramente no sabíamos la que se venía"
  },
  {
    image: "fotos/foto10.jpg",
    text: "me alegra muchísimo haberte encontrado"
  }
  
];
/*
const gallery = document.getElementById("gallery");

memories.forEach((memory, index) => {
  const section = document.createElement("section");
  section.classList.add("memory");

  section.innerHTML = `
    <div class="photo-card">
      <img src="${memory.image}" alt="recuerdo ${index + 1}">
    </div>
    <p>${memory.text}</p>
  `;

  gallery.appendChild(section);
});

const memorySections = document.querySelectorAll(".memory");

const observer = new IntersectionObserver((entries) => {
  entries.forEach(entry => {
    if (entry.isIntersecting) {
      entry.target.classList.add("show");
    }
  });
}, {
  threshold: 0.2
});

memorySections.forEach(section => {
  observer.observe(section);
});*/
const gallery = document.getElementById("gallery");

for (let i = 1; i <= 30; i++) {
  const section = document.createElement("section");
  section.classList.add("memory");

  section.innerHTML = `
    <div class="photo-card">
      <img 
        src="fotos/foto${i}.jpg" 
        alt="recuerdo ${i}"
        onerror="this.parentElement.innerHTML='No se encontró fotos/foto${i}.jpg'"
      >
    </div>
  `;

  gallery.appendChild(section);
}

const memorySections = document.querySelectorAll(".memory");

const observer = new IntersectionObserver((entries) => {
  entries.forEach(entry => {
    if (entry.isIntersecting) {
      entry.target.classList.add("show");
    }
  });
}, {
  threshold: 0.2
});

memorySections.forEach(section => {
  observer.observe(section);
});


const introScreen = document.getElementById("introScreen");
const startButton = document.getElementById("startButton");
const music = document.getElementById("music");

startButton.addEventListener("click", () => {
  if (music) {
    music.play();
  }

  introScreen.classList.add("hide");
});