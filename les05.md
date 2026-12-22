# Les 5: Disco

## Welkom! @showdialog

Tijd voor een **disco**! 🪩

Je drukt op knop **A**: er klinkt muziek, de lampjes knipperen als een discobal en daarna gaan ze netjes uit.

Je leert ook een slim trucje: een **lus**.

Geluid hoor je op een micro:bit **V2** (met luidsprekertje). Op het scherm hoor je het via je computer.

**Wat:** Eerst laat je knop A muziek spelen.

**Waarom:** Zonder muziek is het geen disco.

## Knop A

Klik op ``||input:Invoer||`` en sleep ``||input:wanneer knop A wordt ingedrukt||`` naar het werkveld.

```blocks
input.onButtonPressed(Button.A, function () {
})
```

**Wat doet dit blokje?** Het wacht tot je op A drukt. Dan begint het feest!

## Muziek!

Klik op ``||music:Muziek||`` en sleep ``||music:speel melodie dadadum op de achtergrond||`` **in** het knop-A-blok.

```blocks
input.onButtonPressed(Button.A, function () {
    music.play(music.builtInPlayableMelody(Melodies.Dadadadum), music.PlaybackMode.InBackground)
})
```

**Wat doet dit blokje?** Het speelt een liedje. **Op de achtergrond** betekent: de micro:bit gaat meteen door met de volgende blokjes, terwijl de muziek speelt. Zo kan hij zingen en dansen tegelijk!

## Kies een liedje

Klik op het pijltje bij **dadadum** en kies **nyan**. 🎵

```blocks
input.onButtonPressed(Button.A, function () {
    music.play(music.builtInPlayableMelody(Melodies.Nyan), music.PlaybackMode.InBackground)
})
```

**Tip:** je mag ook een ander liedje kiezen. Nyan is het liedje van de vliegende kat met de regenboog.

## Probeer het

Zet het geluid van je computer aan. Klik op de micro:bit op het scherm op **A**.

Hoor je de muziek? 🔊

## 💡 Wat is een lus? @showdialog

De gymjuf zegt: "Doe 10 sprongen!" Ze zegt niet tien keer "spring", "spring", "spring"...

Ze zegt het **één keer**, en erbij **hoe vaak**. Dat is een **lus**: blokjes die een aantal keer **herhaald** worden. 🔁

Misschien heb je dit in Minecraft al gebruikt. Zo hoef je niet steeds dezelfde blokjes neer te zetten.

![Blokjes die rondgaan in een cirkel met een pijl](https://uitvindlab.nl/microbit/img/lus.png)

**Wat:** Nu zet je een plaatje in een lus die 4 keer herhaalt.

**Waarom:** Zo hoef je niet vier keer hetzelfde blokje neer te zetten.

## Een lus

Klik op ``||loops:Lussen||`` en sleep ``||loops:4 keer herhalen||`` **onder** het muziekblok.

```blocks
input.onButtonPressed(Button.A, function () {
    music.play(music.builtInPlayableMelody(Melodies.Nyan), music.PlaybackMode.InBackground)
    for (let index = 0; index < 4; index++) {
    }
})
```

**Wat doet dit blokje?** Alles wat je **in** de lus zet, gebeurt **4 keer** achter elkaar.

## Een disco-plaatje

Klik op ``||basic:Basis||`` en sleep ``||basic:toon pictogram||`` **in** de lus.

```blocks
input.onButtonPressed(Button.A, function () {
    music.play(music.builtInPlayableMelody(Melodies.Nyan), music.PlaybackMode.InBackground)
    for (let index = 0; index < 4; index++) {
        basic.showIcon(IconNames.Heart)
    }
})
```

**Let op:** het blokje moet **in** de lus staan, tussen de randen van ``||loops:4 keer herhalen||``.

## Kies de diamant

Klik op het pijltje naast het hart en kies de **diamant**. 💎

```blocks
input.onButtonPressed(Button.A, function () {
    music.play(music.builtInPlayableMelody(Melodies.Nyan), music.PlaybackMode.InBackground)
    for (let index = 0; index < 4; index++) {
        basic.showIcon(IconNames.Diamond)
    }
})
```

**Tip:** houd je muis boven een plaatje om de naam te zien.

## 🧩 Nu: knipperen als een discobal @showdialog

**Wat:** Twee plaatjes wisselen elkaar af in de lus.

**Waarom:** Zo lijkt het alsof de lampjes knipperen.

## Een tweede plaatje

Sleep nog een ``||basic:toon pictogram||`` **onder** de diamant, ook in de lus.

```blocks
input.onButtonPressed(Button.A, function () {
    music.play(music.builtInPlayableMelody(Melodies.Nyan), music.PlaybackMode.InBackground)
    for (let index = 0; index < 4; index++) {
        basic.showIcon(IconNames.Diamond)
        basic.showIcon(IconNames.Heart)
    }
})
```

**Waarom twee?** Als twee plaatjes elkaar afwisselen, lijkt het alsof de lampjes **knipperen**.

## Kies de kleine diamant

Klik in het **tweede** blokje op het pijltje en kies de **kleine diamant**.

```blocks
input.onButtonPressed(Button.A, function () {
    music.play(music.builtInPlayableMelody(Melodies.Nyan), music.PlaybackMode.InBackground)
    for (let index = 0; index < 4; index++) {
        basic.showIcon(IconNames.Diamond)
        basic.showIcon(IconNames.SmallDiamond)
    }
})
```

Groot, klein, groot, klein: net een discobal! 🪩

## Probeer het

Klik op **A**. Tel mee: hoe vaak zie je de grote diamant? Precies **4 keer**!

Zie je dat de kleine diamant daarna **blijft staan**? Dat lossen we nu op.

## 🧩 Nu: het feest afmaken @showdialog

**Wat:** Na de disco gaan de lampjes uit, en dan zet je alles op je echte micro:bit.

**Waarom:** Anders blijft de kleine diamant staan als het feest al voorbij is.

## Lampjes uit

Sleep ``||basic:Wis scherm||`` **onder** de lus, dus **niet erin**. Je vindt hem bij ``||basic:Basis||``, misschien onder **...meer**.

```blocks
input.onButtonPressed(Button.A, function () {
    music.play(music.builtInPlayableMelody(Melodies.Nyan), music.PlaybackMode.InBackground)
    for (let index = 0; index < 4; index++) {
        basic.showIcon(IconNames.Diamond)
        basic.showIcon(IconNames.SmallDiamond)
    }
    basic.clearScreen()
})
```

**Wat doet dit blokje?** Het zet alle lampjes uit. Omdat het **na** de lus staat, gebeurt dat pas als de 4 keer klaar zijn. Het feest is voorbij!

## Probeer het

Klik op **A**. Muziek, 4 keer knipperen, en dan gaan de lampjes uit. Feest! 🎉

## Op je echte micro:bit

Sluit je micro:bit met de **USB-kabel** aan op de computer en klik op de paarse knop ``|Downloaden|``.

![De paarse knop Downloaden linksonder](https://uitvindlab.nl/microbit/img/downloaden.png)

## Disco!

Druk op **A** op je echte micro:bit. 🪩

**Tip:** doe het licht uit. In het donker lijken de lampjes nog meer op een discobal!

## Klaar! @showdialog

Wat een feest! Je hebt je eerste **lus** gemaakt. 🌟

🔑 **Geheime code: DISCOBAL**. Typ hem op de lessenpagina bij deze les. Dan krijgt de les een vinkje en verdien je badges!

**Uitdagingen:**

1. Verander de **4** in de lus in **10**. Hoe lang duurt het feest nu?
2. Zet een **derde** plaatje in de lus, of maak met ``||basic:toon lichtjes||`` je eigen disco-patroon.
3. Maak bij knop **B** een tweede disco, met een ander liedje, andere plaatjes en een eigen lus.
