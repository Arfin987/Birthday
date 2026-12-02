// ===================== QUICK PERSONALISATION =====================
// Edit these values to customise the birthday page.
const SETTINGS = {
  name: "Fatima",
  birthday: "2026-12-03T00:00:00", // local time; change year/date if reusing
  intro: "A little page for a wonderful person. May your day feel as special as you are.",
  musicFile: "media/birthday-music.mpeg"
};

const $ = (id) => document.getElementById(id);
const typedMessage = $("typedMessage");
let typeIndex = 0;
(function typeIntro(){
  if (typeIndex < SETTINGS.intro.length) {
    typedMessage.textContent += SETTINGS.intro.charAt(typeIndex++);
    setTimeout(typeIntro, 34);
  }
})();

// Starry background particles
const sky = $("sky");
for (let i = 0; i < 75; i++) {
  const star = document.createElement("i");
  star.className = "particle";
  star.style.left = Math.random() * 100 + "%";
  star.style.top = Math.random() * 100 + "%";
  star.style.animationDelay = Math.random() * 4 + "s";
  star.style.animationDuration = 2 + Math.random() * 4 + "s";
  sky.appendChild(star);
}

// Birthday countdown. It counts to the configured local midnight.
const targetDate = new Date(SETTINGS.birthday).getTime();
function updateCountdown(){
  let remaining = targetDate - Date.now();
  if (remaining <= 0) {
    ["days","hours","minutes","seconds"].forEach(id => $(id).textContent = "00");
    $("countdownCaption").textContent = "It's your day, Fatima! Let the celebrations begin. ✨";
    if (!window.birthdayCelebrationStarted) {
      window.birthdayCelebrationStarted = true;
      launchConfetti(180);
    }
    return;
  }
  const days = Math.floor(remaining / 86400000); remaining %= 86400000;
  const hours = Math.floor(remaining / 3600000); remaining %= 3600000;
  const minutes = Math.floor(remaining / 60000); remaining %= 60000;
  const seconds = Math.floor(remaining / 1000);
  $("days").textContent = String(days).padStart(2,"0");
  $("hours").textContent = String(hours).padStart(2,"0");
  $("minutes").textContent = String(minutes).padStart(2,"0");
  $("seconds").textContent = String(seconds).padStart(2,"0");
}
updateCountdown(); setInterval(updateCountdown, 1000);

// Scroll to the surprise
$("openSurprise").addEventListener("click", () => $("countdown").scrollIntoView({behavior:"smooth"}));

// Music: browsers require a user gesture before audio can play.
const music = $("birthdayMusic");
music.src = SETTINGS.musicFile;
$("musicToggle").addEventListener("click", async () => {
  try {
    if (music.paused) { await music.play(); $("musicToggle").textContent = "♫"; }
    else { music.pause(); $("musicToggle").textContent = "♪"; }
  } catch { alert("Add an MP3 file to media/birthday-music.mp3, then tap the music button again."); }
});

// Light/dark theme
$("themeToggle").addEventListener("click", () => {
  document.body.classList.toggle("light");
  $("themeToggle").textContent = document.body.classList.contains("light") ? "☾" : "☼";
});

// Candle interaction
let candlesLeft = 3;
document.querySelectorAll(".flame").forEach(candle => candle.addEventListener("click", () => {
  if (candle.classList.contains("out")) return;
  candle.classList.add("out"); candlesLeft--;
  if (candlesLeft === 0) {
    $("cakeResult").textContent = "Wish made! May it come true, Fatima. ✨";
    launchConfetti(100);
  } else $("cakeResult").textContent = `${candlesLeft} candle${candlesLeft===1?"":"s"} left. Keep going!`;
}));

// Photo lightbox. Add actual images to /images using the filenames below.
const captions = ["A favourite moment", "That unforgettable day", "More reasons to smile"];
document.querySelectorAll(".photo-card").forEach((card, index) => card.addEventListener("click", () => {
  const imagePath = card.dataset.photo;
  const img = $("lightboxImage");
  img.onerror = () => {
    img.removeAttribute("src");
    img.alt = "Add " + imagePath + " to your website's images folder to show this memory.";
    $("lightboxCaption").textContent = "Add " + imagePath + " to your website folder to display this photo.";
  };
  img.src = imagePath;
  $("lightboxCaption").textContent = captions[index];
  $("lightbox").hidden = false;
}));
function closeLightbox(){ $("lightbox").hidden = true; $("lightboxImage").removeAttribute("src"); }
$("closeLightbox").addEventListener("click", closeLightbox);
$("lightbox").addEventListener("click", e => { if(e.target === $("lightbox")) closeLightbox(); });

// Gift and hidden note
$("giftButton").addEventListener("click", () => {
  $("giftButton").classList.toggle("open");
  $("giftMessage").hidden = false;
  $("giftMessage").scrollIntoView({behavior:"smooth",block:"center"});
  launchConfetti(45);
});
$("showSecret").addEventListener("click", () => { $("secretNote").hidden = !$("secretNote").hidden; });

// A small editable birthday quiz
const questions = [
  {q:"Pick your perfect birthday vibe:", a:["A cosy day with favourite people","A big adventure somewhere new","Cake, music and lots of laughter"], result:"Whatever your vibe, may this birthday be exactly what your heart wants!"},
  {q:"Choose a superpower for the year ahead:", a:["Making every dream happen","Finding joy in little things","Spreading happiness everywhere"], result:"A pretty perfect superpower for a pretty wonderful person."},
  {q:"What should the year bring you most?", a:["Peace and happiness","Success and new adventures","Love and unforgettable memories"], result:"Here's to a year full of all three. You deserve it, Fatima! ✨"}
];
let quizIndex = 0;
function renderQuiz(){
  const q = questions[quizIndex];
  $("quizCount").textContent = `QUESTION ${quizIndex+1} OF ${questions.length}`;
  $("quizQuestion").textContent = q.q;
  $("quizResult").textContent = "";
  $("quizOptions").innerHTML = "";
  q.a.forEach(answer => {
    const button = document.createElement("button");
    button.className = "quiz-option"; button.textContent = answer;
    button.addEventListener("click", () => {
      $("quizResult").textContent = q.result;
      $("quizOptions").querySelectorAll("button").forEach(b => b.disabled = true);
      button.style.borderColor = "#e8c98e";
      if (quizIndex < questions.length - 1) {
        const next = document.createElement("button");
        next.className = "btn btn-gold"; next.textContent = "Next question →";
        next.addEventListener("click", () => { quizIndex++; renderQuiz(); });
        $("quizOptions").appendChild(next);
      } else {
        const again = document.createElement("button");
        again.className = "btn btn-gold"; again.textContent = "Play again ↻";
        again.addEventListener("click", () => { quizIndex=0; renderQuiz(); });
        $("quizOptions").appendChild(again);
      }
    });
    $("quizOptions").appendChild(button);
  });
}
renderQuiz();

// Guestbook / wishes. localStorage means this demo saves only on this device/browser.
// A shared multi-visitor wall needs a database + backend (see setup guide).
const WISH_KEY = "fatimaBirthdayWishes";
function getWishes(){ try{return JSON.parse(localStorage.getItem(WISH_KEY)||"[]");}catch{return [];} }
function renderWishes(){
  $("wishesList").innerHTML = "";
  getWishes().slice().reverse().forEach(wish => {
    const card = document.createElement("article"); card.className = "wish-card";
    const name = document.createElement("b"); name.textContent = wish.name;
    const message = document.createElement("span"); message.textContent = wish.message;
    card.append(name,message); $("wishesList").appendChild(card);
  });
}
$("wishForm").addEventListener("submit", e => {
  e.preventDefault();
  const name = $("wishName").value.trim(), message = $("wishText").value.trim();
  if(!name || !message) return;
  const wishes = getWishes(); wishes.push({name,message});
  localStorage.setItem(WISH_KEY, JSON.stringify(wishes));
  $("wishForm").reset(); renderWishes();
});
renderWishes();

// Confetti celebration
const canvas = $("confettiCanvas"), ctx = canvas.getContext("2d");
let confetti = [], animationId;
function resizeCanvas(){ canvas.width=innerWidth*devicePixelRatio; canvas.height=innerHeight*devicePixelRatio; ctx.setTransform(devicePixelRatio,0,0,devicePixelRatio,0,0); }
resizeCanvas(); addEventListener("resize",resizeCanvas);
function launchConfetti(amount=120){
  const palette=["#f4dca9","#d88ea8","#b7a1d4","#fff0d0","#89b9ae"];
  for(let i=0;i<amount;i++) confetti.push({x:innerWidth/2+(Math.random()-.5)*180,y:innerHeight*.35+(Math.random()-.5)*100,vx:(Math.random()-.5)*8,vy:Math.random()*-8-2,size:4+Math.random()*6,rot:Math.random()*6,color:palette[Math.floor(Math.random()*palette.length)],life:100+Math.random()*70});
  if(!animationId) animateConfetti();
}
function animateConfetti(){
  ctx.clearRect(0,0,innerWidth,innerHeight);
  confetti=confetti.filter(p=>p.life-->0 && p.y<innerHeight+30);
  confetti.forEach(p=>{p.x+=p.vx;p.y+=p.vy;p.vy+=.16;p.rot+=.1;ctx.save();ctx.translate(p.x,p.y);ctx.rotate(p.rot);ctx.fillStyle=p.color;ctx.fillRect(-p.size/2,-p.size/2,p.size,p.size*.65);ctx.restore();});
  if(confetti.length) animationId=requestAnimationFrame(animateConfetti);
  else {cancelAnimationFrame(animationId);animationId=null;ctx.clearRect(0,0,innerWidth,innerHeight);}
}
$("celebrateButton").addEventListener("click",()=>launchConfetti(240));

// Sharing helpers
$("whatsappShare").addEventListener("click",()=>{
  const url=location.href;
  const text=encodeURIComponent("A little birthday surprise for you, Fatima! 🎂✨ "+url);
  window.open("https://wa.me/?text="+text,"_blank","noopener");
});
$("copyLink").addEventListener("click",async()=>{
  try{await navigator.clipboard.writeText(location.href);$("copyLink").textContent="Link copied ✓";}
  catch{$("copyLink").textContent="Copy this page URL from your browser";}
});
