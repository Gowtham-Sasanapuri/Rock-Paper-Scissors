document.addEventListener("DOMContentLoaded", () => {
  let choices = ["rock", "paper", "scissors"];
  let choiceImages = document.querySelectorAll(".comp_ch .choices img");
  let comp_ch_src;
  let humanChoiceImg = document.querySelector(".result .hfinal");
  let computerChoiceImg = document.querySelector(".result .cfinal");
  let images = document.querySelectorAll(".comp_ch .choices img");
  document.querySelectorAll(".human_ch .choices img").forEach((img) => {
    img.addEventListener("click", () => {
      let human_ch = img.alt.toLowerCase();
      let human_ch_src = img.src;
      playGame(human_ch, human_ch_src);
    });
  });
  function playGame(hch, hch_src) {
    let comp_ch = getRandomChoice(0, 2);
    comp_ch_src = getImageSource(comp_ch);
    uplod_Images(hch_src, comp_ch_src);
    update_Choices(hch,comp_ch);
    determine_Winner(hch, comp_ch);
  }
  function getRandomChoice(min, max) {
    let index = Math.floor(min + Math.random() * (max + 1 - min));
    return choices[index];
  }
  function getImageSource(cch) {
    for (let i = 0; i < images.length; i++) {
      if (cch === images[i].alt.toLowerCase()) {
        return images[i].src;
      }
    }
    return null;
  }
  function determine_Winner(hch, cch) {
    if (hch === cch) {
      setTimeout(() => alert(" It's a Tie "), 500);
    } else if (
      (hch === "scissors" && cch === "paper") ||
      (hch === "paper" && cch === "rock") ||
      (hch === "rock" && cch === "scissors")
    ) {
      setTimeout(() => alert("You Won the Game"), 500);
    } else {
      setTimeout(() => alert("Computer Won the Game"), 500);
    }
  }
  function uplod_Images(hsrc, csrc) {
    humanChoiceImg.src = hsrc;
    computerChoiceImg.src = csrc;
  }
  function update_Choices(hch,cch){
    let hchc = document.querySelector(".human_ch").lastChild;
    let cchc = document.querySelector(".comp_ch").firstChild;
    hchc.textContent = hchc.textContent.slice(0,30)+hch;
    cchc.textContent = cchc.textContent.slice(0,30)+cch;
  }
});
