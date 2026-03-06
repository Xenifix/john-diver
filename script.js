const iImie = document.querySelector("#imie");
const iEmail = document.querySelector("#email");
const iWiadomosc = document.querySelector("#wiadomosc");
const bWyslij = document.querySelector("#wyslij");
const komunikat = document.querySelector("#komunikat");


bWyslij.addEventListener("click", () => {
  const imie = iImie.value;
  const email = iEmail.value;
  const wiadomosc = iWiadomosc.value;

  if(imie.trim() === ""){
    komunikat.textContent = "Missing name!";
    return
  }

  if(email.trim() === "") {
    komunikat.textContent = "Missing email!";
    return
  }

  if(!email.includes("@")) {
    komunikat.textContent = "Invalid email!";
    return
}

  if(wiadomosc.trim() === "") {
    komunikat.textContent = "Missing message";
    return
  }

  komunikat.textContent = "Thank you for message!"
  iImie.value = "";
  iEmail.value = "";
  iWiadomosc.value = "";
})