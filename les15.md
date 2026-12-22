# Les 15: Lichtorgel

## Welkom! @showdialog

Muziek maken **zonder iets aan te raken**? Dat kan met een **lichtorgel**! 🎶

Beweeg je hand boven de lampjes van je micro:bit. Hoe donkerder het wordt, hoe **lager** de toon. Haal je hand weg, dan gaat de toon **omhoog**. Spookachtig!

**Wat heb je nodig?** Een **micro:bit V2** (die heeft een luidsprekertje), de USB-kabel of het batterijpakje. Een zaklamp is leuk, maar hoeft niet.

## 💡 Hoe meet de micro:bit licht? @showdialog

De micro:bit heeft geen echte lichtsensor. Hij gebruikt een slim trucje: de **lampjes zelf** kunnen ook licht **voelen**! 💡

Het blok ``||input:lichtniveau||`` geeft een getal: **0** is helemaal donker en **255** is heel licht.

Houd je je hand boven de lampjes, dan wordt het getal kleiner.

## 💡 Hoog en laag @showdialog

Geluid is **trillen**. Trilt iets heel snel, dan hoor je een **hoge** toon, zoals een fluitje. Trilt het langzaam, dan hoor je een **lage** toon, zoals een brommende vrachtwagen. 🚚

Hoe vaak iets per seconde trilt, heet de **frequentie**. Dat meet je in **Hz** (hertz).

200 Hz is een lage bromtoon. 1000 Hz is een hoge piep.

**Wat:** Nu maak je een toon die hoger wordt als er meer licht is.

**Waarom:** Dat is het hart van je lichtorgel.

## Een toon

Klik op ``||music:Muziek||`` en sleep ``||music:speel toon (Hz)||`` in ``||basic:de hele tijd||``.

```blocks
basic.forever(function () {
    music.ringTone(262)
})
```

**Wat doet dit blokje?** Het laat de micro:bit een toon spelen die **blijft klinken**, tot je hem een andere toon geeft. Geluid hoor je op een micro:bit V2 (met luidsprekertje).

## Plus 200

Klik op ``||math:Rekenen||`` en sleep ``||math:0 + 0||`` op de toon. Verander de **tweede 0** in **200**.

```blocks
basic.forever(function () {
    music.ringTone(0 + 200)
})
```

**Waarom?** Zo is de toon altijd minstens 200 Hz. Nog lager is bijna niet te horen.

## Keer 4

Sleep ``||math:0 × 0||`` op de **eerste 0**. Verander de **tweede 0** daarin in **4**.

```blocks
basic.forever(function () {
    music.ringTone(0 * 4 + 200)
})
```

## Het licht meten

Klik op ``||input:Invoer||`` en sleep ``||input:lichtniveau||`` op de **0** voor het keer-teken.

```blocks
basic.forever(function () {
    music.ringTone(input.lightLevel() * 4 + 200)
})
```

**Wat doet dit?** Het licht wordt een toon. Donker (0) geeft 0 × 4 + 200 = **200 Hz**, een lage toon. Heel licht (255) geeft **1220 Hz**, een hoge piep. Keer 4 zorgt dat de toon veel kan veranderen.

## Probeer het

Linksboven bij de micro:bit op het scherm zit een **zonnetje**. Sleep het omhoog en omlaag.

Hoor je de toon **hoger** en **lager** gaan? 🎵

![Het schuifje met het zonnetje bij de micro:bit op het scherm](https://uitvindlab.nl/microbit/img/sim-licht.png)

## 🧩 Nu: een staaf van licht @showdialog

**Wat:** De lampjes laten met een staaf zien hoeveel licht er is.

**Waarom:** Zo kun je je muziek ook zien.

## Een staafdiagram

Klik op ``||led:Led||`` en sleep ``||led:plot staafdiagram van 0 tot en met 0||`` onder ``||music:speel toon (Hz)||``. Verander het getal bij **tot en met** in **255**.

```blocks
basic.forever(function () {
    music.ringTone(input.lightLevel() * 4 + 200)
    led.plotBarGraph(0, 255)
})
```

**Wat doet dit blokje?** Het tekent een **staaf** van lampjes. Hoe groter het getal, hoe meer lampjes aan. 255 is het grootste getal: dan zijn alle lampjes aan.

## Licht als staaf

Sleep nog een ``||input:lichtniveau||`` op de **0** in het staafdiagram.

```blocks
basic.forever(function () {
    music.ringTone(input.lightLevel() * 4 + 200)
    led.plotBarGraph(input.lightLevel(), 255)
})
```

## Kijk naar de staaf

Sleep het **zonnetje** weer omhoog en omlaag. Zie je de staaf groeien en krimpen, samen met de toon? 📊

## 💡 Aan of uit @showdialog

Het orgel speelt nu **altijd**. Dat wordt een beetje veel! Met knop **A** zet je het straks aan en uit.

Daarvoor maak je een **variabele**: een doosje met een naam erop. In dit doosje zit geen getal, maar **waar** of **onwaar**. Net een lichtknopje: het staat **aan** of **uit**.

![Een doosje met het label diamanten en een getal erin](https://uitvindlab.nl/microbit/img/variabele.png)

**Wat:** Nu maak je een doosje aan, dat eerst op onwaar staat.

**Waarom:** Zo begint het orgel niet meteen te piepen als de micro:bit aangaat.

## Maak een variabele

Klik op ``||variables:Variabelen||`` en dan op **Maak een variabele...** Noem hem **aan** en klik op **Ok**.

```blocks
let aan = 0
basic.forever(function () {
    music.ringTone(input.lightLevel() * 4 + 200)
    led.plotBarGraph(input.lightLevel(), 255)
})
```

## Bij het begin

Sleep ``||variables:stel aan in op 0||`` in ``||basic:bij opstarten||``.

```blocks
let aan = 0
basic.forever(function () {
    music.ringTone(input.lightLevel() * 4 + 200)
    led.plotBarGraph(input.lightLevel(), 255)
})
```

## Eerst uit

Klik op ``||logic:Logisch||`` en sleep ``||logic:onwaar||`` op de **0**.

```blocks
let aan = false
basic.forever(function () {
    music.ringTone(input.lightLevel() * 4 + 200)
    led.plotBarGraph(input.lightLevel(), 255)
})
```

**Wat doet dit blokje?** Als de micro:bit aangaat, is het orgel **uit**. Zo begint hij niet meteen te piepen.

## 🧩 Nu: knop A als lichtknopje @showdialog

**Wat:** Met knop A draai je het doosje aan om: uit wordt aan, aan wordt uit.

**Waarom:** Zo zet jij het orgel aan en uit wanneer je wilt.

## Knop A

Sleep ``||input:wanneer knop A wordt ingedrukt||`` naar het werkveld.

```blocks
let aan = false
input.onButtonPressed(Button.A, function () {
})
basic.forever(function () {
    music.ringTone(input.lightLevel() * 4 + 200)
    led.plotBarGraph(input.lightLevel(), 255)
})
```

## Het knopje omzetten

Sleep ``||variables:stel aan in op 0||`` in het blok van knop **A**. Laat de 0 nog even staan.

```blocks
let aan = false
input.onButtonPressed(Button.A, function () {
    aan = false
})
basic.forever(function () {
    music.ringTone(input.lightLevel() * 4 + 200)
    led.plotBarGraph(input.lightLevel(), 255)
})
```

In de hint staat **onwaar**. Bij jou staat er nog **0**. Dat is goed: die 0 vervang je in de volgende stap.

## Niet aan

Sleep ``||logic:niet||`` op de **0**. Sleep daarna het ronde blokje ``||variables:aan||`` **in** het niet-blok.

```blocks
let aan = false
input.onButtonPressed(Button.A, function () {
    aan = !(aan)
})
basic.forever(function () {
    music.ringTone(input.lightLevel() * 4 + 200)
    led.plotBarGraph(input.lightLevel(), 255)
})
```

**Wat doet dit?** **niet** draait het om: waar wordt onwaar, onwaar wordt waar. Was het orgel uit, dan gaat het aan. Was het aan, dan gaat het uit. Net een lichtknopje!

## 🧩 Nu: spelen of stil zijn @showdialog

**Wat:** Het orgel speelt alleen als aan op waar staat. Anders is het stil en zijn de lampjes uit.

**Waarom:** Zonder deze keuze doet knop A nog niets.

## Een keuze

Sleep ``||logic:als dan anders||`` in ``||basic:de hele tijd||``, **helemaal bovenaan**. De andere blokken komen eronder te staan.

```blocks
let aan = false
input.onButtonPressed(Button.A, function () {
    aan = !(aan)
})
basic.forever(function () {
    if (true) {
    } else {
    }
    music.ringTone(input.lightLevel() * 4 + 200)
    led.plotBarGraph(input.lightLevel(), 255)
})
```

## Blokken in het dan-gat

Pak ``||music:speel toon (Hz)||`` vast. Het staafdiagram eronder gaat vanzelf mee. Sleep ze samen in het **dan**-gat.

```blocks
let aan = false
input.onButtonPressed(Button.A, function () {
    aan = !(aan)
})
basic.forever(function () {
    if (true) {
        music.ringTone(input.lightLevel() * 4 + 200)
        led.plotBarGraph(input.lightLevel(), 255)
    } else {
    }
})
```

## Staat hij aan?

Sleep het ronde blokje ``||variables:aan||`` op het woord **waar**.

```blocks
let aan = false
input.onButtonPressed(Button.A, function () {
    aan = !(aan)
})
basic.forever(function () {
    if (aan) {
        music.ringTone(input.lightLevel() * 4 + 200)
        led.plotBarGraph(input.lightLevel(), 255)
    } else {
    }
})
```

**Wat doet dit?** **Als** het orgel aan staat, speelt hij de toon en tekent hij de staaf. **Anders** doet hij wat bij anders staat. Dat maak je nu.

## Stil!

Sleep ``||music:stop alle geluiden||`` in het **anders**-gat.

```blocks
let aan = false
input.onButtonPressed(Button.A, function () {
    aan = !(aan)
})
basic.forever(function () {
    if (aan) {
        music.ringTone(input.lightLevel() * 4 + 200)
        led.plotBarGraph(input.lightLevel(), 255)
    } else {
        music.stopAllSounds()
    }
})
```

## Lampjes uit

Klik op ``||basic:Basis||`` en dan op **...meer**. Sleep ``||basic:Wis scherm||`` onder ``||music:stop alle geluiden||``.

```blocks
let aan = false
input.onButtonPressed(Button.A, function () {
    aan = !(aan)
})
basic.forever(function () {
    if (aan) {
        music.ringTone(input.lightLevel() * 4 + 200)
        led.plotBarGraph(input.lightLevel(), 255)
    } else {
        music.stopAllSounds()
        basic.clearScreen()
    }
})
```

## Aan en uit

Is het stil? Klik op knop **A** en sleep aan het **zonnetje**. Hoor je je orgel?

Klik nog een keer op **A**. Is hij nu stil en zijn de lampjes uit? 🤫

## 🧩 Nu: het echte lichtorgel @showdialog

**Wat:** Je zet het programma op je micro:bit en speelt met je hand boven de lampjes.

**Waarom:** Met je echte hand is het veel leuker dan met een schuifje.

## Op je echte micro:bit

Sluit je micro:bit aan met de **USB-kabel** en klik op ``|Downloaden|``.

![De paarse knop Downloaden linksonder](https://uitvindlab.nl/microbit/img/downloaden.png)

## Speel het lichtorgel

Druk op **A**. Houd je hand **boven de lampjes** en beweeg hem langzaam omhoog en omlaag. 🖐️

Hoe dichterbij je hand, hoe donkerder, hoe **lager** de toon.

**Tip:** in een donkere kamer met een **zaklamp** wordt het extra spookachtig! Schijn erop en weer weg.

## Kun je een liedje spelen?

Probeer met je hand **Vader Jacob** te spelen. Dat is best moeilijk! Echte muzikanten spelen zo op een **theremin**: een instrument dat je ook niet aanraakt. 🎻

## Klaar! @showdialog

Wauw! Je hebt een instrument gebouwd dat je bespeelt **zonder het aan te raken**. 🌟

🔑 **Geheime code: ZONNESTRAAL**. Typ hem op de lessenpagina bij deze les. Dan krijgt de les een vinkje en verdien je badges!

**Uitdagingen:**

1. Verander de **4** in **8**. Wat gebeurt er met de toon als het licht verandert?
2. Verander de **200** in **100**. Hoe klinkt het orgel nu als het donker is?
3. Lastig: laat het orgel alleen spelen zolang je **knop B ingedrukt houdt**. Gebruik ``||input:knop B wordt ingedrukt||`` en ``||logic:en||``.
