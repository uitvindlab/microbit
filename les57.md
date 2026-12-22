# Les 57: Knikkerschakelaar

## Welkom! @showdialog

Kun jij een dienblad dragen zonder te **kiepen**? Jouw micro:bit houdt je in de gaten! 🍽️

Je bouwt een **kantelschakelaar** van een wc-rol en een knikker. Kantel je te ver, dan rolt de knikker tegen de folie en gaat het **alarm**.

Daarna vergelijk je hem met de **versnellingsmeter** in de micro:bit zelf. Wie merkt het eerst?

Dit heb je nodig:

- je micro:bit, de USB-kabel en het batterijpakje
- een lege **wc-rol** en een stukje karton
- een **knikker** (met folie eromheen) of een metalen kogeltje
- keukenfolie, plakband, een schaar en een dun boek

![Een wc-rol met een foliestrook onderin aan GND en een dekseltje met folie aan P0. De knikker ligt in de hoek en raakt allebei](https://uitvindlab.nl/microbit/img/knikkerschakelaar.png)

## 💡 Wat is een kantelschakelaar? @showdialog

In de wc-rol liggen twee stukken folie: een **strook** onderin (aan **GND**) en een **dekseltje** aan het eind (aan **P0**). Ze raken elkaar **niet**.

Ligt de rol recht, dan ligt de knikker ergens op de strook. Er loopt geen stroom.

Kantel je de rol, dan rolt de knikker naar het dekseltje. Hij raakt de strook **én** het dekseltje tegelijk. Nu is de kring **dicht** en loopt er stroom! ⚡

**Wat:** Eerst laat je de micro:bit steeds kijken of pin P0 dicht is.

**Waarom:** Dicht betekent: de knikker is gerold, je kantelt te ver!

## Een keuze maken

Klik op ``||logic:Logisch||`` en sleep ``||logic:als dan anders||`` in ``||basic:de hele tijd||``.

```blocks
basic.forever(function () {
    if (true) {
    } else {
    }
})
```

**Weet je nog?** **Als** het waar is, doet hij wat bij **dan** staat. **Anders** wat bij **anders** staat.

## Is de knikker gerold?

Klik op ``||input:Invoer||`` en sleep ``||input:pin P0 wordt ingedrukt||`` op het woord **waar**.

```blocks
basic.forever(function () {
    if (input.pinIsPressed(TouchPin.P0)) {
    } else {
    }
})
```

**Wat doet dit blokje?** Het kijkt **op dit moment**: is P0 verbonden met GND? Dat is zo als de knikker de twee stukken folie raakt.

## Te ver!

Klik op ``||basic:Basis||`` en sleep ``||basic:toon pictogram||`` in het **dan**-gat. Kies het **kruisje**.

```blocks
basic.forever(function () {
    if (input.pinIsPressed(TouchPin.P0)) {
        basic.showIcon(IconNames.No)
    } else {
    }
})
```

## Piep

Klik op ``||music:Muziek||`` en sleep ``||music:speel toon voor 1 beat tot het klaar is||`` onder het kruisje. Kies een **hoge** toets en **1/4 beat**.

```blocks
basic.forever(function () {
    if (input.pinIsPressed(TouchPin.P0)) {
        basic.showIcon(IconNames.No)
        music.play(music.tonePlayable(Note.C5, music.beat(BeatFraction.Quarter)), music.PlaybackMode.UntilDone)
    } else {
    }
})
```

Geluid hoor je op een micro:bit V2 (met luidsprekertje). 🔊

## Alles recht

Sleep nog een ``||basic:toon pictogram||`` in het **anders**-gat. Kies het **vinkje**. ✔️

```blocks
basic.forever(function () {
    if (input.pinIsPressed(TouchPin.P0)) {
        basic.showIcon(IconNames.No)
        music.play(music.tonePlayable(Note.C5, music.beat(BeatFraction.Quarter)), music.PlaybackMode.UntilDone)
    } else {
        basic.showIcon(IconNames.Yes)
    }
})
```

## Geluid niet via pin 0

Klik op **Geavanceerd** en dan op ``||pins:Pinnen||``. Sleep ``||pins:stel audio pin in ingeschakeld||`` in ``||basic:bij opstarten||`` en kies **onwaar**.

```blocks
pins.setAudioPinEnabled(false)
basic.forever(function () {
    if (input.pinIsPressed(TouchPin.P0)) {
        basic.showIcon(IconNames.No)
        music.play(music.tonePlayable(Note.C5, music.beat(BeatFraction.Quarter)), music.PlaybackMode.UntilDone)
    } else {
        basic.showIcon(IconNames.Yes)
    }
})
```

**Waarom?** De micro:bit stuurt geluid normaal **ook** naar pin 0. Maar pin 0 is nu je schakelaar! Met dit blokje komt het geluid alleen uit het luidsprekertje.

## Probeer het

Zie je het **vinkje** op de micro:bit op het scherm? Klik nu op pin **P0** en **houd de muisknop ingedrukt**. Dat is de knikker die tegen het dekseltje rolt.

Komt het kruisje met piepjes? Laat los: komt het vinkje terug?

![Met de muis op pin P0 van de micro:bit op het scherm klikken](https://uitvindlab.nl/microbit/img/sim-pinnen.png)

## 🧩 Nu: de kantelschakelaar bouwen @showdialog

**Wat:** Je maakt de schakelaar van een wc-rol, folie en een knikker.

**Waarom:** Dan kan de micro:bit echt voelen dat je kantelt.

**Nodig:** De wc-rol, karton, keukenfolie, plakband, een schaar en de knikker.

## Bouwen: de strook onderin

Vouw een strook folie tot **2 vingers** breed, iets langer dan de wc-rol. Leg hem plat **onderin** de rol. Laat hem aan één kant een stukje **uitsteken**.

Aan de **andere** kant stopt de strook een **halve vinger** voor het eind. Plak de randjes vast met kleine stukjes plakband.

![Een wc-rol met een foliestrook onderin aan GND en een dekseltje met folie aan P0. De knikker ligt in de hoek en raakt allebei](https://uitvindlab.nl/microbit/img/knikkerschakelaar.png)

## Bouwen: het dekseltje

Teken met de wc-rol een **rondje** op het karton en knip het uit. Plak er aan één kant folie op, met een **staartje** folie dat uitsteekt.

Plak het dekseltje op het eind van de rol waar de strook **niet** uitsteekt. De folie zit **binnenin**, het staartje steekt naar buiten.

**Let op:** het dekseltje en de strook mogen elkaar **niet** raken. Daarom stopte de strook net voor het eind!

## Bouwen: de knikker

Is je knikker van **glas**? Glas laat geen stroom door. Wikkel hem strak in folie en rol hem tussen je handen tot hij **glad** is. Een metalen kogeltje mag zo.

Stop de knikker in de rol. Plak het andere eind dicht met een rondje papier. Het uitstekende stukje strook komt onder het plakband door naar buiten.

## Bouwen: aansluiten

Maak twee **foliedraadjes**. Zet het ene vast in **P0** en plak het aan het **staartje** van het dekseltje. Zet het andere vast in **GND** en plak het aan het **uitstekende stukje** van de strook.

![Een strook folie wordt smal gevouwen en door het gat van een pin gestoken](https://uitvindlab.nl/microbit/img/foliedraadje.png)

Heb je krokodillenklemmen? Die mogen ook.

## Bouwen: op het boek

Plak de micro:bit en de wc-rol samen op een **dun boek**. Leg de rol **naast** de micro:bit, met het **dekseltje** aan de kant van knop **B**. De strook zit **onderin**.

**Waarom op één boek?** Dan kantelen ze straks **samen**. Zo kun je ze eerlijk vergelijken.

## Op je echte micro:bit

Sluit je micro:bit aan met de **USB-kabel** en klik op ``|Downloaden|``. Haal daarna de kabel eruit en sluit het **batterijpakje** aan.

![De paarse knop Downloaden linksonder](https://uitvindlab.nl/microbit/img/downloaden.png)

## Test: kantelen

Leg het boek plat op tafel. Til de kant met **knop A** een klein beetje op. Rolt de knikker naar het dekseltje? Komt het **kruisje**? ❌

Leg het boek weer plat en til nu de **andere** kant op. Rolt de knikker terug? Komt het **vinkje**?

**Gebeurt er niks?** Druk de folie platter en maak de knikker gladder. Folie tegen folie geleidt meteen heel goed, dus een drempel is hier niet nodig.

## Test: hoe schuin?

Leg de knikker aan de kant **zonder** dekseltje. Kantel het boek nu héél **langzaam**, de kant van knop A omhoog.

Hoe schuin moet het voordat de knikker gaat rollen? Een knikkerschakelaar zegt alleen **ja** of **nee**. Hij weet niet **hoe** schuin je hem houdt.

## 💡 Twee soorten kantel-sensoren @showdialog

Vroeger zat er in een **flipperkast** een metalen balletje of slingertje. Schudde je de kast te hard, dan raakte het een ring: **TILT**! Spel voorbij. Oude **wasmachines** hadden zo'n schakelaar om te stoppen als ze te hard gingen schudden.

Nu zit er in elke telefoon een **versnellingsmeter**, net als in je micro:bit. Die zegt niet alleen **ja** of **nee**, maar geeft een **getal**: hoe schuin precies.

**Wat:** Je laat het getal van de versnellingsmeter zien. Dan meet je bij welk getal de knikker gaat rollen.

**Waarom:** Daarmee kies je straks een **drempel**, zodat de micro:bit je **eerder** waarschuwt dan de knikker.

## Het vinkje weg

Sleep ``||basic:toon pictogram||`` met het **vinkje** naar de prullenbak.

```blocks
pins.setAudioPinEnabled(false)
basic.forever(function () {
    if (input.pinIsPressed(TouchPin.P0)) {
        basic.showIcon(IconNames.No)
        music.play(music.tonePlayable(Note.C5, music.beat(BeatFraction.Quarter)), music.PlaybackMode.UntilDone)
    } else {
    }
})
```

## Een getal

Sleep ``||basic:toon nummer||`` in het **anders**-gat.

```blocks
pins.setAudioPinEnabled(false)
basic.forever(function () {
    if (input.pinIsPressed(TouchPin.P0)) {
        basic.showIcon(IconNames.No)
        music.play(music.tonePlayable(Note.C5, music.beat(BeatFraction.Quarter)), music.PlaybackMode.UntilDone)
    } else {
        basic.showNumber(0)
    }
})
```

## De versnellingsmeter

Klik op ``||input:Invoer||`` en sleep ``||input:versnelling (mg) x||`` op de **0**.

```blocks
pins.setAudioPinEnabled(false)
basic.forever(function () {
    if (input.pinIsPressed(TouchPin.P0)) {
        basic.showIcon(IconNames.No)
        music.play(music.tonePlayable(Note.C5, music.beat(BeatFraction.Quarter)), music.PlaybackMode.UntilDone)
    } else {
        basic.showNumber(input.acceleration(Dimension.X))
    }
})
```

**Wat doet dit blokje?** **x** gaat over **links en rechts**. Ligt de micro:bit plat, dan is het ongeveer **0**. Hoe verder je de kant van knop B laat zakken, hoe **groter** het getal.

## Probeer het

Beweeg je muis langzaam over de micro:bit op het scherm, van het midden naar **rechts**. Dan kantelt hij. Wordt het getal groter? 🔢

## Meet: wanneer rolt hij?

Klik op ``|Downloaden|`` en zet het programma op je micro:bit. Leg de knikker weer aan de kant **zonder** dekseltje.

Kantel het boek héél **langzaam**, de kant van knop A omhoog. Lees de getallen. Welk getal zag je **net voordat** het kruisje kwam? Schrijf het op.

**Tip:** doe het drie keer. Jouw getal is vast anders dan bij een ander: het hangt af van je rol, je knikker en je folie.

## 💡 Een drempel kiezen @showdialog

Stel: de knikker rolde bij **400**. Dan kies je een getal dat **kleiner** is, bijvoorbeeld **250**.

Boven 250 zegt de micro:bit al: **pas op!** Dan heb je nog tijd om recht te gaan staan, voordat de knikker rolt.

Zo werken twee sensoren samen: de versnellingsmeter **waarschuwt**, de knikker is het echte **alarm**.

## Het getal weg

Sleep ``||basic:toon nummer||`` (met alles erin) naar de prullenbak. Sleep daarna weer ``||basic:toon pictogram||`` in het **anders**-gat en kies het **vinkje**.

```blocks
pins.setAudioPinEnabled(false)
basic.forever(function () {
    if (input.pinIsPressed(TouchPin.P0)) {
        basic.showIcon(IconNames.No)
        music.play(music.tonePlayable(Note.C5, music.beat(BeatFraction.Quarter)), music.PlaybackMode.UntilDone)
    } else {
        basic.showIcon(IconNames.Yes)
    }
})
```

## Een derde keuze

Klik op het **plusje** onderaan het ``||logic:als||`` blok. Sleep een ``||logic:0 < 0||`` op de lege plek bij **anders als**.

```blocks
pins.setAudioPinEnabled(false)
basic.forever(function () {
    if (input.pinIsPressed(TouchPin.P0)) {
        basic.showIcon(IconNames.No)
        music.play(music.tonePlayable(Note.C5, music.beat(BeatFraction.Quarter)), music.PlaybackMode.UntilDone)
    } else if (0 < 0) {
    } else {
        basic.showIcon(IconNames.Yes)
    }
})
```

**Waarom?** Er komt een keuze **tussen** het alarm en het vinkje: **pas op!**

## Groter dan

Klik in het nieuwe vergelijk-blokje op **<** en kies **>**.

```blocks
pins.setAudioPinEnabled(false)
basic.forever(function () {
    if (input.pinIsPressed(TouchPin.P0)) {
        basic.showIcon(IconNames.No)
        music.play(music.tonePlayable(Note.C5, music.beat(BeatFraction.Quarter)), music.PlaybackMode.UntilDone)
    } else if (0 > 0) {
    } else {
        basic.showIcon(IconNames.Yes)
    }
})
```

## Hoe schuin?

Sleep ``||input:versnelling (mg) x||`` op de **eerste 0** bij **anders als**.

```blocks
pins.setAudioPinEnabled(false)
basic.forever(function () {
    if (input.pinIsPressed(TouchPin.P0)) {
        basic.showIcon(IconNames.No)
        music.play(music.tonePlayable(Note.C5, music.beat(BeatFraction.Quarter)), music.PlaybackMode.UntilDone)
    } else if (input.acceleration(Dimension.X) > 0) {
    } else {
        basic.showIcon(IconNames.Yes)
    }
})
```

## Jouw drempel

Typ op de **tweede 0** jouw drempel, bijvoorbeeld **250**.

```blocks
pins.setAudioPinEnabled(false)
basic.forever(function () {
    if (input.pinIsPressed(TouchPin.P0)) {
        basic.showIcon(IconNames.No)
        music.play(music.tonePlayable(Note.C5, music.beat(BeatFraction.Quarter)), music.PlaybackMode.UntilDone)
    } else if (input.acceleration(Dimension.X) > 250) {
    } else {
        basic.showIcon(IconNames.Yes)
    }
})
```

**Wat staat er nu?** _Als de knikker gerold is: alarm. Anders, als hij schuiner is dan 250: pas op. Anders: alles goed._

## Pas op!

Sleep ``||basic:toon pictogram||`` in het **anders als**-gat. Kies het **verraste** gezicht. 😮

```blocks
pins.setAudioPinEnabled(false)
basic.forever(function () {
    if (input.pinIsPressed(TouchPin.P0)) {
        basic.showIcon(IconNames.No)
        music.play(music.tonePlayable(Note.C5, music.beat(BeatFraction.Quarter)), music.PlaybackMode.UntilDone)
    } else if (input.acceleration(Dimension.X) > 250) {
        basic.showIcon(IconNames.Surprised)
    } else {
        basic.showIcon(IconNames.Yes)
    }
})
```

## Probeer het

Beweeg je muis langzaam naar **rechts** over de micro:bit op het scherm. Komt het **verraste** gezicht? Houd nu ook pin **P0** ingedrukt: wint het **kruisje**?

## Wie merkt het eerst?

Klik op ``|Downloaden|``. Kantel het boek weer héél langzaam, de kant van knop A omhoog.

Komt eerst het **verraste** gezicht en daarna pas het **kruisje**? Dan waarschuwt de versnellingsmeter op tijd! Te vroeg of te laat? Kies een andere drempel.

## Het ober-spel

Leg het boek als een **dienblad** op je hand. Loop een rondje door de kamer, om een stoel heen. 🍽️

Zie je het verraste gezicht? Rustig aan! Hoor je het alarm? Dan was je kopje thee gevallen. Wie haalt het zonder piepje?

## Klaar! @showdialog

Top! Je hebt een **kantelschakelaar** gebouwd en hem vergeleken met een echte **versnellingsmeter**. Nu weet je hoe een flipperkast **TILT** zegt. 🌟

🔑 **Geheime code: KANTELKOGEL**. Typ hem op de lessenpagina bij deze les. Dan krijgt de les een vinkje en verdien je badges!

**Uitdagingen:**

1. Maak er een **spaarpot-bewaker** van: plak de rol op je spaarpot. Tilt iemand hem op en kantelt hij, dan gaat het alarm.
2. Laat het alarm **langer** klinken: zet er een tweede, lagere ``||music:speel toon||`` onder, net als een sirene.
3. Lastig: maak een tweede dekseltje aan het **andere** eind van de rol, aan **P1**. Laat bij **P1** een pijl naar links zien en bij **P0** een pijl naar rechts.
