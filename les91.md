# Les 91: Fiets-wandelteller

## Welkom! @showdialog

Hoe ver loop jij met je fiets aan de hand? En hoe snel wandel je? Je micro:bit gaat het **meten**, met het wiel van je fiets! 🚲

Op een spaak van je voorwiel plakt een volwassene een **magneetje**. De micro:bit zit in een zakje aan de **voorvork**. Bij elk rondje komt het magneetje langs, en de micro:bit telt mee. Zo rekent hij uit hoeveel **meter** je wiel heeft gerold, en hoeveel **kilometer per uur** dat is.

Je **fietst niet** met deze teller. Je loopt naast je fiets, of je draait het wiel met je hand.

**Wat heb je nodig?** Je micro:bit, de USB-kabel, het **batterijpakje**, een **sterk rond magneetje** (zoals in les 87), **plakband**, een **boterhamzakje**, **2 elastiekjes**, een **meetlint**, een **fiets** en een **volwassene** die helpt.

![Het voorwiel van een fiets met een magneetje op een spaak, dicht bij het midden, en de micro:bit in een zakje aan de voorvork](https://uitvindlab.nl/microbit/img/fietsteller.png)

## 💡 Veilig met je fiets @showdialog

Een wiel dat draait is sterk. Daarom deze afspraken: ⚠️

- Een **volwassene** maakt het magneetje en de micro:bit vast. Jij helpt.
- **Niets** mag de spaken of de remmen raken. Geen draadje, geen plakband, geen zakje.
- Elke keer als het zakje (opnieuw) vastzit, draait de volwassene het wiel **langzaam** rond met de hand. Raakt er niets? Pas dan mag het wiel draaien.
- Test alleen met de fiets **op zijn kop**, of als je **naast** je fiets loopt.
- Houd je vingers **uit** de spaken als het wiel draait.
- **Nooit fietsen** met de teller op je fiets. Een zakje dat losschiet kan in je wiel komen. Dan val je.

## 💡 Hoe meet je met een wiel? @showdialog

Weet je nog het **meetwiel** van les 81? Je fietswiel werkt precies zo. 🛞

Rolt het wiel **één rondje**, dan gaat de fiets zo ver vooruit als de **rand** van het wiel lang is. Die lengte heet de **omtrek**.

Dus: **afstand = rondjes × omtrek**. De micro:bit telt de rondjes. De omtrek meet jij zelf.

**Wat:** Eerst meet je de omtrek van je voorwiel. **Nodig:** de fiets, het meetlint en een stukje plakband.

## Meet de omtrek

Zet het ventiel van je voorwiel helemaal **onderaan**. Plak een stukje plakband op de grond, precies onder het ventiel.

Loop nu langzaam met je fiets **rechtdoor**, tot het ventiel na **één rondje** weer helemaal onderaan staat. Plak daar weer een stukje plakband op de grond.

Meet met het meetlint hoeveel **centimeter** er tussen de twee stukjes plakband zit. Schrijf het op. Dit is je **omtrek-getal**. Bij een grote fiets is het ongeveer **210**, bij een kinderfiets minder.

## 💡 De micro:bit voelt de magneet @showdialog

In je micro:bit zit een **kompas**. Dat voelt **magneten**, dat weet je nog van les 46 en les 81. 🧲

Een magneetje vlak bij de micro:bit geeft een **hoog** getal. Is het magneetje ver weg, dan is het getal **laag**.

**Wat:** Eerst laat je de micro:bit zien hoe sterk de magneet is. **Waarom:** Dan weet je straks welk getal betekent: het magneetje komt langs!

## Een getal laten zien

Sleep ``||basic:toon nummer||`` in ``||basic:de hele tijd||``.

```blocks
basic.forever(function () {
    basic.showNumber(0)
})
```

## Meet de magneet

Klik op ``||input:Invoer||``. Sleep ``||input:magnetische kracht (µT) x||`` op de **0**. Zie je hem niet? Kijk dan onder **...meer**.

```blocks
basic.forever(function () {
    basic.showNumber(input.magneticForce(Dimension.X))
})
```

## Kies kracht

Klik op het pijltje bij **x** en kies **kracht**.

```blocks
basic.forever(function () {
    basic.showNumber(input.magneticForce(Dimension.Strength))
})
```

**Waarom kracht?** Dan meet je alle kanten samen. Het maakt dan niet uit hoe het magneetje langskomt.

## Op je echte micro:bit

De micro:bit op het scherm heeft geen echt kompas. Daarom probeer je dit op je **echte** micro:bit.

Sluit hem aan met de **USB-kabel** en klik op ``|Downloaden|``. Laat hij eerst **TILT TO FILL SCREEN** zien? Kantel hem dan langzaam alle kanten op, tot alle lampjes aan zijn. Doe dat een flink stuk bij het magneetje **vandaan**.

![De paarse knop Downloaden linksonder](https://uitvindlab.nl/microbit/img/downloaden.png)

## Zoek het sleutelgat

Beweeg het magneetje langzaam over de **achterkant** van de micro:bit. Waar wordt het getal het **hoogst**? Daar zit het kompas: je **sleutelgat**. 🔑

Onthoud waar het zit. Die plek moet straks naar de **spaken** wijzen.

## 🧩 Nu: Op de fiets @showdialog

**Wat:** De volwassene plakt het magneetje op een spaak en maakt de micro:bit vast aan de voorvork.

**Waarom:** Dan komt het magneetje bij elk rondje één keer langs het sleutelgat.

**Nodig:** De fiets, het magneetje, plakband, het boterhamzakje, 2 elastiekjes en het batterijpakje.

![Het voorwiel van een fiets met een magneetje op een spaak, dicht bij het midden, en de micro:bit in een zakje aan de voorvork](https://uitvindlab.nl/microbit/img/fietsteller.png)

## Bouwen: het magneetje

De volwassene plakt het magneetje op één **spaak** van het voorwiel, ongeveer **een hand** van het **midden** van het wiel. Het magneetje zit aan de kant van de **voorvork**.

**Waarom dicht bij het midden?** Daar gaat het magneetje **langzamer** langs dan bij de rand. Dan heeft de micro:bit meer tijd om het te voelen.

Wikkel er een paar keer plakband omheen, strak om de spaak. Het magneetje mag er nooit af kunnen vliegen.

**Let op:** houd magneten weg van telefoons en bankpasjes. En een magneetje mag **nooit** in je mond.

## Bouwen: het zakje

Haal de USB-kabel eruit en sluit het **batterijpakje** aan. Het pakje mag **niet** tussen het sleutelgat en de spaken zitten. Plak het daarom **naast** de micro:bit, aan de kant van de pinnen, en niet op de achterkant. Plak ook de stekker vast, zodat hij er niet uit kan schudden.

Stop alles samen in het **boterhamzakje**. Vouw het zakje strak om de micro:bit heen en plak het dicht.

## Bouwen: aan de voorvork

Draai het wiel tot het magneetje vlak bij de **voorvork** staat. De volwassene maakt het zakje op die hoogte vast aan de voorvork, met **2 elastiekjes** en plakband. Het sleutelgat wijst naar de **spaken**.

Tussen het magneetje en het zakje zit ongeveer **een vinger** ruimte.

De volwassene draait het wiel nu heel **langzaam** rond met de hand. Raakt er **niets** de spaken? Zit er niets bij de rem? Pas dan ben je klaar. Doe dit **elke keer** als het zakje opnieuw vastzit.

## Meet: ver weg

Draai het wiel zo dat het magneetje **ver** van de micro:bit staat. Welk getal zie je? Je kunt het door het zakje heen lezen. Schrijf het op.

Dit is je **ver-getal**. Het springt misschien een beetje: schrijf het **hoogste** getal op dat je ziet.

**Is het getal anders dan op tafel?** Dat klopt. Een fiets is van **ijzer**, en dat voelt het kompas ook.

## Meet: dichtbij

Draai het wiel heel **langzaam** tot het magneetje precies naast de micro:bit staat. Houd het wiel stil. Welk getal zie je nu?

Dit is je **dichtbij-getal**. Het is veel hoger dan je ver-getal! 🧲

**Is het verschil klein?** Vraag de volwassene om het zakje of het magneetje iets dichter bij elkaar te zetten.

## 💡 Twee drempels @showdialog

Net als bij het meetwiel kies je twee **drempels**. Stel: ver weg gaf **60** en dichtbij gaf **900**.

- **Hoog:** ongeveer in het midden, bijvoorbeeld **400**. Erboven? Dan is het magneetje er.
- **Laag:** een stukje boven je ver-getal, bijvoorbeeld **150**. Eronder? Dan is het magneetje weer weg.

Jouw getallen zijn vast anders. Schrijf jouw **hoog** en **laag** op.

## Het testblok weg

Sleep ``||basic:toon nummer||`` (met alles erin) naar de **prullenbak**.

```blocks
basic.forever(function () {
})
```

## Maak de variabele rondjes

Klik op ``||variables:Variabelen||`` en dan op **Maak een variabele...** Noem hem **rondjes** en klik op **Ok**. Sleep ``||variables:stel rondjes in op 0||`` in ``||basic:bij opstarten||``.

```blocks
let rondjes = 0
basic.forever(function () {
})
```

## Maak de variabele omtrek

Maak nog een variabele: **omtrek**. Sleep ``||variables:stel omtrek in op 0||`` onder het vorige blok. Typ op de **0** jouw **omtrek-getal**, bijvoorbeeld **210**.

```blocks
let rondjes = 0
let omtrek = 210
basic.forever(function () {
})
```

## 💡 Het vlaggetje @showdialog

Het magneetje is maar heel **kort** bij de micro:bit. Toch meet de micro:bit in dat momentje soms een paar keer. Dan zou hij één rondje dubbel tellen. 🙈

Daarom gebruik je weer een **vlaggetje**, net als in les 81: een doosje met **waar** of **onwaar**.

- Komt het magneetje, en is het vlaggetje nog **omlaag**? Tel 1 rondje en zet het vlaggetje **omhoog**.
- Is het magneetje weer ver weg? Zet het vlaggetje **omlaag**.

## Maak de variabele dichtbij

Maak een variabele **dichtbij**. Sleep ``||variables:stel dichtbij in op 0||`` onder de andere twee. Klik op ``||logic:Logisch||`` en sleep ``||logic:onwaar||`` op de **0**.

```blocks
let rondjes = 0
let omtrek = 210
let dichtbij = false
basic.forever(function () {
})
```

**Wat doet dit?** Bij het begin is het magneetje niet bij de micro:bit. Het vlaggetje staat dus **omlaag**.

## Een keuze

Sleep ``||logic:als dan||`` in ``||basic:de hele tijd||``.

```blocks
let rondjes = 0
let omtrek = 210
let dichtbij = false
basic.forever(function () {
    if (true) {
    }
})
```

## Groter dan

Sleep ``||logic:0 < 0||`` op het woord **waar**. Klik op het teken **<** en kies **>**.

```blocks
let rondjes = 0
let omtrek = 210
let dichtbij = false
basic.forever(function () {
    if (0 > 0) {
    }
})
```

## Komt het magneetje?

Sleep ``||input:magnetische kracht (µT) x||`` op de **eerste 0** en kies **kracht**. Typ op de **tweede 0** jouw **hoog**-drempel, bijvoorbeeld **400**.

```blocks
let rondjes = 0
let omtrek = 210
let dichtbij = false
basic.forever(function () {
    if (input.magneticForce(Dimension.Strength) > 400) {
    }
})
```

## Nog een keuze

Sleep nog een ``||logic:als dan||`` **in** het eerste ``||logic:als||``-blok.

```blocks
let rondjes = 0
let omtrek = 210
let dichtbij = false
basic.forever(function () {
    if (input.magneticForce(Dimension.Strength) > 400) {
        if (true) {
        }
    }
})
```

## Vlaggetje nog omlaag?

Sleep ``||logic:niet||`` op het woord **waar** van het **binnenste** ``||logic:als||``-blok. Sleep het rondje ``||variables:dichtbij||`` in het gat van ``||logic:niet||``.

```blocks
let rondjes = 0
let omtrek = 210
let dichtbij = false
basic.forever(function () {
    if (input.magneticForce(Dimension.Strength) > 400) {
        if (!(dichtbij)) {
        }
    }
})
```

**Wat staat er nu?** _Als de magneet sterk is, en het vlaggetje is **niet** omhoog..._ Dan komt het magneetje net langs!

## Vlaggetje omhoog

Sleep ``||variables:stel dichtbij in op 0||`` in het **binnenste** ``||logic:als||``-blok. Sleep er ``||logic:waar||`` op.

```blocks
let rondjes = 0
let omtrek = 210
let dichtbij = false
basic.forever(function () {
    if (input.magneticForce(Dimension.Strength) > 400) {
        if (!(dichtbij)) {
            dichtbij = true
        }
    }
})
```

## Een rondje erbij

Sleep ``||variables:verander rondjes met 1||`` eronder.

```blocks
let rondjes = 0
let omtrek = 210
let dichtbij = false
basic.forever(function () {
    if (input.magneticForce(Dimension.Strength) > 400) {
        if (!(dichtbij)) {
            dichtbij = true
            rondjes += 1
        }
    }
})
```

## Een knipoog

Klik op ``||led:Led||`` en sleep ``||led:wissel x 0 y 0||`` eronder. Typ bij **x** een **2** en bij **y** ook een **2**.

```blocks
let rondjes = 0
let omtrek = 210
let dichtbij = false
basic.forever(function () {
    if (input.magneticForce(Dimension.Strength) > 400) {
        if (!(dichtbij)) {
            dichtbij = true
            rondjes += 1
            led.toggle(2, 2)
        }
    }
})
```

**Wat doet dit blokje?** **Wissel** zet het middelste lampje aan als het uit is, en uit als het aan is. Zo zie je bij elk rondje het lampje **knipogen**. 💡

## Is het magneetje weg?

Sleep een ``||logic:als dan||`` **onder** het grote ``||logic:als||``-blok, maar nog in ``||basic:de hele tijd||``. Sleep ``||logic:0 < 0||`` op het woord **waar**.

```blocks
let rondjes = 0
let omtrek = 210
let dichtbij = false
basic.forever(function () {
    if (input.magneticForce(Dimension.Strength) > 400) {
        if (!(dichtbij)) {
            dichtbij = true
            rondjes += 1
            led.toggle(2, 2)
        }
    }
    if (0 < 0) {
    }
})
```

## Kleiner dan laag

Sleep ``||input:magnetische kracht (µT) x||`` op de **eerste 0** en kies **kracht**. Typ op de **tweede 0** jouw **laag**-drempel, bijvoorbeeld **150**.

```blocks
let rondjes = 0
let omtrek = 210
let dichtbij = false
basic.forever(function () {
    if (input.magneticForce(Dimension.Strength) > 400) {
        if (!(dichtbij)) {
            dichtbij = true
            rondjes += 1
            led.toggle(2, 2)
        }
    }
    if (input.magneticForce(Dimension.Strength) < 150) {
    }
})
```

## Vlaggetje omlaag

Sleep ``||variables:stel dichtbij in op 0||`` in het nieuwe ``||logic:als||``-blok. Sleep er ``||logic:onwaar||`` op.

```blocks
let rondjes = 0
let omtrek = 210
let dichtbij = false
basic.forever(function () {
    if (input.magneticForce(Dimension.Strength) > 400) {
        if (!(dichtbij)) {
            dichtbij = true
            rondjes += 1
            led.toggle(2, 2)
        }
    }
    if (input.magneticForce(Dimension.Strength) < 150) {
        dichtbij = false
    }
})
```

**Waarom twee drempels?** Springt het getal tussen **laag** en **hoog** een beetje heen en weer, dan telt de micro:bit niet per ongeluk dubbel.

## Test: fiets op zijn kop

Haal de micro:bit even uit het zakje. Steek de USB-kabel erin en klik op ``|Downloaden|``. Haal de kabel eruit en stop de micro:bit terug in het zakje, op dezelfde plek. De volwassene maakt het zakje weer vast en draait het wiel langzaam rond: raakt er niets?

De volwassene zet de fiets **op zijn kop**, op het zadel en het stuur. Draai het voorwiel **langzaam** met je hand. Knipoogt het middelste lampje bij **elk** rondje één keer? 😉

**Knipoogt hij twee keer per rondje?** Kies een hogere **hoog**-drempel. **Knipoogt hij niet?** Kies een lagere.

## 🧩 Nu: Hoe ver? @showdialog

**Wat:** Knop **A** laat zien hoeveel **meter** je wiel heeft gerold.

**Waarom:** **rondjes × omtrek** geeft de afstand in **centimeters**. 10 rondjes × 210 = **2100** centimeter. In een meter zitten **100** centimeter. Dus deel je door 100: dat is **21** meter.

Je rondt het af, zodat er geen getal met een punt over het scherm schuift. Afronden ken je van les 66.

## Knop A

Klik op ``||input:Invoer||`` en sleep ``||input:wanneer knop A wordt ingedrukt||`` naar het werkveld. Sleep ``||basic:toon nummer||`` erin.

```blocks
input.onButtonPressed(Button.A, function () {
    basic.showNumber(0)
})
let rondjes = 0
let omtrek = 210
let dichtbij = false
basic.forever(function () {
    if (input.magneticForce(Dimension.Strength) > 400) {
        if (!(dichtbij)) {
            dichtbij = true
            rondjes += 1
            led.toggle(2, 2)
        }
    }
    if (input.magneticForce(Dimension.Strength) < 150) {
        dichtbij = false
    }
})
```

## Afronden

Klik op ``||math:Rekenen||`` en sleep ``||math:afronden||`` op de **0**.

```blocks
input.onButtonPressed(Button.A, function () {
    basic.showNumber(Math.round(0))
})
let rondjes = 0
let omtrek = 210
let dichtbij = false
basic.forever(function () {
    if (input.magneticForce(Dimension.Strength) > 400) {
        if (!(dichtbij)) {
            dichtbij = true
            rondjes += 1
            led.toggle(2, 2)
        }
    }
    if (input.magneticForce(Dimension.Strength) < 150) {
        dichtbij = false
    }
})
```

## Delen door 100

Sleep ``||math:0 ÷ 0||`` in ``||math:afronden||``. Typ op de **tweede 0** het getal **100**.

```blocks
input.onButtonPressed(Button.A, function () {
    basic.showNumber(Math.round(0 / 100))
})
let rondjes = 0
let omtrek = 210
let dichtbij = false
basic.forever(function () {
    if (input.magneticForce(Dimension.Strength) > 400) {
        if (!(dichtbij)) {
            dichtbij = true
            rondjes += 1
            led.toggle(2, 2)
        }
    }
    if (input.magneticForce(Dimension.Strength) < 150) {
        dichtbij = false
    }
})
```

## Rondjes keer omtrek

Sleep ``||math:0 × 0||`` op de **eerste 0** van het deel-blok. Sleep ``||variables:rondjes||`` op de eerste 0 van het keer-blok, en ``||variables:omtrek||`` op de tweede.

```blocks
input.onButtonPressed(Button.A, function () {
    basic.showNumber(Math.round(rondjes * omtrek / 100))
})
let rondjes = 0
let omtrek = 210
let dichtbij = false
basic.forever(function () {
    if (input.magneticForce(Dimension.Strength) > 400) {
        if (!(dichtbij)) {
            dichtbij = true
            rondjes += 1
            led.toggle(2, 2)
        }
    }
    if (input.magneticForce(Dimension.Strength) < 150) {
        dichtbij = false
    }
})
```

**Wat staat er nu?** Toon: rondjes keer omtrek, gedeeld door 100, afgerond. Dat zijn je **meters**!

## 💡 Hoe snel? @showdialog

Snelheid is: hoe ver kom je in een bepaalde **tijd**? Op de weg staat dat in **kilometer per uur**. 🚗

De micro:bit telt de rondjes van elk **stukje van 10 seconden**. Stel: in 10 seconden draait het wiel **7** rondjes, en je omtrek is **210**.

- In 10 seconden ga je 7 × 210 = **1470** centimeter.
- Een uur heeft **360** stukjes van 10 seconden. Dus in een uur: 1470 × 360 = **529200** centimeter.
- In een kilometer zitten **100000** centimeter. Deel door 100000: ongeveer **5** kilometer per uur. Zo snel wandel je! 🚶

**Wat:** Je maakt een doosje **stukje** voor de rondjes van de laatste 10 seconden.

## Maak de variabele stukje

Maak een variabele **stukje**. Sleep ``||variables:stel stukje in op 0||`` in ``||basic:bij opstarten||``, onder de andere.

```blocks
input.onButtonPressed(Button.A, function () {
    basic.showNumber(Math.round(rondjes * omtrek / 100))
})
let rondjes = 0
let omtrek = 210
let dichtbij = false
let stukje = 0
basic.forever(function () {
    if (input.magneticForce(Dimension.Strength) > 400) {
        if (!(dichtbij)) {
            dichtbij = true
            rondjes += 1
            led.toggle(2, 2)
        }
    }
    if (input.magneticForce(Dimension.Strength) < 150) {
        dichtbij = false
    }
})
```

## Ook in het stukje

Sleep ``||variables:verander stukje met 1||`` onder ``||variables:verander rondjes met 1||``. Kies met het pijltje **stukje**.

```blocks
input.onButtonPressed(Button.A, function () {
    basic.showNumber(Math.round(rondjes * omtrek / 100))
})
let rondjes = 0
let omtrek = 210
let dichtbij = false
let stukje = 0
basic.forever(function () {
    if (input.magneticForce(Dimension.Strength) > 400) {
        if (!(dichtbij)) {
            dichtbij = true
            rondjes += 1
            stukje += 1
            led.toggle(2, 2)
        }
    }
    if (input.magneticForce(Dimension.Strength) < 150) {
        dichtbij = false
    }
})
```

## Elke 10 seconden

Klik op ``||loops:Lussen||`` en sleep ``||loops:elk 500 ms||`` naar het werkveld. Klik op **500** en typ **10000**.

```blocks
input.onButtonPressed(Button.A, function () {
    basic.showNumber(Math.round(rondjes * omtrek / 100))
})
let rondjes = 0
let omtrek = 210
let dichtbij = false
let stukje = 0
basic.forever(function () {
    if (input.magneticForce(Dimension.Strength) > 400) {
        if (!(dichtbij)) {
            dichtbij = true
            rondjes += 1
            stukje += 1
            led.toggle(2, 2)
        }
    }
    if (input.magneticForce(Dimension.Strength) < 150) {
        dichtbij = false
    }
})
loops.everyInterval(10000, function () {
})
```

## Maak de variabele snelheid

Maak een variabele **snelheid**. Sleep ``||variables:stel snelheid in op 0||`` in ``||loops:elk 10000 ms||``.

```blocks
input.onButtonPressed(Button.A, function () {
    basic.showNumber(Math.round(rondjes * omtrek / 100))
})
let snelheid = 0
let rondjes = 0
let omtrek = 210
let dichtbij = false
let stukje = 0
basic.forever(function () {
    if (input.magneticForce(Dimension.Strength) > 400) {
        if (!(dichtbij)) {
            dichtbij = true
            rondjes += 1
            stukje += 1
            led.toggle(2, 2)
        }
    }
    if (input.magneticForce(Dimension.Strength) < 150) {
        dichtbij = false
    }
})
loops.everyInterval(10000, function () {
    snelheid = 0
})
```

## Afronden en delen

Sleep ``||math:afronden||`` op de **0** van ``||variables:stel snelheid in op||``. Sleep ``||math:0 ÷ 0||`` erin. Typ op de **tweede 0** het getal **100000**.

```blocks
input.onButtonPressed(Button.A, function () {
    basic.showNumber(Math.round(rondjes * omtrek / 100))
})
let snelheid = 0
let rondjes = 0
let omtrek = 210
let dichtbij = false
let stukje = 0
basic.forever(function () {
    if (input.magneticForce(Dimension.Strength) > 400) {
        if (!(dichtbij)) {
            dichtbij = true
            rondjes += 1
            stukje += 1
            led.toggle(2, 2)
        }
    }
    if (input.magneticForce(Dimension.Strength) < 150) {
        dichtbij = false
    }
})
loops.everyInterval(10000, function () {
    snelheid = Math.round(0 / 100000)
})
```

**Tel de nullen:** 1 met **vijf** nullen. Dat is honderdduizend.

## Keer 360

Sleep ``||math:0 × 0||`` op de **eerste 0** van het deel-blok. Typ op de **tweede 0** van het keer-blok het getal **360**.

```blocks
input.onButtonPressed(Button.A, function () {
    basic.showNumber(Math.round(rondjes * omtrek / 100))
})
let snelheid = 0
let rondjes = 0
let omtrek = 210
let dichtbij = false
let stukje = 0
basic.forever(function () {
    if (input.magneticForce(Dimension.Strength) > 400) {
        if (!(dichtbij)) {
            dichtbij = true
            rondjes += 1
            stukje += 1
            led.toggle(2, 2)
        }
    }
    if (input.magneticForce(Dimension.Strength) < 150) {
        dichtbij = false
    }
})
loops.everyInterval(10000, function () {
    snelheid = Math.round(0 * 360 / 100000)
})
```

## Stukje keer omtrek

Sleep nog een ``||math:0 × 0||`` op de **eerste 0** van het keer-blok. Sleep ``||variables:stukje||`` op de eerste 0 en ``||variables:omtrek||`` op de tweede.

```blocks
input.onButtonPressed(Button.A, function () {
    basic.showNumber(Math.round(rondjes * omtrek / 100))
})
let snelheid = 0
let rondjes = 0
let omtrek = 210
let dichtbij = false
let stukje = 0
basic.forever(function () {
    if (input.magneticForce(Dimension.Strength) > 400) {
        if (!(dichtbij)) {
            dichtbij = true
            rondjes += 1
            stukje += 1
            led.toggle(2, 2)
        }
    }
    if (input.magneticForce(Dimension.Strength) < 150) {
        dichtbij = false
    }
})
loops.everyInterval(10000, function () {
    snelheid = Math.round(stukje * omtrek * 360 / 100000)
})
```

**Wat staat er nu?** Stukje keer omtrek keer 360, gedeeld door 100000. Precies de som van daarnet: je **kilometers per uur**!

## Stukje weer op 0

Sleep ``||variables:stel stukje in op 0||`` onder ``||variables:stel snelheid in op||``. Kies met het pijltje **stukje**.

```blocks
input.onButtonPressed(Button.A, function () {
    basic.showNumber(Math.round(rondjes * omtrek / 100))
})
let snelheid = 0
let rondjes = 0
let omtrek = 210
let dichtbij = false
let stukje = 0
basic.forever(function () {
    if (input.magneticForce(Dimension.Strength) > 400) {
        if (!(dichtbij)) {
            dichtbij = true
            rondjes += 1
            stukje += 1
            led.toggle(2, 2)
        }
    }
    if (input.magneticForce(Dimension.Strength) < 150) {
        dichtbij = false
    }
})
loops.everyInterval(10000, function () {
    snelheid = Math.round(stukje * omtrek * 360 / 100000)
    stukje = 0
})
```

**Waarom?** Het volgende stukje van 10 seconden begint weer bij 0.

## 💡 Je hoogste snelheid @showdialog

Als je naast je fiets loopt, kijk je naar de **weg**, niet naar het scherm. Daarom onthoudt de micro:bit je **hoogste** snelheid. Die bekijk je pas als je stilstaat.

Dat ken je van de schopkracht in les 83: is de snelheid van nu **groter** dan de hoogste tot nu toe? Dan is dat de nieuwe hoogste.

## Maak de variabele hoogste

Maak een variabele **hoogste**. Sleep ``||variables:stel hoogste in op 0||`` in ``||basic:bij opstarten||``, onder de andere.

```blocks
input.onButtonPressed(Button.A, function () {
    basic.showNumber(Math.round(rondjes * omtrek / 100))
})
let snelheid = 0
let rondjes = 0
let omtrek = 210
let dichtbij = false
let stukje = 0
let hoogste = 0
basic.forever(function () {
    if (input.magneticForce(Dimension.Strength) > 400) {
        if (!(dichtbij)) {
            dichtbij = true
            rondjes += 1
            stukje += 1
            led.toggle(2, 2)
        }
    }
    if (input.magneticForce(Dimension.Strength) < 150) {
        dichtbij = false
    }
})
loops.everyInterval(10000, function () {
    snelheid = Math.round(stukje * omtrek * 360 / 100000)
    stukje = 0
})
```

## Is het sneller?

Sleep ``||logic:als dan||`` onder ``||variables:stel stukje in op 0||``, in ``||loops:elk 10000 ms||``. Sleep ``||logic:0 < 0||`` op **waar** en kies **>**. Sleep ``||variables:snelheid||`` op de eerste 0 en ``||variables:hoogste||`` op de tweede.

```blocks
input.onButtonPressed(Button.A, function () {
    basic.showNumber(Math.round(rondjes * omtrek / 100))
})
let snelheid = 0
let rondjes = 0
let omtrek = 210
let dichtbij = false
let stukje = 0
let hoogste = 0
basic.forever(function () {
    if (input.magneticForce(Dimension.Strength) > 400) {
        if (!(dichtbij)) {
            dichtbij = true
            rondjes += 1
            stukje += 1
            led.toggle(2, 2)
        }
    }
    if (input.magneticForce(Dimension.Strength) < 150) {
        dichtbij = false
    }
})
loops.everyInterval(10000, function () {
    snelheid = Math.round(stukje * omtrek * 360 / 100000)
    stukje = 0
    if (snelheid > hoogste) {
    }
})
```

## Nieuwe hoogste

Sleep ``||variables:stel hoogste in op 0||`` in het **dan**-gat. Sleep het rondje ``||variables:snelheid||`` op de **0**.

```blocks
input.onButtonPressed(Button.A, function () {
    basic.showNumber(Math.round(rondjes * omtrek / 100))
})
let snelheid = 0
let rondjes = 0
let omtrek = 210
let dichtbij = false
let stukje = 0
let hoogste = 0
basic.forever(function () {
    if (input.magneticForce(Dimension.Strength) > 400) {
        if (!(dichtbij)) {
            dichtbij = true
            rondjes += 1
            stukje += 1
            led.toggle(2, 2)
        }
    }
    if (input.magneticForce(Dimension.Strength) < 150) {
        dichtbij = false
    }
})
loops.everyInterval(10000, function () {
    snelheid = Math.round(stukje * omtrek * 360 / 100000)
    stukje = 0
    if (snelheid > hoogste) {
        hoogste = snelheid
    }
})
```

## Knop B: de hoogste snelheid

Sleep nog een ``||input:wanneer knop A wordt ingedrukt||`` naar het werkveld en kies **B**. Sleep ``||basic:toon nummer||`` erin, met het rondje ``||variables:hoogste||`` erop.

```blocks
input.onButtonPressed(Button.A, function () {
    basic.showNumber(Math.round(rondjes * omtrek / 100))
})
input.onButtonPressed(Button.B, function () {
    basic.showNumber(hoogste)
})
let snelheid = 0
let rondjes = 0
let omtrek = 210
let dichtbij = false
let stukje = 0
let hoogste = 0
basic.forever(function () {
    if (input.magneticForce(Dimension.Strength) > 400) {
        if (!(dichtbij)) {
            dichtbij = true
            rondjes += 1
            stukje += 1
            led.toggle(2, 2)
        }
    }
    if (input.magneticForce(Dimension.Strength) < 150) {
        dichtbij = false
    }
})
loops.everyInterval(10000, function () {
    snelheid = Math.round(stukje * omtrek * 360 / 100000)
    stukje = 0
    if (snelheid > hoogste) {
        hoogste = snelheid
    }
})
```

## Knop A+B: opnieuw

Sleep nog een ``||input:wanneer knop A wordt ingedrukt||`` naar het werkveld en kies **A+B**. Sleep ``||variables:stel rondjes in op 0||`` erin, en ook ``||variables:stel hoogste in op 0||``. Sleep ``||basic:toon pictogram||`` eronder en kies het **vinkje**.

```blocks
input.onButtonPressed(Button.A, function () {
    basic.showNumber(Math.round(rondjes * omtrek / 100))
})
input.onButtonPressed(Button.AB, function () {
    rondjes = 0
    hoogste = 0
    basic.showIcon(IconNames.Yes)
})
input.onButtonPressed(Button.B, function () {
    basic.showNumber(hoogste)
})
let snelheid = 0
let rondjes = 0
let omtrek = 210
let dichtbij = false
let stukje = 0
let hoogste = 0
basic.forever(function () {
    if (input.magneticForce(Dimension.Strength) > 400) {
        if (!(dichtbij)) {
            dichtbij = true
            rondjes += 1
            stukje += 1
            led.toggle(2, 2)
        }
    }
    if (input.magneticForce(Dimension.Strength) < 150) {
        dichtbij = false
    }
})
loops.everyInterval(10000, function () {
    snelheid = Math.round(stukje * omtrek * 360 / 100000)
    stukje = 0
    if (snelheid > hoogste) {
        hoogste = snelheid
    }
})
```

**Waarom?** Druk op A+B vlak voordat je gaat meten. Dan begint alles bij **0**.

## Probeer het

Klik op de micro:bit op het scherm op **A** en op **B**. Je ziet twee keer **0**: er zijn nog geen rondjes.

Klik op **A+B**. Zie je het vinkje? Het echte tellen kan alleen met een echt magneetje.

## Test: wiel draaien

Download je programma weer, net als daarnet, en stop de micro:bit terug in het zakje. De volwassene maakt het zakje weer vast en draait het wiel langzaam rond: raakt er niets? Zet de fiets weer op zijn kop. Druk op **A+B**.

Draai het voorwiel **20 seconden** lang rustig rond met je hand, ongeveer **één rondje per seconde**. Laat het wiel dan uitrollen tot het stilstaat. Druk op **A** en op **B**. Hoeveel meter en hoeveel kilometer per uur?

## 🧩 Nu: Een wandeling met je fiets @showdialog

**Wat:** Je loopt met je fiets aan de hand een stuk, op de stoep of een rustig pad. Een volwassene loopt mee.

**Waarom:** Zo test je of de meters en de snelheid kloppen, zonder te fietsen.

## Meet een wandeling

Druk op **A+B**. Loop rustig **2 minuten** naast je fiets, steeds even snel. Kijk naar de weg, niet naar het scherm.

Sta je stil? Druk dan op **A**: hoeveel meter heb je gelopen? Druk op **B**: hoe snel liep je? Wandelen gaat ongeveer **4** tot **5** kilometer per uur. Klopt dat? 🚶

**Klopt het niet?** Meet je omtrek nog een keer, en tel de rondjes met de fiets op zijn kop.

## 💡 Alleen wandelen @showdialog

Je micro:bit kijkt ongeveer **50 keer per seconde** naar het magneetje. Bij wandelen is dat genoeg. Ga je harder, dan glipt het magneetje er soms tussendoor. Dan telt hij te weinig.

Daarom werkt je teller tot **wandeltempo**. En je **fietst nooit** met de teller op je fiets: een zakje dat losschiet kan in je wiel komen.

Klaar met meten? Laat de volwassene het zakje en het magneetje er weer **af** halen.

## Klaar! @showdialog

Goed gedaan! Je hebt een echte **teller** voor je fiets gebouwd. Echte fietscomputers werken net zo: met een magneetje op een spaak en een sensor op de voorvork. Maar die zitten met schroeven vast en kijken veel vaker. 🌟

🔑 **Geheime code: SPAAKMAGNEET**. Typ hem op de lessenpagina bij deze les. Dan krijgt de les een vinkje en verdien je badges!

**Uitdagingen:**

1. Laat knop **A** de afstand in **kilometers** zien in plaats van meters. Welk getal moet er dan op de plek van 100?
2. Meet je **schoolroute**: loop hem met je fiets aan de hand, en druk aan het eind op A. Hoeveel meter is het?
3. Lastig: laat de micro:bit de **snelheid van nu** zien als je het **logo** aanraakt (alleen op een V2). Probeer het met de fiets op zijn kop. Tip: ``||input:bij logo ingedrukt||`` en het doosje **snelheid**.
