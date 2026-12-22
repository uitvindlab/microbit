# Les 72: Koptelefoon-DJ

## Welkom! @showdialog

Jij bent de **DJ**! 🎧 Je maakt een **beat**: boem, tik, boem... steeds opnieuw.

Met knop **A** en **B** maak je de muziek langzamer of sneller. En met twee krokodillenklemmen hoor je je beat in een **oude koptelefoon**.

**Wat heb je nodig?** Je micro:bit, de USB-kabel, **2 krokodillenklemmen** en een **oude koptelefoon met draad** (of een klein speakertje met een stekker). Vraag eerst aan een volwassene welke koptelefoon je mag gebruiken.

![De micro:bit met een krokodillenklem van P0 naar de punt van de koptelefoonstekker en een van GND naar het achterste deel](https://uitvindlab.nl/microbit/img/koptelefoon-aansluiten.png)

## 💡 Eerst veilig @showdialog

Een koptelefoon zit vlak bij je oren. Te hard geluid kan je oren pijn doen. Daarom drie regels:

1. Zet het **volume laag** in je programma. Dat doe je als allereerste blok.
2. Doe de koptelefoon eerst **niet** op je oren. Leg hem op tafel en luister of het zacht genoeg is.
3. Sluit de micro:bit **nooit** aan op een telefoon, computer of versterker. Alleen op de koptelefoon. 🔇

## 💡 Wat is een beat? @showdialog

Luister maar eens naar een liedje: je hoort een **drum** die steeds hetzelfde doet. **Boem** (een lage trommel) en **tik** (een hoge). Boem, tik, boem, tik...

Iets dat steeds opnieuw gebeurt, maak je in een programma met een **lus**. Net als 10 keer springen: je doet steeds hetzelfde.

![Blokjes die in een rondje met een pijl steeds opnieuw worden gedaan](https://uitvindlab.nl/microbit/img/lus.png)

**Wat:** Eerst zet je het volume laag. Daarna maak je boem en tik.

**Waarom:** Veilig beginnen, en dan het hart van je beat.

## Volume laag

Klik op ``||music:Muziek||`` en zoek ``||music:stel volume in op||``. Sleep hem in ``||basic:bij opstarten||`` en typ **50**.

```blocks
music.setVolume(50)
```

**Wat doet dit blokje?** Het volume gaat van **0** (stil) tot **255** (keihard). **50** is zacht. Dat is fijn voor je oren.

## Een lus

Klik op ``||loops:Lussen||`` en sleep ``||loops:4 keer herhalen||`` in ``||basic:de hele tijd||``. Typ **3** in plaats van 4.

```blocks
music.setVolume(50)
basic.forever(function () {
    for (let index = 0; index < 3; index++) {
    }
})
```

**Waarom 3?** Je speelt je beat 3 keer. Daarna komt er straks iets extra's: een **roffel**.

## Boem

Klik op ``||music:Muziek||`` en sleep ``||music:speel toon voor 1 beat tot het klaar is||`` in de lus. Klik op de toets en kies **Lage C**. Kies **1/4 beat**.

```blocks
music.setVolume(50)
basic.forever(function () {
    for (let index = 0; index < 3; index++) {
        music.play(music.tonePlayable(Note.C3, music.beat(BeatFraction.Quarter)), music.PlaybackMode.UntilDone)
    }
})
```

**Wat doet dit blokje?** Het speelt een korte, **lage** toon. Dat is je boem. 🥁

## Tik

Sleep nog een ``||music:speel toon||`` onder de boem. Kies **Hoge C** en **1/4 beat**.

```blocks
music.setVolume(50)
basic.forever(function () {
    for (let index = 0; index < 3; index++) {
        music.play(music.tonePlayable(Note.C3, music.beat(BeatFraction.Quarter)), music.PlaybackMode.UntilDone)
        music.play(music.tonePlayable(Note.C5, music.beat(BeatFraction.Quarter)), music.PlaybackMode.UntilDone)
    }
})
```

## Probeer het

Hoor je je beat al? Boem, tik, boem, tik... 🎶

Geluid hoor je op een micro:bit V2 (met luidsprekertje). Op het scherm moet je misschien eerst op het **geluidsknopje** onder de micro:bit klikken.

## 🧩 Nu: Een groovy beat @showdialog

**Wat:** Je maakt de beat leuker met nog een boem, een **rust** en een roffel.

**Waarom:** Een goede beat heeft stiltes en verrassingen. Daar ga je van dansen!

## Nog een boem

Klik met de **rechtermuisknop** op de boem en kies **Dupliceren**. Zet de kopie onder de tik.

```blocks
music.setVolume(50)
basic.forever(function () {
    for (let index = 0; index < 3; index++) {
        music.play(music.tonePlayable(Note.C3, music.beat(BeatFraction.Quarter)), music.PlaybackMode.UntilDone)
        music.play(music.tonePlayable(Note.C5, music.beat(BeatFraction.Quarter)), music.PlaybackMode.UntilDone)
        music.play(music.tonePlayable(Note.C3, music.beat(BeatFraction.Quarter)), music.PlaybackMode.UntilDone)
    }
})
```

## Even stil

Sleep ``||music:rust (ms)||`` onder de tweede boem. Kies **1/4 beat**.

```blocks
music.setVolume(50)
basic.forever(function () {
    for (let index = 0; index < 3; index++) {
        music.play(music.tonePlayable(Note.C3, music.beat(BeatFraction.Quarter)), music.PlaybackMode.UntilDone)
        music.play(music.tonePlayable(Note.C5, music.beat(BeatFraction.Quarter)), music.PlaybackMode.UntilDone)
        music.play(music.tonePlayable(Note.C3, music.beat(BeatFraction.Quarter)), music.PlaybackMode.UntilDone)
        music.rest(music.beat(BeatFraction.Quarter))
    }
})
```

**Wat doet dit blokje?** Een **rust** is een stukje stilte. In muziek is stilte net zo belangrijk als geluid: zo hoor je de maat. Boem, tik, boem, ... sst!

## De roffel

Sleep nog een ``||loops:4 keer herhalen||`` **onder** de eerste lus. Dus niet erin, maar eronder.

```blocks
music.setVolume(50)
basic.forever(function () {
    for (let index = 0; index < 3; index++) {
        music.play(music.tonePlayable(Note.C3, music.beat(BeatFraction.Quarter)), music.PlaybackMode.UntilDone)
        music.play(music.tonePlayable(Note.C5, music.beat(BeatFraction.Quarter)), music.PlaybackMode.UntilDone)
        music.play(music.tonePlayable(Note.C3, music.beat(BeatFraction.Quarter)), music.PlaybackMode.UntilDone)
        music.rest(music.beat(BeatFraction.Quarter))
    }
    for (let index = 0; index < 4; index++) {
    }
})
```

## Snelle tikken

Dupliceer de **tik** en sleep de kopie in de nieuwe lus. Kies **1/8 beat**.

```blocks
music.setVolume(50)
basic.forever(function () {
    for (let index = 0; index < 3; index++) {
        music.play(music.tonePlayable(Note.C3, music.beat(BeatFraction.Quarter)), music.PlaybackMode.UntilDone)
        music.play(music.tonePlayable(Note.C5, music.beat(BeatFraction.Quarter)), music.PlaybackMode.UntilDone)
        music.play(music.tonePlayable(Note.C3, music.beat(BeatFraction.Quarter)), music.PlaybackMode.UntilDone)
        music.rest(music.beat(BeatFraction.Quarter))
    }
    for (let index = 0; index < 4; index++) {
        music.play(music.tonePlayable(Note.C5, music.beat(BeatFraction.Eighth)), music.PlaybackMode.UntilDone)
    }
})
```

**Wat doet dit?** 1/8 beat is half zo lang als 1/4. Vier snelle tikken achter elkaar: trrrr! Dat heet een **roffel**. Daarna begint ``||basic:de hele tijd||`` weer van voren.

## Probeer het

Luister: hoor je **3 keer** de beat en dan de roffel? Tel maar mee! 🥁

## 💡 Wat is tempo? @showdialog

Het **tempo** zegt hoe snel de muziek gaat. Het wordt gemeten in **bpm**: tellen per minuut.

De micro:bit begint op **120 bpm**: twee tellen per seconde, net zo snel als stevig wandelen. 🚶 Een **beat** in je blokjes is één tel. Gaat het tempo omhoog, dan worden alle tellen korter.

**Wat:** Knop A maakt de muziek langzamer, knop B sneller. Je ziet het tempo op het scherm.

**Waarom:** Een DJ past het tempo aan voor de dansers.

## Knop B: sneller

Klik op ``||input:Invoer||`` en sleep ``||input:wanneer knop A wordt ingedrukt||`` naar het werkveld. Kies **B**.

```blocks
input.onButtonPressed(Button.B, function () {
})
music.setVolume(50)
basic.forever(function () {
    for (let index = 0; index < 3; index++) {
        music.play(music.tonePlayable(Note.C3, music.beat(BeatFraction.Quarter)), music.PlaybackMode.UntilDone)
        music.play(music.tonePlayable(Note.C5, music.beat(BeatFraction.Quarter)), music.PlaybackMode.UntilDone)
        music.play(music.tonePlayable(Note.C3, music.beat(BeatFraction.Quarter)), music.PlaybackMode.UntilDone)
        music.rest(music.beat(BeatFraction.Quarter))
    }
    for (let index = 0; index < 4; index++) {
        music.play(music.tonePlayable(Note.C5, music.beat(BeatFraction.Eighth)), music.PlaybackMode.UntilDone)
    }
})
```

## Tempo omhoog

Klik op ``||music:Muziek||`` en sleep ``||music:wijzig tempo met (bpm)||`` in het blok van knop **B**. Typ **20**.

```blocks
input.onButtonPressed(Button.B, function () {
    music.changeTempoBy(20)
})
music.setVolume(50)
basic.forever(function () {
    for (let index = 0; index < 3; index++) {
        music.play(music.tonePlayable(Note.C3, music.beat(BeatFraction.Quarter)), music.PlaybackMode.UntilDone)
        music.play(music.tonePlayable(Note.C5, music.beat(BeatFraction.Quarter)), music.PlaybackMode.UntilDone)
        music.play(music.tonePlayable(Note.C3, music.beat(BeatFraction.Quarter)), music.PlaybackMode.UntilDone)
        music.rest(music.beat(BeatFraction.Quarter))
    }
    for (let index = 0; index < 4; index++) {
        music.play(music.tonePlayable(Note.C5, music.beat(BeatFraction.Eighth)), music.PlaybackMode.UntilDone)
    }
})
```

**Wat doet dit blokje?** Elke keer dat je op B drukt, komen er **20 tellen per minuut** bij. Je beat gaat sneller.

## Laat het tempo zien

Sleep ``||basic:toon nummer||`` onder ``||music:wijzig tempo met (bpm)||``. Sleep ``||music:tempo (bpm)||`` op de **0**.

```blocks
input.onButtonPressed(Button.B, function () {
    music.changeTempoBy(20)
    basic.showNumber(music.tempo())
})
music.setVolume(50)
basic.forever(function () {
    for (let index = 0; index < 3; index++) {
        music.play(music.tonePlayable(Note.C3, music.beat(BeatFraction.Quarter)), music.PlaybackMode.UntilDone)
        music.play(music.tonePlayable(Note.C5, music.beat(BeatFraction.Quarter)), music.PlaybackMode.UntilDone)
        music.play(music.tonePlayable(Note.C3, music.beat(BeatFraction.Quarter)), music.PlaybackMode.UntilDone)
        music.rest(music.beat(BeatFraction.Quarter))
    }
    for (let index = 0; index < 4; index++) {
        music.play(music.tonePlayable(Note.C5, music.beat(BeatFraction.Eighth)), music.PlaybackMode.UntilDone)
    }
})
```

## Knop A: langzamer

Klik met de **rechtermuisknop** op het blok van knop **B** en kies **Dupliceren**. Kies in de kopie **A** en typ **-20** in plaats van 20.

```blocks
input.onButtonPressed(Button.A, function () {
    music.changeTempoBy(-20)
    basic.showNumber(music.tempo())
})
input.onButtonPressed(Button.B, function () {
    music.changeTempoBy(20)
    basic.showNumber(music.tempo())
})
music.setVolume(50)
basic.forever(function () {
    for (let index = 0; index < 3; index++) {
        music.play(music.tonePlayable(Note.C3, music.beat(BeatFraction.Quarter)), music.PlaybackMode.UntilDone)
        music.play(music.tonePlayable(Note.C5, music.beat(BeatFraction.Quarter)), music.PlaybackMode.UntilDone)
        music.play(music.tonePlayable(Note.C3, music.beat(BeatFraction.Quarter)), music.PlaybackMode.UntilDone)
        music.rest(music.beat(BeatFraction.Quarter))
    }
    for (let index = 0; index < 4; index++) {
        music.play(music.tonePlayable(Note.C5, music.beat(BeatFraction.Eighth)), music.PlaybackMode.UntilDone)
    }
})
```

**Vergeet het minteken niet!** Min 20 betekent: 20 tellen per minuut **minder**.

## Probeer het

Klik een paar keer op **B**. Gaat je beat sneller, en zie je het tempo? Klik dan op **A** tot hij weer rustig is. 🕺

## 💡 Hoe werkt een koptelefoon? @showdialog

In elk oorstuk zit een **magneetje** met een spoeltje draad en een dun **vliesje**. Gaat er stroom door het spoeltje, dan duwt en trekt het magneetje aan het vliesje. Het vliesje **trilt**, en dat hoor je als geluid. 🔊

De micro:bit stuurt zijn geluid niet alleen naar het luidsprekertje, maar **ook** als piepklein stroompje naar **pin P0**. Daar zet je de koptelefoon aan.

De stroom moet ook weer terug. Dat gaat via **GND**. Zo maak je een **rondje**: van P0, door de koptelefoon, naar GND.

## 💡 De stekker @showdialog

Kijk goed naar de stekker van de koptelefoon. Er zitten **zwarte ringetjes** op. Die zijn van plastic: ze houden de metalen delen uit elkaar.

- De **punt** is het geluid voor je **linker** oor. Die gaat naar **P0**.
- Het **middelste ringetje** is voor je rechter oor. Daar komt niks aan.
- Het **achterste deel**, vlak bij het plastic, is de weg terug. Die gaat naar **GND**.

Je hoort de beat dus alleen **links**. Zie je **3** zwarte ringetjes in plaats van 2? Dan heeft de koptelefoon een microfoon, en werkt het misschien niet. Vraag dan een andere.

**Wat:** Je zet het luidsprekertje van de micro:bit uit.

**Waarom:** Dan hoor je de beat alleen in je koptelefoon. Een stille DJ!

## Luidspreker uit

Klik op ``||music:Muziek||`` en zoek ``||music:instellen ingebouwde luidspreker||``. Sleep hem in ``||basic:bij opstarten||``, onder het volume. Zet hem **uit**.

```blocks
input.onButtonPressed(Button.A, function () {
    music.changeTempoBy(-20)
    basic.showNumber(music.tempo())
})
input.onButtonPressed(Button.B, function () {
    music.changeTempoBy(20)
    basic.showNumber(music.tempo())
})
music.setVolume(50)
music.setBuiltInSpeakerEnabled(false)
basic.forever(function () {
    for (let index = 0; index < 3; index++) {
        music.play(music.tonePlayable(Note.C3, music.beat(BeatFraction.Quarter)), music.PlaybackMode.UntilDone)
        music.play(music.tonePlayable(Note.C5, music.beat(BeatFraction.Quarter)), music.PlaybackMode.UntilDone)
        music.play(music.tonePlayable(Note.C3, music.beat(BeatFraction.Quarter)), music.PlaybackMode.UntilDone)
        music.rest(music.beat(BeatFraction.Quarter))
    }
    for (let index = 0; index < 4; index++) {
        music.play(music.tonePlayable(Note.C5, music.beat(BeatFraction.Eighth)), music.PlaybackMode.UntilDone)
    }
})
```

**Wat doet dit blokje?** Het luidsprekertje op de micro:bit gaat uit. Het geluid gaat nu **alleen** nog naar pin P0. Heb je een micro:bit V1? Die heeft geen luidsprekertje: daar gaat het geluid altijd naar P0.

## 🧩 Nu: De koptelefoon aansluiten @showdialog

**Wat:** Je zet de koptelefoon met twee krokodillenklemmen aan de micro:bit.

**Waarom:** Zo komt je beat in je koptelefoon.

**Nodig:** Een oude koptelefoon met draad en **2 krokodillenklemmen**.

![De micro:bit met een krokodillenklem van P0 naar de punt van de koptelefoonstekker en een van GND naar het achterste deel](https://uitvindlab.nl/microbit/img/koptelefoon-aansluiten.png)

## Bouwen: klem op P0

Knijp de eerste krokodillenklem vast aan het grote gat van **P0**. Zet de andere kant van de klem op de **punt** van de stekker.

**Let op:** de klem mag alleen de punt raken, niet het middelste ringetje.

## Bouwen: klem op GND

Knijp de tweede klem vast aan het grote gat van **GND**, helemaal rechts. Zet de andere kant op het **achterste deel** van de stekker, vlak bij het plastic.

## Bouwen: controleren

Kijk goed: raken de twee klemmen elkaar **nergens**? Niet bij de micro:bit en niet bij de stekker? Leg de koptelefoon **op tafel**, niet op je hoofd.

## Op je echte micro:bit

Sluit je micro:bit aan met de **USB-kabel** en klik op ``|Downloaden|``.

![De paarse knop Downloaden linksonder](https://uitvindlab.nl/microbit/img/downloaden.png)

## Eerst op tafel

Leg je oor **in de buurt** van het linker oorstuk, terwijl de koptelefoon nog op tafel ligt. Hoor je zachtjes je beat? 🎧

Hoor je niks? Kijk of de klemmen goed vastzitten: de ene op de **punt**, de andere **achteraan**.

## Niet te hard

Klinkt het zacht en fijn? Dan mag je het oorstuk **voorzichtig** tegen je oor houden.

Te hard? Typ een **lager** getal in ``||music:stel volume in op||``, bijvoorbeeld **20**, en download opnieuw.

## DJ-tijd!

Druk op **B** en **A** en maak het perfecte tempo. Laat iemand anders ook eens luisteren en vraag: welk tempo is het lekkerst om op te dansen? 🕺

## Klaar! @showdialog

Top! Je bent een echte **DJ** met je eigen beat en je eigen koptelefoon. 🌟

🔑 **Geheime code: DRUMROFFEL**. Typ hem op de lessenpagina bij deze les. Dan krijgt de les een vinkje en verdien je badges!

**Uitdagingen:**

1. Kies andere tonen voor boem en tik. Welke klinkt het meest als een echte drum?
2. Verander de **3** in de eerste lus in **7**. Hoe lang moet je nu wachten op de roffel?
3. Lastig: laat het middelste lampje meeknipperen op de beat. Zet ``||led:wissel x 2 y 2||`` vlak boven de boem.
