# Les 14: Zenuwspiraal

## Welkom! @showdialog

Ken je de **zenuwspiraal**? Je beweegt een ringetje langs een kronkelende draad. Raak je de draad, dan **zoemt** het! 😬

Jij bouwt hem zelf, en je micro:bit telt hoeveel **fouten** je maakt. Wie heeft de vaste hand?

**Wat heb je nodig?** Je micro:bit met **batterijpakje**, een **metalen kleerhanger**, een kartonnen doos (zoals een schoenendoos), een paperclip, een potlood, keukenfolie, plakband en een **volwassene** om de hanger te buigen.

![Een gebogen kleerhanger op een doos aan GND, en een ringetje van een paperclip aan een handvat naar P0](https://uitvindlab.nl/microbit/img/zenuwspiraal.png)

## 💡 Een rondje voor de stroom @showdialog

Stroom kan alleen lopen als hij een **rondje** kan maken. Dat heet een **gesloten stroomkring**.

In jouw spel zit het **ringetje** aan **P0** en de **draad** aan **GND**. Zolang ze elkaar niet raken, is het rondje **open**: er loopt geen stroom. 🚫

Raakt het ringetje de draad? Dan is het rondje **dicht**. De stroom loopt van P0 door de ring en de draad naar GND. De micro:bit merkt dat meteen! ⚡

Het is net een ophaalbrug: alleen als de brug dicht is, kunnen de auto's erover.

## 💡 Een variabele @showdialog

De micro:bit moet **onthouden** hoeveel fouten je maakt. Dat doe je met een **variabele**.

Een variabele is een **doosje met een naam erop**. Er zit een getal in. Je kunt er iets bij doen, of het weer leegmaken.

![Een doosje met het label diamanten en een getal erin](https://uitvindlab.nl/microbit/img/variabele.png)

**Wat:** Nu maak je een doosje fouten, en doe je er 1 bij als je ringetje de draad raakt.

**Waarom:** Zo onthoudt de micro:bit hoe vaak je mis gaat.

## Maak een variabele

Klik op ``||variables:Variabelen||`` en dan op **Maak een variabele...** Noem hem **fouten** en klik op **Ok**.

```blocks
let fouten = 0
```

## Begin bij 0

Sleep ``||variables:stel fouten in op 0||`` in ``||basic:bij opstarten||``.

```blocks
let fouten = 0
```

**Wat doet dit blokje?** Als de micro:bit aangaat, heb je nog **0** fouten. Je begint met een leeg doosje.

## Raak je de draad?

Klik op ``||input:Invoer||`` en sleep ``||input:wanneer pin P0 wordt aangeraakt||`` naar het werkveld.

```blocks
let fouten = 0
input.onPinPressed(TouchPin.P0, function () {
})
```

**Wat doet dit blokje?** Wat erin zit, gebeurt **één keer** op het moment dat het rondje dicht gaat. Dus elke keer dat je ringetje de draad raakt.

## Een fout erbij

Sleep ``||variables:verander fouten met 1||`` in het blok ``||input:wanneer pin P0 wordt aangeraakt||``.

```blocks
let fouten = 0
input.onPinPressed(TouchPin.P0, function () {
    fouten += 1
})
```

**Wat doet dit blokje?** Het doet er **1** bij in het doosje **fouten**. Eerst 1, dan 2, dan 3...

## 🧩 Nu: kruisje en gezoem @showdialog

**Wat:** Bij een fout zie je een kruisje en hoor je een zoem.

**Waarom:** Zo merk je meteen dat je de draad hebt geraakt.

## Een kruisje

Sleep ``||basic:toon pictogram||`` onder ``||variables:verander fouten met 1||``. Kies het **kruisje**. ❌

```blocks
let fouten = 0
input.onPinPressed(TouchPin.P0, function () {
    fouten += 1
    basic.showIcon(IconNames.No)
})
```

## Zoem!

Klik op ``||music:Muziek||`` en sleep ``||music:speel toon voor 1 beat tot het klaar is||`` onder het kruisje. Klik op de toon en kies een **lage** toets (links op het pianootje).

```blocks
let fouten = 0
input.onPinPressed(TouchPin.P0, function () {
    fouten += 1
    basic.showIcon(IconNames.No)
    music.play(music.tonePlayable(Note.C3, music.beat(BeatFraction.Whole)), music.PlaybackMode.UntilDone)
})
```

**Wat doet dit blokje?** Een lage toon klinkt als een **bromgeluid**: zoemmm! Geluid hoor je op een micro:bit V2 (met luidsprekertje).

## Probeer het

Klik op de micro:bit op het scherm op **pin P0**. Dat is net alsof je ringetje de draad raakt.

Zie je het kruisje en hoor je het gezoem? Klik nog een paar keer. 😬

![Met de muis op pin P0 van de micro:bit op het scherm klikken](https://uitvindlab.nl/microbit/img/sim-pinnen.png)

## 🧩 Nu: je score @showdialog

**Wat:** Met knop B laat de micro:bit zien wat er in het doosje fouten zit.

**Waarom:** Zo zie je aan het eind hoe goed je het deed.

## Hoeveel fouten?

Sleep ``||input:wanneer knop A wordt ingedrukt||`` naar het werkveld. Klik op **A** en kies **B**.

```blocks
let fouten = 0
input.onPinPressed(TouchPin.P0, function () {
    fouten += 1
    basic.showIcon(IconNames.No)
    music.play(music.tonePlayable(Note.C3, music.beat(BeatFraction.Whole)), music.PlaybackMode.UntilDone)
})
input.onButtonPressed(Button.B, function () {
})
```

## Laat het getal zien

Sleep ``||basic:toon nummer||`` in het blok van knop **B**.

```blocks
let fouten = 0
input.onPinPressed(TouchPin.P0, function () {
    fouten += 1
    basic.showIcon(IconNames.No)
    music.play(music.tonePlayable(Note.C3, music.beat(BeatFraction.Whole)), music.PlaybackMode.UntilDone)
})
input.onButtonPressed(Button.B, function () {
    basic.showNumber(0)
})
```

## Het doosje fouten

Sleep het ronde blokje ``||variables:fouten||`` op de **0** in ``||basic:toon nummer||``.

```blocks
let fouten = 0
input.onPinPressed(TouchPin.P0, function () {
    fouten += 1
    basic.showIcon(IconNames.No)
    music.play(music.tonePlayable(Note.C3, music.beat(BeatFraction.Whole)), music.PlaybackMode.UntilDone)
})
input.onButtonPressed(Button.B, function () {
    basic.showNumber(fouten)
})
```

**Wat doet dit blokje?** Het kijkt in het doosje **fouten** en laat zien wat erin zit. Zo zie je pas aan het eind je **score**. Spannend!

## 🧩 Nu: opnieuw beginnen @showdialog

**Wat:** Met knop A maak je het doosje fouten weer leeg.

**Waarom:** Zo kan een nieuwe speler beginnen bij 0.

## Nieuw rondje

Sleep nog een ``||input:wanneer knop A wordt ingedrukt||`` naar het werkveld. Laat hem op **A** staan.

```blocks
let fouten = 0
input.onPinPressed(TouchPin.P0, function () {
    fouten += 1
    basic.showIcon(IconNames.No)
    music.play(music.tonePlayable(Note.C3, music.beat(BeatFraction.Whole)), music.PlaybackMode.UntilDone)
})
input.onButtonPressed(Button.B, function () {
    basic.showNumber(fouten)
})
input.onButtonPressed(Button.A, function () {
})
```

## Doosje leeg

Sleep ``||variables:stel fouten in op 0||`` in het blok van knop **A**.

```blocks
let fouten = 0
input.onPinPressed(TouchPin.P0, function () {
    fouten += 1
    basic.showIcon(IconNames.No)
    music.play(music.tonePlayable(Note.C3, music.beat(BeatFraction.Whole)), music.PlaybackMode.UntilDone)
})
input.onButtonPressed(Button.B, function () {
    basic.showNumber(fouten)
})
input.onButtonPressed(Button.A, function () {
    fouten = 0
})
```

**Wat doet dit blokje?** Het maakt het doosje weer **leeg**: 0 fouten. Een nieuwe speler kan beginnen!

## Laat het zien

Sleep ``||basic:toon nummer||`` onder ``||variables:stel fouten in op 0||``.

```blocks
let fouten = 0
input.onPinPressed(TouchPin.P0, function () {
    fouten += 1
    basic.showIcon(IconNames.No)
    music.play(music.tonePlayable(Note.C3, music.beat(BeatFraction.Whole)), music.PlaybackMode.UntilDone)
})
input.onButtonPressed(Button.B, function () {
    basic.showNumber(fouten)
})
input.onButtonPressed(Button.A, function () {
    fouten = 0
    basic.showNumber(0)
})
```

## Laat de 0 zien

Sleep ``||variables:fouten||`` op de **0** in het nieuwe ``||basic:toon nummer||``.

```blocks
let fouten = 0
input.onPinPressed(TouchPin.P0, function () {
    fouten += 1
    basic.showIcon(IconNames.No)
    music.play(music.tonePlayable(Note.C3, music.beat(BeatFraction.Whole)), music.PlaybackMode.UntilDone)
})
input.onButtonPressed(Button.B, function () {
    basic.showNumber(fouten)
})
input.onButtonPressed(Button.A, function () {
    fouten = 0
    basic.showNumber(fouten)
})
```

**Wat doet dit blokje?** Zo zie je een **0** en weet je: de teller staat klaar. Start maar!

## Speel een rondje

Klik op **A**: je ziet **0**. Klik **3 keer** op **P0**. Klik dan op **B**.

Zie je een **3**? Klik op **A** en je begint weer bij 0. 🎉

## 🧩 Nu: de spiraal bouwen @showdialog

**Wat:** Je zet het programma op je micro:bit en buigt de kleerhanger tot een kronkeldraad op een doos.

**Waarom:** Zonder draad en ringetje valt er nog niets te spelen.

**Nodig:** Het batterijpakje, de kleerhanger, de doos, een paperclip, een potlood en een volwassene.

## Op je echte micro:bit

Sluit je micro:bit aan met de **USB-kabel** en klik op ``|Downloaden|``.

Haal de kabel eruit en sluit het **batterijpakje** aan. Nu kun je hem in de doos leggen.

![De paarse knop Downloaden linksonder](https://uitvindlab.nl/microbit/img/downloaden.png)

## Bouwen: de draad buigen

Vraag een **volwassene** om de kleerhanger met een tang open te knippen en recht te buigen. Daarna buigen jullie samen **golven** en bochten erin. 〰️

Buig de twee uiteinden naar beneden, zodat de draad straks als een **brug** op de doos staat.

**Let op:** de uiteinden zijn scherp. Laat de volwassene ze een stukje omvouwen of er plakband omheen doen.

## Bouwen: het ringetje

Buig een paperclip open. Maak aan één kant een **rondje** zo groot als een euro, door hem om een dikke stift te buigen.

Plak het andere eind met veel plakband vast aan een **potlood**. Dat is je handvat. ✏️

## Bouwen: ring om de draad

Doe het ringetje **nu** al om de draad, **voordat** je de draad vastzet. Anders krijg je hem er niet meer omheen!

## Bouwen: op de doos

Prik twee gaatjes in de bovenkant van de doos, ver uit elkaar. Steek de uiteinden van de draad erin en plak ze vast met plakband.

Wikkel bij **het begin** en **het eind** een stukje plakband om de draad. Daar mag je ring rusten: plakband **geleidt geen stroom**.

![Een gebogen kleerhanger op een doos aan GND, en een ringetje van een paperclip aan een handvat naar P0](https://uitvindlab.nl/microbit/img/zenuwspiraal.png)

## 🧩 Nu: aansluiten en spelen @showdialog

**Wat:** Je verbindt de draad met GND en het ringetje met P0.

**Waarom:** Zo maakt de stroom een rondje als het ringetje de draad raakt.

**Nodig:** Keukenfolie en plakband.

## Bouwen: foliedraadjes

Maak twee **foliedraadjes**. Steek het ene door het grote gat van **P0** en het andere door **GND**. Knijp ze vast en zet er plakband over.

![Een strook folie wordt smal gevouwen en door het gat van een pin gestoken](https://uitvindlab.nl/microbit/img/foliedraadje.png)

**Let op:** de folie mag alleen het grote gat raken, niet de andere pinnen. Heb je krokodillenklemmen? Die mogen ook.

## Bouwen: GND aan de draad

Wikkel het **GND-draadje** stevig om een uiteinde van de kleerhanger, net boven de doos. Plak het vast.

## Bouwen: P0 aan de ring

Wikkel het **P0-draadje** stevig om het eind van de paperclip, bij het potlood. Plak het langs het potlood vast, zodat het niet in de weg zit.

## Testen

Raak met je ringetje heel even de draad. Zie je het **kruisje** en hoor je het gezoem?

**Gebeurt er niks?** Veel kleerhangers hebben een laagje **verf** of plastic. Dat geleidt geen stroom. Vraag een volwassene om de verf eraf te schuren met schuurpapier, ook op de plek van het GND-draadje. Of wikkel de draad helemaal in met een strook folie.

## Speel!

Druk op **A**: je ziet een **0**. Beweeg je ring van het begin naar het eind, zonder de draad te raken. Druk dan op **B**.

Hoeveel fouten had je? Daag iemand uit! 🏆

## Klaar! @showdialog

Knap gedaan! Je hebt een echt kermisspel gebouwd, en je weet nu hoe een **gesloten stroomkring** werkt. 🌟

🔑 **Geheime code: VASTEHAND**. Typ hem op de lessenpagina bij deze les. Dan krijgt de les een vinkje en verdien je badges!

**Uitdagingen:**

1. Kies een ander geluid bij een fout, zoals ``||music:speel||`` met het geluid **droevig**.
2. Maak het spel moeilijker: buig meer en kleinere golven in de draad, of maak je ringetje kleiner.
3. Lastig: zet in ``||input:wanneer pin P0 wordt aangeraakt||`` een ``||logic:als dan||``. **Als** fouten = 5 is, laat je een **doodshoofd** zien: je bent af!
