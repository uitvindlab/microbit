# Les 28: Bestuur je robot

## Welkom! @showdialog

Nu bestuur je de robotauto op afstand, met een **tweede micro:bit** als afstandsbediening! 🎮

Je zet **hetzelfde programma** op allebei. De micro:bit **in je hand** verstuurt een nummer als je op een knop drukt. De micro:bit **in de auto** ontvangt dat nummer en rijdt.

**Nodig:** de robotauto met batterijen, een tweede micro:bit met een batterijhouder (of aan een lange USB-kabel), en de USB-kabel.

## 💡 Praten via de radio @showdialog

Micro:bits kunnen met elkaar praten via de **radio**, net als een walkietalkie. Weet je nog, de geheime berichten uit les 8?

Ze moeten wel in **dezelfde groep** zitten, zoals op hetzelfde kanaal van een walkietalkie.

Op het scherm verschijnt straks vanzelf een **tweede micro:bit** om mee te testen.

![Twee micro:bits op het scherm die elkaar berichten sturen](https://uitvindlab.nl/microbit/img/sim-twee-microbits.png)

**Wat:** Nu zet je de radio op een groep en laat je knop A een nummer sturen.

**Waarom:** Met die nummers vertelt de afstandsbediening straks wat de auto moet doen.

## Dezelfde groep

Klik op ``||radio:Radio||`` en sleep ``||radio:Radio instellen groep 1||`` in ``||basic:bij opstarten||``.

```blocks
radio.setGroup(1)
```

**Tip:** kies een ander getal dan 1, bijvoorbeeld je lievelingsgetal. Dan kan niemand anders jouw auto besturen. 🤫

## Knop A

Sleep ``||input:wanneer knop A wordt ingedrukt||`` naar het werkveld.

```blocks
radio.setGroup(1)
input.onButtonPressed(Button.A, function () {
})
```

## Verstuur een 1

Sleep ``||radio:Radio verzend nummer 0||`` in het blok van knop **A** en typ **1**.

```blocks
radio.setGroup(1)
input.onButtonPressed(Button.A, function () {
    radio.sendNumber(1)
})
```

**Wat doet dit blokje?** Het stuurt het getal **1** door de lucht naar alle micro:bits in jouw groep. **1** betekent straks: draai naar links.

## 🧩 Nu: Nog twee knoppen @showdialog

**Wat:** Knop B stuurt een 2 en A+B stuurt een 3.

**Waarom:** Zo heb je een knop voor links, een voor rechts en een voor vooruit.

## Knop B

Sleep nog een ``||input:wanneer knop A wordt ingedrukt||`` naar het werkveld en kies **B**.

```blocks
radio.setGroup(1)
input.onButtonPressed(Button.A, function () {
    radio.sendNumber(1)
})
input.onButtonPressed(Button.B, function () {
})
```

## Verstuur een 2

Sleep ``||radio:Radio verzend nummer 0||`` in het blok van knop **B** en typ **2**.

```blocks
radio.setGroup(1)
input.onButtonPressed(Button.A, function () {
    radio.sendNumber(1)
})
input.onButtonPressed(Button.B, function () {
    radio.sendNumber(2)
})
```

**2** betekent straks: draai naar rechts.

## Knop A+B

Sleep nog een ``||input:wanneer knop A wordt ingedrukt||`` naar het werkveld en kies **A+B**.

```blocks
radio.setGroup(1)
input.onButtonPressed(Button.A, function () {
    radio.sendNumber(1)
})
input.onButtonPressed(Button.B, function () {
    radio.sendNumber(2)
})
input.onButtonPressed(Button.AB, function () {
})
```

## Verstuur een 3

Sleep ``||radio:Radio verzend nummer 0||`` in het blok van **A+B** en typ **3**.

```blocks
radio.setGroup(1)
input.onButtonPressed(Button.A, function () {
    radio.sendNumber(1)
})
input.onButtonPressed(Button.B, function () {
    radio.sendNumber(2)
})
input.onButtonPressed(Button.AB, function () {
    radio.sendNumber(3)
})
```

**3** betekent straks: rij vooruit. De afstandsbediening is klaar! 🎮

## 🧩 Nu: Nummers ontvangen @showdialog

**Wat:** Je maakt het stuk dat nummers ontvangt en laat het nummer op het schermpje zien.

**Waarom:** Zo kun je testen of de nummers goed aankomen.

## De auto luistert

Sleep ``||radio:wanneer de radio ontvangt ontvangenNummer||`` naar het werkveld.

```blocks
radio.setGroup(1)
input.onButtonPressed(Button.A, function () {
    radio.sendNumber(1)
})
input.onButtonPressed(Button.B, function () {
    radio.sendNumber(2)
})
input.onButtonPressed(Button.AB, function () {
    radio.sendNumber(3)
})
radio.onReceivedNumber(function (receivedNumber) {
})
```

**Wat doet dit blok?** Wat erin staat gebeurt als er een nummer binnenkomt. Het nummer zit in het doosje ``||variables:ontvangenNummer||``.

## Laat het nummer zien

Sleep ``||basic:toon nummer 0||`` in het radioblok.

```blocks
radio.setGroup(1)
input.onButtonPressed(Button.A, function () {
    radio.sendNumber(1)
})
input.onButtonPressed(Button.B, function () {
    radio.sendNumber(2)
})
input.onButtonPressed(Button.AB, function () {
    radio.sendNumber(3)
})
radio.onReceivedNumber(function (receivedNumber) {
    basic.showNumber(0)
})
```

## Welk nummer?

Sleep ``||variables:ontvangenNummer||`` uit het radioblok op de **0**.

```blocks
radio.setGroup(1)
input.onButtonPressed(Button.A, function () {
    radio.sendNumber(1)
})
input.onButtonPressed(Button.B, function () {
    radio.sendNumber(2)
})
input.onButtonPressed(Button.AB, function () {
    radio.sendNumber(3)
})
radio.onReceivedNumber(function (receivedNumber) {
    basic.showNumber(receivedNumber)
})
```

Zo zie je op de auto welk nummer er binnenkwam. Handig om te testen!

## Probeer het

Klik op knop **A** van de **eerste** micro:bit. Laat de **tweede** een **1** zien?

Probeer ook **B** en **A+B**. Komen de **2** en de **3** aan? 📡

## 💡 Als ... anders als ... anders @showdialog

De auto moet bij elk nummer **kiezen** wat hij doet:

- **Als** het nummer 1 is: draai naar links.
- **Anders als** het nummer 2 is: draai naar rechts.
- **Anders** (dus bij 3): rij vooruit.

![Een splitsing in de weg: ja gaat de ene kant op, nee de andere](https://uitvindlab.nl/microbit/img/als-dan.png)

**Wat:** Nu laat je de auto naar links draaien als er een 1 binnenkomt.

**Waarom:** Dat is de eerste van de drie keuzes.

## Kiezen

Sleep ``||logic:als waar dan||`` in het radioblok, **boven** ``||basic:toon nummer||``.

```blocks
radio.setGroup(1)
input.onButtonPressed(Button.A, function () {
    radio.sendNumber(1)
})
input.onButtonPressed(Button.B, function () {
    radio.sendNumber(2)
})
input.onButtonPressed(Button.AB, function () {
    radio.sendNumber(3)
})
radio.onReceivedNumber(function (receivedNumber) {
    if (true) {
    }
    basic.showNumber(receivedNumber)
})
```

## Is gelijk aan

Sleep ``||logic:0 = 0||`` op **waar**.

```blocks
radio.setGroup(1)
input.onButtonPressed(Button.A, function () {
    radio.sendNumber(1)
})
input.onButtonPressed(Button.B, function () {
    radio.sendNumber(2)
})
input.onButtonPressed(Button.AB, function () {
    radio.sendNumber(3)
})
radio.onReceivedNumber(function (receivedNumber) {
    if (0 == 0) {
    }
    basic.showNumber(receivedNumber)
})
```

## Is het een 1?

Sleep ``||variables:ontvangenNummer||`` op de **linker** 0. Typ rechts **1**.

```blocks
radio.setGroup(1)
input.onButtonPressed(Button.A, function () {
    radio.sendNumber(1)
})
input.onButtonPressed(Button.B, function () {
    radio.sendNumber(2)
})
input.onButtonPressed(Button.AB, function () {
    radio.sendNumber(3)
})
radio.onReceivedNumber(function (receivedNumber) {
    if (receivedNumber == 1) {
    }
    basic.showNumber(receivedNumber)
})
```

## Naar links

Sleep ``||robot:rijd vooruit met snelheid 50||`` bij **dan** en kies **draai links**.

```blocks
radio.setGroup(1)
input.onButtonPressed(Button.A, function () {
    radio.sendNumber(1)
})
input.onButtonPressed(Button.B, function () {
    radio.sendNumber(2)
})
input.onButtonPressed(Button.AB, function () {
    radio.sendNumber(3)
})
radio.onReceivedNumber(function (receivedNumber) {
    if (receivedNumber == 1) {
        robot.rijd(RobotRichting.DraaiLinks, 50)
    }
    basic.showNumber(receivedNumber)
})
```

## 🧩 Nu: Vooruit en naar rechts @showdialog

**Wat:** Je maakt de andere twee keuzes: bij een 2 naar rechts, anders vooruit.

**Waarom:** Dan doet de auto bij elke knop iets anders.

## Anders vooruit

Klik op het **plusje** van het ``||logic:als||`` blok. Sleep ``||robot:rijd vooruit met snelheid 50||`` in het nieuwe stukje **anders**.

```blocks
radio.setGroup(1)
input.onButtonPressed(Button.A, function () {
    radio.sendNumber(1)
})
input.onButtonPressed(Button.B, function () {
    radio.sendNumber(2)
})
input.onButtonPressed(Button.AB, function () {
    radio.sendNumber(3)
})
radio.onReceivedNumber(function (receivedNumber) {
    if (receivedNumber == 1) {
        robot.rijd(RobotRichting.DraaiLinks, 50)
    } else {
        robot.rijd(RobotRichting.Vooruit, 50)
    }
    basic.showNumber(receivedNumber)
})
```

## Is het een 2?

Klik nog een keer op het **plusje**. Dupliceer ``||logic:ontvangenNummer = 1||``, sleep de kopie in het nieuwe **anders als** en typ **2**.

```blocks
radio.setGroup(1)
input.onButtonPressed(Button.A, function () {
    radio.sendNumber(1)
})
input.onButtonPressed(Button.B, function () {
    radio.sendNumber(2)
})
input.onButtonPressed(Button.AB, function () {
    radio.sendNumber(3)
})
radio.onReceivedNumber(function (receivedNumber) {
    if (receivedNumber == 1) {
        robot.rijd(RobotRichting.DraaiLinks, 50)
    } else if (receivedNumber == 2) {
    } else {
        robot.rijd(RobotRichting.Vooruit, 50)
    }
    basic.showNumber(receivedNumber)
})
```

**Dupliceren:** klik met de rechtermuisknop op het blokje en kies **Dupliceren**.

## Naar rechts

Sleep ``||robot:rijd vooruit met snelheid 50||`` bij **anders als** en kies **draai rechts**.

```blocks
radio.setGroup(1)
input.onButtonPressed(Button.A, function () {
    radio.sendNumber(1)
})
input.onButtonPressed(Button.B, function () {
    radio.sendNumber(2)
})
input.onButtonPressed(Button.AB, function () {
    radio.sendNumber(3)
})
radio.onReceivedNumber(function (receivedNumber) {
    if (receivedNumber == 1) {
        robot.rijd(RobotRichting.DraaiLinks, 50)
    } else if (receivedNumber == 2) {
        robot.rijd(RobotRichting.DraaiRechts, 50)
    } else {
        robot.rijd(RobotRichting.Vooruit, 50)
    }
    basic.showNumber(receivedNumber)
})
```

## 💡 Veilig rijden op afstand @showdialog

Wat als je met de afstandsbediening te ver weg loopt? Dan komen de radioberichten niet meer aan.

Zou de auto dan blijven rijden, dan rijdt hij zo de kamer uit! 😬

Daarom rijdt jouw auto bij elk bericht maar een **halve seconde**, en stopt dan vanzelf. Wil je verder? Druk nog een keer.

## Een halve seconde

Sleep ``||basic:pauzeer (ms) 100||`` **onder** het ``||logic:als||`` blok en typ **500**.

```blocks
radio.setGroup(1)
input.onButtonPressed(Button.A, function () {
    radio.sendNumber(1)
})
input.onButtonPressed(Button.B, function () {
    radio.sendNumber(2)
})
input.onButtonPressed(Button.AB, function () {
    radio.sendNumber(3)
})
radio.onReceivedNumber(function (receivedNumber) {
    if (receivedNumber == 1) {
        robot.rijd(RobotRichting.DraaiLinks, 50)
    } else if (receivedNumber == 2) {
        robot.rijd(RobotRichting.DraaiRechts, 50)
    } else {
        robot.rijd(RobotRichting.Vooruit, 50)
    }
    basic.pause(500)
    basic.showNumber(receivedNumber)
})
```

500 milliseconden is een **halve seconde**.

## Vanzelf stoppen

Sleep ``||robot:stop de robot||`` onder ``||basic:pauzeer (ms) 500||``. 🛑

```blocks
radio.setGroup(1)
input.onButtonPressed(Button.A, function () {
    radio.sendNumber(1)
})
input.onButtonPressed(Button.B, function () {
    radio.sendNumber(2)
})
input.onButtonPressed(Button.AB, function () {
    radio.sendNumber(3)
})
radio.onReceivedNumber(function (receivedNumber) {
    if (receivedNumber == 1) {
        robot.rijd(RobotRichting.DraaiLinks, 50)
    } else if (receivedNumber == 2) {
        robot.rijd(RobotRichting.DraaiRechts, 50)
    } else {
        robot.rijd(RobotRichting.Vooruit, 50)
    }
    basic.pause(500)
    robot.stop()
    basic.showNumber(receivedNumber)
})
```

Nu stopt de auto na elk bericht vanzelf. Ook als de afstandsbediening buiten bereik is. 🛟

## 🧩 Nu: Op de auto en de afstandsbediening @showdialog

**Wat:** Je zet hetzelfde programma op de auto en op de tweede micro:bit.

**Waarom:** Allebei hebben ze het programma nodig: de een verstuurt, de ander ontvangt.

**Nodig:** de tweede micro:bit, met een batterijhouder of aan een lange USB-kabel.

## Op de auto

Zet de schakelaar van de auto op **ON** en steek de USB-kabel in de micro:bit in de auto. Klik op ``|Downloaden|``.

![De paarse knop Downloaden linksonder](https://uitvindlab.nl/microbit/img/downloaden.png)

Haal de kabel eruit en zet de auto op de **grond**.

## Op de afstandsbediening

Steek de kabel in de **tweede** micro:bit en klik weer op ``|Downloaden|``.

Vraagt de computer om te verbinden? Kies dan deze nieuwe micro:bit. Doe daarna de batterijhouder erin, of laat hem gewoon aan de kabel zitten.

## Rijden maar!

Druk op de afstandsbediening op **A**, **B** en **A+B**. Draait en rijdt de auto mee? 🏁

Elke druk is een klein stukje. Kun je de auto zo door de kamer sturen, om een stoelpoot heen?

## Klaar! @showdialog

Je bent nu een echte **robotbestuurder**! 🎮🚗

🔑 **Geheime code: PILOOT**. Typ hem op de lessenpagina bij deze les. Dan krijgt de les een vinkje en verdien je badges!

**Uitdagingen:**

1. Maak van de **500** een **1000**. Rijdt hij nu verder per druk op de knop?
2. Laat de auto **achteruit** rijden als je de afstandsbediening **schudt**. Tip: ``||input:bij schudden||``, nummer **4** en nog een **anders als**.
3. Laat de auto **opzij** rijden als je de afstandsbediening kantelt, net als in les 23. Tip: ``||input:versnelling (mg) x||``.

```package
robotauto-nl=github:uitvindlab/microbit/robot
```
