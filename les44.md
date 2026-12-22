# Les 44: Wijzermeter

## Welkom! @showdialog

In een auto zie je hoe hard je gaat aan een **wijzer** die draait. Jij maakt zo'n meter met je servo! 🧭

De arm van de servo wordt een **wijzer**. Achter de wijzer zet je een **schaal** van karton. Met knop **A** laat hij zien hoeveel **licht** er is, met knop **B** hoe **warm** het is.

**Wat heb je nodig?** Je micro:bit met de **servo**, aangesloten zoals in les 41. Een stuk **karton**, een smal reepje karton (of een rietje), een stift en plakband.

![De servo aan de micro:bit: bruin aan GND, rood aan 3V, oranje aan P0](https://uitvindlab.nl/microbit/img/servo-aansluiten.png)

## 💡 Een wijzer of een getal? @showdialog

Een getal moet je **lezen**. Een wijzer zie je in één tel: staat hij **links**, in het **midden** of **rechts**? 👀

Daarom hebben auto's, weegschalen en oude klokken een wijzer.

Je micro:bit meet een getal. Dat reken je om naar een **hoek** voor de servo, met ``||pins:vertaal||``. Net als in les 42!

**Wat:** Eerst laat je de wijzer het **licht** aanwijzen.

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

**Wat doet dit blokje?** Het rekent een getal om van het ene bereik **naar** het andere.

## Het licht

Klik op ``||input:Invoer||`` en sleep ``||input:lichtniveau||`` op de **eerste 0** van ``||pins:vertaal||``.

```blocks
basic.forever(function () {
    pins.servoWritePin(AnalogPin.P0, pins.map(input.lightLevel(), 0, 1023, 0, 4))
})
```

## Tot 255

Klik op **1023** en typ **255**.

```blocks
basic.forever(function () {
    pins.servoWritePin(AnalogPin.P0, pins.map(input.lightLevel(), 0, 255, 0, 4))
})
```

**Waarom 255?** Het lichtniveau gaat van **0** (pikkedonker) tot **255** (heel licht).

## Tot 180

Klik helemaal achteraan op de **4** en typ **180**.

```blocks
basic.forever(function () {
    pins.servoWritePin(AnalogPin.P0, pins.map(input.lightLevel(), 0, 255, 0, 180))
})
```

**Wat staat er nu?** Pikkedonker wordt hoek **0**, heel licht wordt hoek **180**. Half licht? Dan staat de wijzer in het **midden**.

## Probeer het

Schuif het **zonnetje** linksboven op het scherm langzaam omhoog en omlaag.

Draait de wijzer mee? ☀️

![Het zonnetje linksboven op de micro:bit op het scherm](https://uitvindlab.nl/microbit/img/sim-licht.png)

## 💡 Een variabele die kiest @showdialog

Je meter moet twee dingen kunnen: **licht** of **warmte**. Hoe onthoudt de micro:bit wat je gekozen hebt?

Met een **variabele**: een doosje met een naam erop. In het doosje **licht** zit **waar** of **onwaar**. 📦

- **waar**: de wijzer laat het licht zien
- **onwaar**: de wijzer laat de warmte zien

**Wat:** Je maakt het doosje **licht** en een keuze met ``||logic:als dan anders||``.

![Een doosje met een naam erop en een getal erin](https://uitvindlab.nl/microbit/img/variabele.png)

## Maak een variabele

Klik op ``||variables:Variabelen||`` en dan op **Maak een variabele...**. Typ **licht** en klik op **Ok**.

```blocks
let licht = 0
basic.forever(function () {
    pins.servoWritePin(AnalogPin.P0, pins.map(input.lightLevel(), 0, 255, 0, 180))
})
```

## Bij het begin

Sleep ``||variables:stel licht in op 0||`` in ``||basic:bij opstarten||``.

```blocks
let licht = 0
basic.forever(function () {
    pins.servoWritePin(AnalogPin.P0, pins.map(input.lightLevel(), 0, 255, 0, 180))
})
```

## Eerst licht

Klik op ``||logic:Logisch||`` en sleep ``||logic:waar||`` op de **0** van ``||variables:stel licht in op||``.

```blocks
let licht = true
basic.forever(function () {
    pins.servoWritePin(AnalogPin.P0, pins.map(input.lightLevel(), 0, 255, 0, 180))
})
```

**Wat doet dit?** Als de micro:bit aangaat, laat de wijzer eerst het **licht** zien.

## Een keuze

Sleep ``||logic:als dan anders||`` in ``||basic:de hele tijd||``, **boven** het servo-blokje.

```blocks
let licht = true
basic.forever(function () {
    if (true) {
    } else {
    }
    pins.servoWritePin(AnalogPin.P0, pins.map(input.lightLevel(), 0, 255, 0, 180))
})
```

## Licht in het dan-gat

Sleep het servo-blokje (met alles erin) in het **dan**-gat.

```blocks
let licht = true
basic.forever(function () {
    if (true) {
        pins.servoWritePin(AnalogPin.P0, pins.map(input.lightLevel(), 0, 255, 0, 180))
    } else {
    }
})
```

## Kijk in het doosje

Sleep het rondje ``||variables:licht||`` uit ``||variables:Variabelen||`` op het woord **waar** in het ``||logic:als||`` blok.

```blocks
let licht = true
basic.forever(function () {
    if (licht) {
        pins.servoWritePin(AnalogPin.P0, pins.map(input.lightLevel(), 0, 255, 0, 180))
    } else {
    }
})
```

**Wat staat er nu?** _Als licht waar is, dan wijs het licht aan._ Anders... dat maak je nu.

## 🧩 Nu: De warmte @showdialog

**Wat:** In het **anders**-gat laat de wijzer de **temperatuur** zien.

**Waarom:** Dan is het één meter met **twee** schalen.

## Een kopie

Klik met de **rechtermuisknop** op het servo-blokje en kies **Dupliceren**. Sleep de kopie in het **anders**-gat.

```blocks
let licht = true
basic.forever(function () {
    if (licht) {
        pins.servoWritePin(AnalogPin.P0, pins.map(input.lightLevel(), 0, 255, 0, 180))
    } else {
        pins.servoWritePin(AnalogPin.P0, pins.map(input.lightLevel(), 0, 255, 0, 180))
    }
})
```

## Hoe warm?

Sleep ``||input:temperatuur (°C)||`` uit ``||input:Invoer||`` op ``||input:lichtniveau||`` in het **anders**-gat. Gooi het oude ``||input:lichtniveau||`` in de prullenbak.

```blocks
let licht = true
basic.forever(function () {
    if (licht) {
        pins.servoWritePin(AnalogPin.P0, pins.map(input.lightLevel(), 0, 255, 0, 180))
    } else {
        pins.servoWritePin(AnalogPin.P0, pins.map(input.temperature(), 0, 255, 0, 180))
    }
})
```

## Tot 40 graden

Klik in het **anders**-gat op **255** en typ **40**.

```blocks
let licht = true
basic.forever(function () {
    if (licht) {
        pins.servoWritePin(AnalogPin.P0, pins.map(input.lightLevel(), 0, 255, 0, 180))
    } else {
        pins.servoWritePin(AnalogPin.P0, pins.map(input.temperature(), 0, 40, 0, 180))
    }
})
```

**Waarom 40?** Je meter gaat van **0** tot **40** graden. Een kamer is ongeveer **20** graden: dan staat de wijzer precies in het **midden**! 🌡️

## 🧩 Nu: Knoppen om te kiezen @showdialog

**Wat:** Knop **A** zet **waar** in het doosje, knop **B** zet er **onwaar** in.

**Waarom:** Zo kies jij wat de wijzer laat zien.

## Knop A

Sleep ``||input:wanneer knop A wordt ingedrukt||`` naar het werkveld.

```blocks
let licht = true
input.onButtonPressed(Button.A, function () {
})
basic.forever(function () {
    if (licht) {
        pins.servoWritePin(AnalogPin.P0, pins.map(input.lightLevel(), 0, 255, 0, 180))
    } else {
        pins.servoWritePin(AnalogPin.P0, pins.map(input.temperature(), 0, 40, 0, 180))
    }
})
```

## Licht kiezen

Sleep ``||variables:stel licht in op 0||`` in het knop-A-blok. Sleep ``||logic:waar||`` op de **0**.

```blocks
let licht = true
input.onButtonPressed(Button.A, function () {
    licht = true
})
basic.forever(function () {
    if (licht) {
        pins.servoWritePin(AnalogPin.P0, pins.map(input.lightLevel(), 0, 255, 0, 180))
    } else {
        pins.servoWritePin(AnalogPin.P0, pins.map(input.temperature(), 0, 40, 0, 180))
    }
})
```

## Een L

Sleep ``||basic:toon tekens||`` onder het variabele-blokje in knop A. Typ **L**.

```blocks
let licht = true
input.onButtonPressed(Button.A, function () {
    licht = true
    basic.showString("L")
})
basic.forever(function () {
    if (licht) {
        pins.servoWritePin(AnalogPin.P0, pins.map(input.lightLevel(), 0, 255, 0, 180))
    } else {
        pins.servoWritePin(AnalogPin.P0, pins.map(input.temperature(), 0, 40, 0, 180))
    }
})
```

**Waarom?** **L** van **licht**. Dan zie je wat de wijzer meet.

## Knop B

Sleep nog een ``||input:wanneer knop A wordt ingedrukt||`` naar het werkveld. Kies **B**.

```blocks
let licht = true
input.onButtonPressed(Button.A, function () {
    licht = true
    basic.showString("L")
})
input.onButtonPressed(Button.B, function () {
})
basic.forever(function () {
    if (licht) {
        pins.servoWritePin(AnalogPin.P0, pins.map(input.lightLevel(), 0, 255, 0, 180))
    } else {
        pins.servoWritePin(AnalogPin.P0, pins.map(input.temperature(), 0, 40, 0, 180))
    }
})
```

## Warmte kiezen

Sleep ``||variables:stel licht in op 0||`` in het knop-B-blok. Sleep ``||logic:onwaar||`` op de **0**.

```blocks
let licht = true
input.onButtonPressed(Button.A, function () {
    licht = true
    basic.showString("L")
})
input.onButtonPressed(Button.B, function () {
    licht = false
})
basic.forever(function () {
    if (licht) {
        pins.servoWritePin(AnalogPin.P0, pins.map(input.lightLevel(), 0, 255, 0, 180))
    } else {
        pins.servoWritePin(AnalogPin.P0, pins.map(input.temperature(), 0, 40, 0, 180))
    }
})
```

## Een T

Sleep ``||basic:toon tekens||`` onder het variabele-blokje in knop B. Typ **T**.

```blocks
let licht = true
input.onButtonPressed(Button.A, function () {
    licht = true
    basic.showString("L")
})
input.onButtonPressed(Button.B, function () {
    licht = false
    basic.showString("T")
})
basic.forever(function () {
    if (licht) {
        pins.servoWritePin(AnalogPin.P0, pins.map(input.lightLevel(), 0, 255, 0, 180))
    } else {
        pins.servoWritePin(AnalogPin.P0, pins.map(input.temperature(), 0, 40, 0, 180))
    }
})
```

**Waarom?** **T** van **temperatuur**.

## Probeer het

Druk op de micro:bit op het scherm op **B**. Schuif de **thermometer** omhoog en omlaag. Draait de wijzer mee?

Druk op **A** en schuif aan het **zonnetje**. Volgt de wijzer nu het licht? 🧭

![De thermometer naast de micro:bit op het scherm](https://uitvindlab.nl/microbit/img/sim-temperatuur.png)

## 🧩 Nu: De echte meter @showdialog

**Wat:** Je maakt een wijzer en een schaal van karton, en zet de getallen erop.

**Waarom:** Een meter zonder schaal is net een klok zonder cijfers! 🕰️

**Nodig:** karton, een smal reepje karton of een rietje, een stift en plakband.

## Op je echte micro:bit

Sluit je micro:bit aan met de **USB-kabel** en klik op ``|Downloaden|``.

![De paarse knop Downloaden linksonder](https://uitvindlab.nl/microbit/img/downloaden.png)

## Bouwen: de wijzer

Plak een smal **reepje karton** (of een rietje) op het witte armpje. Dat is je wijzer. Houd hem licht: de servo is op 3 volt niet zo sterk.

## Bouwen: de schaal

Teken op het karton een **halve cirkel**, zo groot als een bord. Plak de servo in het midden van de rechte kant, met de wijzer naar boven.

## IJken: donker en licht

Druk op **A**. Houd je hand boven de lampjes: zet een streepje waar de wijzer nu staat en schrijf **donker**. Schijn er met een lamp op: schrijf **licht**.

**Wist je dat?** Een schaal maken door te meten heet **ijken**. Dat doen echte meetmakers ook!

## IJken: de warmte

Druk op **B**. Zet een streepje waar de wijzer nu staat en schrijf het getal van de kamer erbij, ongeveer **20**. Schrijf **0** aan de kant van "donker" en **40** aan de kant van "licht".

## Test je meter

Leg je **handen** om de micro:bit om hem op te warmen. Gaat de wijzer langzaam naar de warme kant? 🌡️

De temperatuursensor zit **in** de micro:bit. Daarom duurt het even voordat hij warmer wordt.

## Klaar! @showdialog

Knap! Je hebt een echte **wijzermeter** met twee schalen gebouwd. 🧭

🔑 **Geheime code: METERKAST**. Typ hem op de lessenpagina bij deze les. Dan krijgt de les een vinkje en verdien je badges!

**Uitdagingen:**

1. Maak de temperatuurschaal **preciezer**: van **15** tot **30** graden. Zet de nieuwe getallen op je schaal.
2. Laat knop **A+B** een derde meter kiezen: hoe **hard** je met de micro:bit schudt. Tip: ``||input:versnelling (mg) kracht||``, van **0** tot **2000**.
3. Lastig: maak een **geluidsmeter** met ``||input:geluidsniveau||`` (van **0** tot **255**). Hoe hard kun jij juichen? 📣
