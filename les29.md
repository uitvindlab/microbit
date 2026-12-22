# Les 29: Kaars uitblazen

## Welkom! @showdialog

Op je micro:bit brandt een **kaarsje** met een vlammetje dat echt **flakkert**. 🕯️

Blaas je op de micro:bit, dan gaat de kaars **uit**! Met knop **A** steek je hem weer aan. Net een verjaardagstaart.

**Wat heb je nodig?** Een **micro:bit V2**: alleen die heeft een **microfoon**.

## 💡 Wat is een microfoon? @showdialog

Een **microfoon** is een oortje voor de computer. Hij hoort hoe **hard** het geluid is. 👂

Op de voorkant van de micro:bit V2 zit naast het logo een **piepklein gaatje**. Daarachter zit de microfoon.

Het blok ``||input:geluidsniveau||`` geeft een getal: **0** is doodstil en **255** is heel hard. Blaas je op het gaatje, dan hoort de microfoon een hard gesuis, alsof het stormt!

**Wat:** Eerst teken je een kaarsje met een vlammetje erop.

**Waarom:** Dat is de kaars die je straks uitblaast.

## Het kaarsje

Klik op ``||basic:Basis||`` en sleep ``||basic:toon lichtjes||`` in ``||basic:bij opstarten||``. Klik de lampjes aan zodat je een **kaars** ziet, zoals in de hint.

```blocks
basic.showLeds(`
    . . . . .
    . . . . .
    . # # # .
    . # # # .
    . # # # .
    `)
```

**Tip:** de bovenste twee rijen blijven leeg. Daar komt straks de vlam.

## Een vlammetje

Klik op ``||led:Led||`` en dan op **...meer**. Sleep ``||led:teken x y helderheid||`` in ``||basic:de hele tijd||``. Zet **x** op **2** en **y** op **1**.

```blocks
basic.showLeds(`
    . . . . .
    . . . . .
    . # # # .
    . # # # .
    . # # # .
    `)
basic.forever(function () {
    led.plotBrightness(2, 1, 255)
})
```

**Wat doet dit blokje?** Het zet **één lampje** aan: x is hoe ver naar rechts, y is hoe ver naar beneden (tellen begint bij 0). **Helderheid** is hoe fel: 0 is uit, 255 is zo fel mogelijk.

## Probeer het

Kijk naar de micro:bit op het scherm. Staat er een vlammetje boven op je kaars? 🕯️

## 💡 Wat is willekeurig? @showdialog

Een echte vlam is **nooit even fel**. Hij flakkert: feller, zwakker, weer feller...

Dat doe je met ``||math:kies willekeurig||``. Dat is net een **dobbelsteen**: je weet nooit welk getal je krijgt.

Elke keer kiest de micro:bit een nieuwe helderheid. Zo gaat het vlammetje flakkeren.

**Wat:** Nu laat je de vlam flakkeren met willekeurige getallen.

**Waarom:** Zo lijkt je kaars op een echte kaars.

## Een dobbelsteen

Klik op ``||math:Rekenen||`` en sleep ``||math:kies willekeurig 0 tot 10||`` op de **255**.

```blocks
basic.showLeds(`
    . . . . .
    . . . . .
    . # # # .
    . # # # .
    . # # # .
    `)
basic.forever(function () {
    led.plotBrightness(2, 1, randint(0, 10))
})
```

## Fel genoeg

Verander de getallen in **100** tot **255**.

```blocks
basic.showLeds(`
    . . . . .
    . . . . .
    . # # # .
    . # # # .
    . # # # .
    `)
basic.forever(function () {
    led.plotBrightness(2, 1, randint(100, 255))
})
```

**Waarom 100?** Zo is de vlam nooit helemaal uit. Hij flakkert, maar blijft branden.

## Even wachten

Sleep ``||basic:pauzeer (ms)||`` onder het teken-blok. Zet het op **100**.

```blocks
basic.showLeds(`
    . . . . .
    . . . . .
    . # # # .
    . # # # .
    . # # # .
    `)
basic.forever(function () {
    led.plotBrightness(2, 1, randint(100, 255))
    basic.pause(100)
})
```

**Waarom?** Zonder pauze flakkert hij zo snel dat je ogen het niet meer zien. 100 ms is een tiende seconde.

## Het puntje van de vlam

Sleep nog een ``||led:teken x y helderheid||`` boven ``||basic:pauzeer (ms)||``. Zet **x** op **2** en **y** op **0**. Sleep er ``||math:kies willekeurig 0 tot 10||`` op en maak het **0** tot **255**.

```blocks
basic.showLeds(`
    . . . . .
    . . . . .
    . # # # .
    . # # # .
    . # # # .
    `)
basic.forever(function () {
    led.plotBrightness(2, 1, randint(100, 255))
    led.plotBrightness(2, 0, randint(0, 255))
    basic.pause(100)
})
```

**Wat doet dit?** Het puntje van een vlam flakkert het meest. Soms is het even helemaal weg (0).

## Probeer het

Kijk naar de kaars op het scherm. Flakkert het vlammetje, zoals een echte kaars? 🔥

## 💡 Een doosje: brandt hij? @showdialog

De micro:bit moet onthouden of de kaars **brandt** of **uit** is.

Daarvoor maak je een **variabele**: een doosje met een naam erop. In dit doosje zit **waar** (de kaars brandt) of **onwaar** (de kaars is uit).

![Een doosje met het label diamanten en een getal erin](https://uitvindlab.nl/microbit/img/variabele.png)

**Wat:** Nu maak je het doosje **brandt** en stop je er **waar** in.

**Waarom:** Als de micro:bit aangaat, moet de kaars meteen branden.

## Maak een variabele

Klik op ``||variables:Variabelen||`` en dan op **Maak een variabele...** Noem hem **brandt** en klik op **Ok**.

```blocks
let brandt = 0
basic.showLeds(`
    . . . . .
    . . . . .
    . # # # .
    . # # # .
    . # # # .
    `)
basic.forever(function () {
    led.plotBrightness(2, 1, randint(100, 255))
    led.plotBrightness(2, 0, randint(0, 255))
    basic.pause(100)
})
```

## Aan het begin

Sleep ``||variables:stel brandt in op 0||`` in ``||basic:bij opstarten||``, **boven** ``||basic:toon lichtjes||``.

```blocks
let brandt = 0
basic.showLeds(`
    . . . . .
    . . . . .
    . # # # .
    . # # # .
    . # # # .
    `)
basic.forever(function () {
    led.plotBrightness(2, 1, randint(100, 255))
    led.plotBrightness(2, 0, randint(0, 255))
    basic.pause(100)
})
```

## De kaars brandt

Klik op ``||logic:Logisch||`` en sleep ``||logic:waar||`` op de **0**.

```blocks
let brandt = true
basic.showLeds(`
    . . . . .
    . . . . .
    . # # # .
    . # # # .
    . # # # .
    `)
basic.forever(function () {
    led.plotBrightness(2, 1, randint(100, 255))
    led.plotBrightness(2, 0, randint(0, 255))
    basic.pause(100)
})
```

**Wat doet dit?** Als de micro:bit aangaat, brandt de kaars meteen.

## 💡 Als ... anders @showdialog

**Als** het regent, neem je een jas mee. **Anders** niet. ☔

De micro:bit kan ook zo kiezen. **Als** de kaars brandt, laat hij de vlam flakkeren. **Anders** doet hij de vlam uit.

![Een splitsing in de weg: is het donker? ja of nee](https://uitvindlab.nl/microbit/img/als-dan.png)

**Wat:** Nu zet je het flakkeren in een **als ... anders** blok en laat je het in het doosje kijken.

**Waarom:** Dan flakkert de vlam alleen als de kaars brandt.

## Een keuze

Klik op ``||logic:Logisch||`` en sleep ``||logic:als dan anders||`` in ``||basic:de hele tijd||``, **helemaal bovenaan**.

```blocks
let brandt = true
basic.showLeds(`
    . . . . .
    . . . . .
    . # # # .
    . # # # .
    . # # # .
    `)
basic.forever(function () {
    if (true) {
    } else {
    }
    led.plotBrightness(2, 1, randint(100, 255))
    led.plotBrightness(2, 0, randint(0, 255))
    basic.pause(100)
})
```

## Flakkeren in het dan-gat

Pak het eerste ``||led:teken x y helderheid||`` vast. De blokken eronder gaan vanzelf mee. Sleep ze samen in het **dan**-gat.

```blocks
let brandt = true
basic.showLeds(`
    . . . . .
    . . . . .
    . # # # .
    . # # # .
    . # # # .
    `)
basic.forever(function () {
    if (true) {
        led.plotBrightness(2, 1, randint(100, 255))
        led.plotBrightness(2, 0, randint(0, 255))
        basic.pause(100)
    } else {
    }
})
```

## Brandt hij?

Sleep het ronde blokje ``||variables:brandt||`` op het woord **waar**.

```blocks
let brandt = true
basic.showLeds(`
    . . . . .
    . . . . .
    . # # # .
    . # # # .
    . # # # .
    `)
basic.forever(function () {
    if (brandt) {
        led.plotBrightness(2, 1, randint(100, 255))
        led.plotBrightness(2, 0, randint(0, 255))
        basic.pause(100)
    } else {
    }
})
```

## 🧩 Nu: Uitblazen @showdialog

**Wat:** Je doet de vlam uit als de kaars niet brandt, en laat de microfoon luisteren of je blaast.

**Waarom:** Daar draait het om: blazen, en de kaars is uit.

## Vlam uit

Klik op ``||led:Led||`` en sleep ``||led:wis x y||`` in het **anders**-gat. Zet **x** op **2** en **y** op **1**.

```blocks
let brandt = true
basic.showLeds(`
    . . . . .
    . . . . .
    . # # # .
    . # # # .
    . # # # .
    `)
basic.forever(function () {
    if (brandt) {
        led.plotBrightness(2, 1, randint(100, 255))
        led.plotBrightness(2, 0, randint(0, 255))
        basic.pause(100)
    } else {
        led.unplot(2, 1)
    }
})
```

**Wat doet dit blokje?** **wis** zet één lampje **uit**. Dit is het onderste lampje van de vlam.

## Puntje uit

Sleep nog een ``||led:wis x y||`` eronder. Zet **x** op **2** en **y** op **0**.

```blocks
let brandt = true
basic.showLeds(`
    . . . . .
    . . . . .
    . # # # .
    . # # # .
    . # # # .
    `)
basic.forever(function () {
    if (brandt) {
        led.plotBrightness(2, 1, randint(100, 255))
        led.plotBrightness(2, 0, randint(0, 255))
        basic.pause(100)
    } else {
        led.unplot(2, 1)
        led.unplot(2, 0)
    }
})
```

## Luisteren

Klik op ``||input:Invoer||`` en sleep ``||input:bij luid geluid||`` naar het werkveld.

```blocks
let brandt = true
input.onSound(DetectedSound.Loud, function () {
})
basic.showLeds(`
    . . . . .
    . . . . .
    . # # # .
    . # # # .
    . # # # .
    `)
basic.forever(function () {
    if (brandt) {
        led.plotBrightness(2, 1, randint(100, 255))
        led.plotBrightness(2, 0, randint(0, 255))
        basic.pause(100)
    } else {
        led.unplot(2, 1)
        led.unplot(2, 0)
    }
})
```

**Wat doet dit blok?** Alles wat erin zit, gebeurt zodra de microfoon een **hard** geluid hoort. Blazen klinkt voor de microfoon als een storm!

## Uitgeblazen!

Sleep ``||variables:stel brandt in op 0||`` in ``||input:bij luid geluid||``. Sleep ``||logic:onwaar||`` op de **0**.

```blocks
let brandt = true
input.onSound(DetectedSound.Loud, function () {
    brandt = false
})
basic.showLeds(`
    . . . . .
    . . . . .
    . # # # .
    . # # # .
    . # # # .
    `)
basic.forever(function () {
    if (brandt) {
        led.plotBrightness(2, 1, randint(100, 255))
        led.plotBrightness(2, 0, randint(0, 255))
        basic.pause(100)
    } else {
        led.unplot(2, 1)
        led.unplot(2, 0)
    }
})
```

**Wat doet dit?** De kaars brandt nu **niet** meer. Dan kiest **als ... anders** het anders-gat, en gaat de vlam uit.

## Probeer het

Naast de micro:bit op het scherm zit nu een schuifje met een **microfoontje**. Sleep het helemaal **omhoog**: dat is net zo hard als blazen.

Gaat de vlam uit? 💨

## 🧩 Nu: Opnieuw aansteken met knop A @showdialog

**Wat:** Met knop A stop je weer **waar** in het doosje **brandt**.

**Waarom:** Dan kun je de kaars steeds opnieuw uitblazen.

## Weer aansteken

Sleep ``||input:wanneer knop A wordt ingedrukt||`` naar het werkveld.

```blocks
let brandt = true
input.onSound(DetectedSound.Loud, function () {
    brandt = false
})
input.onButtonPressed(Button.A, function () {
})
basic.showLeds(`
    . . . . .
    . . . . .
    . # # # .
    . # # # .
    . # # # .
    `)
basic.forever(function () {
    if (brandt) {
        led.plotBrightness(2, 1, randint(100, 255))
        led.plotBrightness(2, 0, randint(0, 255))
        basic.pause(100)
    } else {
        led.unplot(2, 1)
        led.unplot(2, 0)
    }
})
```

## De kaars brandt weer

Sleep ``||variables:stel brandt in op 0||`` in het blok van knop **A**. Sleep ``||logic:waar||`` op de **0**.

```blocks
let brandt = true
input.onSound(DetectedSound.Loud, function () {
    brandt = false
})
input.onButtonPressed(Button.A, function () {
    brandt = true
})
basic.showLeds(`
    . . . . .
    . . . . .
    . # # # .
    . # # # .
    . # # # .
    `)
basic.forever(function () {
    if (brandt) {
        led.plotBrightness(2, 1, randint(100, 255))
        led.plotBrightness(2, 0, randint(0, 255))
        basic.pause(100)
    } else {
        led.unplot(2, 1)
        led.unplot(2, 0)
    }
})
```

## Probeer het

Sleep het microfoon-schuifje eerst weer **omlaag**. Klik dan op knop **A**. Brandt de kaars weer? 🕯️

Blaas hem nog een keer uit met het schuifje.

## Op je echte micro:bit

Sluit je micro:bit aan met de **USB-kabel** en klik op ``|Downloaden|``.

![De paarse knop Downloaden linksonder](https://uitvindlab.nl/microbit/img/downloaden.png)

## Blaas de kaars uit

Zoek het **kleine gaatje** naast het logo. Houd de micro:bit vlak voor je mond en **blaas** er flink op. 🌬️

Ging de kaars uit? Druk op **A** en doe het nog een keer.

**Tip:** zie je naast het gaatje een klein lampje branden? Dat betekent: de microfoon luistert.

## Klaar! @showdialog

Knap gedaan! Je kaars flakkert als een echte en je kunt hem **uitblazen**. 🎂

🔑 **Geheime code: KAARSVET**. Typ hem op de lessenpagina bij deze les. Dan krijgt de les een vinkje en verdien je badges!

**Uitdagingen:**

1. Ook klappen of roepen blaast de kaars uit. Probeer maar! Welk geluid werkt nog meer?
2. Zet een ``||music:speel||`` met een geluidje (zoals **geeuw**) onder ``||variables:stel brandt in op onwaar||``. Nu hoor je de kaars uitgaan.
3. Lastig: laat de kaars na **5 seconden** vanzelf weer aangaan. Zet ``||basic:pauzeer (ms)||`` en ``||variables:stel brandt in op waar||`` onderaan in ``||input:bij luid geluid||``.
