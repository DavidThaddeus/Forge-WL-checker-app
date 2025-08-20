"use strict";

const form = document.querySelector(".checkForm");
const searchBar = document.querySelector(".searchBar");
const outputText = document.querySelector("#outputText");
const hiddenOutput = document.querySelector(".hiddenOutput");
const closeOutput = document.querySelector(".closeOutput");
const legacyClick = document.querySelector(".findText") || document.querySelector(".findButton");
const forgeLogo = document.getElementById("forgeLogo");

const allowlistedAddresses = new Set([
  "0x83efd965ee63eaBcC06B6ab825846064654a5461",
  "0xef0841b652c0c718d472571c9899560aee3ca492",
]);

function isLikelyEthAddress(value) {
  return /^0x[a-fA-F0-9]{40}$/.test(value);
}

function normalizeAddress(value) {
  return value.trim();
}

function handleCheck(event) {
  if (event) event.preventDefault();
  hiddenOutput.classList.remove("hiddenOutput");
  const input = normalizeAddress(searchBar.value);
  if (input === "") {
    outputText.innerText = "The field can't be empty, please enter your address";
    return;
  }
  if (!isLikelyEthAddress(input)) {
    outputText.innerText = "Invalid address format. Enter a valid 0x... address";
    return;
  }
  if (allowlistedAddresses.has(input)) {
    outputText.innerText = "Congrats! Your address is on the ForgeList, See you on mint Day";
  } else {
    outputText.innerText = "Oops! Your Address isn't ForgeListed yet,\nKindly create a ticket in the Discord if you think this is a mistake...";
  }
}

if (form) {
  form.addEventListener("submit", handleCheck);
}

document.querySelectorAll(".findText, .findButton").forEach(function(btn){
  btn.addEventListener("click", handleCheck);
});

searchBar.addEventListener("keydown", function (e) {
  if (e.key === "Enter") handleCheck(e);
});

closeOutput.addEventListener("click", function () {
  hiddenOutput.classList.add("hiddenOutput");
});

// Cursor-follow hover effect for the Forge logo
if (forgeLogo) {
  const maxTiltDeg = 12;
  const maxTranslate = 10; // px

  function handleMove(e) {
    const rect = forgeLogo.getBoundingClientRect();
    const cx = rect.left + rect.width / 2;
    const cy = rect.top + rect.height / 2;
    const dx = e.clientX - cx;
    const dy = e.clientY - cy;

    const nx = dx / (rect.width / 2);
    const ny = dy / (rect.height / 2);

    const clampedX = Math.max(-1, Math.min(1, nx));
    const clampedY = Math.max(-1, Math.min(1, ny));

    const rotateX = (-clampedY) * maxTiltDeg;
    const rotateY = (clampedX) * maxTiltDeg;
    const translateX = clampedX * maxTranslate;
    const translateY = clampedY * maxTranslate;

    forgeLogo.style.transform = `translate3d(${translateX}px, ${translateY}px, 0) rotateX(${rotateX}deg) rotateY(${rotateY}deg)`;
  }

  function resetTransform() {
    forgeLogo.style.transform = "translate3d(0,0,0) rotateX(0) rotateY(0)";
  }

  forgeLogo.addEventListener("mousemove", handleMove);
  forgeLogo.addEventListener("mouseleave", resetTransform);
  forgeLogo.addEventListener("touchmove", function (e) {
    if (e.touches && e.touches[0]) {
      handleMove(e.touches[0]);
    }
  }, { passive: true });
  forgeLogo.addEventListener("touchend", resetTransform, { passive: true });
}
