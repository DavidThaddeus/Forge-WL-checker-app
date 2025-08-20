"use strict";

const form = document.querySelector(".checkForm");
const searchBar = document.querySelector(".searchBar");
const outputText = document.querySelector("#outputText");
const hiddenOutput = document.querySelector(".hiddenOutput");
const closeOutput = document.querySelector(".closeOutput");
const legacyClick = document.querySelector(".findText") || document.querySelector(".findButton");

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

const logo = document.querySelector(".logo");
let isHovering = false;

logo.addEventListener("mouseenter", () => {
  isHovering = true;
});

logo.addEventListener("mouseleave", () => {
  isHovering = false;
  logo.style.transform = "perspective(1000px) rotateX(0deg) rotateY(0deg)";
});

logo.addEventListener("mousemove", (e) => {
  if (!isHovering) return;
  
  const rect = logo.getBoundingClientRect();
  const centerX = rect.left + rect.width / 2;
  const centerY = rect.top + rect.height / 2;
  
  const mouseX = e.clientX - centerX;
  const mouseY = e.clientY - centerY;
  
  const rotateX = (mouseY / (rect.height / 2)) * -15;
  const rotateY = (mouseX / (rect.width / 2)) * 15;
  
  logo.style.transform = `perspective(1000px) rotateX(${rotateX}deg) rotateY(${rotateY}deg)`;
});
