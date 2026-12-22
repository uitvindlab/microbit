# Les 24: Robotauto, rij!

## Welkom! @showdialog

Tijd voor de echte **robotauto**! 🚗

Je laat hem **vooruit** rijden, **achteruit** rijden en zelfs een **vierkant** rijden.

**Nodig:** de robotauto met de micro:bit erin, batterijen, de USB-kabel en een stuk **vrije vloer**.

## 💡 Je robotauto klaarmaken @showdialog

- Zitten de **batterijen** erin? Zet de schakelaar op **ON**.
- Zet de auto altijd op de **grond**, nooit op tafel. Hij rijdt er zo af!
- Haal de **USB-kabel** eruit voordat hij gaat rijden.

De micro:bit op het scherm kan niet rijden. Proberen doe je dus met de **echte** auto.

**Wat:** Nu laat je de auto met knop A één seconde vooruit rijden en dan stoppen.

**Waarom:** Zo test je of je auto goed rijdt.

## Een knop om te starten

Sleep ``||input:wanneer knop A wordt ingedrukt||`` naar het werkveld.

```blocks
input.onButtonPressed(Button.A, function () {
})
```

**Waarom een knop?** De auto rijdt pas als jij op **A** drukt. Zo heb je eerst tijd om de kabel eruit te halen en hem op de grond te zetten.

## Rij vooruit

Klik op ``||robot:Robot||`` en sleep ``||robot:rijd vooruit met snelheid 50||`` in het knopblok.

```blocks
input.onButtonPressed(Button.A, function () {
    robot.rijd(RobotRichting.Vooruit, 50)
})
```

**Wat doet dit blokje?** Het zet alle vier de wielen aan. De **50** is de snelheid: 0 is stil, 100 is zo hard als hij kan.

## Even wachten

Sleep ``||basic:pauzeer (ms) 100||`` onder ``||robot:rijd vooruit||``.

```blocks
input.onButtonPressed(Button.A, function () {
    robot.rijd(RobotRichting.Vooruit, 50)
    basic.pause(100)
})
```

**Wat doet dit blokje?** De micro:bit wacht even voordat hij het volgende blokje doet. De wielen blijven intussen gewoon draaien.

## Eén seconde

Klik op de **100** en typ **1000**.

```blocks
input.onButtonPressed(Button.A, function () {
    robot.rijd(RobotRichting.Vooruit, 50)
    basic.pause(1000)
})
```

1000 milliseconden is **1 seconde**. Zo lang rijdt de auto.

## 💡 Waarom altijd een stop? @showdialog

Een robot doet **precies** wat jij zegt. Niet meer, en ook niet minder.

**rijd vooruit** betekent: "begin met rijden". Dat hij ooit moet ophouden, weet hij niet!

Zonder stop rijdt hij door tot hij tegen de muur botst, of tot de batterijen leeg zijn. 🧱

Daarom zet je na het rijden **altijd** een ``||robot:stop de robot||``.

## Stop!

Sleep ``||robot:stop de robot||`` onder ``||basic:pauzeer (ms) 1000||``. 🛑

```blocks
input.onButtonPressed(Button.A, function () {
    robot.rijd(RobotRichting.Vooruit, 50)
    basic.pause(1000)
    robot.stop()
})
```

**Wat doet dit blokje?** Het zet alle wielen stil. Nu rijdt de auto 1 seconde en staat dan stil.

## 🧩 Nu: Naar de echte auto @showdialog

**Wat:** Je zet je programma op de micro:bit in de robotauto en laat hem rijden.

**Waarom:** De micro:bit op het scherm kan niet rijden. Dat kan alleen de echte auto.

**Nodig:** de robotauto met batterijen, de USB-kabel en een stuk vrije vloer.

## Op je robotauto

Steek de **USB-kabel** in de micro:bit in de auto en in de computer. Klik onderaan op ``|Downloaden|``.

De eerste keer vraagt de computer of hij met de micro:bit mag praten: klik op je micro:bit en dan op **Verbinden**.

![De paarse knop Downloaden linksonder](https://uitvindlab.nl/microbit/img/downloaden.png)

## Rij maar!

Haal de kabel eruit en zet de auto op de **grond**, met ruimte ervoor. Druk op **A**. 🚗

Rijdt hij een stukje vooruit en staat hij dan stil? Doet hij niks? Kijk of de schakelaar op **ON** staat.

## 🧩 Nu: Achteruit met knop B @showdialog

**Wat:** Met knop B laat je de auto één seconde achteruit rijden.

**Waarom:** Zo komt hij weer terug op de plek waar hij begon.

## Knop B

Sleep nog een ``||input:wanneer knop A wordt ingedrukt||`` naar het werkveld. Klik op de **A** en kies **B**.

```blocks
input.onButtonPressed(Button.A, function () {
    robot.rijd(RobotRichting.Vooruit, 50)
    basic.pause(1000)
    robot.stop()
})
input.onButtonPressed(Button.B, function () {
})
```

Met knop **B** laat je de auto zo weer terugrijden.

## Rijden met B

Sleep ``||robot:rijd vooruit met snelheid 50||`` in het blok van knop **B**.

```blocks
input.onButtonPressed(Button.A, function () {
    robot.rijd(RobotRichting.Vooruit, 50)
    basic.pause(1000)
    robot.stop()
})
input.onButtonPressed(Button.B, function () {
    robot.rijd(RobotRichting.Vooruit, 50)
})
```

## Achteruit

Klik in dat blokje op **vooruit** en kies **achteruit**.

```blocks
input.onButtonPressed(Button.A, function () {
    robot.rijd(RobotRichting.Vooruit, 50)
    basic.pause(1000)
    robot.stop()
})
input.onButtonPressed(Button.B, function () {
    robot.rijd(RobotRichting.Achteruit, 50)
})
```

**Wat gebeurt er?** Nu draaien alle wielen de andere kant op. 🔙

## Wachten

Sleep ``||basic:pauzeer (ms) 100||`` eronder en typ **1000**.

```blocks
input.onButtonPressed(Button.A, function () {
    robot.rijd(RobotRichting.Vooruit, 50)
    basic.pause(1000)
    robot.stop()
})
input.onButtonPressed(Button.B, function () {
    robot.rijd(RobotRichting.Achteruit, 50)
    basic.pause(1000)
})
```

Net zo lang als vooruit. Dan komt hij precies terug waar hij begon.

## Weer stoppen

Sleep ``||robot:stop de robot||`` eronder. Vergeet hem nooit! 🛑

```blocks
input.onButtonPressed(Button.A, function () {
    robot.rijd(RobotRichting.Vooruit, 50)
    basic.pause(1000)
    robot.stop()
})
input.onButtonPressed(Button.B, function () {
    robot.rijd(RobotRichting.Achteruit, 50)
    basic.pause(1000)
    robot.stop()
})
```

## Probeer het met de auto

Steek de kabel in de auto en klik op ``|Downloaden|``. Haal de kabel eruit, zet de auto op de grond en druk op **A** en daarna op **B**.

Komt hij terug op de plek waar hij begon? 🎯

## 💡 Een vierkant is een herhaling @showdialog

Weet je nog, het robotbrein uit les 22? Een vierkant rijden is **4 keer hetzelfde**: een stukje rechtdoor, dan een kwartslag draaien.

Dat doe je met een **lus**. Net als bij gym: je juf zegt niet tien keer "push-up!", ze zegt één keer "doe **10** push-ups".

![Blokjes die in een cirkel rondgaan](https://uitvindlab.nl/microbit/img/lus.png)

**Wat:** Nu maak je knop A+B met een lus, en laat je de auto in de lus één kant rijden.

**Waarom:** Een vierkant is 4 keer dezelfde kant.

## Knop A+B

Sleep nog een ``||input:wanneer knop A wordt ingedrukt||`` naar het werkveld en kies **A+B**.

```blocks
input.onButtonPressed(Button.A, function () {
    robot.rijd(RobotRichting.Vooruit, 50)
    basic.pause(1000)
    robot.stop()
})
input.onButtonPressed(Button.B, function () {
    robot.rijd(RobotRichting.Achteruit, 50)
    basic.pause(1000)
    robot.stop()
})
input.onButtonPressed(Button.AB, function () {
})
```

**A+B** betekent: knop A en knop B **tegelijk** indrukken.

## De lus

Klik op ``||loops:Lussen||`` en sleep ``||loops:4 keer herhalen||`` in het blok van **A+B**.

```blocks
input.onButtonPressed(Button.A, function () {
    robot.rijd(RobotRichting.Vooruit, 50)
    basic.pause(1000)
    robot.stop()
})
input.onButtonPressed(Button.B, function () {
    robot.rijd(RobotRichting.Achteruit, 50)
    basic.pause(1000)
    robot.stop()
})
input.onButtonPressed(Button.AB, function () {
    for (let index = 0; index < 4; index++) {
    }
})
```

**Wat doet dit blokje?** Alles wat je erin zet, doet de auto **4 keer** na elkaar. Een vierkant heeft 4 kanten!

## Een kant van het vierkant

Sleep ``||robot:rijd vooruit met snelheid 50||`` **in** de lus.

```blocks
input.onButtonPressed(Button.A, function () {
    robot.rijd(RobotRichting.Vooruit, 50)
    basic.pause(1000)
    robot.stop()
})
input.onButtonPressed(Button.B, function () {
    robot.rijd(RobotRichting.Achteruit, 50)
    basic.pause(1000)
    robot.stop()
})
input.onButtonPressed(Button.AB, function () {
    for (let index = 0; index < 4; index++) {
        robot.rijd(RobotRichting.Vooruit, 50)
    }
})
```

## Een seconde rijden

Sleep ``||basic:pauzeer (ms) 100||`` eronder, in de lus, en typ **1000**.

```blocks
input.onButtonPressed(Button.A, function () {
    robot.rijd(RobotRichting.Vooruit, 50)
    basic.pause(1000)
    robot.stop()
})
input.onButtonPressed(Button.B, function () {
    robot.rijd(RobotRichting.Achteruit, 50)
    basic.pause(1000)
    robot.stop()
})
input.onButtonPressed(Button.AB, function () {
    for (let index = 0; index < 4; index++) {
        robot.rijd(RobotRichting.Vooruit, 50)
        basic.pause(1000)
    }
})
```

## 🧩 Nu: De hoek om @showdialog

**Wat:** Na elke kant laat je de auto een kwartslag draaien. Na de lus stopt hij.

**Waarom:** Zonder draaien rijdt hij gewoon rechtdoor, en dan wordt het geen vierkant.

## Een hoek draaien

Sleep nog een ``||robot:rijd vooruit met snelheid 50||`` eronder en kies **draai rechts**.

```blocks
input.onButtonPressed(Button.A, function () {
    robot.rijd(RobotRichting.Vooruit, 50)
    basic.pause(1000)
    robot.stop()
})
input.onButtonPressed(Button.B, function () {
    robot.rijd(RobotRichting.Achteruit, 50)
    basic.pause(1000)
    robot.stop()
})
input.onButtonPressed(Button.AB, function () {
    for (let index = 0; index < 4; index++) {
        robot.rijd(RobotRichting.Vooruit, 50)
        basic.pause(1000)
        robot.rijd(RobotRichting.DraaiRechts, 50)
    }
})
```

**Wat doet dit blokje?** De wielen links draaien vooruit en de wielen rechts achteruit. Zo draait de auto op zijn plek, als een draaitol. 🌀

## Hoe lang draaien?

Sleep ``||basic:pauzeer (ms) 100||`` eronder en typ **600**.

```blocks
input.onButtonPressed(Button.A, function () {
    robot.rijd(RobotRichting.Vooruit, 50)
    basic.pause(1000)
    robot.stop()
})
input.onButtonPressed(Button.B, function () {
    robot.rijd(RobotRichting.Achteruit, 50)
    basic.pause(1000)
    robot.stop()
})
input.onButtonPressed(Button.AB, function () {
    for (let index = 0; index < 4; index++) {
        robot.rijd(RobotRichting.Vooruit, 50)
        basic.pause(1000)
        robot.rijd(RobotRichting.DraaiRechts, 50)
        basic.pause(600)
    }
})
```

Hoe langer hij draait, hoe verder hij draait. **600** is een gok. Straks stel je het precies goed af.

## Stop na de lus

Sleep ``||robot:stop de robot||`` **onder** de lus, niet erin.

```blocks
input.onButtonPressed(Button.A, function () {
    robot.rijd(RobotRichting.Vooruit, 50)
    basic.pause(1000)
    robot.stop()
})
input.onButtonPressed(Button.B, function () {
    robot.rijd(RobotRichting.Achteruit, 50)
    basic.pause(1000)
    robot.stop()
})
input.onButtonPressed(Button.AB, function () {
    for (let index = 0; index < 4; index++) {
        robot.rijd(RobotRichting.Vooruit, 50)
        basic.pause(1000)
        robot.rijd(RobotRichting.DraaiRechts, 50)
        basic.pause(600)
    }
    robot.stop()
})
```

**Waarom onder de lus?** Dan stopt hij pas als alle **4** kanten klaar zijn.

## Probeer het met de auto

Download het naar de auto. Zet hem op de grond met veel ruimte om zich heen en druk op **A+B**.

Rijdt hij een vierkant? Komt hij weer uit waar hij begon? 🟥

## Precies goed afstellen

Draait hij te ver? Maak de **600** kleiner, bijvoorbeeld **500**. Draait hij te weinig? Maak het getal groter.

```blocks
input.onButtonPressed(Button.A, function () {
    robot.rijd(RobotRichting.Vooruit, 50)
    basic.pause(1000)
    robot.stop()
})
input.onButtonPressed(Button.B, function () {
    robot.rijd(RobotRichting.Achteruit, 50)
    basic.pause(1000)
    robot.stop()
})
input.onButtonPressed(Button.AB, function () {
    for (let index = 0; index < 4; index++) {
        robot.rijd(RobotRichting.Vooruit, 50)
        basic.pause(1000)
        robot.rijd(RobotRichting.DraaiRechts, 50)
        basic.pause(600)
    }
    robot.stop()
})
```

Download opnieuw en probeer het weer, tot het vierkant mooi klopt. Zo stellen echte robotbouwers hun robot ook af. 🔧 Onthoud je getal: dat heb je in de volgende les nodig!

## Klaar! @showdialog

Je robotauto rijdt! 🎉

🔑 **Geheime code: VOLGAS**. Typ hem op de lessenpagina bij deze les. Dan krijgt de les een vinkje en verdien je badges!

**Uitdagingen:**

1. Maak de snelheid in de lus **80**. Moet je de draaitijd nu opnieuw afstellen?
2. Rij een **driehoek**. Hoe vaak moet de lus herhalen? En moet hij langer of korter draaien?
3. Rij een **rechthoek** met twee lange en twee korte kanten. Tip: herhaal **2** keer: lang rijden, draaien, kort rijden, draaien.

```package
robotauto-nl=github:uitvindlab/microbit/robot
```
