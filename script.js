// ================= VEHICLES DATA =================
let vehicles = [
  {id:1,type:"bus",name:"Super Bus",price:500,img:"bus3.png"},
  {id:2,type:"bus",name:"Express Bus",price:600,img:"bus2.png"},
  {id:3,type:"train",name:"Superfast Train",price:800,img:"train.png"},
  {id:4,type:"train",name:"Express Train",price:900,img:"train2.png"},
  {id:5,type:"flight",name:"Air India",price:3000,img:"flight2.png"},
  {id:6,type:"flight",name:"IndiGo",price:3500,img:"flight.png"}
];

// ================= SEARCH VEHICLES =================
document.getElementById("ticketForm")?.addEventListener("submit", function(e){
  e.preventDefault();

  let type = document.getElementById("transportType").value;
  let from = document.getElementById("from").value;
  let to = document.getElementById("to").value;
  let amount = document.getElementById("amount").value;
  let date = document.getElementById("date").value;
  let time = document.getElementById("time").value;

  if(!amount){ alert("Enter amount!"); return; }

  // Save data to localStorage
  localStorage.setItem("from", from);
  localStorage.setItem("to", to);
  localStorage.setItem("ticketAmount", amount);
  localStorage.setItem("date", date);
  localStorage.setItem("time", time);

  let list = document.getElementById("vehicleList");
  list.innerHTML = "";

  let result = vehicles.filter(v => v.type === type);

  result.forEach(v=>{
    list.innerHTML += `
      <div class="vehicle-card">
        <img src="${v.img}" width="120" alt="${v.name}">
        <h3>${v.name}</h3>
        <p>${from} → ${to}</p>
        <p>Price: ₹${v.price}</p>
      </div>
    `;
  });

  // Redirect to seat page after a short delay
  setTimeout(() => { window.location.href = "seat.html"; }, 1000);
});

// ================= SEAT PAGE =================
if(document.body.classList.contains("seat-page")){
  const seats = document.querySelectorAll(".seat");
  const confirmBtn = document.getElementById("confirmBtn");
  const clickSound = document.getElementById("successAudio");

  seats.forEach(seat => {
    seat.addEventListener("click", () => {
      seat.classList.toggle("selected");

      if(clickSound){
        clickSound.currentTime = 0;
        clickSound.play().catch(err => console.log("Audio blocked:", err));
      }

      const selected = document.querySelectorAll(".seat.selected");
      confirmBtn.style.display = selected.length > 0 ? "block" : "none";
    });
  });

  confirmBtn?.addEventListener("click", () => {
    const selected = document.querySelectorAll(".seat.selected");
    const seatNumbers = Array.from(selected).map(s => s.innerText);
    localStorage.setItem("seats", seatNumbers.join(", "));

    if(clickSound){
      clickSound.currentTime = 0;
      clickSound.play().catch(err => console.log("Audio blocked:", err));
    }

    window.location.href = "ticket.html";
  });
}

// ================= TICKET PAGE =================
if(document.body.classList.contains("ticket-page")){
  window.onload = function(){
    const from = localStorage.getItem("from") || "-";
    const to = localStorage.getItem("to") || "-";
    const seats = localStorage.getItem("seats") || "-";
    const date = localStorage.getItem("date") || "-";
    const time = localStorage.getItem("time") || "-";
    const amount = localStorage.getItem("ticketAmount") || "0";

    document.getElementById("fromMain").innerText = from;
    document.getElementById("toMain").innerText = to;
    document.getElementById("seatsMain").innerText = seats;
    document.getElementById("dateMain").innerText = date;
    document.getElementById("timeMain").innerText = time;
    document.getElementById("amountMain").innerText = "₹" + amount;
    document.getElementById("finalAmountMain").innerText = "₹" + amount;

    // Play success sound + trigger confetti once on click
    const audio = new Audio("success.mp3");
    function celebrate(){
      audio.currentTime = 0;
      audio.play().catch(err => console.log("Audio blocked:", err));
      createConfetti();
      document.removeEventListener("click", celebrate);
    }
    document.addEventListener("click", celebrate);
  };
}

// ================= CONFETTI FUNCTION =================
function createConfetti(){
  const colors = ["#ff3c3c","#3cff3c","#3c3cff","#ffff3c","#ff3cff","#3cffff"];
  for(let i=0;i<50;i++){
    const conf = document.createElement("div");
    conf.classList.add("confetti");
    conf.style.left = Math.random()*window.innerWidth + "px";
    conf.style.backgroundColor = colors[Math.floor(Math.random()*colors.length)];
    conf.style.animationDuration = (2 + Math.random()*3) + "s";
    conf.style.width = (5 + Math.random()*10) + "px";
    conf.style.height = (10 + Math.random()*20) + "px";
    conf.style.transform = `rotate(${Math.random()*360}deg)`;
    document.body.appendChild(conf);

    conf.addEventListener("animationend", ()=> conf.remove());
  }
}
