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