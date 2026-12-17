// searchbar
const searchInput = document.querySelector('.input-search');
const items = document.querySelectorAll('.icons a');

if (searchInput) {
    searchInput.addEventListener('input', function() {
        const v = this.value.toLowerCase();
        items.forEach(function(item) {
            if (item.textContent.toLowerCase().includes(v)) {
                item.closest("li").hidden = false;
            } 
            else {
                item.closest("li").hidden = true;
            }
        })
    })
}

//input color
// 1. vind beide color inputs en de svg's + a's in de li's

const iColor = document.querySelector(".icon-color") // variable, iColor= variable name, .icon-color= variable value, = = operator, document.querySelector = function, ".icon-color" = parameter
const iBack = document.querySelector(".icon-background")
const svg = document.querySelectorAll("li a svg")
const a = document.querySelectorAll("li a")
const defaultColorIColor = "#000000"
const defaultColorIBack = "#eeeeee"

iColor.value = defaultColorIColor
iBack.value = defaultColorIBack

// 2. luister naar change bij inputs

iColor.addEventListener("change" , updateSvg)
iBack.addEventListener("change" , updateA)
iColor.select()
iBack.select()
// 3. word de kleur waarnaar het veranderd is

function updateSvg(event) {
    svg.forEach((svg) => {  // => = return
    svg.style.fill = event.target.value;
  })
    
}

function updateA(event) {
    a.forEach((a) => {
    a.style.background = event.target.value;
  })
    
}


// onthouden van geklikte radio button

const radioButtons = document.querySelector(".variant-filter")
const radioLine = document.querySelector("input[value='line']")
const radioFill = document.querySelector("input[value='fill']")
const radioDiapositive = document.querySelector("input[value='diapositive']")

radioButtons.addEventListener('change' , saveIt)

function saveIt(event) {
    sessionStorage.setItem('savedRadio' , event.target.value)
}

const radioButtonsNu = sessionStorage.getItem('savedRadio')

console.log(radioButtonsNu)

if (radioButtonsNu === 'line') {
    radioLine.checked = true
}

if (radioButtonsNu === 'fill') {
    radioFill.checked = true
}

if (radioButtonsNu === 'diapositive') {
    radioDiapositive.checked = true
}
// sessionStorage: slaat het op totdat de browser gesloten wordt
// setItem(): zegt hoe je wat je opslaat noemt tussen haakjes, in dit geval savedRadio, en wat hij opslaat, in dit geval event.target.value