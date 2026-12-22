# Les 9: Inbraakalarm

## Welkom! @showdialog

Stapt er iemand je kamer in? Dan gaat er een **sirene** af! 🚨

Je bouwt een **drukmat** van karton en keukenfolie. Leg hem onder het kleed bij de deur. Wie erop stapt, zet het alarm aan. Alleen jij weet dat je het met knop **B** weer uitzet.

Dit heb je nodig:

- je micro:bit met de USB-kabel
- 2 stukken stevig karton, ongeveer zo groot als een schrift
- keukenfolie (aluminiumfolie), plakband en een schaar
- een dun sponsdoekje, of een vel papier dat je dubbelvouwt
- bonus: een tweede micro:bit

**Wat:** Eerst maak je een doosje dat onthoudt of het alarm aan of uit staat.

**Waarom:** Zo blijft de sirene loeien, ook als de inbreker weer van de mat stapt.

## Maak een variabele

Klik op ``||variables:Variabelen||`` en dan op **Maak een variabele...** Noem hem **alarm** en klik op **Ok**.

```blocks
let alarm = 0
```

**Wat is dit ook alweer?** Een variabele is een doosje met een naam erop. De micro:bit onthoudt erin of het alarm **aan** of **uit** staat.

## Zet het doosje klaar

Sleep ``||variables:stel alarm in op 0||`` in het blok ``||basic:bij opstarten||``.

```blocks
let alarm = 0
```

## Het alarm staat uit

Klik op ``||logic:Logisch||`` en sleep ``||logic:onwaar||`` op de **0**.

```blocks
let alarm = false
```

**Wat doet dit blokje?** In een doosje kan ook **waar** of **onwaar** zitten, in plaats van een getal. **onwaar** betekent hier: het alarm staat uit.

## 💡 Een pin als knop @showdialog

Onderaan je micro:bit zitten gouden strips met gaatjes: de **pinnen** **0**, **1**, **2**, **3V** en **GND**.

Verbind je pin **0** met **GND** via iets dat stroom doorlaat, dan voelt de micro:bit dat. Dat noemen we: de pin wordt **aangeraakt**.

Stroom gaat makkelijk door metaal, zoals keukenfolie. Raakt folie van pin 0 folie van GND, dan is de **stroomkring** rond. Zo maak je zelf een knop! 🔘

![De micro:bit met de pinnen 0, 1, 2, 3V en GND onderaan](https://uitvindlab.nl/microbit/img/microbit.png)

**Wat:** Nu laat je pin 0 het alarm aanzetten.

**Waarom:** Pin 0 wordt straks je drukmat.

## Als iemand op de mat stapt

Klik op ``||input:Invoer||`` en sleep ``||input:wanneer pin P0 wordt aangeraakt||`` naar het werkveld.

```blocks
let alarm = false
input.onPinPressed(TouchPin.P0, function () {
})
```

**Wat doet dit blokje?** Alles wat erin zit gebeurt op het moment dat pin **P0** met **GND** verbonden wordt. Straks gebeurt dat als iemand op je drukmat stapt.

## Kopie maken

Klik met de **rechtermuisknop** op ``||variables:stel alarm in op onwaar||`` en kies **Dupliceren**. Sleep de kopie in het blok ``||input:wanneer pin P0 wordt aangeraakt||``.

```blocks
let alarm = false
input.onPinPressed(TouchPin.P0, function () {
    alarm = false
})
```

## Alarm aan!

Klik in de kopie op het pijltje bij **onwaar** en kies **waar**.

```blocks
let alarm = false
input.onPinPressed(TouchPin.P0, function () {
    alarm = true
})
```

**Wat doet dit blokje?** Stapt er iemand op de mat, dan zet de micro:bit **waar** in het doosje. Hij onthoudt: het alarm staat aan!

## 🧩 Nu: een eng plaatje @showdialog

**Wat:** De micro:bit kijkt steeds of het alarm aan staat en laat dan een doodshoofd zien.

**Waarom:** Zo zie je meteen dat er iemand op de mat stond.

## Steeds kijken

Sleep ``||logic:als dan||`` in het blok ``||basic:de hele tijd||``.

```blocks
let alarm = false
input.onPinPressed(TouchPin.P0, function () {
    alarm = true
})
basic.forever(function () {
    if (true) {
    }
})
```

## Staat het alarm aan?

Sleep het ronde blokje ``||variables:alarm||`` op **waar** in het ``||logic:als||`` blok.

```blocks
let alarm = false
input.onPinPressed(TouchPin.P0, function () {
    alarm = true
})
basic.forever(function () {
    if (alarm) {
    }
})
```

**Wat doet dit blokje?** Nu staat er: _als alarm waar is, dan..._ De micro:bit kijkt steeds opnieuw in het doosje.

## Een eng plaatje

Zet ``||basic:toon pictogram||`` in het ``||logic:als||`` blok. Kies het **doodshoofd**. 💀

```blocks
let alarm = false
input.onPinPressed(TouchPin.P0, function () {
    alarm = true
})
basic.forever(function () {
    if (alarm) {
        basic.showIcon(IconNames.Skull)
    }
})
```

## 🧩 Nu: de sirene @showdialog

**Wat:** Je maakt een sirene die hoog en laag gaat, net als een politieauto.

**Waarom:** Een inbreker moet het alarm goed kunnen horen.

## Een toon

Klik op ``||music:Muziek||`` en sleep ``||music:speel toon||`` onder het doodshoofd.

```blocks
let alarm = false
input.onPinPressed(TouchPin.P0, function () {
    alarm = true
})
basic.forever(function () {
    if (alarm) {
        basic.showIcon(IconNames.Skull)
        music.play(music.tonePlayable(262, music.beat(BeatFraction.Whole)), music.PlaybackMode.UntilDone)
    }
})
```

**Tip:** geluid hoor je op een micro:bit **V2** (met luidsprekertje). Op het scherm hoor je het via je computer.

## Een hoge toon

Klik in het blokje op de noot. Er komt een **pianootje**: kies een **hoge** toets, rechts op het pianootje.

```blocks
let alarm = false
input.onPinPressed(TouchPin.P0, function () {
    alarm = true
})
basic.forever(function () {
    if (alarm) {
        basic.showIcon(IconNames.Skull)
        music.play(music.tonePlayable(880, music.beat(BeatFraction.Whole)), music.PlaybackMode.UntilDone)
    }
})
```

## Lampjes uit

Sleep ``||basic:Wis scherm||`` onder de toon. Je vindt hem bij ``||basic:Basis||`` onder **...meer**.

```blocks
let alarm = false
input.onPinPressed(TouchPin.P0, function () {
    alarm = true
})
basic.forever(function () {
    if (alarm) {
        basic.showIcon(IconNames.Skull)
        music.play(music.tonePlayable(880, music.beat(BeatFraction.Whole)), music.PlaybackMode.UntilDone)
        basic.clearScreen()
    }
})
```

**Wat doet dit blokje?** Het zet alle lampjes uit. Doodshoofd aan, lampjes uit, doodshoofd aan... zo gaat het **knipperen**.

## Nee-naa!

Sleep nog een ``||music:speel toon||`` onder ``||basic:Wis scherm||``. Kies een toets die iets **lager** is dan de eerste.

```blocks
let alarm = false
input.onPinPressed(TouchPin.P0, function () {
    alarm = true
})
basic.forever(function () {
    if (alarm) {
        basic.showIcon(IconNames.Skull)
        music.play(music.tonePlayable(880, music.beat(BeatFraction.Whole)), music.PlaybackMode.UntilDone)
        basic.clearScreen()
        music.play(music.tonePlayable(659, music.beat(BeatFraction.Whole)), music.PlaybackMode.UntilDone)
    }
})
```

**Wat doet dit blokje?** Hoog, laag, hoog, laag: net als de sirene van een politieauto. 🚓

## Keihard

Sleep ``||music:stel volume in op||`` in ``||basic:bij opstarten||`` en typ **255**. Dat is het hardst.

```blocks
let alarm = false
music.setVolume(255)
input.onPinPressed(TouchPin.P0, function () {
    alarm = true
})
basic.forever(function () {
    if (alarm) {
        basic.showIcon(IconNames.Skull)
        music.play(music.tonePlayable(880, music.beat(BeatFraction.Whole)), music.PlaybackMode.UntilDone)
        basic.clearScreen()
        music.play(music.tonePlayable(659, music.beat(BeatFraction.Whole)), music.PlaybackMode.UntilDone)
    }
})
```

## Probeer het

Klik op de micro:bit op het scherm op pin **P0**. Zo doe je alsof iemand op de mat stapt.

Knippert het doodshoofd en hoor je de sirene? 🚨 Hij stopt niet meer! Dat los je zo op.

![Met de muis op pin P0 van de micro:bit op het scherm klikken](https://uitvindlab.nl/microbit/img/sim-pinnen.png)

## 🧩 Nu: de geheime uitknop @showdialog

**Wat:** Met knop B zet je het alarm weer uit.

**Waarom:** Anders blijft de sirene voor altijd loeien.

## De geheime uitknop

Sleep ``||input:wanneer knop A wordt ingedrukt||`` naar het werkveld. Klik op de **A** en kies **B**.

```blocks
let alarm = false
music.setVolume(255)
input.onPinPressed(TouchPin.P0, function () {
    alarm = true
})
input.onButtonPressed(Button.B, function () {
})
basic.forever(function () {
    if (alarm) {
        basic.showIcon(IconNames.Skull)
        music.play(music.tonePlayable(880, music.beat(BeatFraction.Whole)), music.PlaybackMode.UntilDone)
        basic.clearScreen()
        music.play(music.tonePlayable(659, music.beat(BeatFraction.Whole)), music.PlaybackMode.UntilDone)
    }
})
```

## Alarm uit

Dupliceer ``||variables:stel alarm in op onwaar||`` uit ``||basic:bij opstarten||`` en sleep de kopie in het knop-B-blok.

```blocks
let alarm = false
music.setVolume(255)
input.onPinPressed(TouchPin.P0, function () {
    alarm = true
})
input.onButtonPressed(Button.B, function () {
    alarm = false
})
basic.forever(function () {
    if (alarm) {
        basic.showIcon(IconNames.Skull)
        music.play(music.tonePlayable(880, music.beat(BeatFraction.Whole)), music.PlaybackMode.UntilDone)
        basic.clearScreen()
        music.play(music.tonePlayable(659, music.beat(BeatFraction.Whole)), music.PlaybackMode.UntilDone)
    }
})
```

**Wat doet dit blokje?** Met **B** zet je **onwaar** in het doosje. Dan stopt de sirene en blijven de lampjes uit.

## Probeer het

Klik op pin **P0**: de sirene gaat af. Druk dan op knop **B**: alles is weer stil. 🤫

## Goed bezig! @showdialog

Je bent al een flink eind op weg! 💪

Even pauze nodig? Dat mag. MakeCode bewaart je werk. Wil je later verder? Open MakeCode en klik bij **Mijn projecten** op dit project. Dan ga je verder waar je was.

## 💡 Hoe werkt de drukmat? @showdialog

De drukmat is een **broodje**: karton, folie, een laagje **met gaten**, folie, karton.

De bovenste folie gaat naar **GND**, de onderste naar pin **0**. Het laagje ertussen houdt ze uit elkaar.

Stapt iemand op de mat? Dan wordt de bovenste folie door de gaten heen tegen de onderste gedrukt. De stroomkring is rond en het alarm gaat af!

![De lagen van de drukmat: karton, folie, laag met gaten, folie, karton](https://uitvindlab.nl/microbit/img/drukmat-bouwen.png)

**Wat:** Nu bouw je de drukmat.

**Waarom:** Dit wordt de knop waar de inbreker op stapt.

**Nodig:** 2 stukken karton, keukenfolie, plakband, een schaar en een sponsdoekje of papier.

## Bouwen: folie op het karton

Plak op **allebei** de stukken karton een vel keukenfolie, met plakband langs de randen.

Laat rondom een randje karton vrij. Zo raken de twee folies elkaar niet aan de zijkant.

![De lagen van de drukmat: karton, folie, laag met gaten, folie, karton](https://uitvindlab.nl/microbit/img/drukmat-bouwen.png)

## Bouwen: de laag met gaten

Knip in het sponsdoekje (of het dubbelgevouwen papier) **4 of 5 gaten**, zo groot als een flessendop.

Leg het op een van de folies. Het moet de hele folie bedekken, behalve bij de gaten.

## Bouwen: dichtmaken

Leg het tweede karton erop, met de **folie naar beneden**. Plak de randen dicht met plakband.

Druk op een gat: raken de folies elkaar? Laat je los: zijn ze weer los? Dan is je mat goed. 👍

## Bouwen: twee draadjes

Maak twee **foliedraadjes**: vouw een lange strook folie in de lengte heel vaak dubbel, tot een smal stevig lint.

Heb je krokodillenklemmen? Die mag je ook gebruiken.

![Een strook folie in de lengte vouwen en door het gaatje van een pin vastknijpen](https://uitvindlab.nl/microbit/img/foliedraadje.png)

## 🧩 Nu: de mat aansluiten @showdialog

**Wat:** Je maakt je programma klaar, zet het op je micro:bit en sluit de drukmat aan.

**Waarom:** Pas dan werkt je alarm echt.

## Geluid alleen uit de luidspreker

Klik op **Geavanceerd** en dan op ``||pins:Pinnen||``. Sleep ``||pins:stel audio pin in ingeschakeld||`` in ``||basic:bij opstarten||`` en kies **onwaar**.

```blocks
let alarm = false
music.setVolume(255)
pins.setAudioPinEnabled(false)
input.onPinPressed(TouchPin.P0, function () {
    alarm = true
})
input.onButtonPressed(Button.B, function () {
    alarm = false
})
basic.forever(function () {
    if (alarm) {
        basic.showIcon(IconNames.Skull)
        music.play(music.tonePlayable(880, music.beat(BeatFraction.Whole)), music.PlaybackMode.UntilDone)
        basic.clearScreen()
        music.play(music.tonePlayable(659, music.beat(BeatFraction.Whole)), music.PlaybackMode.UntilDone)
    }
})
```

**Waarom?** De micro:bit stuurt geluid normaal **ook** naar pin 0. Maar pin 0 is nu jouw drukmat. Met dit blokje komt het geluid alleen nog uit het luidsprekertje.

## Op je echte micro:bit

Sluit je micro:bit aan met de **USB-kabel** en klik op ``|Downloaden|``.

![De paarse knop Downloaden linksonder](https://uitvindlab.nl/microbit/img/downloaden.png)

## De vingertest

Raak met één vinger de strip **GND** aan en met een andere vinger de strip **0**. Gaat de sirene af? Druk op **B** om hem te stoppen.

Jouw lichaam laat ook een klein beetje stroom door. Het is maar een heel klein stroompje: je voelt er niks van.

## Bouwen: aansluiten

Knijp één foliedraadje vast door het gat van **GND** en plak het andere eind op de **bovenste** folie. Doe hetzelfde met pin **0** en de **onderste** folie.

Let op: de twee draadjes mogen elkaar **niet** raken.

![De micro:bit met een foliedraadje van GND naar de bovenste folie en van pin 0 naar de onderste folie](https://uitvindlab.nl/microbit/img/drukmat-aansluiten.png)

**Tip:** plak het plakband **over** het draadje heen. Folie moet folie raken, plakband laat geen stroom door.

## Stap erop!

Druk op **B**, leg de mat op de grond en ga erop staan. Gaat de sirene af? 🚨

**Gaat hij vanzelf af?** Dan raken de folies elkaar al: maak de gaten kleiner of gebruik een dikker laagje. **Gaat hij niet af?** Maak de gaten groter, of druk de draadjes steviger vast.

## Bonus: een melder in een andere kamer @showdialog

Heb je een **tweede micro:bit**? Dan stuur je met de **radio** een bericht als er iemand op de mat stapt. 📡

Weet je nog uit les 8? Micro:bits in **dezelfde groep** kunnen elkaar berichten sturen, zonder draadjes.

## Kies een groep

Klik op ``||radio:Radio||`` en sleep ``||radio:Radio instellen groep 1||`` in ``||basic:bij opstarten||``.

```blocks
let alarm = false
music.setVolume(255)
pins.setAudioPinEnabled(false)
radio.setGroup(1)
input.onPinPressed(TouchPin.P0, function () {
    alarm = true
})
input.onButtonPressed(Button.B, function () {
    alarm = false
})
basic.forever(function () {
    if (alarm) {
        basic.showIcon(IconNames.Skull)
        music.play(music.tonePlayable(880, music.beat(BeatFraction.Whole)), music.PlaybackMode.UntilDone)
        basic.clearScreen()
        music.play(music.tonePlayable(659, music.beat(BeatFraction.Whole)), music.PlaybackMode.UntilDone)
    }
})
```

## Verklik de inbreker

Sleep ``||radio:Radio verzend zin||`` in het blok ``||input:wanneer pin P0 wordt aangeraakt||``. Typ **INBREKER!**

```blocks
let alarm = false
music.setVolume(255)
pins.setAudioPinEnabled(false)
radio.setGroup(1)
input.onPinPressed(TouchPin.P0, function () {
    alarm = true
    radio.sendString("INBREKER!")
})
input.onButtonPressed(Button.B, function () {
    alarm = false
})
basic.forever(function () {
    if (alarm) {
        basic.showIcon(IconNames.Skull)
        music.play(music.tonePlayable(880, music.beat(BeatFraction.Whole)), music.PlaybackMode.UntilDone)
        basic.clearScreen()
        music.play(music.tonePlayable(659, music.beat(BeatFraction.Whole)), music.PlaybackMode.UntilDone)
    }
})
```

## 🧩 Nu: het bericht ontvangen @showdialog

**Wat:** De tweede micro:bit laat zien welk bericht er binnenkomt.

**Waarom:** Zo weet jij het meteen, ook in een andere kamer.

**Nodig:** Een batterijhouder voor de tweede micro:bit.

## Een bericht ontvangen

Sleep ``||radio:wanneer de radio ontvangt ontvangenTekenreeks||`` naar het werkveld.

```blocks
let alarm = false
music.setVolume(255)
pins.setAudioPinEnabled(false)
radio.setGroup(1)
input.onPinPressed(TouchPin.P0, function () {
    alarm = true
    radio.sendString("INBREKER!")
})
input.onButtonPressed(Button.B, function () {
    alarm = false
})
radio.onReceivedString(function (receivedString) {
})
basic.forever(function () {
    if (alarm) {
        basic.showIcon(IconNames.Skull)
        music.play(music.tonePlayable(880, music.beat(BeatFraction.Whole)), music.PlaybackMode.UntilDone)
        basic.clearScreen()
        music.play(music.tonePlayable(659, music.beat(BeatFraction.Whole)), music.PlaybackMode.UntilDone)
    }
})
```

## Laat het bericht zien

Zet ``||basic:toon tekens||`` in het radioblok.

```blocks
let alarm = false
music.setVolume(255)
pins.setAudioPinEnabled(false)
radio.setGroup(1)
input.onPinPressed(TouchPin.P0, function () {
    alarm = true
    radio.sendString("INBREKER!")
})
input.onButtonPressed(Button.B, function () {
    alarm = false
})
radio.onReceivedString(function (receivedString) {
    basic.showString("Hello!")
})
basic.forever(function () {
    if (alarm) {
        basic.showIcon(IconNames.Skull)
        music.play(music.tonePlayable(880, music.beat(BeatFraction.Whole)), music.PlaybackMode.UntilDone)
        basic.clearScreen()
        music.play(music.tonePlayable(659, music.beat(BeatFraction.Whole)), music.PlaybackMode.UntilDone)
    }
})
```

## Wat kwam er binnen?

Sleep het blokje ``||variables:ontvangenTekenreeks||`` uit het radioblok op **Hello!**

```blocks
let alarm = false
music.setVolume(255)
pins.setAudioPinEnabled(false)
radio.setGroup(1)
input.onPinPressed(TouchPin.P0, function () {
    alarm = true
    radio.sendString("INBREKER!")
})
input.onButtonPressed(Button.B, function () {
    alarm = false
})
radio.onReceivedString(function (receivedString) {
    basic.showString(receivedString)
})
basic.forever(function () {
    if (alarm) {
        basic.showIcon(IconNames.Skull)
        music.play(music.tonePlayable(880, music.beat(BeatFraction.Whole)), music.PlaybackMode.UntilDone)
        basic.clearScreen()
        music.play(music.tonePlayable(659, music.beat(BeatFraction.Whole)), music.PlaybackMode.UntilDone)
    }
})
```

**Wat doet dit blokje?** **ontvangenTekenreeks** is een doosje met daarin het bericht dat binnenkwam. Zo laat de micro:bit precies zien wat de ander stuurde.

## Probeer het

Er staan nu **twee micro:bits** op het scherm. Klik bij de **eerste** op pin **P0**.

De eerste laat de sirene horen. Schuift er op de **tweede** **INBREKER!** voorbij? 🕵️

![Twee micro:bits naast elkaar op het scherm](https://uitvindlab.nl/microbit/img/sim-twee-microbits.png)

## Op twee echte micro:bits

Zet het programma met ``|Downloaden|`` op **allebei** je micro:bits. Sluit de drukmat aan op de eerste.

Leg de tweede in een **andere kamer**, met een batterijhouder. Stapt er iemand op de mat? Dan weet jij het meteen! 📡

## Klaar! @showdialog

Goed gedaan! Je hebt een echt inbraakalarm gebouwd. 🚨🌟

🔑 **Geheime code: ALARMBEL**. Typ hem op de lessenpagina bij deze les. Dan krijgt de les een vinkje en verdien je badges!

**Uitdagingen:**

1. Kies een ander plaatje of andere tonen voor je sirene.
2. Laat de tweede micro:bit ook een geluid maken als er een bericht binnenkomt.
3. Maak een **tellertje**: hoe vaak is er op de mat gestapt? Laat het getal zien als je op knop **A** drukt.
