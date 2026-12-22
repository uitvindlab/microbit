# Les 30: Stemvervormer

## Welkom! @showdialog

Je micro:bit kan **je stem opnemen** en weer afspelen. 🎙️

Maar dan anders! Met knop **A** klink je als een piepend **eekhoorntje**. Met knop **B** klink je als een brommende **reus**.

**Wat heb je nodig?** Een **micro:bit V2**: alleen die heeft een **microfoon** en een **luidsprekertje**.

## 💡 Hoe neemt de micro:bit je stem op? @showdialog

Geluid is **trillen**. De microfoon meet heel vaak hoe de lucht trilt: wel **11000 keer per seconde**! 😮

Elke meting is een piepklein stukje geluid. Zo'n stukje heet een **sample**. Hoeveel stukjes per seconde heet de **sample rate**.

Bij het afspelen zet het luidsprekertje al die stukjes weer achter elkaar. Zo hoor je je eigen stem terug.

## Blokken in het Engels @showdialog

In deze les krijg je een nieuwe categorie: ``||record:Opnemen||``. Die is speciaal voor de micro:bit V2.

Let op: de blokken daarin zijn nog in het **Engels**. Geen zorgen: de opdracht zegt precies welk blok je nodig hebt.

**record** betekent **opnemen**. **play** betekent **afspelen**.

**Wat:** Eerst maak je een opnameknop op het logo en een afspeelknop A.

**Waarom:** Je stem vervormen kan pas als je hem eerst hebt opgenomen.

## Het logo

Klik op ``||input:Invoer||`` en sleep ``||input:bij logo ingedrukt||`` naar het werkveld.

```blocks
input.onLogoEvent(TouchButtonEvent.Pressed, function () {
})
```

**Wat doet dit blok?** Het **logo** boven de lampjes is een knop die je alleen hoeft aan te raken. Raak je het aan, dan gebeurt wat erin zit.

## Een microfoon tekenen

Klik op ``||basic:Basis||`` en sleep ``||basic:toon lichtjes||`` in ``||input:bij logo ingedrukt||``. Teken een **microfoon**, zoals in de hint.

```blocks
input.onLogoEvent(TouchButtonEvent.Pressed, function () {
    basic.showLeds(`
        . # # # .
        . # # # .
        . # # # .
        . . # . .
        . # # # .
        `)
})
```

**Waarom?** Zo zie je wanneer de micro:bit luistert. Dan weet je wanneer je moet praten.

## Opnemen

Klik op ``||record:Opnemen||`` en sleep ``||record:record audio clip||`` onder ``||basic:toon lichtjes||``.

```blocks
input.onLogoEvent(TouchButtonEvent.Pressed, function () {
    basic.showLeds(`
        . # # # .
        . # # # .
        . # # # .
        . . # . .
        . # # # .
        `)
    record.startRecording(record.BlockingState.Blocking)
})
```

**Wat doet dit blokje?** Het neemt ongeveer **3 seconden** geluid op. Er staat **tot het klaar is**: de micro:bit wacht tot de opname klaar is en gaat dan pas verder.

## Klaar met opnemen

Klik op ``||basic:Basis||`` en dan op **...meer**. Sleep ``||basic:Wis scherm||`` onder ``||record:record audio clip||``.

```blocks
input.onLogoEvent(TouchButtonEvent.Pressed, function () {
    basic.showLeds(`
        . # # # .
        . # # # .
        . # # # .
        . . # . .
        . # # # .
        `)
    record.startRecording(record.BlockingState.Blocking)
    basic.clearScreen()
})
```

**Waarom?** Gaat de microfoon op het scherm uit, dan weet je: de opname is klaar.

## Afspelen

Sleep ``||input:wanneer knop A wordt ingedrukt||`` naar het werkveld. Klik op ``||record:Opnemen||`` en sleep ``||record:play audio clip||`` erin.

```blocks
input.onLogoEvent(TouchButtonEvent.Pressed, function () {
    basic.showLeds(`
        . # # # .
        . # # # .
        . # # # .
        . . # . .
        . # # # .
        `)
    record.startRecording(record.BlockingState.Blocking)
    basic.clearScreen()
})
input.onButtonPressed(Button.A, function () {
    record.playAudio(record.BlockingState.Blocking)
})
```

**Wat doet dit blokje?** Het speelt je opname af door het luidsprekertje.

## Probeer het

Klik op het **logo** van de micro:bit op het scherm (het ovaaltje boven de lampjes). Vraagt de computer of hij de microfoon mag gebruiken? Klik op **Toestaan**.

Zeg iets zolang je de microfoon ziet, bijvoorbeeld: "Hallo, ik ben een micro:bit!" Klik daarna op knop **A**. Hoor je jezelf? 🗣️

**Tip:** lukt het niet op de computer? Geen probleem: straks probeer je het op je echte micro:bit.

## 💡 Sneller of langzamer @showdialog

Wat gebeurt er als je de stukjes geluid **sneller** afspeelt dan je ze opnam? Dan trilt alles sneller en klinkt je stem **hoger**. Net een eekhoorntje! 🐿️

Speel je ze **langzamer** af, dan klinkt je stem **lager** en trager, als een reus.

Je neemt op met **11000** stukjes per seconde. Speel je af met **22000**, dan gaat alles twee keer zo snel.

**Wat:** Nu laat je knop A je stem twee keer zo snel afspelen.

**Waarom:** Zo klink je als een eekhoorntje.

## De snelheid

Sleep ``||record:set sample rate to||`` in het blok van knop **A**, **boven** ``||record:play audio clip||``.

```blocks
input.onLogoEvent(TouchButtonEvent.Pressed, function () {
    basic.showLeds(`
        . # # # .
        . # # # .
        . # # # .
        . . # . .
        . # # # .
        `)
    record.startRecording(record.BlockingState.Blocking)
    basic.clearScreen()
})
input.onButtonPressed(Button.A, function () {
    record.setSampleRate(11000)
    record.playAudio(record.BlockingState.Blocking)
})
```

## Twee keer zo snel

Verander **11000** in **22000**.

```blocks
input.onLogoEvent(TouchButtonEvent.Pressed, function () {
    basic.showLeds(`
        . # # # .
        . # # # .
        . # # # .
        . . # . .
        . # # # .
        `)
    record.startRecording(record.BlockingState.Blocking)
    basic.clearScreen()
})
input.onButtonPressed(Button.A, function () {
    record.setSampleRate(22000)
    record.playAudio(record.BlockingState.Blocking)
})
```

## Alleen bij afspelen

Klik op het **plusje** aan het eind van ``||record:set sample rate to||``. Er komt **for everything** bij. Klik op **everything** en kies **playback**.

```blocks
input.onLogoEvent(TouchButtonEvent.Pressed, function () {
    basic.showLeds(`
        . # # # .
        . # # # .
        . # # # .
        . . # . .
        . # # # .
        `)
    record.startRecording(record.BlockingState.Blocking)
    basic.clearScreen()
})
input.onButtonPressed(Button.A, function () {
    record.setSampleRate(22000, record.AudioSampleRateScope.Playback)
    record.playAudio(record.BlockingState.Blocking)
})
```

**Waarom?** **playback** betekent **afspelen**. Nu verandert alleen de snelheid van het afspelen. Het opnemen blijft gewoon 11000.

## Probeer het

Klik op het **logo** en zeg iets. Klik daarna op **A**. Piep je als een eekhoorntje? 🐿️

## 🧩 Nu: Een plaatje erbij @showdialog

**Wat:** Knop A laat een konijn zien zolang je stem speelt.

**Waarom:** Zo zie je ook welke stem je hoort.

## Een eekhoorntje

Sleep ``||basic:toon pictogram||`` in het blok van knop **A**, **helemaal bovenaan**. Kies het **konijn** (een eekhoorn is er niet).

```blocks
input.onLogoEvent(TouchButtonEvent.Pressed, function () {
    basic.showLeds(`
        . # # # .
        . # # # .
        . # # # .
        . . # . .
        . # # # .
        `)
    record.startRecording(record.BlockingState.Blocking)
    basic.clearScreen()
})
input.onButtonPressed(Button.A, function () {
    basic.showIcon(IconNames.Rabbit)
    record.setSampleRate(22000, record.AudioSampleRateScope.Playback)
    record.playAudio(record.BlockingState.Blocking)
})
```

## Plaatje weg

Sleep ``||basic:Wis scherm||`` **onderaan** in het blok van knop **A**.

```blocks
input.onLogoEvent(TouchButtonEvent.Pressed, function () {
    basic.showLeds(`
        . # # # .
        . # # # .
        . # # # .
        . . # . .
        . # # # .
        `)
    record.startRecording(record.BlockingState.Blocking)
    basic.clearScreen()
})
input.onButtonPressed(Button.A, function () {
    basic.showIcon(IconNames.Rabbit)
    record.setSampleRate(22000, record.AudioSampleRateScope.Playback)
    record.playAudio(record.BlockingState.Blocking)
    basic.clearScreen()
})
```

**Waarom?** Er staat **tot het klaar is**, dus de micro:bit wacht tot je stem klaar is. Pas daarna gaat het konijn weg.

## 🧩 Nu: De reus op knop B @showdialog

**Wat:** Je maakt een kopie van knop A en maakt de stem bij knop B langzaam en laag.

**Waarom:** Dan heb je twee stemmen: een piepend eekhoorntje en een brommende reus.

## Een kopie voor knop B

Klik met de **rechtermuisknop** op het blok van knop **A** en kies **Dupliceren**. Zet in de kopie **A** op **B**.

```blocks
input.onLogoEvent(TouchButtonEvent.Pressed, function () {
    basic.showLeds(`
        . # # # .
        . # # # .
        . # # # .
        . . # . .
        . # # # .
        `)
    record.startRecording(record.BlockingState.Blocking)
    basic.clearScreen()
})
input.onButtonPressed(Button.A, function () {
    basic.showIcon(IconNames.Rabbit)
    record.setSampleRate(22000, record.AudioSampleRateScope.Playback)
    record.playAudio(record.BlockingState.Blocking)
    basic.clearScreen()
})
input.onButtonPressed(Button.B, function () {
    basic.showIcon(IconNames.Rabbit)
    record.setSampleRate(22000, record.AudioSampleRateScope.Playback)
    record.playAudio(record.BlockingState.Blocking)
    basic.clearScreen()
})
```

**Tip:** met **Dupliceren** maak je een kopie van een blok met alles erin. Dat scheelt veel slepen!

## Langzaam als een reus

Verander bij knop **B** het getal **22000** in **5500**.

```blocks
input.onLogoEvent(TouchButtonEvent.Pressed, function () {
    basic.showLeds(`
        . # # # .
        . # # # .
        . # # # .
        . . # . .
        . # # # .
        `)
    record.startRecording(record.BlockingState.Blocking)
    basic.clearScreen()
})
input.onButtonPressed(Button.A, function () {
    basic.showIcon(IconNames.Rabbit)
    record.setSampleRate(22000, record.AudioSampleRateScope.Playback)
    record.playAudio(record.BlockingState.Blocking)
    basic.clearScreen()
})
input.onButtonPressed(Button.B, function () {
    basic.showIcon(IconNames.Rabbit)
    record.setSampleRate(5500, record.AudioSampleRateScope.Playback)
    record.playAudio(record.BlockingState.Blocking)
    basic.clearScreen()
})
```

**Wat doet dit?** 5500 is de **helft** van 11000. Je stem gaat twee keer zo langzaam en klinkt veel **lager**.

## Een grote giraf

Kies bij knop **B** in ``||basic:toon pictogram||`` de **giraf**. Die is lekker groot, net als een reus.

```blocks
input.onLogoEvent(TouchButtonEvent.Pressed, function () {
    basic.showLeds(`
        . # # # .
        . # # # .
        . # # # .
        . . # . .
        . # # # .
        `)
    record.startRecording(record.BlockingState.Blocking)
    basic.clearScreen()
})
input.onButtonPressed(Button.A, function () {
    basic.showIcon(IconNames.Rabbit)
    record.setSampleRate(22000, record.AudioSampleRateScope.Playback)
    record.playAudio(record.BlockingState.Blocking)
    basic.clearScreen()
})
input.onButtonPressed(Button.B, function () {
    basic.showIcon(IconNames.Giraffe)
    record.setSampleRate(5500, record.AudioSampleRateScope.Playback)
    record.playAudio(record.BlockingState.Blocking)
    basic.clearScreen()
})
```

## Probeer het

Klik op het **logo** en zeg iets. Klik daarna op **A** en dan op **B**. Hoor je het eekhoorntje en de reus? 🦒

## Op je echte micro:bit

Sluit je micro:bit aan met de **USB-kabel** en klik op ``|Downloaden|``.

![De paarse knop Downloaden linksonder](https://uitvindlab.nl/microbit/img/downloaden.png)

## Vervorm je stem

Raak het **logo** aan. Zie je de microfoon? Praat dan dichtbij het **kleine gaatje** naast het logo.

Druk daarna op **A** voor het eekhoorntje en op **B** voor de reus. 🎙️

**Tip:** zing een liedje of doe een dierengeluid. Hoe klinkt een blaffende hond als reus?

## Klaar! @showdialog

Super! Je hebt een echte **stemvervormer** gemaakt. Zo maken ze in tekenfilms ook grappige stemmen. 🎬

🔑 **Geheime code: EEKHOORN**. Typ hem op de lessenpagina bij deze les. Dan krijgt de les een vinkje en verdien je badges!

**Uitdagingen:**

1. Probeer andere getallen, zoals **16000** of **8000**. Hoe hoog en hoe laag kun je gaan?
2. Laat bij **A+B** je gewone stem horen. Welk getal heb je daarvoor nodig?
3. Lastig: maak een **verrassingsstem** bij ``||input:bij schudden||``. Zet ``||math:kies willekeurig 0 tot 10||`` in ``||record:set sample rate to||`` en maak er **4000** tot **20000** van.

```package
audio-recording
```
