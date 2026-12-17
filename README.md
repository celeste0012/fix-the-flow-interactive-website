# Interactive Website

Ontwerp en maak een interactieve website voor een opdrachtgever.

De instructie vind je in: [WIKI](https://github.com/fdnd-task/fix-the-flow-interactive-website/wiki)

# GemeentenIconen
<!-- Geef je project een titel en schrijf in één zin wat het is -->
Dit is een website voor mensen die iconen nodig hebben.

## Beschrijving
<!-- In de Beschrijving staat hoe je project er uit ziet, hoe het werkt en wat je er mee kan. -->
<!-- Voeg een mooie poster visual toe 📸 -->
<!-- Voeg een link toe naar Github Pages 🌐-->

Foto van homepagina:
<img width="1422" height="692" alt="afbeelding" src="https://github.com/user-attachments/assets/79b96a45-60dc-4fe9-bbfc-694a17ae0ebf" />

Je kan met deze website, de kleuren veranderen van de iconen zoals hieronder zichtbaar, en je kan de iconen downloaden en kopiëren.

### UI interacties
Link naar video met belangrijkste toevoeging qua user interactie:
https://1drv.ms/v/c/42fad5dbf0d62bca/IQAa444p4OncRbbhF2Z0BtI-AWLJxbI3Ey4qkSb9NMTIHZ8?e=H5hjFe

Wat er gebeurt in de video: iemand klikt op de kleur input, kiest een kleur en verandert de icoon/svg kleur. Vervolgens verandert ze de icoon/svg achtergrond ook.
De kleur scherm en kleur input, om de kleuren te kiezen, is iets dat elke browser anders doet. Deze video is op Firefox desktop gemaakt. Ik heb ervoor gekozen om zo te laten, omdat ik weet dat alles wat ik aanpas, niet op alle browsers mogelijk zou zijn. De tekst die ernaast staat is er natuurlijk voor de duidelijkheid.

Andere toegevoegde interacties zijn: een manier om de icoon (op dit moment alleen aanmelden) te kunnen downloaden en kopiëren. Het design van downloaden en kopiëren is zo voor de duidelijkheid. Onder de knoppen staat de svg tekst, die is er zodat je 1. Kan zien dat je op een ander icoon zit en 2. Omdat je dan ook zo de svg kan kopiëren. Ook wordt nu onthouden welke variant je van te voren gekozen had op het scherm met alle iconen, zodat je niet op de detail pagina komt, denkt de line variant te hebben, en toch niet. Eerde interactie van de zoekbalk is er ook nog steeds.

Link naar live link van GitHub:
https://celeste0012.github.io/look-and-feel-corporate-identity/

## Kenmerken
<!-- Bij Kenmerken staat welke technieken zijn gebruikt en hoe. Wat is de HTML structuur? Wat zijn de belangrijkste dingen in CSS? Wat is er met JS gedaan en hoe? -->

### HTML

Deze HTML heb ik gebruikt om de svg als tekst zichtbaar te krijgen en normaal kopiëerbaar.

```HTML
<pre class="code code-regular"><code>&lt;svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 48 48">&lt;title>Aanmelden&lt;/title>&lt;path d="M27 22.98H14.43c-2.36 0-3.43-1.91-3.43-4v-1.89l-4-.06v1.95c0 4.26 2.9 8 7.43 8h.61v15.01l13.92-.08V39l3.03-.06.02-10.97c0-2.81-2.19-5-5-5ZM8.54 14H11.01V7c0-.55-.45-1-1-1s-1 .45-1 1l-.02 2h-.48a2.5 2.5 0 0 0 0 5h.04Zm30.47-5V6h-3v3h-3v3h3v3h3v-3h3V9h-3ZM22 6c-4.42 0-8 3.58-8 8s3.58 8 8 8 8-3.58 8-8-3.58-8-8-8Zm0 13c-2.64 0-4.79-2.07-4.97-4.67.21-1.67 1.7-1.63 3.82-1.66 1.67-.02 3.79-.06 5.08-1.72a4.92 4.92 0 0 1 1.06 3.04c0 2.76-2.24 5-5 5Z"/>&lt;/svg></code></pre>
```

### CSS

Als je de icoon selecteert op de detailpagina, dan komt er een highlight in blauw, deze is met CSS gemaakt.

### JavaScript

Ik heb met javascript het mogelijk gemaakt om de iconen te kopiëren, dit heb ik zo gedaan:
```code
function copyCodeRegular() {
    navigator.clipboard.writeText(codeRegular.textContent)
}
```

Om de svg's van kleur te kunnen veranderen heb ik deze functie gebruikt:
```code
function updateSvg(event) {
    svg.forEach((svg) => {  // => = return
    svg.style.fill = event.target.value;
  })
    
}
```

## Bronnen

https://stackoverflow.com/questions/710089/how-do-i-make-an-html-link-look-like-a-button

https://developer.mozilla.org/en-US/docs/Web/CSS/Reference/Values/clamp

https://www.youtube.com/watch?v=f6ocDCkCmhM

https://developer.mozilla.org/en-US/docs/Web/API/Storage/setItem

https://medium.com/@a1guy/copy-text-to-clipboard-in-javascript-no-libraries-required-29062a435eb0

## Licentie

This project is licensed under the terms of the [MIT license](./LICENSE).

