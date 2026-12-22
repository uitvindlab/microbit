# Les 25: Robotdans

## Welkom! @showdialog

Jouw robotauto gaat **dansen**! 🪩

Met **gekleurde lampjes**, **muziek**, een **krabbenpas** opzij en een **pirouette**: een rondje om zijn eigen as.

**Nodig:** de robotauto met batterijen, de USB-kabel en een vrije plek op de **grond** van ongeveer een meter rondom.

Geluid hoor je op een micro:bit V2 (met luidsprekertje).

**Wat:** Eerst geef je de lampjes van de auto een kleur.

**Waarom:** Zo zie je meteen of je programma goed op de auto staat.

## Lampjes aan

Klik op ``||robot:Robot||`` en sleep ``||robot:zet lampjes op rood||`` in ``||basic:bij opstarten||``.

```blocks
robot.lampjes(RobotKleur.Rood)
```

**Wat doet dit blokje?** Je auto heeft **vier** gekleurde lampjes. Dit blokje geeft ze allemaal een kleur.

## Regenboog

Klik op **rood** en kies **regenboog**. 🌈

```blocks
robot.lampjes(RobotKleur.Regenboog)
```

Nu krijgt elk lampje een andere kleur.

## Probeer het met de auto

Zet de schakelaar op **ON** en steek de USB-kabel in de micro:bit in de auto. Klik op ``|Downloaden|``.

![De paarse knop Downloaden linksonder](https://uitvindlab.nl/microbit/img/downloaden.png)

Gaan de lampjes branden in de kleuren van de regenboog? Rijden doet hij nog niet.

## 🧩 Nu: Muziek bij knop A @showdialog

**Wat:** Met knop A start je de dans, met een liedje erbij.

**Waarom:** Zonder muziek is het geen echt feestje.

## Knop A start de dans

Sleep ``||input:wanneer knop A wordt ingedrukt||`` naar het werkveld.

```blocks
robot.lampjes(RobotKleur.Regenboog)
input.onButtonPressed(Button.A, function () {
})
```

De auto danst pas als jij op **A** drukt. Zo heb je eerst tijd om de kabel eruit te halen.

## Muziek!

Klik op ``||music:Muziek||`` en sleep ``||music:speel melodie dadadum tot het klaar is||`` in het blok van knop **A**. 🎵

```blocks
robot.lampjes(RobotKleur.Regenboog)
input.onButtonPressed(Button.A, function () {
    music.play(music.builtInPlayableMelody(Melodies.Dadadadum), music.PlaybackMode.UntilDone)
})
```

## Kies je liedje

Klik op **dadadum** en kies een liedje dat je leuk vindt, bijvoorbeeld **nyan**.

```blocks
robot.lampjes(RobotKleur.Regenboog)
input.onButtonPressed(Button.A, function () {
    music.play(music.builtInPlayableMelody(Melodies.Nyan), music.PlaybackMode.UntilDone)
})
```

## Tegelijk dansen

Klik op **tot het klaar is** en kies **op de achtergrond**.

```blocks
robot.lampjes(RobotKleur.Regenboog)
input.onButtonPressed(Button.A, function () {
    music.play(music.builtInPlayableMelody(Melodies.Nyan), music.PlaybackMode.InBackground)
})
```

**Waarom?** Met **tot het klaar is** wacht de auto tot het liedje af is, en danst hij pas daarna. **Op de achtergrond** speelt de muziek, terwijl de auto al gaat dansen.

## 💡 Wielen die opzij kunnen @showdialog

Gewone autowielen rollen alleen vooruit en achteruit. Jouw auto heeft **mecanum-wielen**: op elk wiel zitten kleine **schuine rolletjes**.

Draaien sommige wielen vooruit en andere achteruit, dan duwen die rolletjes de auto **opzij**.

Zo kan jouw auto iets wat een gewone auto niet kan: zijwaarts rijden, als een **krab**! 🦀

![De vier mecanum-wielen van boven, met pijlen voor vooruit, opzij en draaien](https://uitvindlab.nl/microbit/img/mecanum.png)

**Wat:** Nu laat je de auto in een lus opzij naar links schuiven.

**Waarom:** Die krabbenpas is de eerste pas van je dans.

## Een lus

Sleep ``||loops:4 keer herhalen||`` onder ``||music:speel melodie||``.

```blocks
robot.lampjes(RobotKleur.Regenboog)
input.onButtonPressed(Button.A, function () {
    music.play(music.builtInPlayableMelody(Melodies.Nyan), music.PlaybackMode.InBackground)
    for (let index = 0; index < 4; index++) {
    }
})
```

**Wat doet dit blokje?** Een dans herhaalt steeds dezelfde passen. De lus doet alles wat erin zit **4 keer**.

## Opzij naar links

Sleep ``||robot:rijd vooruit met snelheid 50||`` in de lus en kies **opzij naar links**.

```blocks
robot.lampjes(RobotKleur.Regenboog)
input.onButtonPressed(Button.A, function () {
    music.play(music.builtInPlayableMelody(Melodies.Nyan), music.PlaybackMode.InBackground)
    for (let index = 0; index < 4; index++) {
        robot.rijd(RobotRichting.OpzijLinks, 50)
    }
})
```

De auto blijft met zijn neus naar voren kijken, maar schuift naar links. 🦀

## Even wachten

Sleep ``||basic:pauzeer (ms) 100||`` eronder en typ **800**.

```blocks
robot.lampjes(RobotKleur.Regenboog)
input.onButtonPressed(Button.A, function () {
    music.play(music.builtInPlayableMelody(Melodies.Nyan), music.PlaybackMode.InBackground)
    for (let index = 0; index < 4; index++) {
        robot.rijd(RobotRichting.OpzijLinks, 50)
        basic.pause(800)
    }
})
```

## 🧩 Nu: Weer terug naar rechts @showdialog

**Wat:** Je laat de auto ook opzij naar rechts schuiven, en na de lus stoppen.

**Waarom:** Zo danst hij heen en weer en blijft hij op dezelfde plek.

## Opzij naar rechts

Sleep nog een ``||robot:rijd vooruit met snelheid 50||`` eronder en kies **opzij naar rechts**.

```blocks
robot.lampjes(RobotKleur.Regenboog)
input.onButtonPressed(Button.A, function () {
    music.play(music.builtInPlayableMelody(Melodies.Nyan), music.PlaybackMode.InBackground)
    for (let index = 0; index < 4; index++) {
        robot.rijd(RobotRichting.OpzijLinks, 50)
        basic.pause(800)
        robot.rijd(RobotRichting.OpzijRechts, 50)
    }
})
```

## Weer wachten

Sleep ``||basic:pauzeer (ms) 100||`` eronder en typ **800**.

```blocks
robot.lampjes(RobotKleur.Regenboog)
input.onButtonPressed(Button.A, function () {
    music.play(music.builtInPlayableMelody(Melodies.Nyan), music.PlaybackMode.InBackground)
    for (let index = 0; index < 4; index++) {
        robot.rijd(RobotRichting.OpzijLinks, 50)
        basic.pause(800)
        robot.rijd(RobotRichting.OpzijRechts, 50)
        basic.pause(800)
    }
})
```

Even lang naar links als naar rechts: zo blijft hij op dezelfde plek dansen.

## Stop!

Sleep ``||robot:stop de robot||`` **onder** de lus. 🛑

```blocks
robot.lampjes(RobotKleur.Regenboog)
input.onButtonPressed(Button.A, function () {
    music.play(music.builtInPlayableMelody(Melodies.Nyan), music.PlaybackMode.InBackground)
    for (let index = 0; index < 4; index++) {
        robot.rijd(RobotRichting.OpzijLinks, 50)
        basic.pause(800)
        robot.rijd(RobotRichting.OpzijRechts, 50)
        basic.pause(800)
    }
    robot.stop()
})
```

Weet je nog? Zonder stop blijft de auto doorrijden. Dus eerst stoppen, dan pas proberen.

## Probeer het met de auto

Download het naar de auto. Haal de kabel eruit, zet de auto op de grond en druk op **A**.

Schuift hij heen en weer als een krab, met muziek erbij? 🦀🎵

## 🧩 Nu: De grote finale @showdialog

**Wat:** Na de krabbenpas krijgt de auto paarse lampjes en draait hij een pirouette.

**Waarom:** Een goede dans eindigt met een knaller.

## Paarse lampjes

Sleep ``||robot:zet lampjes op rood||`` tussen de lus en ``||robot:stop de robot||``. Kies **paars**.

```blocks
robot.lampjes(RobotKleur.Regenboog)
input.onButtonPressed(Button.A, function () {
    music.play(music.builtInPlayableMelody(Melodies.Nyan), music.PlaybackMode.InBackground)
    for (let index = 0; index < 4; index++) {
        robot.rijd(RobotRichting.OpzijLinks, 50)
        basic.pause(800)
        robot.rijd(RobotRichting.OpzijRechts, 50)
        basic.pause(800)
    }
    robot.lampjes(RobotKleur.Paars)
    robot.stop()
})
```

Paars licht voor de grote finale! 💜

## Een pirouette

Sleep ``||robot:rijd vooruit met snelheid 50||`` onder de paarse lampjes en kies **draai rechts**.

```blocks
robot.lampjes(RobotKleur.Regenboog)
input.onButtonPressed(Button.A, function () {
    music.play(music.builtInPlayableMelody(Melodies.Nyan), music.PlaybackMode.InBackground)
    for (let index = 0; index < 4; index++) {
        robot.rijd(RobotRichting.OpzijLinks, 50)
        basic.pause(800)
        robot.rijd(RobotRichting.OpzijRechts, 50)
        basic.pause(800)
    }
    robot.lampjes(RobotKleur.Paars)
    robot.rijd(RobotRichting.DraaiRechts, 50)
    robot.stop()
})
```

## Een heel rondje

Sleep ``||basic:pauzeer (ms) 100||`` onder ``||robot:rijd draai rechts||`` en typ **2400**.

```blocks
robot.lampjes(RobotKleur.Regenboog)
input.onButtonPressed(Button.A, function () {
    music.play(music.builtInPlayableMelody(Melodies.Nyan), music.PlaybackMode.InBackground)
    for (let index = 0; index < 4; index++) {
        robot.rijd(RobotRichting.OpzijLinks, 50)
        basic.pause(800)
        robot.rijd(RobotRichting.OpzijRechts, 50)
        basic.pause(800)
    }
    robot.lampjes(RobotKleur.Paars)
    robot.rijd(RobotRichting.DraaiRechts, 50)
    basic.pause(2400)
    robot.stop()
})
```

**Hoe kom je aan 2400?** In les 24 deed de auto ongeveer **600** ms over een kwartslag. Een heel rondje is **4** kwartslagen: 4 × 600 = 2400. Had jij een ander getal? Doe dat dan keer 4.

## Regenboog op het eind

Sleep ``||robot:zet lampjes op rood||`` onder ``||robot:stop de robot||`` en kies **regenboog**.

```blocks
robot.lampjes(RobotKleur.Regenboog)
input.onButtonPressed(Button.A, function () {
    music.play(music.builtInPlayableMelody(Melodies.Nyan), music.PlaybackMode.InBackground)
    for (let index = 0; index < 4; index++) {
        robot.rijd(RobotRichting.OpzijLinks, 50)
        basic.pause(800)
        robot.rijd(RobotRichting.OpzijRechts, 50)
        basic.pause(800)
    }
    robot.lampjes(RobotKleur.Paars)
    robot.rijd(RobotRichting.DraaiRechts, 50)
    basic.pause(2400)
    robot.stop()
    robot.lampjes(RobotKleur.Regenboog)
})
```

Zo staat hij aan het eind weer net zo te stralen als bij het begin. 🌈

## Dansen maar!

Download het naar de auto, zet hem op de grond en druk op **A**. 🕺

Draait hij precies één rondje? Draait hij te ver, maak de **2400** dan kleiner. Te weinig? Maak het getal groter.

## Klaar! @showdialog

Wat een danser! 🌟

🔑 **Geheime code: DANSVLOER**. Typ hem op de lessenpagina bij deze les. Dan krijgt de les een vinkje en verdien je badges!

**Uitdagingen:**

1. Kies een ander liedje en andere kleuren voor je dans.
2. Rij een vierkant **zonder te draaien**: vooruit, opzij naar rechts, achteruit, opzij naar links. Vergeet de stop niet!
3. Bedenk een eigen dans voor knop **B**, waarbij de lampjes bij elke pas van kleur wisselen.

```package
robotauto-nl=github:uitvindlab/microbit/robot
```
