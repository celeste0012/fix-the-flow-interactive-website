// searchbar
const searchInput = document.querySelector('.input-search');
const items = document.querySelectorAll('.icons a img');

if (searchInput) {
    searchInput.addEventListener('input', function() {
        const v = this.value.toLowerCase();
        items.forEach(function(item) {
            if (item.alt.toLowerCase().includes(v)) {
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

// download link

// 1. vind alle buttons en links

const downloadRegular = document.querySelector(".download-regular")
const downloadLine = document.querySelector(".download-line")
const downloadFill = document.querySelector(".download-fill")
const downloadDiapositive = document.querySelector(".download-diapositive")

const buttonRegular = document.querySelector("button.regular")
const buttonLine = document.querySelector("button.line")
const buttonFill = document.querySelector("button.fill")
const buttonDiapositive = document.querySelector("button.diapositive")