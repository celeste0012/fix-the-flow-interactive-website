// download link

// 1. vind alle buttons en links

const downloadRegular = document.querySelector(".download-regular")
const downloadLine = document.querySelector(".download-line")
const downloadFill = document.querySelector(".download-fill")
const downloadDiapositive = document.querySelector(".download-diapositive")

downloadRegular.classList.add("viewable")

const buttonRegular = document.querySelector("button.regular")
const buttonLine = document.querySelector("button.line")
const buttonFill = document.querySelector("button.fill")
const buttonDiapositive = document.querySelector("button.diapositive")

// voor copy button
// 1. vindt alle copy buttons en pre's

const copyRegular = document.querySelector(".copy-regular")
const copyLine = document.querySelector(".copy-line")
const copyFill = document.querySelector(".copy-fill")
const copyDiapositve = document.querySelector(".copy-diapositive")

copyRegular.classList.add("viewable")

const codeRegular = document.querySelector(".code-regular")
const codeLine = document.querySelector(".code-line")
const codeFill = document.querySelector(".code-fill")
const codeDiapositive = document.querySelector(".code-diapositive")

codeRegular.classList.add("viewable")

// 2. luister naar klik event op elke button

buttonRegular.addEventListener('click' , regularVisible)
buttonLine.addEventListener('click' , lineVisible)
buttonFill.addEventListener('click' , fillVisible)
buttonDiapositive.addEventListener('click' , diapositiveVisible)

// 3. Haal van elke download behalve degene geselecteerd, de class viewable eraf, en bij degeen geselecteerd, erop

function regularVisible() {
// de download
downloadRegular.classList.add("viewable")
downloadLine.classList.remove("viewable")
downloadFill.classList.remove("viewable")
downloadDiapositive.classList.remove("viewable")
// de kopiëer
copyRegular.classList.add("viewable")
copyLine.classList.remove("viewable")
copyFill.classList.remove("viewable")
copyDiapositve.classList.remove("viewable")
// de pre
codeRegular.classList.add("viewable")
codeLine.classList.remove("viewable")
codeFill.classList.remove("viewable")
codeDiapositive.classList.remove("viewable")
}

function lineVisible() {
downloadRegular.classList.remove("viewable")
downloadLine.classList.add("viewable")
downloadFill.classList.remove("viewable")
downloadDiapositive.classList.remove("viewable")

copyRegular.classList.remove("viewable")
copyLine.classList.add("viewable")
copyFill.classList.remove("viewable")
copyDiapositve.classList.remove("viewable")

codeRegular.classList.remove("viewable")
codeLine.classList.add("viewable")
codeFill.classList.remove("viewable")
codeDiapositive.classList.remove("viewable")
}

function fillVisible() {
downloadRegular.classList.remove("viewable")
downloadLine.classList.remove("viewable")
downloadFill.classList.add("viewable")
downloadDiapositive.classList.remove("viewable")

copyRegular.classList.remove("viewable")
copyLine.classList.remove("viewable")
copyFill.classList.add("viewable")
copyDiapositve.classList.remove("viewable")

codeRegular.classList.remove("viewable")
codeLine.classList.remove("viewable")
codeFill.classList.add("viewable")
codeDiapositive.classList.remove("viewable")
}

function diapositiveVisible() {
downloadRegular.classList.remove("viewable")
downloadLine.classList.remove("viewable")
downloadFill.classList.remove("viewable")
downloadDiapositive.classList.add("viewable")

copyRegular.classList.remove("viewable")
copyLine.classList.remove("viewable")
copyFill.classList.remove("viewable")
copyDiapositve.classList.add("viewable")

codeRegular.classList.remove("viewable")
codeLine.classList.remove("viewable")
codeFill.classList.remove("viewable")
codeDiapositive.classList.add("viewable")
}


// copy button, echte kopiëer functie