# Les 84: Melkpak-robot

## Welkom! @showdialog

Van een leeg **melkpak** maak je je eigen **robot**! 🤖

Hij heeft een gezicht van karton, en je micro:bit is zijn **borst**. Met de **servo** zwaait hij met een echte arm. Schud hem, en hij zwaait je gedag. Druk op A: hij is blij. Druk op B: hij gaat slapen.

**Wat heb je nodig?** Je micro:bit met het **batterijpakje** en de USB-kabel, de **servo SG90** met **3 krokodillenklemmen** en **3 jumperdraadjes** (van les 41), een leeg en **schoon melkpak**, karton, een schaar, stiften, veel **plakband** en een zakje **rijst** of een paar knikkers.

![Een melkpak met een kartonnen gezicht, de micro:bit als borst en een servo die met een arm zwaait](https://uitvindlab.nl/microbit/img/melkpak-robot.png)

## 💡 Waaruit bestaat een robot? @showdialog

Elke robot heeft drie dingen nodig:

- **Voelen**: de **sensoren**. Jouw robot voelt knoppen en schudden. 👀
- **Denken**: het **programma** in de micro:bit. Dat bedenkt wat hij moet doen. 🧠
- **Doen**: de **actuatoren**. Het scherm laat een gezicht zien, en de servo beweegt de arm. 🦾

**Wat:** Eerst sluit je de servo aan, net als in les 41. **Nodig:** de servo, 3 krokodillenklemmen en 3 jumperdraadjes.

## Bouwen: de servo aansluiten

Haal de USB-kabel uit je micro:bit. Sluit de servo aan zoals in les 41: **bruin** aan **GND**, **rood** aan **3V** en **oranje** aan **P0**.

![De servo aan de micro:bit: bruin aan GND, rood aan 3V, oranje aan P0](https://uitvindlab.nl/microbit/img/servo-aansluiten.png)

**Let op:** de klemmen bij 3V en GND mogen elkaar **niet** raken.

## 🧩 Nu: De arm omhoog @showdialog

**Wat:** Bij het opstarten zet de micro:bit de servo in het **midden**: op 90.

**Waarom:** Dan kun je de arm straks recht omhoog op de servo zetten. Zo weet je precies waar hij zit.

## Servo in het midden

Klik op **Geavanceerd** en dan op ``||pins:Pinnen||``. Sleep ``||pins:schrijf servo op pin P0 naar waarde||`` in ``||basic:bij opstarten||``. Typ **90**.

```blocks
pins.servoWritePin(AnalogPin.P0, 90)
```

**Wat doet dit blokje?** De servo draait naar **90**: precies het midden tussen 0 en 180.

## Een blij gezicht

Sleep ``||basic:toon pictogram||`` eronder en kies **blij**.

```blocks
pins.servoWritePin(AnalogPin.P0, 90)
basic.showIcon(IconNames.Happy)
```

## Probeer het

Kijk naar de micro:bit op het scherm. Zie je de **servo** eronder? Zijn armpje staat in het **midden**, en de micro:bit lacht. 😊

![Een servo op het scherm onder de micro:bit](https://uitvindlab.nl/microbit/img/sim-servo.png)

## Op je echte micro:bit

Steek de USB-kabel in je micro:bit en klik op ``|Downloaden|``. Hoor je de servo kort zoemen? Dan staat hij in het midden.

![De paarse knop Downloaden linksonder](https://uitvindlab.nl/microbit/img/downloaden.png)

## 🧩 Nu: De robot bouwen @showdialog

**Wat:** Je maakt van het melkpak een robot met een gezicht, een borst en een arm.

**Waarom:** Zo krijgen je micro:bit en je servo een **lijf**!

**Nodig:** Het melkpak, karton, een schaar, stiften, plakband en rijst of knikkers.

## Bouwen: het lijf

Spoel het melkpak goed om met water en laat het **droog** worden. Doe er een zakje **rijst** of een paar **knikkers** in, en plak de bovenkant dicht.

**Waarom?** Met een beetje gewicht onderin valt je robot niet om als hij zwaait.

## Bouwen: het gezicht

Knip een stuk karton zo breed als het melkpak. Teken er twee grote **ogen** en een **mond** op. Plak het gezicht bovenaan op de voorkant.

![Een melkpak met een kartonnen gezicht, de micro:bit als borst en een servo die met een arm zwaait](https://uitvindlab.nl/microbit/img/melkpak-robot.png)

## Bouwen: de borst

Plak de micro:bit een flink stuk onder het gezicht, met de **pinnen naar beneden**. Laat ertussen ruimte over voor de servo. Plak het **batterijpakje** op de achterkant van het melkpak.

Laat de knoppen A en B vrij: daar moet je straks op kunnen drukken.

## Bouwen: de servo vastplakken

Leg de servo op de voorkant, **tussen** het gezicht en de borst, aan de **rechterkant**. Het **asje** wijst naar voren, naar jou toe, en zit dicht bij de rand van het pak.

Plak hem vast met een paar **stevige** stroken plakband kruiselings over zijn lijfje. Plak **niet** over het asje: dat moet kunnen draaien.

## Bouwen: de arm maken

Knip een **strook** karton, zo lang als je hand. Teken aan het eind een **handje** met vingers. ✋

Plak de strook stevig op het **witte armpje** van de servo.

## Bouwen: de arm erop

Druk het witte armpje met de kartonnen arm op het **asje** van de servo, zo dat de arm **recht omhoog** wijst.

**Let op:** draai de arm nooit hard met je hand. Dan kunnen de tandwieltjes kapotgaan.

## 💡 Wat is een functie? @showdialog

Weet je nog van **les 45**? Een **functie** is een rijtje blokjes met een **naam** erop. Net als een **recept**: "pannenkoeken bakken" is een hele lijst stappen, maar jij zegt alleen de naam. 🥞

Je robot gaat zwaaien bij **schudden** én bij **knop A**. Je maakt daarom één functie **zwaai**. Die roep je twee keer aan.

Wil je later dat hij anders zwaait? Dan verander je het op **één** plek, en het werkt overal!

**Wat:** Je maakt de functie **zwaai**. **Waarom:** Dan hoef je het zwaaien maar één keer te bouwen.

## Maak de functie

Klik op **Geavanceerd** en dan op ``||functions:Functies||``. Klik op **Maak een functie...** Klik op **doeIets**, typ **zwaai** en klik op **Klaar**.

```blocks
function zwaai () {
}
pins.servoWritePin(AnalogPin.P0, 90)
basic.showIcon(IconNames.Happy)
```

**Wat zie je?** Een nieuw blok ``||functions:functie zwaai||`` op het werkveld. Daar bouw je het zwaaien in.

## Drie keer heen en weer

Klik op ``||loops:Lussen||`` en sleep ``||loops:4 keer herhalen||`` in de functie **zwaai**. Typ **3**.

```blocks
function zwaai () {
    for (let index = 0; index < 3; index++) {
    }
}
pins.servoWritePin(AnalogPin.P0, 90)
basic.showIcon(IconNames.Happy)
```

## Arm naar links

Sleep ``||pins:schrijf servo op pin P0 naar waarde||`` in de lus. Typ **45**.

```blocks
function zwaai () {
    for (let index = 0; index < 3; index++) {
        pins.servoWritePin(AnalogPin.P0, 45)
    }
}
pins.servoWritePin(AnalogPin.P0, 90)
basic.showIcon(IconNames.Happy)
```

## Even wachten

Sleep ``||basic:pauzeer (ms)||`` eronder. Typ **300**.

```blocks
function zwaai () {
    for (let index = 0; index < 3; index++) {
        pins.servoWritePin(AnalogPin.P0, 45)
        basic.pause(300)
    }
}
pins.servoWritePin(AnalogPin.P0, 90)
basic.showIcon(IconNames.Happy)
```

**Waarom?** De servo heeft even **tijd** nodig om te draaien. Zonder pauze krijgt hij meteen het volgende bericht, en komt hij nergens.

## Arm naar rechts

Sleep nog een ``||pins:schrijf servo op pin P0 naar waarde||`` eronder. Typ **135**.

```blocks
function zwaai () {
    for (let index = 0; index < 3; index++) {
        pins.servoWritePin(AnalogPin.P0, 45)
        basic.pause(300)
        pins.servoWritePin(AnalogPin.P0, 135)
    }
}
pins.servoWritePin(AnalogPin.P0, 90)
basic.showIcon(IconNames.Happy)
```

## Weer wachten

Sleep nog een ``||basic:pauzeer (ms)||`` eronder. Typ **300**.

```blocks
function zwaai () {
    for (let index = 0; index < 3; index++) {
        pins.servoWritePin(AnalogPin.P0, 45)
        basic.pause(300)
        pins.servoWritePin(AnalogPin.P0, 135)
        basic.pause(300)
    }
}
pins.servoWritePin(AnalogPin.P0, 90)
basic.showIcon(IconNames.Happy)
```

## Arm weer omhoog

Sleep ``||pins:schrijf servo op pin P0 naar waarde||`` **onder** de lus (niet erin). Typ **90**.

```blocks
function zwaai () {
    for (let index = 0; index < 3; index++) {
        pins.servoWritePin(AnalogPin.P0, 45)
        basic.pause(300)
        pins.servoWritePin(AnalogPin.P0, 135)
        basic.pause(300)
    }
    pins.servoWritePin(AnalogPin.P0, 90)
}
pins.servoWritePin(AnalogPin.P0, 90)
basic.showIcon(IconNames.Happy)
```

**Wat doet de functie nu?** 3 keer: links, wachten, rechts, wachten. Daarna de arm weer **recht omhoog**. Dat is zwaaien! 👋

## 🧩 Nu: Schud = hallo @showdialog

**Wat:** Schud je de robot, dan zwaait hij en zegt hij **HOI**.

**Waarom:** De functie doet nog niets. Pas als je hem **aanroept**, gaat hij zwaaien.

## Bij schudden

Klik op ``||input:Invoer||`` en sleep ``||input:bij schudden||`` naar het werkveld.

```blocks
function zwaai () {
    for (let index = 0; index < 3; index++) {
        pins.servoWritePin(AnalogPin.P0, 45)
        basic.pause(300)
        pins.servoWritePin(AnalogPin.P0, 135)
        basic.pause(300)
    }
    pins.servoWritePin(AnalogPin.P0, 90)
}
input.onGesture(Gesture.Shake, function () {
})
pins.servoWritePin(AnalogPin.P0, 90)
basic.showIcon(IconNames.Happy)
```

## Aanroep zwaai

Klik op ``||functions:Functies||`` en sleep ``||functions:aanroep zwaai||`` in ``||input:bij schudden||``.

```blocks
function zwaai () {
    for (let index = 0; index < 3; index++) {
        pins.servoWritePin(AnalogPin.P0, 45)
        basic.pause(300)
        pins.servoWritePin(AnalogPin.P0, 135)
        basic.pause(300)
    }
    pins.servoWritePin(AnalogPin.P0, 90)
}
input.onGesture(Gesture.Shake, function () {
    zwaai()
})
pins.servoWritePin(AnalogPin.P0, 90)
basic.showIcon(IconNames.Happy)
```

**Wat doet dit blokje?** Het zegt tegen de micro:bit: doe nu alle blokjes van **zwaai**.

## Zeg HOI

Sleep ``||basic:toon tekens||`` onder ``||functions:aanroep zwaai||``. Typ **HOI**.

```blocks
function zwaai () {
    for (let index = 0; index < 3; index++) {
        pins.servoWritePin(AnalogPin.P0, 45)
        basic.pause(300)
        pins.servoWritePin(AnalogPin.P0, 135)
        basic.pause(300)
    }
    pins.servoWritePin(AnalogPin.P0, 90)
}
input.onGesture(Gesture.Shake, function () {
    zwaai()
    basic.showString("HOI")
})
pins.servoWritePin(AnalogPin.P0, 90)
basic.showIcon(IconNames.Happy)
```

## Probeer het

Klik onder de micro:bit op het scherm op **SHAKE**. Zwaait het armpje van de servo 3 keer heen en weer? En zie je **HOI**? 👋

![De knop SHAKE onder de micro:bit op het scherm](https://uitvindlab.nl/microbit/img/sim-schudden.png)

## 🧩 Nu: Blij en slapen @showdialog

**Wat:** Knop **A** maakt de robot blij, en dan zwaait hij. Knop **B** laat hem slapen, met zijn arm omlaag.

**Waarom:** Zo krijgt je robot verschillende **buien**. En je ziet hoe handig de functie is: zwaaien is nu maar één blokje!

## Knop A

Sleep ``||input:wanneer knop A wordt ingedrukt||`` naar het werkveld. Sleep ``||basic:toon pictogram||`` erin en kies **blij**.

```blocks
function zwaai () {
    for (let index = 0; index < 3; index++) {
        pins.servoWritePin(AnalogPin.P0, 45)
        basic.pause(300)
        pins.servoWritePin(AnalogPin.P0, 135)
        basic.pause(300)
    }
    pins.servoWritePin(AnalogPin.P0, 90)
}
input.onButtonPressed(Button.A, function () {
    basic.showIcon(IconNames.Happy)
})
input.onGesture(Gesture.Shake, function () {
    zwaai()
    basic.showString("HOI")
})
pins.servoWritePin(AnalogPin.P0, 90)
basic.showIcon(IconNames.Happy)
```

## Zwaai bij A

Sleep ``||functions:aanroep zwaai||`` onder het blije gezicht.

```blocks
function zwaai () {
    for (let index = 0; index < 3; index++) {
        pins.servoWritePin(AnalogPin.P0, 45)
        basic.pause(300)
        pins.servoWritePin(AnalogPin.P0, 135)
        basic.pause(300)
    }
    pins.servoWritePin(AnalogPin.P0, 90)
}
input.onButtonPressed(Button.A, function () {
    basic.showIcon(IconNames.Happy)
    zwaai()
})
input.onGesture(Gesture.Shake, function () {
    zwaai()
    basic.showString("HOI")
})
pins.servoWritePin(AnalogPin.P0, 90)
basic.showIcon(IconNames.Happy)
```

**Zie je het?** Voor het hele zwaaien heb je maar **één** blokje nodig. Dat is de kracht van een functie! 💪

## Knop B

Sleep nog een ``||input:wanneer knop A wordt ingedrukt||`` naar het werkveld en kies **B**. Sleep ``||basic:toon pictogram||`` erin en kies **in slaap**.

```blocks
function zwaai () {
    for (let index = 0; index < 3; index++) {
        pins.servoWritePin(AnalogPin.P0, 45)
        basic.pause(300)
        pins.servoWritePin(AnalogPin.P0, 135)
        basic.pause(300)
    }
    pins.servoWritePin(AnalogPin.P0, 90)
}
input.onButtonPressed(Button.A, function () {
    basic.showIcon(IconNames.Happy)
    zwaai()
})
input.onButtonPressed(Button.B, function () {
    basic.showIcon(IconNames.Asleep)
})
input.onGesture(Gesture.Shake, function () {
    zwaai()
    basic.showString("HOI")
})
pins.servoWritePin(AnalogPin.P0, 90)
basic.showIcon(IconNames.Happy)
```

## Arm omlaag

Sleep ``||pins:schrijf servo op pin P0 naar waarde||`` onder het slaap-gezicht. Typ **0**.

```blocks
function zwaai () {
    for (let index = 0; index < 3; index++) {
        pins.servoWritePin(AnalogPin.P0, 45)
        basic.pause(300)
        pins.servoWritePin(AnalogPin.P0, 135)
        basic.pause(300)
    }
    pins.servoWritePin(AnalogPin.P0, 90)
}
input.onButtonPressed(Button.A, function () {
    basic.showIcon(IconNames.Happy)
    zwaai()
})
input.onButtonPressed(Button.B, function () {
    basic.showIcon(IconNames.Asleep)
    pins.servoWritePin(AnalogPin.P0, 0)
})
input.onGesture(Gesture.Shake, function () {
    zwaai()
    basic.showString("HOI")
})
pins.servoWritePin(AnalogPin.P0, 90)
basic.showIcon(IconNames.Happy)
```

**Wat doet dit?** De arm zakt helemaal opzij. Je robot laat zijn arm hangen en doet een dutje. 😴

## Probeer het

Klik op de micro:bit op het scherm op **B**. Gaat het armpje naar de kant? Klik dan op **A**. Wordt hij blij en zwaait hij?

## 🧩 Nu: Je robot tot leven! @showdialog

**Wat:** Je zet het programma op je echte robot en probeert alles uit.

**Waarom:** Op het scherm is het leuk, maar een **echte** zwaaiende robot is nog veel leuker!

## Downloaden

Klik op ``|Downloaden|``. Haal daarna de USB-kabel eruit. Het batterijpakje houdt je robot aan.

## Welke kant is slapen?

Druk op **B**. Gaat de arm naar **buiten**, weg van het gezicht? Top!

Zwiept hij over het **gezicht** heen? Verander dan bij knop B de **0** in **180**, en download opnieuw. Elke servo zit net anders vast. Daarom test je het eerst.

## Zwaai maar!

Pak je robot op en **schud** hem zachtjes. Zwaait hij je gedag en zegt hij **HOI**? Druk op **A**: blij en zwaaien! 🤖

Zwaait de arm niet goed? Zit de servo nog stevig vast? Plak er dan nog wat plakband bij.

## Klaar! @showdialog

Super! Je hebt een echte **robot** gebouwd die voelt, denkt en doet. En je hebt een **functie** gebruikt om hem te laten zwaaien. 🤖

```blocks
function zwaai () {
    for (let index = 0; index < 3; index++) {
        pins.servoWritePin(AnalogPin.P0, 45)
        basic.pause(300)
        pins.servoWritePin(AnalogPin.P0, 135)
        basic.pause(300)
    }
    pins.servoWritePin(AnalogPin.P0, 90)
}
input.onButtonPressed(Button.A, function () {
    basic.showIcon(IconNames.Happy)
    zwaai()
})
input.onButtonPressed(Button.B, function () {
    basic.showIcon(IconNames.Asleep)
    pins.servoWritePin(AnalogPin.P0, 0)
})
input.onGesture(Gesture.Shake, function () {
    zwaai()
    basic.showString("HOI")
})
pins.servoWritePin(AnalogPin.P0, 90)
basic.showIcon(IconNames.Happy)
```

🔑 **Geheime code: ROBOTVRIEND**. Typ hem op de lessenpagina bij deze les. Dan krijgt de les een vinkje en verdien je badges!

**Uitdagingen:**

1. Laat je robot **sneller** zwaaien. Welke getallen moet je in de functie veranderen? Tip: je hoeft maar op **één** plek iets te doen!
2. Laat je robot bij het zwaaien ook een **geluidje** maken. Zet een geluid uit ``||music:Muziek||`` bovenaan in de functie **zwaai**.
3. Lastig: maak een tweede functie **dans**, waarbij de arm langzaam heen en weer gaat. Roep hem aan als je het **logo** aanraakt.
