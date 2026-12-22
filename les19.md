# Les 19: Hete aardappel

## Welkom! @showdialog

Ken je **hete aardappel**? Je geeft iets snel door aan de volgende. Ineens is de tijd om. Wie hem dan vasthoudt, is **af**! 🥔

Jouw micro:bit wordt de hete aardappel. Hij **tikt**, eerst rustig en dan steeds sneller. Niemand weet wanneer hij **ontploft**...

**Wat heb je nodig?** Je micro:bit met **batterijpakje** en minstens twee andere spelers. Zitten jullie in een kring? Dan kan het beginnen!

Geluid hoor je op een micro:bit V2 (met luidsprekertje).

**Wat:** Nu start je het spel met A+B, en maak je het scherm leeg.

**Waarom:** Zo begint elke ronde schoon, en start je het spel niet per ongeluk.

## Start met A+B

Klik op ``||input:Invoer||`` en sleep ``||input:wanneer knop A wordt ingedrukt||`` naar het werkveld. Klik op de **A** en kies **A+B**.

```blocks
input.onButtonPressed(Button.AB, function () {
})
```

**Wat doet dit blokje?** Het spel begint pas als je **A en B tegelijk** indrukt. Zo start je het niet per ongeluk.

## Een schoon scherm

Sleep ``||basic:Wis scherm||`` in het blok van A+B. Je vindt hem bij ``||basic:Basis||`` onder **meer**.

```blocks
input.onButtonPressed(Button.AB, function () {
    basic.clearScreen()
})
```

**Wat doet dit blokje?** Na een ronde staat er nog een doodshoofd op het scherm. Dat haal je zo weg.

## 💡 Een variabele die aftelt @showdialog

Een variabele is een **doosje met een naam erop**. Er zit een getal in.

Bij verstoppertje tel je **af**: 10, 9, 8... tot 0. Dan ga je zoeken. Zo'n aftel-doosje maak jij nu: **tikken**.

Er komt een getal in, bijvoorbeeld 20. Bij elke tik gaat er **1 af**. Staat er **0** in? Boem! 💥

![Een doosje met het label diamanten en een getal erin](https://uitvindlab.nl/microbit/img/variabele.png)

**Wat:** Nu maak je een doosje tikken, en kiest de micro:bit zelf een getal tussen 15 en 25.

**Waarom:** Zo weet niemand wanneer de aardappel ontploft.

## Maak de variabele tikken

Klik op ``||variables:Variabelen||`` en dan op **Maak een variabele...** Noem hem **tikken** en klik op **Ok**.

```blocks
input.onButtonPressed(Button.AB, function () {
    basic.clearScreen()
})
```

## Hoeveel tikken?

Sleep ``||variables:stel tikken in op 0||`` onder ``||basic:Wis scherm||``.

```blocks
input.onButtonPressed(Button.AB, function () {
    basic.clearScreen()
    let tikken = 0
})
```

## Niemand weet het

Klik op ``||math:Rekenen||`` en sleep ``||math:kies willekeurig 0 tot 10||`` op de **0**. Typ **15** en **25**.

```blocks
input.onButtonPressed(Button.AB, function () {
    basic.clearScreen()
    let tikken = randint(15, 25)
})
```

**Wat doet dit blokje?** De micro:bit kiest zelf een getal tussen **15 en 25**. Zo weet niemand hoe lang de ronde duurt: ongeveer **5 tot 15 seconden**. 🎲

## 💡 De terwijl-lus @showdialog

Een **lus** laat blokjes steeds opnieuw gebeuren. Je kent al ``||loops:4 keer herhalen||``: dan weet je van tevoren hoe vaak.

Een ``||loops:terwijl||`` lus is anders. Hij stelt **elke ronde een vraag**. Is het antwoord ja? Dan gaat hij nog een rondje. Nee? Dan stopt hij.

Denk aan eten: **terwijl** er nog eten op je bord ligt, neem je nog een hap. Is het bord leeg, dan stop je.

Hier: **terwijl** tikken groter is dan 0, tikt de aardappel door.

![Blokjes die rondgaan in een cirkel met een pijl](https://uitvindlab.nl/microbit/img/lus.png)

**Wat:** Nu maak je een lus die doorgaat zolang tikken groter is dan 0.

**Waarom:** Zo blijft de aardappel tikken tot de tijd om is.

## De terwijl-lus

Klik op ``||loops:Lussen||`` en sleep ``||loops:terwijl||`` onder ``||variables:stel tikken in||``.

```blocks
input.onButtonPressed(Button.AB, function () {
    basic.clearScreen()
    let tikken = randint(15, 25)
    while (true) {
    }
})
```

## Groter dan

Sleep ``||logic:0 < 0||`` uit ``||logic:Logisch||`` op **waar** in de lus. Klik op het **<** teken en kies **>**.

```blocks
input.onButtonPressed(Button.AB, function () {
    basic.clearScreen()
    let tikken = randint(15, 25)
    while (0 > 0) {
    }
})
```

## Nog tikken over?

Sleep het ronde blokje ``||variables:tikken||`` op de **eerste 0**. De tweede blijft **0**.

```blocks
input.onButtonPressed(Button.AB, function () {
    basic.clearScreen()
    let tikken = randint(15, 25)
    while (tikken > 0) {
    }
})
```

**Wat doet dit blokje?** Nu staat er: _terwijl tikken groter is dan 0_. Zolang er nog tikken over zijn, gaat de lus door.

## 🧩 Nu: tik, knipper, eentje eraf @showdialog

**Wat:** Bij elk rondje van de lus piept de aardappel, knippert een lampje en gaat er 1 tik af.

**Waarom:** Zonder eentje eraf tikt de aardappel voor altijd door.

## Tik!

Klik op ``||music:Muziek||`` en sleep ``||music:speel toon voor 1 beat tot het klaar is||`` in de lus. Kies een **hoge** toon en klik bij **1 beat** op **1/8**.

```blocks
input.onButtonPressed(Button.AB, function () {
    basic.clearScreen()
    let tikken = randint(15, 25)
    while (tikken > 0) {
        music.play(music.tonePlayable(Note.C5, music.beat(BeatFraction.Eighth)), music.PlaybackMode.UntilDone)
    }
})
```

**Wat doet dit blokje?** Een kort, hoog piepje: tik!

## Een knipperlicht

Klik op ``||led:Led||`` en sleep ``||led:wissel x 0 y 0||`` onder de toon. Typ bij **x** een **2** en bij **y** een **2**.

```blocks
input.onButtonPressed(Button.AB, function () {
    basic.clearScreen()
    let tikken = randint(15, 25)
    while (tikken > 0) {
        music.play(music.tonePlayable(Note.C5, music.beat(BeatFraction.Eighth)), music.PlaybackMode.UntilDone)
        led.toggle(2, 2)
    }
})
```

**Wat doet dit blokje?** **Wisselen** betekent: is het lampje uit, dan gaat het aan. Is het aan, dan gaat het uit. Het middelste lampje knippert nu mee met elke tik.

## Even wachten

Sleep ``||basic:pauzeer (ms) 100||`` onder het wissel-blok. Typ **500**.

```blocks
input.onButtonPressed(Button.AB, function () {
    basic.clearScreen()
    let tikken = randint(15, 25)
    while (tikken > 0) {
        music.play(music.tonePlayable(Note.C5, music.beat(BeatFraction.Eighth)), music.PlaybackMode.UntilDone)
        led.toggle(2, 2)
        basic.pause(500)
    }
})
```

## Eentje eraf

Sleep ``||variables:verander tikken met 1||`` onder het pauzeer-blok. Typ **-1**.

```blocks
input.onButtonPressed(Button.AB, function () {
    basic.clearScreen()
    let tikken = randint(15, 25)
    while (tikken > 0) {
        music.play(music.tonePlayable(Note.C5, music.beat(BeatFraction.Eighth)), music.PlaybackMode.UntilDone)
        led.toggle(2, 2)
        basic.pause(500)
        tikken += -1
    }
})
```

**Wat doet dit blokje?** Bij elke tik gaat er **1** van tikken af. Zonder dit blokje komt tikken nooit bij 0, en tikt de aardappel **voor altijd** door!

## Probeer het

Klik op de micro:bit op het scherm op de knop **A+B**. Hoor je hem tikken, en knippert het middelste lampje?

Na een tijdje stopt het tikken vanzelf. Dan is tikken op 0. ⏱️

## 🧩 Nu: steeds sneller, en dan boem! @showdialog

**Wat:** Het tikken gaat steeds sneller, en aan het eind ontploft de aardappel.

**Waarom:** Zo wordt het spel steeds spannender, en weet iedereen wie er af is.

## Steeds sneller

Sleep ``||math:0 × 0||`` uit ``||math:Rekenen||`` op de **500** in het pauzeer-blok.

```blocks
input.onButtonPressed(Button.AB, function () {
    basic.clearScreen()
    let tikken = randint(15, 25)
    while (tikken > 0) {
        music.play(music.tonePlayable(Note.C5, music.beat(BeatFraction.Eighth)), music.PlaybackMode.UntilDone)
        led.toggle(2, 2)
        basic.pause(0 * 0)
        tikken += -1
    }
})
```

## Wachten hangt af van tikken

Sleep ``||variables:tikken||`` op de **eerste 0** van de keersom. Typ bij de tweede **40**.

```blocks
input.onButtonPressed(Button.AB, function () {
    basic.clearScreen()
    let tikken = randint(15, 25)
    while (tikken > 0) {
        music.play(music.tonePlayable(Note.C5, music.beat(BeatFraction.Eighth)), music.PlaybackMode.UntilDone)
        led.toggle(2, 2)
        basic.pause(tikken * 40)
        tikken += -1
    }
})
```

**Wat doet dit blokje?** Zijn er nog 20 tikken, dan wacht hij 20 × 40 = **800** ms. Nog maar 2 tikken? Dan maar **80** ms. Hoe minder tikken, hoe korter het wachten: tik... tik.. tik.tiktiktik!

## Probeer het

Klik weer op **A+B**. Gaat het tikken steeds **sneller**? Spannend hè! 😬

## Boem!

Sleep ``||basic:toon pictogram||`` **onder** de terwijl-lus, dus niet erin. Kies het **doodshoofd**. 💀

```blocks
input.onButtonPressed(Button.AB, function () {
    basic.clearScreen()
    let tikken = randint(15, 25)
    while (tikken > 0) {
        music.play(music.tonePlayable(Note.C5, music.beat(BeatFraction.Eighth)), music.PlaybackMode.UntilDone)
        led.toggle(2, 2)
        basic.pause(tikken * 40)
        tikken += -1
    }
    basic.showIcon(IconNames.Skull)
})
```

**Wat doet dit blokje?** Dit gebeurt pas als de lus **klaar** is. Dus pas als tikken 0 is: de aardappel ontploft!

## Ontploffingsgeluid

Sleep ``||music:speel melodie||`` onder het doodshoofd. Kies de melodie **wawawawaa** en **tot het klaar is**.

```blocks
input.onButtonPressed(Button.AB, function () {
    basic.clearScreen()
    let tikken = randint(15, 25)
    while (tikken > 0) {
        music.play(music.tonePlayable(Note.C5, music.beat(BeatFraction.Eighth)), music.PlaybackMode.UntilDone)
        led.toggle(2, 2)
        basic.pause(tikken * 40)
        tikken += -1
    }
    basic.showIcon(IconNames.Skull)
    music.play(music.builtInPlayableMelody(Melodies.Wawawawaa), music.PlaybackMode.UntilDone)
})
```

**Tip:** vind je een ander geluid beter? Kies maar een andere melodie, zoals **afsluiten**.

## Probeer het

Klik op **A+B** en wacht. Tik, tik, tiktiktik... Komt het doodshoofd met het geluid? 💥

Klik nog eens op **A+B**. Duurt de ronde nu korter of langer?

## 🧩 Nu: spelen in een kring @showdialog

**Wat:** Je zet het programma op je micro:bit en speelt hete aardappel.

**Waarom:** Een feestspel is pas leuk met echte spelers.

**Nodig:** Het batterijpakje en minstens twee andere spelers.

## Op je echte micro:bit

Sluit je micro:bit aan met de **USB-kabel** en klik op ``|Downloaden|``. Doe daarna het **batterijpakje** erop.

## Speel hete aardappel!

Ga in een kring zitten. Druk op **A+B** en geef de micro:bit **meteen** door. Iedereen geeft hem snel door aan de volgende.

Ontploft hij in jouw handen? Dan ben je af! De laatste die overblijft, wint. 🏆

**Let op:** **doorgeven**, niet gooien! De micro:bit kan stuk gaan als hij valt.

## Klaar! @showdialog

Je hebt een spannend **feestspel** gemaakt! Je gebruikte een **terwijl-lus** en een variabele die **aftelt**. 🌟

🔑 **Geheime code: KABOEM**. Typ hem op de lessenpagina bij deze les. Dan krijgt de les een vinkje en verdien je badges!

**Uitdagingen:**

1. Maak de ronde langer: verander **15** en **25** in **20** en **30**.
2. Maak er **tik-tak** van: zet een tweede ``||music:speel toon||`` in de lus met een **lage** toon.
3. Laat bij het ontploffen het doodshoofd **knipperen**: zet er een ``||loops:4 keer herhalen||`` omheen met ``||basic:Wis scherm||`` en een pauze erin.
