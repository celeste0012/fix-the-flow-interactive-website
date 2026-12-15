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
// de button highlight
buttonRegular.classList.add("highlighted")
buttonLine.classList.remove("highlighted")
buttonFill.classList.remove("highlighted")
buttonDiapositive.classList.remove("highlighted")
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

buttonRegular.classList.remove("highlighted")
buttonLine.classList.add("highlighted")
buttonFill.classList.remove("highlighted")
buttonDiapositive.classList.remove("highlighted")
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

buttonRegular.classList.remove("highlighted")
buttonLine.classList.remove("highlighted")
buttonFill.classList.add("highlighted")
buttonDiapositive.classList.remove("highlighted")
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

buttonRegular.classList.remove("highlighted")
buttonLine.classList.remove("highlighted")
buttonFill.classList.remove("highlighted")
buttonDiapositive.classList.add("highlighted")
}


// copy button, echte kopiëer functie

// 2. add event listener
copyRegular.addEventListener('click' , copyCodeRegular)
copyLine.addEventListener('click' , copyCodeLine)
copyFill.addEventListener('click' , copyCodeFill)
copyDiapositve.addEventListener('click' , copyCodeDiapositive)

//3. kopiëer de code

function copyCodeRegular() {
    navigator.clipboard.writeText(codeRegular.textContent)
}

// navigator: verwijst naar waar clipboard in zit
// clipboard: de locatie waar het in komt, dit is waar alles wat je kopiëert in komt te staan
// writeText(): schrijft de text die in de haakjes staat
// textContent: de content van in dit geval de html element codeRegular

function copyCodeLine() {
    navigator.clipboard.writeText(codeLine.textContent)
}

function copyCodeFill() {
    navigator.clipboard.writeText(codeFill.textContent)
}

function copyCodeDiapositive() {
    navigator.clipboard.writeText(codeDiapositive.textContent)
}


// onthouden van geklikte radiobutton

const radioButtonsNu = sessionStorage.getItem('savedRadio')

if (radioButtonsNu === 'regular') {
    regularVisible()
}

if (radioButtonsNu === 'line') {
    lineVisible()
}

if (radioButtonsNu === 'fill') {
    fillVisible()
}

if (radioButtonsNu === 'diapositive') {
    diapositiveVisible()
}