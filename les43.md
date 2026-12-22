# Les 43: Slagboom

## Welkom! @showdialog

Bij een parkeergarage gaat de **slagboom** vanzelf open als er een auto komt. Jij bouwt er zelf een! 🚗

Beweeg je hand over de micro:bit, of laat een speelgoedauto erlangs rijden. Wordt het **donker** op de lampjes? Dan gaat de slagboom **open**, en even later weer **dicht**.

**Wat heb je nodig?** Je micro:bit met de **servo**, aangesloten zoals in les 41. Een strook **karton** (zo lang als een potlood), een rode stift, plakband en een **doosje**. En een speelgoedauto, als je die hebt.

![De servo aan de micro:bit: bruin aan GND, rood aan 3V, oranje aan P0](https://uitvindlab.nl/microbit/img/servo-aansluiten.png)

## 💡 Voelen, denken, doen @showdialog

Een slagboom doet steeds drie dingen, de hele tijd door: 🔁

1. **Voelen**: de sensor kijkt of er iets aankomt.
2. **Denken**: is het donker? **Dan** is er een auto!
3. **Doen**: de servo zet de boom open.

En dan weer opnieuw: voelen, denken, doen. Zo werkt bijna elke robot, van een stofzuigerrobot tot een deur die vanzelf opengaat.

**Wat:** Eerst meet je hoeveel licht er is. **Waarom:** Dan weet je straks wanneer het "donker genoeg" is.

## Knop A

Klik op ``||input:Invoer||`` en sleep ``||input:wanneer knop A wordt ingedrukt||`` naar het werkveld.

```blocks
input.onButtonPressed(Button.A, function () {
})
```

## Een getal laten zien

Klik op ``||basic:Basis||`` en sleep ``||basic:toon nummer||`` in het knop-A-blok.

```blocks
input.onButtonPressed(Button.A, function () {
    basic.showNumber(0)
})
```

## Hoeveel licht?

Sleep ``||input:lichtniveau||`` uit ``||input:Invoer||`` op de **0**.

```blocks
input.onButtonPressed(Button.A, function () {
    basic.showNumber(input.lightLevel())
})
```

**Wat doet dit blokje?** Het meet hoeveel licht er op de lampjes valt: van **0** (pikkedonker) tot **255** (heel licht). De lampjes zijn ook een lichtsensor!

## Probeer het

Druk op de micro:bit op het scherm op **A**. Schuif dan het **zonnetje** linksboven omlaag en druk weer op **A**.

Wordt het getal kleiner als het donkerder is? ☀️

![Het zonnetje linksboven op de micro:bit op het scherm](https://uitvindlab.nl/microbit/img/sim-licht.png)

## Meet het echte licht

Klik op ``|Downloaden|``. Druk op je echte micro:bit op **A** en schrijf het getal op.

Houd dan je **hand** vlak boven de lampjes en druk nog eens op **A**. Schrijf ook dat getal op. ✋

## 💡 Een drempel @showdialog

Stel: zonder hand meet je **120** en met je hand **20**. Kies een getal **ertussenin**, bijvoorbeeld **50**.

Is het lichtniveau **kleiner** dan 50? Dan komt er iets aan. Zo'n grens heet een **drempel**. Dat ken je misschien nog van les 34.

**Wat:** Nu maak je de slagboom die opengaat als het donker wordt. **Waarom:** Dat is het **denken** en het **doen** van je robot.

## Eerst dicht

Klik op **Geavanceerd** en dan op ``||pins:Pinnen||``. Sleep ``||pins:schrijf servo op pin P0 naar waarde||`` in ``||basic:bij opstarten||`` en typ **0**.

```blocks
pins.servoWritePin(AnalogPin.P0, 0)
input.onButtonPressed(Button.A, function () {
    basic.showNumber(input.lightLevel())
})
```

**Wat doet dit blokje?** Als de micro:bit aangaat, gaat de slagboom **dicht**. Bij **0** ligt hij plat.

## Steeds opnieuw kijken

Klik op ``||logic:Logisch||`` en sleep ``||logic:als dan||`` in ``||basic:de hele tijd||``.

```blocks
pins.servoWritePin(AnalogPin.P0, 0)
input.onButtonPressed(Button.A, function () {
    basic.showNumber(input.lightLevel())
})
basic.forever(function () {
    if (true) {
    }
})
```

**Wat doet dit blokje?** **De hele tijd** is de lus van voelen, denken, doen. Het ``||logic:als||`` blok is het **denken**.

## Vergelijken

Sleep ``||logic:0 < 0||`` uit ``||logic:Logisch||`` op het woord **waar**.

```blocks
pins.servoWritePin(AnalogPin.P0, 0)
input.onButtonPressed(Button.A, function () {
    basic.showNumber(input.lightLevel())
})
basic.forever(function () {
    if (0 < 0) {
    }
})
```

## Voelen

Sleep ``||input:lichtniveau||`` op de **eerste 0**.

```blocks
pins.servoWritePin(AnalogPin.P0, 0)
input.onButtonPressed(Button.A, function () {
    basic.showNumber(input.lightLevel())
})
basic.forever(function () {
    if (input.lightLevel() < 0) {
    }
})
```

## Jouw drempel

Typ op de **tweede 0** jouw drempel, bijvoorbeeld **50**.

```blocks
pins.servoWritePin(AnalogPin.P0, 0)
input.onButtonPressed(Button.A, function () {
    basic.showNumber(input.lightLevel())
})
basic.forever(function () {
    if (input.lightLevel() < 50) {
    }
})
```

**Wat staat er nu?** _Als het lichtniveau kleiner is dan 50..._ Dus: als er iets boven de lampjes is.

## Open!

Sleep ``||pins:schrijf servo op pin P0 naar waarde||`` in het ``||logic:als||`` blok. Typ **90**.

```blocks
pins.servoWritePin(AnalogPin.P0, 0)
input.onButtonPressed(Button.A, function () {
    basic.showNumber(input.lightLevel())
})
basic.forever(function () {
    if (input.lightLevel() < 50) {
        pins.servoWritePin(AnalogPin.P0, 90)
    }
})
```

**Wat doet dit blokje?** Dit is het **doen**: bij **90** staat de slagboom recht omhoog. De weg is vrij!

## Probeer het

Schuif op het scherm het **zonnetje** helemaal omlaag. Gaat de arm van de servo omhoog? 🚗

Schuif het zonnetje weer omhoog. Hmm... de boom blijft open staan! Dat los je nu op.

## 🧩 Nu: Weer dicht @showdialog

**Wat:** Na een tijdje gaat de slagboom vanzelf weer dicht.

**Waarom:** Anders kan de volgende auto zomaar doorrijden. 🚙

## Even wachten

Klik op ``||basic:Basis||`` en sleep ``||basic:pauzeer (ms)||`` **onder** het servo-blokje in het ``||logic:als||`` blok. Typ **2000**.

```blocks
pins.servoWritePin(AnalogPin.P0, 0)
input.onButtonPressed(Button.A, function () {
    basic.showNumber(input.lightLevel())
})
basic.forever(function () {
    if (input.lightLevel() < 50) {
        pins.servoWritePin(AnalogPin.P0, 90)
        basic.pause(2000)
    }
})
```

**Waarom?** 2000 ms is **2 seconden**. Zo heeft de auto tijd om eronderdoor te rijden.

## Dicht

Sleep nog een ``||pins:schrijf servo op pin P0 naar waarde||`` **onder** de pauze. Typ **0**.

```blocks
pins.servoWritePin(AnalogPin.P0, 0)
input.onButtonPressed(Button.A, function () {
    basic.showNumber(input.lightLevel())
})
basic.forever(function () {
    if (input.lightLevel() < 50) {
        pins.servoWritePin(AnalogPin.P0, 90)
        basic.pause(2000)
        pins.servoWritePin(AnalogPin.P0, 0)
    }
})
```

**Wat doet dit blokje?** Na 2 seconden gaat de slagboom weer **plat**. Dan begint de lus opnieuw: voelen, denken, doen.

## Probeer het

Schuif het zonnetje omlaag en meteen weer omhoog. Gaat de arm **open**, wacht hij, en gaat hij weer **dicht**? 🎉

## 🧩 Nu: De echte slagboom @showdialog

**Wat:** Je bouwt de slagboom van karton en zet het programma op je micro:bit.

**Waarom:** Dan kunnen je speelgoedauto's erdoor!

**Nodig:** de strook karton, een rode stift, plakband en een doosje.

## Bouwen: de boom

Teken met de rode stift **strepen** op de strook karton, rood en wit om en om. Zo ziet een echte slagboom eruit!

## Op je echte micro:bit

Klik op ``|Downloaden|``. De servo draait nu naar **0**: dicht.

![De paarse knop Downloaden linksonder](https://uitvindlab.nl/microbit/img/downloaden.png)

## Bouwen: boom op de servo

Plak de strook met plakband op het witte armpje, zo dat hij **plat** ligt. Staat het armpje schuin? Trek het eraf en druk het er recht weer op.

**Let op:** draai het armpje niet met kracht met je hand.

## Bouwen: de paal

Plak de servo op de rand van het **doosje**, met het armpje naar voren. Leg de micro:bit ernaast, met de lampjes naar **boven**.

## Test de slagboom

Beweeg je **hand** over de lampjes, of laat een auto langs de micro:bit rijden.

Gaat de boom open en weer dicht? Gaat hij één keer open als je de micro:bit aanzet? Dat is normaal: dan wordt de lichtsensor wakker. 🚗

## Werkt het niet goed?

Gaat de boom **nooit** open? Kies dan een **hogere** drempel. Gaat hij steeds **vanzelf** open? Kies dan een **lagere** drempel.

Druk op **A** om het licht opnieuw te meten. Licht in een kamer verandert de hele dag!

## Klaar! @showdialog

Super! Je slagboom **voelt**, **denkt** en **doet**, net als een echte robot. 🚧

🔑 **Geheime code: TOLPOORT**. Typ hem op de lessenpagina bij deze les. Dan krijgt de les een vinkje en verdien je badges!

**Uitdagingen:**

1. Laat de slagboom **langer** open staan, bijvoorbeeld **5 seconden**.
2. Laat de micro:bit een **pijl** of **vinkje** zien zolang de boom open is, en daarna het scherm wissen.
3. Lastig: tel hoeveel auto's er zijn langsgekomen. Maak een variabele **autos**, verander hem met **1** als de boom opengaat, en laat hem zien met knop **B**.
