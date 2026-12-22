# Les 63: Annemaria Koekoek

## Welkom! @showdialog

Ken je **Annemaria Koekoek**? In dit spel sluip je naar voren, maar als het **rood** is moet je **stokstijf** stilstaan. ❄️

Jij maakt een versie met micro:bits. Eén micro:bit is de **spelleider**: hij zegt via de **radio** wanneer het groen of rood is. De andere micro:bits zijn de **spelers**. Beweeg je bij rood? Dan zegt je micro:bit **AF**!

**Wat heb je nodig?** Om te oefenen is één micro:bit genoeg: op het scherm komt vanzelf een tweede. Om echt te spelen heb je **minstens 2** micro:bits nodig (1 spelleider + 1 speler), met een **batterijpakje** elk. Meer spelers? Meer micro:bits! Ze moeten **allemaal hetzelfde programma** en **dezelfde radiogroep** hebben.

## 💡 Hoe speel je Annemaria Koekoek? @showdialog

Eén kind is de **spelleider**. Die staat met zijn **rug** naar de anderen, bij een muur. De rest staat ver weg, op een **startlijn**.

De spelleider roept _"Annemaria Koekoek!"_. Dan mogen de anderen naar voren **sluipen**. Na het roepen draait de spelleider zich **om**. Iedereen moet nu **bevriezen**! Wie nog beweegt, moet terug naar de start.

Wie als eerste de spelleider **aantikt**, wint. 🏆

In onze versie beslist de **micro:bit** van de spelleider wanneer het rood is. En de micro:bit van de spelers **voelt** of ze nog bewegen. Geen discussie meer!

## 💡 Een radiogroep @showdialog

Micro:bits kunnen met elkaar praten via de **radio**: onzichtbare golven door de lucht, net als een walkietalkie. 📻

Alleen micro:bits in **dezelfde groep** horen elkaar. Een groep is een getal, zoals een geheim kanaal.

**Wat:** Je kiest de radiogroep. Daarna maak je de spelleider.

**Waarom:** De spelleider moet groen en rood naar **alle** spelers kunnen sturen.

## Kies een radiogroep

Klik op ``||radio:Radio||`` en sleep ``||radio:Radio instellen groep 1||`` in ``||basic:bij opstarten||``. Typ **7**.

```blocks
radio.setGroup(7)
```

**Let op:** zet straks op **alle** micro:bits hetzelfde programma. Dan hebben ze ook allemaal groep 7 en horen ze elkaar.

## De spelleider start

Klik op ``||input:Invoer||`` en sleep ``||input:wanneer knop A wordt ingedrukt||`` naar het werkveld. Kies **A+B**.

```blocks
radio.setGroup(7)
input.onButtonPressed(Button.AB, function () {
})
```

**Waarom A+B?** Alle micro:bits krijgen hetzelfde programma. De micro:bit waarop je **A+B** drukt, wordt de spelleider. De rest zijn spelers.

## 💡 Een lus die nooit stopt @showdialog

De spelleider moet steeds opnieuw zeggen: groen, rood, groen, rood... het hele spel lang.

Dat doe je met een ``||loops:terwijl||`` lus. Die herhaalt **zolang** er **waar** staat. En **waar** blijft altijd waar. Dus de lus stopt nooit! 🔁

Net als de wieken van een windmolen: die blijven ook maar draaien.

![Blokjes die rondgaan in een cirkel met een pijl](https://uitvindlab.nl/microbit/img/lus.png)

## Altijd herhalen

Klik op ``||loops:Lussen||`` en sleep ``||loops:terwijl||`` in het A+B-blok. Klik op **onwaar** en kies **waar**.

```blocks
radio.setGroup(7)
input.onButtonPressed(Button.AB, function () {
    while (true) {
    }
})
```

## Groen!

Sleep ``||radio:Radio verzend zin||`` in de ``||loops:terwijl||`` lus. Typ **groen**.

```blocks
radio.setGroup(7)
input.onButtonPressed(Button.AB, function () {
    while (true) {
        radio.sendString("groen")
    }
})
```

**Wat doet dit blokje?** Het roept het woord **groen** de lucht in. Alle spelers in groep 7 horen het. Schrijf het precies zo: met kleine letters.

## Groen op je eigen scherm

Sleep ``||basic:toon pictogram||`` eronder. Kies het **blije** gezichtje. 🙂

```blocks
radio.setGroup(7)
input.onButtonPressed(Button.AB, function () {
    while (true) {
        radio.sendString("groen")
        basic.showIcon(IconNames.Happy)
    }
})
```

**Waarom?** Zo weet de spelleider zelf ook dat het groen is. Dan draait hij zijn rug naar de spelers.

## 💡 Willekeurig wachten @showdialog

Hoe lang duurt groen? Als het **altijd 3 seconden** is, gaan de spelers tellen. Dan weten ze precies wanneer ze moeten stoppen. Saai!

Daarom laat je de micro:bit **willekeurig** kiezen, net als een dobbelsteen. 🎲 Soms is groen kort, soms lang. Dan moet je echt opletten.

**Wat:** Je laat de spelleider een willekeurige tijd wachten, en dan **rood** sturen.

**Waarom:** Zo kan niemand raden wanneer het rood wordt.

## Even wachten

Sleep ``||basic:pauzeer (ms)||`` onder het blije gezichtje.

```blocks
radio.setGroup(7)
input.onButtonPressed(Button.AB, function () {
    while (true) {
        radio.sendString("groen")
        basic.showIcon(IconNames.Happy)
        basic.pause(100)
    }
})
```

## Hoe lang?

Klik op ``||math:Rekenen||`` en sleep ``||math:kies willekeurig 0 tot 10||`` op de **100**. Typ **2000** en **6000**.

```blocks
radio.setGroup(7)
input.onButtonPressed(Button.AB, function () {
    while (true) {
        radio.sendString("groen")
        basic.showIcon(IconNames.Happy)
        basic.pause(randint(2000, 6000))
    }
})
```

**Wat doet dit blokje?** De micro:bit kiest een getal tussen **2000** en **6000** milliseconden. Dat is tussen de **2** en **6** seconden.

## Rood!

Klik met de **rechtermuisknop** op ``||radio:Radio verzend zin||`` en kies **Dupliceren**. Zet de kopie onderaan in de lus en typ **rood**.

```blocks
radio.setGroup(7)
input.onButtonPressed(Button.AB, function () {
    while (true) {
        radio.sendString("groen")
        basic.showIcon(IconNames.Happy)
        basic.pause(randint(2000, 6000))
        radio.sendString("rood")
    }
})
```

## Een kruisje

Sleep ``||basic:toon pictogram||`` eronder. Kies het **kruisje**. ❌

```blocks
radio.setGroup(7)
input.onButtonPressed(Button.AB, function () {
    while (true) {
        radio.sendString("groen")
        basic.showIcon(IconNames.Happy)
        basic.pause(randint(2000, 6000))
        radio.sendString("rood")
        basic.showIcon(IconNames.No)
    }
})
```

## Een piep

Klik op ``||music:Muziek||`` en sleep ``||music:speel toon voor 1 beat tot het klaar is||`` eronder. Kies een **hoge** toets en **op de achtergrond**.

```blocks
radio.setGroup(7)
input.onButtonPressed(Button.AB, function () {
    while (true) {
        radio.sendString("groen")
        basic.showIcon(IconNames.Happy)
        basic.pause(randint(2000, 6000))
        radio.sendString("rood")
        basic.showIcon(IconNames.No)
        music.play(music.tonePlayable(Note.C5, music.beat(BeatFraction.Whole)), music.PlaybackMode.InBackground)
    }
})
```

**Waarom?** Bij de piep draait de spelleider zich **om**. Zo hoeft hij niet steeds op zijn micro:bit te kijken. Geluid hoor je op een micro:bit V2 (met luidsprekertje). 🔊

## Rood duurt ook even

Klik met de **rechtermuisknop** op ``||basic:pauzeer (ms)||`` en kies **Dupliceren**. Zet de kopie onderaan in de lus. Typ **3000** en **6000**.

```blocks
radio.setGroup(7)
input.onButtonPressed(Button.AB, function () {
    while (true) {
        radio.sendString("groen")
        basic.showIcon(IconNames.Happy)
        basic.pause(randint(2000, 6000))
        radio.sendString("rood")
        basic.showIcon(IconNames.No)
        music.play(music.tonePlayable(Note.C5, music.beat(BeatFraction.Whole)), music.PlaybackMode.InBackground)
        basic.pause(randint(3000, 6000))
    }
})
```

**Waarom?** Na rood begint de lus weer van boven: groen. Zonder deze pauze zou rood maar een tel duren.

## Probeer het

Er staan nu **twee** micro:bits op het scherm. Klik op **A+B** van de **eerste** micro:bit. Wisselen het blije gezichtje en het kruisje elkaar af? Hoor je de piep bij het kruisje?

De tweede micro:bit doet nog niets. Die gaat nu luisteren! 👂

![Twee micro:bits op het scherm die met de radio praten](https://uitvindlab.nl/microbit/img/sim-twee-microbits.png)

## 🧩 Nu: De spelers luisteren @showdialog

**Wat:** Een speler-micro:bit onthoudt of het groen of rood is, en laat dat zien.

**Waarom:** Zo weet de speler wanneer hij mag lopen en wanneer hij moet bevriezen.

## Maak een variabele

Klik op ``||variables:Variabelen||`` en dan op **Maak een variabele...** Noem hem **stand**.

```blocks
let stand = ""
radio.setGroup(7)
```

**Wat is dit?** In het doosje **stand** zit straks een woord: **groen**, **rood** of **af**. Zo onthoudt de speler hoe het ervoor staat.

## Radio luistert

Sleep ``||radio:wanneer de radio ontvangt ontvangenTekenreeks||`` uit ``||radio:Radio||`` naar het werkveld.

```blocks
let stand = ""
radio.setGroup(7)
input.onButtonPressed(Button.AB, function () {
    while (true) {
        radio.sendString("groen")
        basic.showIcon(IconNames.Happy)
        basic.pause(randint(2000, 6000))
        radio.sendString("rood")
        basic.showIcon(IconNames.No)
        music.play(music.tonePlayable(Note.C5, music.beat(BeatFraction.Whole)), music.PlaybackMode.InBackground)
        basic.pause(randint(3000, 6000))
    }
})
radio.onReceivedString(function (receivedString) {
})
```

**Wat doet dit blokje?** Dit is het **oor** van de speler. Het woord dat binnenkomt, zit in ``||variables:ontvangenTekenreeks||``.

## Groen of rood?

Klik op ``||logic:Logisch||`` en sleep ``||logic:als dan anders||`` in het radioblok.

```blocks
let stand = ""
radio.setGroup(7)
input.onButtonPressed(Button.AB, function () {
    while (true) {
        radio.sendString("groen")
        basic.showIcon(IconNames.Happy)
        basic.pause(randint(2000, 6000))
        radio.sendString("rood")
        basic.showIcon(IconNames.No)
        music.play(music.tonePlayable(Note.C5, music.beat(BeatFraction.Whole)), music.PlaybackMode.InBackground)
        basic.pause(randint(3000, 6000))
    }
})
radio.onReceivedString(function (receivedString) {
    if (true) {
    } else {
    }
})
```

## Vergelijk het woord

Sleep ``||logic:0 = 0||`` op het woord **waar**. Sleep ``||variables:ontvangenTekenreeks||`` uit de bovenkant van het radioblok op de **eerste 0**.

```blocks
let stand = ""
radio.setGroup(7)
input.onButtonPressed(Button.AB, function () {
    while (true) {
        radio.sendString("groen")
        basic.showIcon(IconNames.Happy)
        basic.pause(randint(2000, 6000))
        radio.sendString("rood")
        basic.showIcon(IconNames.No)
        music.play(music.tonePlayable(Note.C5, music.beat(BeatFraction.Whole)), music.PlaybackMode.InBackground)
        basic.pause(randint(3000, 6000))
    }
})
radio.onReceivedString(function (receivedString) {
    if (receivedString == "") {
    } else {
    }
})
```

## Is het groen?

Klik op **Geavanceerd** en dan op ``||text:Tekst||``. Sleep het blokje ``||text:" "||`` op de **tweede 0**. Typ **groen**.

```blocks
let stand = ""
radio.setGroup(7)
input.onButtonPressed(Button.AB, function () {
    while (true) {
        radio.sendString("groen")
        basic.showIcon(IconNames.Happy)
        basic.pause(randint(2000, 6000))
        radio.sendString("rood")
        basic.showIcon(IconNames.No)
        music.play(music.tonePlayable(Note.C5, music.beat(BeatFraction.Whole)), music.PlaybackMode.InBackground)
        basic.pause(randint(3000, 6000))
    }
})
radio.onReceivedString(function (receivedString) {
    if (receivedString == "groen") {
    } else {
    }
})
```

**Wat staat er nu?** _Als het woord dat binnenkwam **groen** is..._ Anders was het **rood**.

## Onthoud: groen

Sleep ``||variables:stel stand in op||`` in het **dan**-gat. Sleep er een ``||text:" "||`` op en typ **groen**.

```blocks
let stand = ""
radio.setGroup(7)
input.onButtonPressed(Button.AB, function () {
    while (true) {
        radio.sendString("groen")
        basic.showIcon(IconNames.Happy)
        basic.pause(randint(2000, 6000))
        radio.sendString("rood")
        basic.showIcon(IconNames.No)
        music.play(music.tonePlayable(Note.C5, music.beat(BeatFraction.Whole)), music.PlaybackMode.InBackground)
        basic.pause(randint(3000, 6000))
    }
})
radio.onReceivedString(function (receivedString) {
    if (receivedString == "groen") {
        stand = "groen"
    } else {
    }
})
```

## Lopen maar!

Sleep ``||basic:toon pictogram||`` onder ``||variables:stel stand in op groen||``. Kies het **blije** gezichtje.

```blocks
let stand = ""
radio.setGroup(7)
input.onButtonPressed(Button.AB, function () {
    while (true) {
        radio.sendString("groen")
        basic.showIcon(IconNames.Happy)
        basic.pause(randint(2000, 6000))
        radio.sendString("rood")
        basic.showIcon(IconNames.No)
        music.play(music.tonePlayable(Note.C5, music.beat(BeatFraction.Whole)), music.PlaybackMode.InBackground)
        basic.pause(randint(3000, 6000))
    }
})
radio.onReceivedString(function (receivedString) {
    if (receivedString == "groen") {
        stand = "groen"
        basic.showIcon(IconNames.Happy)
    } else {
    }
})
```

## Stop!

Sleep ``||basic:toon pictogram||`` in het **anders**-gat. Kies het **kruisje**.

```blocks
let stand = ""
radio.setGroup(7)
input.onButtonPressed(Button.AB, function () {
    while (true) {
        radio.sendString("groen")
        basic.showIcon(IconNames.Happy)
        basic.pause(randint(2000, 6000))
        radio.sendString("rood")
        basic.showIcon(IconNames.No)
        music.play(music.tonePlayable(Note.C5, music.beat(BeatFraction.Whole)), music.PlaybackMode.InBackground)
        basic.pause(randint(3000, 6000))
    }
})
radio.onReceivedString(function (receivedString) {
    if (receivedString == "groen") {
        stand = "groen"
        basic.showIcon(IconNames.Happy)
    } else {
        basic.showIcon(IconNames.No)
    }
})
```

## 💡 Reactietijd @showdialog

Als je een kruisje ziet, sta je niet **meteen** stil. Je hersenen hebben even tijd nodig: dat heet je **reactietijd**. ⏱️

Bij de meeste mensen is dat ongeveer een **kwart seconde**. En dan moet je ook nog je voet neerzetten!

Daarom krijg je **1 seconde** om te bevriezen. Pas daarna wordt de stand echt **rood** en let de micro:bit op.

## Eén seconde om te bevriezen

Sleep ``||basic:pauzeer (ms)||`` onder het kruisje. Typ **1000**.

```blocks
let stand = ""
radio.setGroup(7)
input.onButtonPressed(Button.AB, function () {
    while (true) {
        radio.sendString("groen")
        basic.showIcon(IconNames.Happy)
        basic.pause(randint(2000, 6000))
        radio.sendString("rood")
        basic.showIcon(IconNames.No)
        music.play(music.tonePlayable(Note.C5, music.beat(BeatFraction.Whole)), music.PlaybackMode.InBackground)
        basic.pause(randint(3000, 6000))
    }
})
radio.onReceivedString(function (receivedString) {
    if (receivedString == "groen") {
        stand = "groen"
        basic.showIcon(IconNames.Happy)
    } else {
        basic.showIcon(IconNames.No)
        basic.pause(1000)
    }
})
```

## Onthoud: rood

Klik met de **rechtermuisknop** op ``||variables:stel stand in op groen||`` en kies **Dupliceren**. Zet de kopie onder de pauze en typ **rood**.

```blocks
let stand = ""
radio.setGroup(7)
input.onButtonPressed(Button.AB, function () {
    while (true) {
        radio.sendString("groen")
        basic.showIcon(IconNames.Happy)
        basic.pause(randint(2000, 6000))
        radio.sendString("rood")
        basic.showIcon(IconNames.No)
        music.play(music.tonePlayable(Note.C5, music.beat(BeatFraction.Whole)), music.PlaybackMode.InBackground)
        basic.pause(randint(3000, 6000))
    }
})
radio.onReceivedString(function (receivedString) {
    if (receivedString == "groen") {
        stand = "groen"
        basic.showIcon(IconNames.Happy)
    } else {
        basic.showIcon(IconNames.No)
        basic.pause(1000)
        stand = "rood"
    }
})
```

## Probeer het

Klik op **A+B** van de **eerste** micro:bit. Doet de **tweede** micro:bit nu mee? Blij gezichtje bij groen, kruisje bij rood? 🚦

## 💡 Hoe voelt de micro:bit beweging? @showdialog

In de micro:bit zit een **versnellingsmeter**. Die voelt welke kant **omlaag** is, en of hij een **schok** krijgt.

Ligt de micro:bit **stil**? Dan voelt hij alleen de **zwaartekracht**: dat is ongeveer **1000**. Loop je, dan schudt hij een beetje bij elke stap. Dan springt het getal omhoog: **1300**, **1500**, soms nog meer! 🚶

Het blok ``||input:versnelling (mg) kracht||`` geeft dat getal.

**Wat:** Eerst laat je het getal op het scherm zien.

**Waarom:** Dan weet je welk getal **stilstaan** is en welk getal **bewegen**.

## Test: laat de kracht zien

Sleep ``||basic:toon nummer||`` in ``||basic:de hele tijd||``. Sleep ``||input:versnelling (mg) x||`` uit ``||input:Invoer||`` op de **0** en kies **kracht**.

```blocks
let stand = ""
radio.setGroup(7)
input.onButtonPressed(Button.AB, function () {
    while (true) {
        radio.sendString("groen")
        basic.showIcon(IconNames.Happy)
        basic.pause(randint(2000, 6000))
        radio.sendString("rood")
        basic.showIcon(IconNames.No)
        music.play(music.tonePlayable(Note.C5, music.beat(BeatFraction.Whole)), music.PlaybackMode.InBackground)
        basic.pause(randint(3000, 6000))
    }
})
radio.onReceivedString(function (receivedString) {
    if (receivedString == "groen") {
        stand = "groen"
        basic.showIcon(IconNames.Happy)
    } else {
        basic.showIcon(IconNames.No)
        basic.pause(1000)
        stand = "rood"
    }
})
basic.forever(function () {
    basic.showNumber(input.acceleration(Dimension.Strength))
})
```

## Probeer het

Kijk naar de micro:bit op het scherm. Zie je ongeveer **1023**? Dat is stilliggen.

Beweeg je muis nu naar een **hoek** van de micro:bit. Dan kantelt hij heel ver en wordt het getal groter, zoals **1700**.

## Meten met je echte micro:bit

Sluit je micro:bit aan en klik op ``|Downloaden|``. Sluit het **batterijpakje** aan en haal de USB-kabel eruit.

![De paarse knop Downloaden linksonder](https://uitvindlab.nl/microbit/img/downloaden.png)

## Meet: stilstaan

Houd de micro:bit in je hand en sta heel **stil**. Welke getallen zie je? Schrijf het **hoogste** op.

Dit is je **stil-getal**. Het is vast iets rond de **1000**.

## Meet: sluipen

Loop nu langzaam een paar stappen, met de micro:bit in je hand. Welke getallen zie je nu? Schrijf ze op.

Dit zijn je **beweeg-getallen**. Ze zijn hoger dan je stil-getal. 🐾

## 💡 Een drempel kiezen @showdialog

Stel: stilstaan gaf **1050** en sluipen gaf **1300** tot **1600**. Kies een getal **ertussenin**, bijvoorbeeld **1200**.

Hoger dan 1200? Dan beweeg je: **AF**! Zo'n grens heet een **drempel**.

Jouw getallen zijn vast anders. Elke micro:bit en elke hand is anders. Daarom meet je eerst zelf!

- Ben je te snel af, terwijl je stilstaat? Kies een **hogere** drempel.
- Kun je lopen zonder af te gaan? Kies een **lagere** drempel.

**Wat:** Je laat de micro:bit opletten: is het rood én beweeg je? Dan ben je af.

## Het testblok weg

Sleep ``||basic:toon nummer||`` (met alles erin) naar de **prullenbak**.

```blocks
let stand = ""
radio.setGroup(7)
input.onButtonPressed(Button.AB, function () {
    while (true) {
        radio.sendString("groen")
        basic.showIcon(IconNames.Happy)
        basic.pause(randint(2000, 6000))
        radio.sendString("rood")
        basic.showIcon(IconNames.No)
        music.play(music.tonePlayable(Note.C5, music.beat(BeatFraction.Whole)), music.PlaybackMode.InBackground)
        basic.pause(randint(3000, 6000))
    }
})
radio.onReceivedString(function (receivedString) {
    if (receivedString == "groen") {
        stand = "groen"
        basic.showIcon(IconNames.Happy)
    } else {
        basic.showIcon(IconNames.No)
        basic.pause(1000)
        stand = "rood"
    }
})
basic.forever(function () {
})
```

## Een keuze

Sleep ``||logic:als dan||`` in ``||basic:de hele tijd||``.

```blocks
let stand = ""
radio.setGroup(7)
input.onButtonPressed(Button.AB, function () {
    while (true) {
        radio.sendString("groen")
        basic.showIcon(IconNames.Happy)
        basic.pause(randint(2000, 6000))
        radio.sendString("rood")
        basic.showIcon(IconNames.No)
        music.play(music.tonePlayable(Note.C5, music.beat(BeatFraction.Whole)), music.PlaybackMode.InBackground)
        basic.pause(randint(3000, 6000))
    }
})
radio.onReceivedString(function (receivedString) {
    if (receivedString == "groen") {
        stand = "groen"
        basic.showIcon(IconNames.Happy)
    } else {
        basic.showIcon(IconNames.No)
        basic.pause(1000)
        stand = "rood"
    }
})
basic.forever(function () {
    if (true) {
    }
})
```

## Twee dingen tegelijk

Sleep ``||logic:en||`` op het woord **waar**.

```blocks
let stand = ""
radio.setGroup(7)
input.onButtonPressed(Button.AB, function () {
    while (true) {
        radio.sendString("groen")
        basic.showIcon(IconNames.Happy)
        basic.pause(randint(2000, 6000))
        radio.sendString("rood")
        basic.showIcon(IconNames.No)
        music.play(music.tonePlayable(Note.C5, music.beat(BeatFraction.Whole)), music.PlaybackMode.InBackground)
        basic.pause(randint(3000, 6000))
    }
})
radio.onReceivedString(function (receivedString) {
    if (receivedString == "groen") {
        stand = "groen"
        basic.showIcon(IconNames.Happy)
    } else {
        basic.showIcon(IconNames.No)
        basic.pause(1000)
        stand = "rood"
    }
})
basic.forever(function () {
    if (false && false) {
    }
})
```

**Wat doet dit blokje?** **En** is alleen waar als het **linker** én het **rechter** stuk waar zijn. Je bent alleen af als het rood is **en** je beweegt.

## Is het rood?

Sleep ``||logic:0 = 0||`` in het **linker** gat. Sleep ``||variables:stand||`` op de eerste 0 en een ``||text:" "||`` op de tweede. Typ **rood**.

```blocks
let stand = ""
radio.setGroup(7)
input.onButtonPressed(Button.AB, function () {
    while (true) {
        radio.sendString("groen")
        basic.showIcon(IconNames.Happy)
        basic.pause(randint(2000, 6000))
        radio.sendString("rood")
        basic.showIcon(IconNames.No)
        music.play(music.tonePlayable(Note.C5, music.beat(BeatFraction.Whole)), music.PlaybackMode.InBackground)
        basic.pause(randint(3000, 6000))
    }
})
radio.onReceivedString(function (receivedString) {
    if (receivedString == "groen") {
        stand = "groen"
        basic.showIcon(IconNames.Happy)
    } else {
        basic.showIcon(IconNames.No)
        basic.pause(1000)
        stand = "rood"
    }
})
basic.forever(function () {
    if (stand == "rood" && false) {
    }
})
```

## Groter dan

Sleep ``||logic:0 < 0||`` in het **rechter** gat. Klik op het tekentje **<** en kies **>**.

```blocks
let stand = ""
radio.setGroup(7)
input.onButtonPressed(Button.AB, function () {
    while (true) {
        radio.sendString("groen")
        basic.showIcon(IconNames.Happy)
        basic.pause(randint(2000, 6000))
        radio.sendString("rood")
        basic.showIcon(IconNames.No)
        music.play(music.tonePlayable(Note.C5, music.beat(BeatFraction.Whole)), music.PlaybackMode.InBackground)
        basic.pause(randint(3000, 6000))
    }
})
radio.onReceivedString(function (receivedString) {
    if (receivedString == "groen") {
        stand = "groen"
        basic.showIcon(IconNames.Happy)
    } else {
        basic.showIcon(IconNames.No)
        basic.pause(1000)
        stand = "rood"
    }
})
basic.forever(function () {
    if (stand == "rood" && 0 > 0) {
    }
})
```

## Beweeg je?

Sleep ``||input:versnelling (mg) x||`` op de **eerste 0** en kies **kracht**. Typ op de **tweede 0** jouw drempel, bijvoorbeeld **1200**.

```blocks
let stand = ""
radio.setGroup(7)
input.onButtonPressed(Button.AB, function () {
    while (true) {
        radio.sendString("groen")
        basic.showIcon(IconNames.Happy)
        basic.pause(randint(2000, 6000))
        radio.sendString("rood")
        basic.showIcon(IconNames.No)
        music.play(music.tonePlayable(Note.C5, music.beat(BeatFraction.Whole)), music.PlaybackMode.InBackground)
        basic.pause(randint(3000, 6000))
    }
})
radio.onReceivedString(function (receivedString) {
    if (receivedString == "groen") {
        stand = "groen"
        basic.showIcon(IconNames.Happy)
    } else {
        basic.showIcon(IconNames.No)
        basic.pause(1000)
        stand = "rood"
    }
})
basic.forever(function () {
    if (stand == "rood" && input.acceleration(Dimension.Strength) > 1200) {
    }
})
```

**Wat staat er nu?** _Als de stand rood is **en** de kracht groter is dan 1200..._ Dan heb je bewogen!

## 🧩 Nu: AF! @showdialog

**Wat:** Beweeg je bij rood, dan zie je **AF**, hoor je een droevig geluidje en blijft er een verdrietig gezicht staan.

**Waarom:** Dan weet iedereen dat je terug moet naar de start.

## Stand: af

Klik met de **rechtermuisknop** op ``||variables:stel stand in op rood||`` en kies **Dupliceren**. Sleep de kopie in het **als**-blok en typ **af**.

```blocks
let stand = ""
radio.setGroup(7)
input.onButtonPressed(Button.AB, function () {
    while (true) {
        radio.sendString("groen")
        basic.showIcon(IconNames.Happy)
        basic.pause(randint(2000, 6000))
        radio.sendString("rood")
        basic.showIcon(IconNames.No)
        music.play(music.tonePlayable(Note.C5, music.beat(BeatFraction.Whole)), music.PlaybackMode.InBackground)
        basic.pause(randint(3000, 6000))
    }
})
radio.onReceivedString(function (receivedString) {
    if (receivedString == "groen") {
        stand = "groen"
        basic.showIcon(IconNames.Happy)
    } else {
        basic.showIcon(IconNames.No)
        basic.pause(1000)
        stand = "rood"
    }
})
basic.forever(function () {
    if (stand == "rood" && input.acceleration(Dimension.Strength) > 1200) {
        stand = "af"
    }
})
```

**Waarom?** Nu is de stand niet meer rood. Dan zegt de micro:bit maar **één keer** AF, en niet steeds opnieuw.

## Een droevig geluidje

Klik op ``||music:Muziek||`` en sleep ``||music:speel giechelen tot het klaar is||`` eronder. Kies **droevig** en **op de achtergrond**.

```blocks
let stand = ""
radio.setGroup(7)
input.onButtonPressed(Button.AB, function () {
    while (true) {
        radio.sendString("groen")
        basic.showIcon(IconNames.Happy)
        basic.pause(randint(2000, 6000))
        radio.sendString("rood")
        basic.showIcon(IconNames.No)
        music.play(music.tonePlayable(Note.C5, music.beat(BeatFraction.Whole)), music.PlaybackMode.InBackground)
        basic.pause(randint(3000, 6000))
    }
})
radio.onReceivedString(function (receivedString) {
    if (receivedString == "groen") {
        stand = "groen"
        basic.showIcon(IconNames.Happy)
    } else {
        basic.showIcon(IconNames.No)
        basic.pause(1000)
        stand = "rood"
    }
})
basic.forever(function () {
    if (stand == "rood" && input.acceleration(Dimension.Strength) > 1200) {
        stand = "af"
        music.play(music.builtinPlayableSoundEffect(soundExpression.sad), music.PlaybackMode.InBackground)
    }
})
```

## AF op het scherm

Sleep ``||basic:toon tekens||`` eronder en typ **AF**.

```blocks
let stand = ""
radio.setGroup(7)
input.onButtonPressed(Button.AB, function () {
    while (true) {
        radio.sendString("groen")
        basic.showIcon(IconNames.Happy)
        basic.pause(randint(2000, 6000))
        radio.sendString("rood")
        basic.showIcon(IconNames.No)
        music.play(music.tonePlayable(Note.C5, music.beat(BeatFraction.Whole)), music.PlaybackMode.InBackground)
        basic.pause(randint(3000, 6000))
    }
})
radio.onReceivedString(function (receivedString) {
    if (receivedString == "groen") {
        stand = "groen"
        basic.showIcon(IconNames.Happy)
    } else {
        basic.showIcon(IconNames.No)
        basic.pause(1000)
        stand = "rood"
    }
})
basic.forever(function () {
    if (stand == "rood" && input.acceleration(Dimension.Strength) > 1200) {
        stand = "af"
        music.play(music.builtinPlayableSoundEffect(soundExpression.sad), music.PlaybackMode.InBackground)
        basic.showString("AF")
    }
})
```

## Verdrietig gezicht

Sleep ``||basic:toon pictogram||`` eronder. Kies het **verdrietige** gezichtje.

```blocks
let stand = ""
radio.setGroup(7)
input.onButtonPressed(Button.AB, function () {
    while (true) {
        radio.sendString("groen")
        basic.showIcon(IconNames.Happy)
        basic.pause(randint(2000, 6000))
        radio.sendString("rood")
        basic.showIcon(IconNames.No)
        music.play(music.tonePlayable(Note.C5, music.beat(BeatFraction.Whole)), music.PlaybackMode.InBackground)
        basic.pause(randint(3000, 6000))
    }
})
radio.onReceivedString(function (receivedString) {
    if (receivedString == "groen") {
        stand = "groen"
        basic.showIcon(IconNames.Happy)
    } else {
        basic.showIcon(IconNames.No)
        basic.pause(1000)
        stand = "rood"
    }
})
basic.forever(function () {
    if (stand == "rood" && input.acceleration(Dimension.Strength) > 1200) {
        stand = "af"
        music.play(music.builtinPlayableSoundEffect(soundExpression.sad), music.PlaybackMode.InBackground)
        basic.showString("AF")
        basic.showIcon(IconNames.Sad)
    }
})
```

**Waarom?** De letters AF rollen voorbij en zijn dan weg. Het verdrietige gezichtje **blijft staan**, tot het weer groen wordt.

## Probeer het

Klik op **A+B** van de **eerste** micro:bit. Wacht tot de **tweede** een kruisje laat zien. Tel tot **2**.

Beweeg je muis dan naar een **hoek** van de tweede micro:bit. Zie je **AF**? Hoor je het droevige geluidje? 😢

Bij het volgende groen doet de speler gewoon weer mee.

## 🧩 Nu: Echt spelen! @showdialog

**Wat:** Je zet het spel op alle micro:bits en speelt het buiten of in een grote kamer.

**Waarom:** Nu wordt het pas echt spannend!

**Nodig:** Minstens **2** micro:bits met elk een **batterijpakje**, en vrienden of familie om mee te spelen.

## Op alle micro:bits

Klik op ``|Downloaden|``. Zet het programma op **elke** micro:bit die meedoet. Ze krijgen zo allemaal **groep 7**. Sluit bij elke micro:bit een **batterijpakje** aan.

**Let op:** een micro:bit met een **ander** programma of een **andere** groep hoort niets.

## Klaarzetten

De spelleider staat bij een muur. Hij drukt op **A+B** en draait zijn **rug** naar de anderen.

De spelers staan ver weg op de **startlijn**, met hun micro:bit in hun hand. Het scherm naar boven, zodat ze het kunnen zien.

## Spelen

Blij gezichtje: **sluipen**! Kruisje: **bevriezen**! Bij de piep draait de spelleider zich om.

Zie je **AF**? Wacht tot het weer **groen** is en loop dan terug naar de start. Wie als eerste de spelleider aantikt, wint en is de volgende spelleider. 🏆

**Tip:** de nieuwe spelleider drukt op **reset** (het knopje op de achterkant) en dan op **A+B**.

## Klaar! @showdialog

Super! Je hebt een **radiospel** gemaakt voor de hele groep. De micro:bit is nu een eerlijke scheidsrechter. 🚦

🔑 **Geheime code: STOKSTIJF**. Typ hem op de lessenpagina bij deze les. Dan krijgt de les een vinkje en verdien je badges!

**Uitdagingen:**

1. Maak het spannender: laat groen korter duren. Verander **2000** en **6000** in **1000** en **4000**.
2. Laat de spelleider bij groen een **melodie** spelen, en bij rood stoppen. Net als bij stoelendans!
3. Lastig: laat een speler die **AF** is via de radio het woord **af** sturen. Laat de spelleider dan even een verdrietig gezichtje zien, zodat hij weet dat er iemand af is.
