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

// 1. vind bijde color inputs en de svg's + a's in de ul

// 2. luister naar change bij inputs

// 3. word de kleur waarnaar het veranderd is