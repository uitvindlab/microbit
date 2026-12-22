# Les 41: Echte servo: voelen en doen

## Welkom! @showdialog

In les 21 draaide de servo alleen **op het scherm**. Nu sluit je een **echte servo** aan! 🦾

Je laat zijn armpje draaien met de knoppen. En met **A+B** draait hij heel **langzaam** van de ene kant naar de andere.

**Wat heb je nodig?** Je micro:bit en de USB-kabel, een **servo SG90** (een klein blauw motortje met een wit armpje), **3 krokodillenklemmen** en **3 jumperdraadjes** (draadjes met een metalen pinnetje aan het eind).

![De servo aan de micro:bit: bruin aan GND, rood aan 3V, oranje aan P0](https://uitvindlab.nl/microbit/img/servo-aansluiten.png)

## 💡 Voelen en doen @showdialog

Een robot heeft twee soorten onderdelen:

- Onderdelen die **voelen**: de **sensoren**. Knoppen, de lichtsensor, de kantelsensor. Net als jouw ogen en oren. 👀
- Onderdelen die **doen**: lampjes, de luidspreker en een **servo**. Net als jouw handen en voeten. 🦶

Een doe-onderdeel heet een **actuator** (zeg: ak-tu-a-tor). Vandaag krijgt je micro:bit er een echte bij!

**Wat:** Eerst sluit je de servo aan. **Nodig:** de servo, 3 krokodillenklemmen en 3 jumperdraadjes.

## Bouwen: pinnetjes in de stekker

Haal eerst de **USB-kabel** uit je micro:bit. Duw dan in elk gaatje van de servo-stekker het **pinnetje** van een jumperdraadje.

![De servo aan de micro:bit: bruin aan GND, rood aan 3V, oranje aan P0](https://uitvindlab.nl/microbit/img/servo-aansluiten.png)

**Waarom?** In de stekker zitten **gaatjes**. Een krokodillenklem kan daar niet in bijten. Op een pinnetje wel!

## Bouwen: bruin aan GND

Kijk welk pinnetje bij het **bruine** draadje hoort. Klem daar een krokodillenklem op, en het andere eind op de ring van **GND**.

**Wat is GND?** De weg **terug** voor de stroom. Stroom loopt altijd in een rondje.

## Bouwen: rood aan 3V

Klem een krokodillenklem op het pinnetje van het **rode** draadje. Het andere eind gaat op de ring van **3V**.

**Wat is 3V?** Daar komt de **stroom** uit: 3 volt. Daarmee draait het motortje.

## Bouwen: oranje aan P0

Klem de laatste krokodillenklem op het pinnetje van het **oranje** draadje. Het andere eind gaat op de ring van **P0**.

**Wat doet dit draadje?** Hierdoor stuurt de micro:bit het **bericht**: draai naar deze hoek.

## Bouwen: niets raakt elkaar

Kijk goed: de klemmen bij **3V** en **GND** zitten dicht bij elkaar. Ze mogen elkaar **niet** raken. De pinnetjes bij de stekker ook niet.

**Waarom?** Raken ze elkaar, dan neemt de stroom een **kortere weg**. Dan krijgt de servo niets.

## 💡 Stroom voor de servo @showdialog

De servo krijgt stroom van de micro:bit. En de micro:bit krijgt stroom via de **USB-kabel**. 🔌

- Een servo is gemaakt voor iets meer stroom. Op **3 volt** is hij wat **zwakker**. Zonder iets zwaars aan zijn arm gaat dat prima.
- Begint je micro:bit steeds **opnieuw**? Dan pakt de servo te veel stroom. Laat de arm los, of laat hem minder bewegen.
- Zet **nooit meer dan één servo** op de 3V-pin.

**Wat:** Nu zet je de servo in het **midden**. **Waarom:** Dan kun je zijn armpje straks recht omhoog vastzetten.

## Het servo-blokje

Klik op **Geavanceerd** en dan op ``||pins:Pinnen||``. Sleep ``||pins:schrijf servo op pin P0 naar waarde||`` in ``||basic:bij opstarten||``.

```blocks
pins.servoWritePin(AnalogPin.P0, 180)
```

**Wat doet dit blokje?** Het vertelt de servo op pin **P0** naar welke **hoek** hij moet draaien. Dat ken je nog van les 21!

## Recht omhoog

Klik op **180** en typ **90**.

```blocks
pins.servoWritePin(AnalogPin.P0, 90)
```

**Waarom 90?** **0** is helemaal naar de ene kant, **180** helemaal naar de andere kant. **90** is precies in het **midden**.

## Op je echte micro:bit

Steek de **USB-kabel** in je micro:bit en klik op ``|Downloaden|``.

![De paarse knop Downloaden linksonder](https://uitvindlab.nl/microbit/img/downloaden.png)

## Hoor je hem?

Luister goed als het downloaden klaar is. Hoor je een kort **zoem**-geluidje? Dan draait de servo naar het midden. 🎉

Hoor je niets? Kijk dan of elke klem goed vastzit, en of de kleuren kloppen.

## Bouwen: het armpje

Pak het **witte armpje** uit het zakje bij de servo. Druk het op het **asje** van de servo, zo dat het **recht omhoog** wijst.

**Let op:** draai het armpje nooit hard met je hand. Dan kunnen de tandwieltjes binnenin **kapotgaan**. Laat het draaien door de micro:bit!

## 🧩 Nu: Knoppen @showdialog

**Wat:** Met knop **A** draait het armpje naar de ene kant, met knop **B** naar de andere kant.

**Waarom:** Zo bestuur jij de servo zelf, net als in les 21. Maar nu zie je hem **echt** bewegen!

## Knop A

Klik op ``||input:Invoer||`` en sleep ``||input:wanneer knop A wordt ingedrukt||`` naar het werkveld.

```blocks
pins.servoWritePin(AnalogPin.P0, 90)
input.onButtonPressed(Button.A, function () {
})
```

## Servo bij knop A

Sleep ``||pins:schrijf servo op pin P0 naar waarde||`` **in** het knop-A-blok.

```blocks
pins.servoWritePin(AnalogPin.P0, 90)
input.onButtonPressed(Button.A, function () {
    pins.servoWritePin(AnalogPin.P0, 180)
})
```

## Naar 0

Klik in het knop-A-blok op **180** en typ **0**.

```blocks
pins.servoWritePin(AnalogPin.P0, 90)
input.onButtonPressed(Button.A, function () {
    pins.servoWritePin(AnalogPin.P0, 0)
})
```

**Wat doet dit?** Bij knop A draait het armpje helemaal naar de **ene** kant.

## Knop B

Sleep nog een ``||input:wanneer knop A wordt ingedrukt||`` naar het werkveld. Klik op het pijltje bij **A** en kies **B**.

```blocks
pins.servoWritePin(AnalogPin.P0, 90)
input.onButtonPressed(Button.A, function () {
    pins.servoWritePin(AnalogPin.P0, 0)
})
input.onButtonPressed(Button.B, function () {
})
```

## Servo bij knop B

Sleep ``||pins:schrijf servo op pin P0 naar waarde||`` in het knop-B-blok. Laat hem op **180** staan.

```blocks
pins.servoWritePin(AnalogPin.P0, 90)
input.onButtonPressed(Button.A, function () {
    pins.servoWritePin(AnalogPin.P0, 0)
})
input.onButtonPressed(Button.B, function () {
    pins.servoWritePin(AnalogPin.P0, 180)
})
```

**Wat doet dit?** Bij knop B draait het armpje helemaal naar de **andere** kant.

## Probeer het

Druk op de micro:bit op het scherm op **A** en dan op **B**. Draait het armpje van de servo op het scherm heen en weer?

## Test je echte servo

Klik op ``|Downloaden|``. Druk op je echte micro:bit op **A** en op **B**.

Draait je echte servo mee? Dan heb je je eerste echte **actuator** bestuurd! 🦾

## 💡 Een tellende lus @showdialog

Bij A en B **springt** de arm in één keer naar de kant. Kan het ook **langzaam**?

Ja: met een **tellende lus**. Die telt mee, net als jij als je de trap op loopt: tree **0**, tree **1**, tree **2**... 🪜

Het getal waar de lus is, heet **index**. Geef je de servo steeds de index als hoek, dan schuift hij **graad voor graad** opzij.

**Wat:** Nu maak je knop **A+B** met zo'n lus. **Waarom:** Dan draait de arm heel rustig van de ene kant naar de andere.

## Knop A+B

Sleep nog een ``||input:wanneer knop A wordt ingedrukt||`` naar het werkveld. Klik op het pijltje en kies **A + B**.

```blocks
pins.servoWritePin(AnalogPin.P0, 90)
input.onButtonPressed(Button.A, function () {
    pins.servoWritePin(AnalogPin.P0, 0)
})
input.onButtonPressed(Button.B, function () {
    pins.servoWritePin(AnalogPin.P0, 180)
})
input.onButtonPressed(Button.AB, function () {
})
```

## De tellende lus

Klik op ``||loops:Lussen||`` en sleep ``||loops:voor index van 0 tot 4||`` **in** het A+B-blok.

```blocks
pins.servoWritePin(AnalogPin.P0, 90)
input.onButtonPressed(Button.A, function () {
    pins.servoWritePin(AnalogPin.P0, 0)
})
input.onButtonPressed(Button.B, function () {
    pins.servoWritePin(AnalogPin.P0, 180)
})
input.onButtonPressed(Button.AB, function () {
    for (let index = 0; index <= 4; index++) {
    }
})
```

**Wat doet dit blokje?** Het telt van **0** tot **4**. Bij elk getal doet het de blokjes die erin zitten.

## Tot 180

Klik in de lus op de **4** en typ **180**.

```blocks
pins.servoWritePin(AnalogPin.P0, 90)
input.onButtonPressed(Button.A, function () {
    pins.servoWritePin(AnalogPin.P0, 0)
})
input.onButtonPressed(Button.B, function () {
    pins.servoWritePin(AnalogPin.P0, 180)
})
input.onButtonPressed(Button.AB, function () {
    for (let index = 0; index <= 180; index++) {
    }
})
```

**Waarom 180?** De lus telt nu van **0** tot **180**: alle hoeken van de servo!

## Servo in de lus

Sleep ``||pins:schrijf servo op pin P0 naar waarde||`` **in** de lus.

```blocks
pins.servoWritePin(AnalogPin.P0, 90)
input.onButtonPressed(Button.A, function () {
    pins.servoWritePin(AnalogPin.P0, 0)
})
input.onButtonPressed(Button.B, function () {
    pins.servoWritePin(AnalogPin.P0, 180)
})
input.onButtonPressed(Button.AB, function () {
    for (let index = 0; index <= 180; index++) {
        pins.servoWritePin(AnalogPin.P0, 180)
    }
})
```

## De index als hoek

Sleep het rondje ``||variables:index||`` uit de lus op de **180** van het servo-blokje in de lus.

```blocks
pins.servoWritePin(AnalogPin.P0, 90)
input.onButtonPressed(Button.A, function () {
    pins.servoWritePin(AnalogPin.P0, 0)
})
input.onButtonPressed(Button.B, function () {
    pins.servoWritePin(AnalogPin.P0, 180)
})
input.onButtonPressed(Button.AB, function () {
    for (let index = 0; index <= 180; index++) {
        pins.servoWritePin(AnalogPin.P0, index)
    }
})
```

**Wat doet dit?** Eerst krijgt de servo hoek **0**, dan **1**, dan **2**... tot **180**.

## Een piepklein pauzetje

Klik op ``||basic:Basis||`` en sleep ``||basic:pauzeer (ms)||`` **onder** het servo-blokje in de lus. Typ **20**.

```blocks
pins.servoWritePin(AnalogPin.P0, 90)
input.onButtonPressed(Button.A, function () {
    pins.servoWritePin(AnalogPin.P0, 0)
})
input.onButtonPressed(Button.B, function () {
    pins.servoWritePin(AnalogPin.P0, 180)
})
input.onButtonPressed(Button.AB, function () {
    for (let index = 0; index <= 180; index++) {
        pins.servoWritePin(AnalogPin.P0, index)
        basic.pause(20)
    }
})
```

**Waarom?** Zonder pauze telt de micro:bit zo snel dat de arm toch weer **springt**. Met 20 ms per graad duurt de hele draai ongeveer **4 seconden**.

## Probeer het

Klik op de micro:bit op het scherm op **A** (de arm gaat naar 0). Klik daarna op **A+B**.

Schuift het armpje nu **langzaam** naar de andere kant? 🐌

## Terug naar het midden

Sleep nog een ``||pins:schrijf servo op pin P0 naar waarde||`` **onder** de lus (dus niet erin). Typ **90**.

```blocks
pins.servoWritePin(AnalogPin.P0, 90)
input.onButtonPressed(Button.A, function () {
    pins.servoWritePin(AnalogPin.P0, 0)
})
input.onButtonPressed(Button.B, function () {
    pins.servoWritePin(AnalogPin.P0, 180)
})
input.onButtonPressed(Button.AB, function () {
    for (let index = 0; index <= 180; index++) {
        pins.servoWritePin(AnalogPin.P0, index)
        basic.pause(20)
    }
    pins.servoWritePin(AnalogPin.P0, 90)
})
```

**Wat doet dit blokje?** Als de lus klaar is, springt het armpje weer **recht omhoog**.

## Test de langzame draai

Klik op ``|Downloaden|``. Druk op je echte micro:bit op **A+B** tegelijk.

Draait je servo rustig de hele halve cirkel rond? Voel maar even met een vinger hoe zacht hij duwt. 🎉

## Klaar! @showdialog

Super! Je micro:bit kan nu niet alleen **voelen**, maar ook echt iets **doen**. 🦾

🔑 **Geheime code: KROKODIL**. Typ hem op de lessenpagina bij deze les. Dan krijgt de les een vinkje en verdien je badges!

**Uitdagingen:**

1. Laat de langzame draai nog **langzamer** gaan. Tip: maak de pauze **40**.
2. Plak een **vlaggetje** van papier op het armpje en laat het met A+B zwaaien.
3. Lastig: laat de lus ook weer **terug** tellen. Tip: zet een tweede lus eronder, en geef de servo **180 min index**.
