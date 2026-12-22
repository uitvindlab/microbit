# Les 42: Robotarm met kantelen

## Welkom! @showdialog

Je houdt de micro:bit in je hand en **kantelt** hem. De arm van de servo draait **mee**! 🦾

Zo bestuur je een robotarm als een echte **kraanmachinist**. Je micro:bit wordt een afstandsbediening.

**Wat heb je nodig?** Je micro:bit met de **servo**, aangesloten zoals in les 41. Voor de lange arm: een strook **karton** en **plakband**.

![De servo aan de micro:bit: bruin aan GND, rood aan 3V, oranje aan P0](https://uitvindlab.nl/microbit/img/servo-aansluiten.png)

## 💡 Hoe voelt de micro:bit kantelen? @showdialog

In de micro:bit zit een **versnellingsmeter**. Die voelt welke kant **beneden** is, want de aarde trekt alles naar beneden. 🌍

Hij geeft een getal voor links en rechts, dat heet **x**:

- helemaal naar **links** gekanteld: ongeveer **-1023**
- **plat**: ongeveer **0**
- helemaal naar **rechts**: ongeveer **1023**

**Wat:** Eerst laat je dat getal op het scherm zien. **Waarom:** Dan weet je welke getallen de micro:bit geeft.

## De hele tijd een getal

Klik op ``||basic:Basis||`` en sleep ``||basic:toon nummer||`` in ``||basic:de hele tijd||``.

```blocks
basic.forever(function () {
    basic.showNumber(0)
})
```

## Kantelen meten

Klik op ``||input:Invoer||`` en sleep ``||input:versnelling (mg) x||`` op de **0**.

```blocks
basic.forever(function () {
    basic.showNumber(input.acceleration(Dimension.X))
})
```

**Wat doet dit blokje?** Het meet hoe ver de micro:bit naar links of naar rechts **kantelt**.

## Probeer het

Beweeg je muis over de micro:bit op het scherm, naar **links** en naar **rechts**. Dan kantelt hij.

Zie je een **min-getal** als hij naar links hangt? En een gewoon getal naar rechts? 🔢

## 💡 Getallen omrekenen @showdialog

De kantelsensor geeft getallen van **-1023** tot **1023**. Maar de servo wil een hoek van **0** tot **180**. Dat past niet!

Denk aan een **kort** touw en een **lang** touw naast elkaar. Begin past bij begin, **midden** bij midden, eind bij eind. 🧶

- **-1023** (links) wordt **0**
- **0** (plat) wordt **90**
- **1023** (rechts) wordt **180**

Dat omrekenen doet het blokje ``||pins:vertaal||``.

**Wat:** Je maakt de servo die het kantel-getal volgt.

## Het getal weg

Sleep ``||basic:toon nummer||`` (met alles erin) naar de **prullenbak**.

```blocks
basic.forever(function () {
})
```

## Het servo-blokje

Klik op **Geavanceerd** en dan op ``||pins:Pinnen||``. Sleep ``||pins:schrijf servo op pin P0 naar waarde||`` in ``||basic:de hele tijd||``.

```blocks
basic.forever(function () {
    pins.servoWritePin(AnalogPin.P0, 180)
})
```

## Het omreken-blokje

Sleep uit ``||pins:Pinnen||`` het blok ``||pins:vertaal||`` op de **180**.

```blocks
basic.forever(function () {
    pins.servoWritePin(AnalogPin.P0, pins.map(0, 0, 1023, 0, 4))
})
```

**Wat doet dit blokje?** Het rekent een getal om: van het ene bereik **naar** het andere. Het zit bij ``||pins:Pinnen||``, net als het servo-blokje.

## Wat vertaal je?

Sleep ``||input:versnelling (mg) x||`` uit ``||input:Invoer||`` op de **eerste 0** van ``||pins:vertaal||``.

```blocks
basic.forever(function () {
    pins.servoWritePin(AnalogPin.P0, pins.map(input.acceleration(Dimension.X), 0, 1023, 0, 4))
})
```

**Wat staat er nu?** _Vertaal het kantel-getal._ Nu nog zeggen van welke getallen naar welke getallen.

## Van -1023

Klik bij **van** op de **0** en typ **-1023**.

```blocks
basic.forever(function () {
    pins.servoWritePin(AnalogPin.P0, pins.map(input.acceleration(Dimension.X), -1023, 1023, 0, 4))
})
```

**Waarom?** De kantelsensor begint bij **-1023** (helemaal links). Bij **tot** staat al **1023**: dat is helemaal rechts.

## Tot 180

Klik helemaal achteraan op de **4** en typ **180**.

```blocks
basic.forever(function () {
    pins.servoWritePin(AnalogPin.P0, pins.map(input.acceleration(Dimension.X), -1023, 1023, 0, 180))
})
```

**Wat staat er nu?** _Vertaal het kantel-getal van -1023 tot 1023 naar 0 tot 180._ Precies de twee touwen!

## Probeer het

Beweeg je muis langzaam over de micro:bit op het scherm, van links naar rechts.

Draait de arm van de servo op het scherm **mee**? Staat hij **rechtop** als de micro:bit plat ligt? 🦾

## 🧩 Nu: Met je echte servo @showdialog

**Wat:** Je zet het programma op je micro:bit en maakt de arm langer.

**Waarom:** Een lange arm zie je goed bewegen, net als een echte kraan. 🏗️

**Nodig:** een strook karton (zo lang als je hand) en plakband.

## Op je echte micro:bit

Sluit je micro:bit aan met de **USB-kabel** en klik op ``|Downloaden|``.

![De paarse knop Downloaden linksonder](https://uitvindlab.nl/microbit/img/downloaden.png)

## Kantel maar!

Leg de servo op tafel. Pak de micro:bit en kantel hem **rustig** naar links en naar rechts.

Draait je echte servo mee? Pas op dat de klemmen niet losschieten. 🎉

## Bouwen: een lange arm

Plak de strook **karton** met plakband op het witte armpje van de servo.

**Let op:** maak de arm niet te zwaar. De servo is op 3 volt niet zo sterk. Begint je micro:bit steeds opnieuw? Maak de arm dan korter.

## Bouwen: de servo vast

Plak de servo met plakband op de rand van een **doos** of een stapel boeken. Dan kan de lange arm vrij draaien zonder de tafel te raken.

## Probeer je kraan

Kantel de micro:bit. Kun je met de punt van je arm een **gum** aantikken die op tafel staat? 🏗️

## 🧩 Nu: Andersom @showdialog

**Wat:** Je draait de richting van de arm om.

**Waarom:** Met ``||pins:vertaal||`` kun je ook **achterstevoren** omrekenen. Kijk maar wat er dan gebeurt!

## 0 wordt 180

Klik in ``||pins:vertaal||`` bij **naar van** op de **0** en typ **180**.

```blocks
basic.forever(function () {
    pins.servoWritePin(AnalogPin.P0, pins.map(input.acceleration(Dimension.X), -1023, 1023, 180, 180))
})
```

**Let op:** nu staat er twee keer 180. Dat los je zo op.

## 180 wordt 0

Klik op de **laatste 180** en typ **0**.

```blocks
basic.forever(function () {
    pins.servoWritePin(AnalogPin.P0, pins.map(input.acceleration(Dimension.X), -1023, 1023, 180, 0))
})
```

**Wat staat er nu?** Helemaal links wordt **180** en helemaal rechts wordt **0**. Het korte touw ligt nu **omgekeerd** naast het lange touw. 🔄

## Probeer het

Beweeg je muis weer van links naar rechts over de micro:bit op het scherm. Draait de arm nu de **andere kant** op?

## Kies jouw kant

Klik op ``|Downloaden|`` en kantel je echte micro:bit. Welke richting voelt het fijnst? Zet de getallen terug als je de eerste manier leuker vond.

## Klaar! @showdialog

Knap! Je hebt een **robotarm** gemaakt die luistert naar je hand. En je kunt nu getallen **omrekenen** met ``||pins:vertaal||``. 🦾

🔑 **Geheime code: KRAANARM**. Typ hem op de lessenpagina bij deze les. Dan krijgt de les een vinkje en verdien je badges!

**Uitdagingen:**

1. Laat de servo alleen een **kleine** hoek draaien, van **45** tot **135**. Welke getallen verander je?
2. Laat de servo meedraaien als je de micro:bit naar **voren** en **achteren** kantelt. Tip: kies **y** in plaats van **x**.
3. Lastig: laat het scherm een **pijl** zien naar de kant waar je kantelt. Tip: gebruik ``||logic:als dan anders||`` en kijk of x kleiner is dan **0**.
