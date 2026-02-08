const noBtn = document.getElementById("noBtn");
const yesBtn = document.getElementById("yesBtn");
const question = document.getElementById("question");
const finalDiv = document.getElementById("final");
const mainGif = document.getElementById("mainGif");

// BUBU AND DUDU GIF (DITO)
const noGifs = [
  "bubu-dudu-sseeyall.gif", // initial
  "bubu-dudu-sseeyall (1).gif",
  "bubu-dudu-sseeyall.gif",
  "dudu-cry-hay-nako-reika.gif",
  "bubu-dudu-seeyall.gif"  // unlock YES
];

// Messages for each No click
const messages = [
  "are you sure?😢",
  "bakit no?💔",
  "please, think again po😢",
  "last chance🥺",
  "okay fine… you win😔"
];

let noClickCount = 0;

// NO button logic
noBtn.addEventListener("click", () => {
  if (noClickCount < noGifs.length - 1) {
    mainGif.src = noGifs[noClickCount + 1];
    question.textContent = messages[noClickCount];
    noClickCount++;
  }

  if (noClickCount === noGifs.length - 1) {
    yesBtn.disabled = false;
  }
});

// YES button teasing logic
const yesStages = [
  {text: "are you REALLY sure?🥺"},
  {text: "ahis is your last chance😭"},
  {text: "YAYYYY💕 I LOVE YOUUU, MARIA🥰"}
];

let yesClickCount = 0;

yesBtn.addEventListener("click", () => handleYesClick(yesBtn));

function handleYesClick(button) {
  yesClickCount++;

  if (yesClickCount < yesStages.length - 1) {
    // Hide current YES button
    button.style.display = "none";

    // Create new YES button
    const newYes = document.createElement("button");
    newYes.textContent = "YES";
    newYes.className = "yesBtnNew";
    document.querySelector(".buttons").appendChild(newYes);

    // Update text
    question.textContent = yesStages[yesClickCount - 1].text;

    // Add click event
    newYes.addEventListener("click", () => handleYesClick(newYes));
  } else {
    // Final stage: show final screen
    document.querySelector(".buttons").style.display = "none";
    mainGif.style.display = "none";
    question.style.display = "none";
    finalDiv.classList.remove("hidden");
  }
}
