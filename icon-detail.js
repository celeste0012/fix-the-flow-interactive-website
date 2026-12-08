// download link

// 1. vind alle buttons en links

const downloadRegular = document.querySelector(".download-regular")
const downloadLine = document.querySelector(".download-line")
const downloadFill = document.querySelector(".download-fill")
const downloadDiapositive = document.querySelector(".download-diapositive")

downloadRegular.classList.add("viewable")
console.log(downloadRegular)

const buttonRegular = document.querySelector("button.regular")
const buttonLine = document.querySelector("button.line")
const buttonFill = document.querySelector("button.fill")
const buttonDiapositive = document.querySelector("button.diapositive")

// 2. luister naar klik event op elke button

buttonRegular.addEventListener('click' , regularVisible)
buttonLine.addEventListener('click' , lineVisible)
buttonFill.addEventListener('click' , fillVisible)
buttonDiapositive.addEventListener('click' , diapositiveVisible)

// 3. Haal van elke download behalve degene geselecteerd, de class viewable eraf, en bij degeen geselecteerd, erop

function regularVisible() {
downloadRegular.classList.add("viewable")
downloadLine.classList.remove("viewable")
downloadFill.classList.remove("viewable")
downloadDiapositive.classList.remove("viewable")
}

function lineVisible() {
downloadRegular.classList.remove("viewable")
downloadLine.classList.add("viewable")
downloadFill.classList.remove("viewable")
downloadDiapositive.classList.remove("viewable")
}

function fillVisible() {
downloadRegular.classList.remove("viewable")
downloadLine.classList.remove("viewable")
downloadFill.classList.add("viewable")
downloadDiapositive.classList.remove("viewable")
}

function diapositiveVisible() {
downloadRegular.classList.remove("viewable")
downloadLine.classList.remove("viewable")
downloadFill.classList.remove("viewable")
downloadDiapositive.classList.add("viewable")
}