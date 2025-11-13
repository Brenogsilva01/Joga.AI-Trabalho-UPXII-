// ====== Config ======
// Altere para o endereço do seu backend Java (Spring Boot)
const API_URL = "http://localhost:8080";
// Altere para o endereço do seu site (para o QR Code e link abaixo da imagem)
const SITE_URL = "https://www.figma.com/design/FZbFhAXrx7c9Vn1uAzA3YD/Sem-t%C3%ADtulo?node-id=0-1&p=f&t=VWBFHtdmh2xoPlIb-0";

// ====== Navbar mobile ======
const menuBtn = document.getElementById("menuBtn");
const mobileMenu = document.getElementById("mobileMenu");
function toggleMenu(){ mobileMenu.classList.toggle("hidden"); }
if(menuBtn){ menuBtn.addEventListener("click", toggleMenu); }

// ====== QR Code dinâmico ======
const qrImg = document.getElementById("qrImg");
const siteLink = document.getElementById("siteLink");
if(qrImg && siteLink){
  const qrURL = "https://api.qrserver.com/v1/create-qr-code/?size=180x180&data=" + encodeURIComponent(SITE_URL);
  qrImg.src = qrURL;
  siteLink.href = "https://www.figma.com/design/FZbFhAXrx7c9Vn1uAzA3YD/Sem-t%C3%ADtulo?node-id=0-1&p=f&t=VWBFHtdmh2xoPlIb-0";
  siteLink.textContent = "https://www.figma.com/design/FZbFhAXrx7c9Vn1uAzA3YD/Sem-t%C3%ADtulo?node-id=0-1&p=f&t=VWBFHtdmh2xoPlIb-0";
}

// ====== Formulário ======
const form = document.getElementById("form");
const ok = document.getElementById("ok");
const err = document.getElementById("err");
const apiSpan = document.getElementById("apiSpan");
const year = document.getElementById("year");

if(apiSpan) apiSpan.textContent = API_URL;
if(year) year.textContent = new Date().getFullYear();

function isValidEmail(v){ return /[^@\s]+@[^@\s]+\.[^@\s]+/.test(v); }

if(form){
  form.addEventListener("submit", async (e) => {
    e.preventDefault();
    ok.classList.add("hidden");
    err.classList.add("hidden");
    err.textContent = "";

    const name = document.getElementById("name").value.trim();
    const email = document.getElementById("email").value.trim();
    const address = document.getElementById("address").value.trim();
    const notes = document.getElementById("notes").value.trim();

    if(!name || !isValidEmail(email) || address.length < 8){
      err.textContent = "Verifique: nome, e-mail válido e endereço (mín. 8 caracteres).";
      err.classList.remove("hidden");
      return;
    }

    try {
      const res = await fetch(API_URL + "/api/registrations", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ name, email, address, notes })
      });
      if(!res.ok){
        const txt = await res.text();
        throw new Error(txt || "Falha ao enviar cadastro.");
      }
      ok.classList.remove("hidden");
      form.reset();
    } catch (e){
      err.textContent = e.message || "Erro ao enviar cadastro.";
      err.classList.remove("hidden");
    }
  });
}
