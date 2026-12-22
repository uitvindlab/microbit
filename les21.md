# Les 21: Hoe beweegt een robot?

## Welkom! @showdialog

Robots bewegen met **motoren**. 🤖

In deze les maak je een **robotarm** die beweegt als jij op een knop drukt. Met **A+B** gaat hij zelfs **zwaaien**! 👋

Een echte motor heb je nog niet nodig: op het scherm verschijnt er vanzelf een.

## 💡 Wat is een servo? @showdialog

Er zijn twee soorten motortjes:

- Een **gewone motor** draait rond en rond, zoals een ventilator. Jij kiest hoe **snel**. Daarmee draaien de **wielen** van een robotauto. 🚗
- Een **servo** draait naar een **stand** en blijft daar staan, zoals de wijzer van een klok. Jij kiest welke **hoek**. Daarmee beweegt een robot zijn **arm** of zijn **hoofd**. 🦾

In deze les gebruik je een servo.

**Wat:** Nu laat je de arm van de servo draaien met knop A.

**Waarom:** Zo zie je hoe een servo naar een hoek draait.

## Knop A

Klik op ``||input:Invoer||`` en sleep ``||input:wanneer knop A wordt ingedrukt||`` naar het werkveld.

```blocks
input.onButtonPressed(Button.A, function () {
})
```

**Wat doet dit blokje?** Alles wat je erin zet, gebeurt als je op knop **A** drukt.

## Het servo-blokje

Klik op **Geavanceerd** en dan op ``||pins:Pinnen||``. Sleep ``||pins:schrijf servo op pin P0 naar waarde||`` **in** het knop-A-blok.

```blocks
input.onButtonPressed(Button.A, function () {
    pins.servoWritePin(AnalogPin.P0, 180)
})
```

**Wat doet dit blokje?** Het zegt tegen de servo op pin **P0**: draai naar deze hoek. Staat er geen **180**? Klik op het getal en typ **180**.

## 💡 Hoeken @showdialog

Een servo kan een **halve cirkel** draaien. Die meet je in **graden**.

- **0** = helemaal naar de ene kant
- **90** = recht omhoog
- **180** = helemaal naar de andere kant

Net als een ruitenwisser van een auto, die heen en weer gaat. 🚙

## Probeer het

Kijk: naast de micro:bit op het scherm zit nu een **servo** met een armpje.

Druk op knop **A**. Draait het armpje naar de kant? 🦾

![Een servo met een wit armpje naast de micro:bit in de simulator](https://uitvindlab.nl/microbit/img/sim-servo.png)

## 🧩 Nu: Heen en terug @showdialog

**Wat:** Met knop B laat je de arm weer terug draaien.

**Waarom:** Een robotarm moet niet alleen heen, maar ook terug kunnen.

## Knop B

Sleep nog een ``||input:wanneer knop A wordt ingedrukt||`` naar het werkveld. Klik op het pijltje bij **A** en kies **B**.

```blocks
input.onButtonPressed(Button.A, function () {
    pins.servoWritePin(AnalogPin.P0, 180)
})
input.onButtonPressed(Button.B, function () {
})
```

**Waarom?** Met knop B laat je de arm straks **terug** draaien.

## Nog een servo-blokje

Sleep ``||pins:schrijf servo op pin P0 naar waarde||`` **in** het knop-B-blok.

```blocks
input.onButtonPressed(Button.A, function () {
    pins.servoWritePin(AnalogPin.P0, 180)
})
input.onButtonPressed(Button.B, function () {
    pins.servoWritePin(AnalogPin.P0, 180)
})
```

**Let op:** nu doen A en B nog precies hetzelfde. Dat los je zo op.

## De andere kant

Klik in het knop-B-blok op **180** en typ **0**.

```blocks
input.onButtonPressed(Button.A, function () {
    pins.servoWritePin(AnalogPin.P0, 180)
})
input.onButtonPressed(Button.B, function () {
    pins.servoWritePin(AnalogPin.P0, 0)
})
```

**0** is helemaal naar de **andere** kant. Zo kan de arm heen én terug.

## Heen en terug

Druk om de beurt op **A** en **B** op de micro:bit op het scherm.

Gaat het armpje heen en weer, net als een ruitenwisser? 🚙

## 💡 Wat is een lus? @showdialog

Stel: je juf zegt "doe **10 push-ups**". Dan zegt ze niet tien keer "doe een push-up". Ze zegt het **één** keer, met een **getal** erbij. 💪

Zo werkt een **lus** ook: de blokjes erin gebeuren **een paar keer achter elkaar**. Hoe vaak? Dat staat in het getal.

![Blokjes die rondgaan in een cirkel met een pijl](https://uitvindlab.nl/microbit/img/lus.png)

**Wat:** Nu maak je knop A+B met een lus erin.

**Waarom:** Met die lus gaat de arm straks vanzelf een paar keer zwaaien.

## Knop A+B

Sleep nog een ``||input:wanneer knop A wordt ingedrukt||`` naar het werkveld. Klik op het pijltje en kies **A + B**.

```blocks
input.onButtonPressed(Button.A, function () {
    pins.servoWritePin(AnalogPin.P0, 180)
})
input.onButtonPressed(Button.B, function () {
    pins.servoWritePin(AnalogPin.P0, 0)
})
input.onButtonPressed(Button.AB, function () {
})
```

**Wat doet dit blokje?** Dit gebeurt als je **A en B tegelijk** indrukt. Hier komt het zwaaien.

## Een lus

Klik op ``||loops:Lussen||`` en sleep ``||loops:keer herhalen||`` **in** het A+B-blok.

```blocks
input.onButtonPressed(Button.A, function () {
    pins.servoWritePin(AnalogPin.P0, 180)
})
input.onButtonPressed(Button.B, function () {
    pins.servoWritePin(AnalogPin.P0, 0)
})
input.onButtonPressed(Button.AB, function () {
    for (let index = 0; index < 4; index++) {
    }
})
```

**Wat doet dit blokje?** Wat erin zit, gebeurt **4 keer** achter elkaar.

## Drie keer

Klik in de lus op de **4** en typ **3**.

```blocks
input.onButtonPressed(Button.A, function () {
    pins.servoWritePin(AnalogPin.P0, 180)
})
input.onButtonPressed(Button.B, function () {
    pins.servoWritePin(AnalogPin.P0, 0)
})
input.onButtonPressed(Button.AB, function () {
    for (let index = 0; index < 3; index++) {
    }
})
```

De robot gaat **3 keer** zwaaien. 👋

## 🧩 Nu: Zwaaien @showdialog

**Wat:** Je zet één zwaai in de lus: heen, even wachten, terug, even wachten.

**Waarom:** De lus herhaalt die zwaai, zodat de arm 3 keer zwaait.

## Arm naar de ene kant

Sleep ``||pins:schrijf servo op pin P0 naar waarde||`` **in** de lus. Typ **0**.

```blocks
input.onButtonPressed(Button.A, function () {
    pins.servoWritePin(AnalogPin.P0, 180)
})
input.onButtonPressed(Button.B, function () {
    pins.servoWritePin(AnalogPin.P0, 0)
})
input.onButtonPressed(Button.AB, function () {
    for (let index = 0; index < 3; index++) {
        pins.servoWritePin(AnalogPin.P0, 0)
    }
})
```

**Wat doet dit blokje?** Het eerste stukje van het zwaaien: de arm gaat naar de ene kant.

## Even wachten

Klik op ``||basic:Basis||`` en sleep ``||basic:pauzeer (ms)||`` **onder** het servo-blokje in de lus. Typ **500**.

```blocks
input.onButtonPressed(Button.A, function () {
    pins.servoWritePin(AnalogPin.P0, 180)
})
input.onButtonPressed(Button.B, function () {
    pins.servoWritePin(AnalogPin.P0, 0)
})
input.onButtonPressed(Button.AB, function () {
    for (let index = 0; index < 3; index++) {
        pins.servoWritePin(AnalogPin.P0, 0)
        basic.pause(500)
    }
})
```

**Waarom?** Een servo heeft even **tijd** nodig om te draaien. 500 ms is een halve seconde.

## Arm naar de andere kant

Sleep nog een ``||pins:schrijf servo op pin P0 naar waarde||`` **onder** de pauze. Laat hem op **180** staan.

```blocks
input.onButtonPressed(Button.A, function () {
    pins.servoWritePin(AnalogPin.P0, 180)
})
input.onButtonPressed(Button.B, function () {
    pins.servoWritePin(AnalogPin.P0, 0)
})
input.onButtonPressed(Button.AB, function () {
    for (let index = 0; index < 3; index++) {
        pins.servoWritePin(AnalogPin.P0, 0)
        basic.pause(500)
        pins.servoWritePin(AnalogPin.P0, 180)
    }
})
```

Nu gaat de arm heen **en** terug: dat is één keer zwaaien.

## Weer even wachten

Sleep nog een ``||basic:pauzeer (ms)||`` **onderin** de lus. Typ weer **500**.

```blocks
input.onButtonPressed(Button.A, function () {
    pins.servoWritePin(AnalogPin.P0, 180)
})
input.onButtonPressed(Button.B, function () {
    pins.servoWritePin(AnalogPin.P0, 0)
})
input.onButtonPressed(Button.AB, function () {
    for (let index = 0; index < 3; index++) {
        pins.servoWritePin(AnalogPin.P0, 0)
        basic.pause(500)
        pins.servoWritePin(AnalogPin.P0, 180)
        basic.pause(500)
    }
})
```

**Waarom?** Zonder deze pauze springt de lus meteen weer naar 0, en dan haalt de arm de 180 nooit.

## Zwaai maar!

Klik op de knop **A+B** op de micro:bit op het scherm.

Zwaait de arm **3 keer** heen en weer? 👋

## Weer rechtop

Sleep een ``||pins:schrijf servo op pin P0 naar waarde||`` **onder** de lus (dus niet erin). Typ **90**.

```blocks
input.onButtonPressed(Button.A, function () {
    pins.servoWritePin(AnalogPin.P0, 180)
})
input.onButtonPressed(Button.B, function () {
    pins.servoWritePin(AnalogPin.P0, 0)
})
input.onButtonPressed(Button.AB, function () {
    for (let index = 0; index < 3; index++) {
        pins.servoWritePin(AnalogPin.P0, 0)
        basic.pause(500)
        pins.servoWritePin(AnalogPin.P0, 180)
        basic.pause(500)
    }
    pins.servoWritePin(AnalogPin.P0, 90)
})
```

**Wat doet dit blokje?** Als het zwaaien klaar is, gaat de arm **recht omhoog** staan. Het staat onder de lus, dus het gebeurt maar **één** keer.

## Probeer het

Klik weer op **A+B**. De arm zwaait 3 keer en gaat dan **rechtop** staan.

Druk daarna ook eens op **A** en op **B**. Werkt alles? 🎉

## 💡 En de wielen? @showdialog

De **wielen** van een robotauto draaien met **gewone motoren**. Daar geef je geen hoek, maar een **snelheid**: hoe hoger het getal, hoe harder het wiel draait.

- Alle wielen **even hard**: de auto rijdt **rechtdoor**. ⬆️
- De wielen aan de **linkerkant harder** dan rechts: de auto maakt een **bocht naar rechts**. ↪️

Probeer het maar met een vriend: loop hand in hand en laat de ene grotere stappen zetten. Jullie lopen vanzelf een bocht! 🚶

## Klaar! @showdialog

Nu weet je hoe een robot **beweegt**! 🤖

Aan je echte micro:bit zit nog **geen servo**, dus deze les doe je alleen op het scherm. Motoren zitten straks in de **robotset**.

🔑 **Geheime code: SERVOARM**. Typ hem op de lessenpagina bij deze les. Dan krijgt de les een vinkje en verdien je badges!

**Uitdagingen:**

1. Laat de arm **langzamer** zwaaien. Tip: maak de pauzes langer, bijvoorbeeld **1000**.
2. Laat de arm **5 keer** zwaaien in plaats van 3.
3. Laat de arm met knop A in **kleine stapjes** draaien: 0, 45, 90, 135, 180, met een pauze tussen elk stapje.
