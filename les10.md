# Les 10: Fruitpiano

## Welkom! @showdialog

Wist je dat je op een **banaan** kunt spelen? 🍌🎹

In deze les maak je van drie stukken fruit een **piano**. Tik je op het fruit, dan speelt de micro:bit een noot.

Dit heb je nodig:

- je micro:bit **V2** (met luidsprekertje) en de USB-kabel
- 3 stukken fruit, bijvoorbeeld een banaan, een appel en een mandarijn
- keukenfolie en plakband

![De micro:bit met foliedraadjes van pin 0, 1 en 2 naar drie stukken fruit, en van GND naar een strook folie in je hand](https://uitvindlab.nl/microbit/img/fruitpiano.png)

## 💡 Fruit als knop? @showdialog

Onderaan je micro:bit zitten de **pinnen** **0**, **1**, **2**, **3V** en **GND**.

Gaat er een stroompje van pin **0** naar **GND**, dan merkt de micro:bit dat: de pin wordt **aangeraakt**.

Dat stroompje kan door metaal, maar ook een beetje door **jou** en door **fruit**! Daar zit namelijk water in. 💧

**Wat:** Nu laat je pin 0 een C spelen.

**Waarom:** Pin 0 wordt straks je banaan, de eerste toets van je piano.

## Als je de banaan aanraakt

Klik op ``||input:Invoer||`` en sleep ``||input:wanneer pin P0 wordt aangeraakt||`` naar het werkveld.

```blocks
input.onPinPressed(TouchPin.P0, function () {
})
```

**Wat doet dit blokje?** Alles wat erin zit gebeurt als pin **P0** met **GND** verbonden wordt. Straks gebeurt dat als je de banaan aanraakt.

## Een noot

Klik op ``||music:Muziek||`` en sleep ``||music:speel toon||`` in het P0-blok. Laat de noot op **C** staan.

```blocks
input.onPinPressed(TouchPin.P0, function () {
    music.play(music.tonePlayable(262, music.beat(BeatFraction.Whole)), music.PlaybackMode.UntilDone)
})
```

**Wat doet dit blokje?** Het speelt één noot, net als een toets op een piano. De **C** is de eerste noot van de toonladder: do. 🎵

## Laat de noot zien

Sleep ``||basic:toon tekens||`` onder de toon en typ **C**.

```blocks
input.onPinPressed(TouchPin.P0, function () {
    music.play(music.tonePlayable(262, music.beat(BeatFraction.Whole)), music.PlaybackMode.UntilDone)
    basic.showString("C")
})
```

**Wat doet dit blokje?** Eén letter schuift niet, die blijft gewoon staan. Zo zie je welke noot je speelt.

## Probeer het

Klik op de micro:bit op het scherm op pin **P0**.

Hoor je de **C** en zie je de letter? 🎹

![Met de muis op pin P0 van de micro:bit op het scherm klikken](https://uitvindlab.nl/microbit/img/sim-pinnen.png)

## 🧩 Nu: nog twee toetsen @showdialog

**Wat:** Pin 1 speelt een E en pin 2 een G.

**Waarom:** Met drie toetsen kun je al een echt deuntje spelen.

## Een tweede toets

Klik met de **rechtermuisknop** op het blok ``||input:wanneer pin P0 wordt aangeraakt||`` en kies **Dupliceren**. Kies in de kopie bij de pin **P1**.

```blocks
input.onPinPressed(TouchPin.P0, function () {
    music.play(music.tonePlayable(262, music.beat(BeatFraction.Whole)), music.PlaybackMode.UntilDone)
    basic.showString("C")
})
input.onPinPressed(TouchPin.P1, function () {
    music.play(music.tonePlayable(262, music.beat(BeatFraction.Whole)), music.PlaybackMode.UntilDone)
    basic.showString("C")
})
```

**Wat doet dit?** Dupliceren maakt een kopie van het hele blok, met alles erin. De kopie is eerst **grijs**: twee blokken voor dezelfde pin mag niet. Kies je **P1**, dan doet hij weer mee.

## De E

Kies in het P1-blok de noot **E** op het pianootje. Typ bij ``||basic:toon tekens||`` een **E**.

```blocks
input.onPinPressed(TouchPin.P0, function () {
    music.play(music.tonePlayable(262, music.beat(BeatFraction.Whole)), music.PlaybackMode.UntilDone)
    basic.showString("C")
})
input.onPinPressed(TouchPin.P1, function () {
    music.play(music.tonePlayable(330, music.beat(BeatFraction.Whole)), music.PlaybackMode.UntilDone)
    basic.showString("E")
})
```

**Tip:** de **E** zit twee witte toetsen rechts van de **C**. Het is de mi van do-re-mi.

## Een derde toets

Dupliceer het P1-blok nog een keer. Kies in de nieuwe kopie bij de pin **P2**.

```blocks
input.onPinPressed(TouchPin.P0, function () {
    music.play(music.tonePlayable(262, music.beat(BeatFraction.Whole)), music.PlaybackMode.UntilDone)
    basic.showString("C")
})
input.onPinPressed(TouchPin.P1, function () {
    music.play(music.tonePlayable(330, music.beat(BeatFraction.Whole)), music.PlaybackMode.UntilDone)
    basic.showString("E")
})
input.onPinPressed(TouchPin.P2, function () {
    music.play(music.tonePlayable(330, music.beat(BeatFraction.Whole)), music.PlaybackMode.UntilDone)
    basic.showString("E")
})
```

## De G

Kies in het P2-blok de noot **G** en typ een **G**.

```blocks
input.onPinPressed(TouchPin.P0, function () {
    music.play(music.tonePlayable(262, music.beat(BeatFraction.Whole)), music.PlaybackMode.UntilDone)
    basic.showString("C")
})
input.onPinPressed(TouchPin.P1, function () {
    music.play(music.tonePlayable(330, music.beat(BeatFraction.Whole)), music.PlaybackMode.UntilDone)
    basic.showString("E")
})
input.onPinPressed(TouchPin.P2, function () {
    music.play(music.tonePlayable(392, music.beat(BeatFraction.Whole)), music.PlaybackMode.UntilDone)
    basic.showString("G")
})
```

**Tip:** de **G** zit weer twee witte toetsen verder. C, E en G samen klinken extra mooi: do, mi, sol.

## Speel maar!

Klik op het scherm op pin **P0**, **P1** en **P2**. Hoor je do, mi, sol? 🎶

Probeer ook eens: P2, P1, P0. Of P0, P0, P2!

## 🧩 Nu: klaar voor het echte werk @showdialog

**Wat:** Je zet je piano op je echte micro:bit en test hem met je vingers.

**Waarom:** Zo weet je zeker dat je programma werkt, voordat je het fruit aansluit.

## Geluid alleen uit de luidspreker

Klik op **Geavanceerd** en dan op ``||pins:Pinnen||``. Sleep ``||pins:stel audio pin in ingeschakeld||`` in ``||basic:bij opstarten||`` en kies **onwaar**.

```blocks
pins.setAudioPinEnabled(false)
input.onPinPressed(TouchPin.P0, function () {
    music.play(music.tonePlayable(262, music.beat(BeatFraction.Whole)), music.PlaybackMode.UntilDone)
    basic.showString("C")
})
input.onPinPressed(TouchPin.P1, function () {
    music.play(music.tonePlayable(330, music.beat(BeatFraction.Whole)), music.PlaybackMode.UntilDone)
    basic.showString("E")
})
input.onPinPressed(TouchPin.P2, function () {
    music.play(music.tonePlayable(392, music.beat(BeatFraction.Whole)), music.PlaybackMode.UntilDone)
    basic.showString("G")
})
```

**Waarom?** De micro:bit stuurt geluid normaal **ook** naar pin 0. Maar pin 0 is nu jouw banaan! Met dit blokje komt het geluid alleen nog uit het luidsprekertje.

## Op je echte micro:bit

Sluit je micro:bit aan met de **USB-kabel** en klik op ``|Downloaden|``.

![De paarse knop Downloaden linksonder](https://uitvindlab.nl/microbit/img/downloaden.png)

## De vingertest

Raak met één vinger de strip **GND** aan. Tik met een andere vinger op de strip **0**, dan **1**, dan **2**.

Hoor je C, E, G? Dan werkt je programma. Nu het fruit nog!

## 🧩 Nu: de fruitpiano bouwen @showdialog

**Wat:** Je maakt draadjes van folie en prikt ze in het fruit.

**Waarom:** Zo wordt elk stuk fruit een pianotoets.

**Nodig:** 3 stukken fruit, keukenfolie en plakband.

![De micro:bit met foliedraadjes van pin 0, 1 en 2 naar drie stukken fruit, en van GND naar een strook folie in je hand](https://uitvindlab.nl/microbit/img/fruitpiano.png)

## Bouwen: vier draadjes

Maak vier **foliedraadjes**: vouw lange stroken folie in de lengte heel vaak dubbel, tot smalle stevige lintjes.

Heb je krokodillenklemmen? Die mag je ook gebruiken.

![Een strook folie in de lengte vouwen en door het gaatje van een pin vastknijpen](https://uitvindlab.nl/microbit/img/foliedraadje.png)

## Bouwen: draadjes aan de pinnen

Knijp een draadje vast door het gat van pin **0**, één door pin **1**, één door pin **2** en één door **GND**.

Let op: de draadjes mogen elkaar **niet** raken. Leg ze een beetje uit elkaar.

## Bouwen: draadjes in het fruit

Prik het andere eind van draadje **0** in de banaan, **1** in de appel en **2** in de mandarijn. Plak ze vast met plakband.

Leg het fruit een stukje uit elkaar, zodat het elkaar niet raakt. 🍌🍎🍊

![De micro:bit met foliedraadjes van pin 0, 1 en 2 naar drie stukken fruit, en van GND naar een strook folie in je hand](https://uitvindlab.nl/microbit/img/fruitpiano.png)

## Bouwen: het GND-handvat

Vouw het eind van het **GND**-draadje om tot een klein handvat. Houd dat vast in je hand.

## 💡 Waarom werkt dit? @showdialog

Stroom loopt alleen als hij **rond** kan: van pin 0, door de banaan, door jou, door het GND-draadje, terug naar de micro:bit. Dat heet een **stroomkring**. 🔄

Fruit en jouw lichaam zitten vol water met een beetje zout erin. Daardoor laten ze een **heel klein beetje** stroom door. Niet veel, maar de micro:bit merkt het!

Het stroompje is zo klein dat je er niks van voelt. Het is helemaal veilig.

## Speel op je fruit!

Houd het GND-handvat vast. Tik met je andere hand op de banaan, de appel en de mandarijn. 🎹

**Werkt het niet?** Druk de draadjes steviger vast in het fruit en bij de pinnen. Of maak je vingers een heel klein beetje nat.

## Klaar! @showdialog

Goed gedaan! Je bent nu een echte fruitmuzikant. 🍌🎶🌟

🔑 **Geheime code: BANAAN**. Typ hem op de lessenpagina bij deze les. Dan krijgt de les een vinkje en verdien je badges!

**Uitdagingen:**

1. Probeer andere dingen als toets: een komkommer, een lepel, een glas water, een plastic bakje. Wat werkt wel en wat niet?
2. Maak er een **D** bij op knop **A** en een **F** op knop **B**. Speel dan **Vader Jacob**: C D E C, C D E C, E F G, E F G.
3. Speel een **andere noot** als je twee stukken fruit **tegelijk** aanraakt. Gebruik ``||logic:als dan||`` in ``||basic:de hele tijd||``, met ``||input:pin P0 wordt ingedrukt||``, ``||logic:en||`` en ``||input:pin P1 wordt ingedrukt||``.
