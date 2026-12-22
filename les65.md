# Les 65: Pong voor twee

## Welkom! @showdialog

Je maakt een **tafeltennisspel** voor twee spelers, met twee micro:bits! 🏓

Elke speler heeft een **batje** op de onderste rij. De bal stuitert omhoog en vliegt via de **radio** naar het scherm van de ander. Mis je de bal? Dan krijgt de ander een **punt**.

**Wat heb je nodig?** Om te bouwen en te oefenen is één micro:bit genoeg: op het scherm komt vanzelf een tweede. Om echt te spelen heb je **2 micro:bits V2** nodig, met elk een **batterijpakje**. Ze moeten **hetzelfde programma** en **dezelfde radiogroep** hebben.

**Tip:** dit is een **lange** les met veel hoofdstukken. Neem gerust een pauze: MakeCode onthoudt waar je was.

![Twee micro:bits met de bovenkanten tegen elkaar: de bal vliegt van het ene scherm naar het andere](https://uitvindlab.nl/microbit/img/pong-veld.png)

## 💡 Twee schermen, één veld @showdialog

Eén micro:bit-scherm is maar **5 lampjes** hoog. Te klein voor tafeltennis! Daarom maak je het veld van **twee** schermen.

Leg de micro:bits met de **bovenkanten** (het logo) tegen elkaar. Speler 1 zit aan de ene kant, speler 2 aan de andere kant. Samen is het veld **10 lampjes** lang.

Vliegt de bal boven van jouw scherm af? Dan stuurt jouw micro:bit via de radio: _"hier komt de bal!"_ En dan verschijnt hij bovenaan bij de ander.

**Wat:** Eerst kies je de radiogroep en teken je je batje.

**Waarom:** Zonder batje kun je niet slaan!

## Kies een radiogroep

Klik op ``||radio:Radio||`` en sleep ``||radio:Radio instellen groep 1||`` in ``||basic:bij opstarten||``. Typ **7**.

```blocks
radio.setGroup(7)
```

**Let op:** beide micro:bits krijgen straks dit programma. Dan zitten ze allebei in groep 7 en horen ze elkaar.

## Een variabele voor het batje

Klik op ``||variables:Variabelen||`` en dan op **Maak een variabele...** Noem hem **bat**. Sleep ``||variables:stel bat in op 0||`` in ``||basic:bij opstarten||`` en typ **1**.

```blocks
let bat = 1
radio.setGroup(7)
```

**Wat is dit?** In **bat** onthoudt de micro:bit in welke **kolom** je batje begint. Kolom 0 is helemaal links, kolom 4 helemaal rechts.

## Scherm wissen

Klik op ``||basic:Basis||`` en dan op **...meer**. Sleep ``||basic:Wis scherm||`` in ``||basic:de hele tijd||``.

```blocks
let bat = 1
radio.setGroup(7)
basic.forever(function () {
    basic.clearScreen()
})
```

**Waarom?** Straks bewegen het batje en de bal. Dan moeten de oude lampjes eerst uit. Daarna teken je alles opnieuw.

## Het batje tekenen

Klik op ``||led:Led||`` en sleep ``||led:teken x y||`` onder ``||basic:Wis scherm||``. Sleep ``||variables:bat||`` op de **x** en zet **y** op **4**.

```blocks
let bat = 1
radio.setGroup(7)
basic.forever(function () {
    basic.clearScreen()
    led.plot(bat, 4)
})
```

**Wat doet dit blokje?** Het zet een lampje aan in kolom **bat**, op de **onderste** rij. Tellen begint bij 0, dus rij 4 is de vijfde rij: helemaal onder.

## Een breed batje

Klik met de **rechtermuisknop** op ``||led:teken x y||`` en kies **Dupliceren**. Zet de kopie eronder. Sleep ``||math:0 + 0||`` uit ``||math:Rekenen||`` op de **x**, met **bat** links en **1** rechts.

```blocks
let bat = 1
radio.setGroup(7)
basic.forever(function () {
    basic.clearScreen()
    led.plot(bat, 4)
    led.plot(bat + 1, 4)
})
```

**Waarom?** Een batje van **2 lampjes** breed: kolom **bat** en de kolom ernaast. Dan is de bal makkelijker te raken.

## Probeer het

Kijk naar de micro:bit op het scherm. Zie je twee lampjes onderaan? Dat is je batje! 🏓

## 🧩 Nu: Het batje bewegen @showdialog

**Wat:** Knop **A** schuift het batje naar links, knop **B** naar rechts. Maar niet van het scherm af!

**Waarom:** Zo kun je onder de bal gaan staan.

## Knop A

Sleep ``||input:wanneer knop A wordt ingedrukt||`` naar het werkveld. Sleep ``||logic:als dan||`` erin. Sleep ``||logic:0 < 0||`` op **waar**, ``||variables:bat||`` op de eerste 0 en kies **>**.

```blocks
let bat = 1
radio.setGroup(7)
input.onButtonPressed(Button.A, function () {
    if (bat > 0) {
    }
})
basic.forever(function () {
    basic.clearScreen()
    led.plot(bat, 4)
    led.plot(bat + 1, 4)
})
```

**Wat staat er nu?** _Als bat groter is dan 0..._ Is het batje al helemaal links (kolom 0)? Dan mag het niet verder.

## Naar links

Sleep ``||variables:verander bat met 1||`` in het **als**-blok. Typ **-1**.

```blocks
let bat = 1
radio.setGroup(7)
input.onButtonPressed(Button.A, function () {
    if (bat > 0) {
        bat += -1
    }
})
basic.forever(function () {
    basic.clearScreen()
    led.plot(bat, 4)
    led.plot(bat + 1, 4)
})
```

## Knop B

Klik met de **rechtermuisknop** op het knop-A-blok en kies **Dupliceren**. Kies in de kopie knop **B**. Kies **<**, typ **3** in plaats van 0, en verander **-1** in **1**.

```blocks
let bat = 1
radio.setGroup(7)
input.onButtonPressed(Button.A, function () {
    if (bat > 0) {
        bat += -1
    }
})
input.onButtonPressed(Button.B, function () {
    if (bat < 3) {
        bat += 1
    }
})
basic.forever(function () {
    basic.clearScreen()
    led.plot(bat, 4)
    led.plot(bat + 1, 4)
})
```

**Waarom 3?** Het batje is 2 lampjes breed. Staat **bat** op 3, dan brandt kolom 3 én kolom 4. Verder naar rechts past niet!

## Probeer het

Klik een paar keer op **A** en op **B** van de micro:bit op het scherm. Schuift je batje heen en weer? Blijft het op het scherm? ⬅️➡️

## 💡 Waar is de bal? @showdialog

De micro:bit moet een heleboel over de bal onthouden. Daar maak je **5 variabelen** voor:

- **x** en **y**: waar de bal **is**. x = kolom, y = rij.
- **stapX**: gaat de bal naar **rechts** (1) of naar **links** (-1)?
- **stapY**: gaat de bal **omhoog** (-1) of **omlaag** (1)?
- **heeftBal**: is de bal op **mijn** scherm? Waar of onwaar.

**Wat:** Tik je op het **logo**, dan sla je op: de bal komt net boven je batje.

**Waarom:** Zo begint elk punt.

## Maak 5 variabelen

Maak vijf nieuwe variabelen: **x**, **y**, **stapX**, **stapY** en **heeftBal**.

```blocks
let heeftBal = false
let stapY = 0
let stapX = 0
let y = 0
let x = 0
let bat = 1
radio.setGroup(7)
input.onButtonPressed(Button.A, function () {
    if (bat > 0) {
        bat += -1
    }
})
input.onButtonPressed(Button.B, function () {
    if (bat < 3) {
        bat += 1
    }
})
basic.forever(function () {
    basic.clearScreen()
    led.plot(bat, 4)
    led.plot(bat + 1, 4)
})
```

**Tip:** let op de hoofdletters. **stapX** met een grote X, net als in de hint.

## Opslaan met het logo

Klik op ``||input:Invoer||`` en sleep ``||input:bij logo ingedrukt||`` naar het werkveld.

```blocks
let heeftBal = false
let stapY = 0
let stapX = 0
let y = 0
let x = 0
let bat = 1
radio.setGroup(7)
input.onButtonPressed(Button.A, function () {
    if (bat > 0) {
        bat += -1
    }
})
input.onButtonPressed(Button.B, function () {
    if (bat < 3) {
        bat += 1
    }
})
input.onLogoEvent(TouchButtonEvent.Pressed, function () {
})
basic.forever(function () {
    basic.clearScreen()
    led.plot(bat, 4)
    led.plot(bat + 1, 4)
})
```

**Wat is dit?** Het **logo** op de voorkant van de micro:bit V2 is een **aanraakknop**. Tik erop met je vinger.

## De bal boven het batje

Sleep ``||variables:stel x in op 0||`` in het logo-blok. Sleep ``||variables:bat||`` op de **0**.

```blocks
let heeftBal = false
let stapY = 0
let stapX = 0
let y = 0
let x = 0
let bat = 1
radio.setGroup(7)
input.onButtonPressed(Button.A, function () {
    if (bat > 0) {
        bat += -1
    }
})
input.onButtonPressed(Button.B, function () {
    if (bat < 3) {
        bat += 1
    }
})
input.onLogoEvent(TouchButtonEvent.Pressed, function () {
    x = bat
})
basic.forever(function () {
    basic.clearScreen()
    led.plot(bat, 4)
    led.plot(bat + 1, 4)
})
```

## Net boven de onderste rij

Sleep ``||variables:stel y in op 0||`` eronder en typ **3**.

```blocks
let heeftBal = false
let stapY = 0
let stapX = 0
let y = 0
let x = 0
let bat = 1
radio.setGroup(7)
input.onButtonPressed(Button.A, function () {
    if (bat > 0) {
        bat += -1
    }
})
input.onButtonPressed(Button.B, function () {
    if (bat < 3) {
        bat += 1
    }
})
input.onLogoEvent(TouchButtonEvent.Pressed, function () {
    x = bat
    y = 3
})
basic.forever(function () {
    basic.clearScreen()
    led.plot(bat, 4)
    led.plot(bat + 1, 4)
})
```

**Waarom 3?** Het batje zit op rij 4. De bal begint één rij hoger: rij 3.

## Schuin omhoog

Sleep ``||variables:stel stapX in op 0||`` eronder en typ **1**. Sleep ``||variables:stel stapY in op 0||`` eronder en typ **-1**.

```blocks
let heeftBal = false
let stapY = 0
let stapX = 0
let y = 0
let x = 0
let bat = 1
radio.setGroup(7)
input.onButtonPressed(Button.A, function () {
    if (bat > 0) {
        bat += -1
    }
})
input.onButtonPressed(Button.B, function () {
    if (bat < 3) {
        bat += 1
    }
})
input.onLogoEvent(TouchButtonEvent.Pressed, function () {
    x = bat
    y = 3
    stapX = 1
    stapY = -1
})
basic.forever(function () {
    basic.clearScreen()
    led.plot(bat, 4)
    led.plot(bat + 1, 4)
})
```

**Wat betekent dit?** Elke stap gaat de bal **1 naar rechts** en **1 omhoog**. Omhoog is **-1**, want rij 0 is bovenaan.

## Ik heb de bal

Sleep ``||variables:stel heeftBal in op 0||`` eronder. Sleep ``||logic:waar||`` op de **0**.

```blocks
let heeftBal = false
let stapY = 0
let stapX = 0
let y = 0
let x = 0
let bat = 1
radio.setGroup(7)
input.onButtonPressed(Button.A, function () {
    if (bat > 0) {
        bat += -1
    }
})
input.onButtonPressed(Button.B, function () {
    if (bat < 3) {
        bat += 1
    }
})
input.onLogoEvent(TouchButtonEvent.Pressed, function () {
    x = bat
    y = 3
    stapX = 1
    stapY = -1
    heeftBal = true
})
basic.forever(function () {
    basic.clearScreen()
    led.plot(bat, 4)
    led.plot(bat + 1, 4)
})
```

## Alleen als ik de bal heb

Sleep ``||logic:als dan||`` in ``||basic:de hele tijd||``, onder de twee ``||led:teken||`` blokken. Sleep ``||variables:heeftBal||`` op **waar**.

```blocks
let heeftBal = false
let stapY = 0
let stapX = 0
let y = 0
let x = 0
let bat = 1
radio.setGroup(7)
input.onButtonPressed(Button.A, function () {
    if (bat > 0) {
        bat += -1
    }
})
input.onButtonPressed(Button.B, function () {
    if (bat < 3) {
        bat += 1
    }
})
input.onLogoEvent(TouchButtonEvent.Pressed, function () {
    x = bat
    y = 3
    stapX = 1
    stapY = -1
    heeftBal = true
})
basic.forever(function () {
    basic.clearScreen()
    led.plot(bat, 4)
    led.plot(bat + 1, 4)
    if (heeftBal) {
    }
})
```

## De bal tekenen

Sleep ``||led:teken x y||`` in het **als**-blok. Sleep ``||variables:x||`` op de **x** en ``||variables:y||`` op de **y**.

```blocks
let heeftBal = false
let stapY = 0
let stapX = 0
let y = 0
let x = 0
let bat = 1
radio.setGroup(7)
input.onButtonPressed(Button.A, function () {
    if (bat > 0) {
        bat += -1
    }
})
input.onButtonPressed(Button.B, function () {
    if (bat < 3) {
        bat += 1
    }
})
input.onLogoEvent(TouchButtonEvent.Pressed, function () {
    x = bat
    y = 3
    stapX = 1
    stapY = -1
    heeftBal = true
})
basic.forever(function () {
    basic.clearScreen()
    led.plot(bat, 4)
    led.plot(bat + 1, 4)
    if (heeftBal) {
        led.plot(x, y)
    }
})
```

**Waarom met als?** Is de bal bij de ander, dan teken je hem niet. Jouw scherm laat dan alleen je batje zien.

## Probeer het

Klik op het **logo** van de micro:bit op het scherm. Verschijnt de bal net boven je batje? ⚪

## 💡 Een klok voor de bal @showdialog

De bal moet steeds een stapje verder. Maar niet te snel, anders kun je hem nooit raken!

Het blok ``||loops:elk 300 ms||`` is een **klok**. Elke **300 milliseconden** (iets meer dan 3 keer per seconde) doet hij wat erin staat. Net als een metronoom: tik, tik, tik. ⏱️

**Wat:** Bij elke tik zet de bal een stap: x verandert met **stapX**, y met **stapY**.

**Waarom:** Zo vliegt de bal schuin over het scherm.

## Elke 300 ms

Klik op ``||loops:Lussen||`` en sleep ``||loops:elk 500 ms||`` naar het werkveld. Klik op **500** en typ **300**. Sleep er een ``||logic:als dan||`` in, met ``||variables:heeftBal||`` op **waar**.

```blocks
let heeftBal = false
let stapY = 0
let stapX = 0
let y = 0
let x = 0
let bat = 1
radio.setGroup(7)
input.onButtonPressed(Button.A, function () {
    if (bat > 0) {
        bat += -1
    }
})
input.onButtonPressed(Button.B, function () {
    if (bat < 3) {
        bat += 1
    }
})
input.onLogoEvent(TouchButtonEvent.Pressed, function () {
    x = bat
    y = 3
    stapX = 1
    stapY = -1
    heeftBal = true
})
loops.everyInterval(300, function () {
    if (heeftBal) {
    }
})
basic.forever(function () {
    basic.clearScreen()
    led.plot(bat, 4)
    led.plot(bat + 1, 4)
    if (heeftBal) {
        led.plot(x, y)
    }
})
```

## Stap opzij

Sleep ``||variables:verander x met 1||`` in het **als**-blok. Sleep ``||variables:stapX||`` op de **1**.

```blocks
let heeftBal = false
let stapY = 0
let stapX = 0
let y = 0
let x = 0
let bat = 1
radio.setGroup(7)
input.onButtonPressed(Button.A, function () {
    if (bat > 0) {
        bat += -1
    }
})
input.onButtonPressed(Button.B, function () {
    if (bat < 3) {
        bat += 1
    }
})
input.onLogoEvent(TouchButtonEvent.Pressed, function () {
    x = bat
    y = 3
    stapX = 1
    stapY = -1
    heeftBal = true
})
loops.everyInterval(300, function () {
    if (heeftBal) {
        x += stapX
    }
})
basic.forever(function () {
    basic.clearScreen()
    led.plot(bat, 4)
    led.plot(bat + 1, 4)
    if (heeftBal) {
        led.plot(x, y)
    }
})
```

## Stap omhoog

Sleep ``||variables:verander y met 1||`` eronder. Sleep ``||variables:stapY||`` op de **1**.

```blocks
let heeftBal = false
let stapY = 0
let stapX = 0
let y = 0
let x = 0
let bat = 1
radio.setGroup(7)
input.onButtonPressed(Button.A, function () {
    if (bat > 0) {
        bat += -1
    }
})
input.onButtonPressed(Button.B, function () {
    if (bat < 3) {
        bat += 1
    }
})
input.onLogoEvent(TouchButtonEvent.Pressed, function () {
    x = bat
    y = 3
    stapX = 1
    stapY = -1
    heeftBal = true
})
loops.everyInterval(300, function () {
    if (heeftBal) {
        x += stapX
        y += stapY
    }
})
basic.forever(function () {
    basic.clearScreen()
    led.plot(bat, 4)
    led.plot(bat + 1, 4)
    if (heeftBal) {
        led.plot(x, y)
    }
})
```

**Wat doet dit?** stapY is **-1**, dus y wordt steeds 1 kleiner: de bal gaat **omhoog**.

## Probeer het

Klik op het **logo**. Vliegt de bal schuin omhoog en verdwijnt hij? 🚀

Verdwijnt hij soms **opzij**? Dat los je nu op.

## 🧩 Nu: Stuiteren tegen de muur @showdialog

**Wat:** Komt de bal bij de **linker** of **rechter** rand, dan stuitert hij terug.

**Waarom:** Anders vliegt hij opzij van het scherm af, en dat kan niet bij tafeltennis.

## Bij de linkermuur

Sleep ``||logic:als dan||`` bovenaan in het **als heeftBal**-blok. Sleep ``||logic:0 = 0||`` op **waar** en ``||variables:x||`` op de eerste 0. Sleep ``||variables:stel stapX in op 0||`` erin en typ **1**.

```blocks
let heeftBal = false
let stapY = 0
let stapX = 0
let y = 0
let x = 0
let bat = 1
radio.setGroup(7)
input.onButtonPressed(Button.A, function () {
    if (bat > 0) {
        bat += -1
    }
})
input.onButtonPressed(Button.B, function () {
    if (bat < 3) {
        bat += 1
    }
})
input.onLogoEvent(TouchButtonEvent.Pressed, function () {
    x = bat
    y = 3
    stapX = 1
    stapY = -1
    heeftBal = true
})
loops.everyInterval(300, function () {
    if (heeftBal) {
        if (x == 0) {
            stapX = 1
        }
        x += stapX
        y += stapY
    }
})
basic.forever(function () {
    basic.clearScreen()
    led.plot(bat, 4)
    led.plot(bat + 1, 4)
    if (heeftBal) {
        led.plot(x, y)
    }
})
```

**Wat staat er nu?** _Als de bal helemaal links is, ga dan naar rechts._ Dat moet **voor** de stap, anders vliegt hij eerst van het scherm.

## Bij de rechtermuur

Klik met de **rechtermuisknop** op het **als x = 0**-blok en kies **Dupliceren**. Zet de kopie eronder. Typ **4** in plaats van 0, en **-1** in plaats van 1.

```blocks
let heeftBal = false
let stapY = 0
let stapX = 0
let y = 0
let x = 0
let bat = 1
radio.setGroup(7)
input.onButtonPressed(Button.A, function () {
    if (bat > 0) {
        bat += -1
    }
})
input.onButtonPressed(Button.B, function () {
    if (bat < 3) {
        bat += 1
    }
})
input.onLogoEvent(TouchButtonEvent.Pressed, function () {
    x = bat
    y = 3
    stapX = 1
    stapY = -1
    heeftBal = true
})
loops.everyInterval(300, function () {
    if (heeftBal) {
        if (x == 0) {
            stapX = 1
        }
        if (x == 4) {
            stapX = -1
        }
        x += stapX
        y += stapY
    }
})
basic.forever(function () {
    basic.clearScreen()
    led.plot(bat, 4)
    led.plot(bat + 1, 4)
    if (heeftBal) {
        led.plot(x, y)
    }
})
```

## Probeer het

Klik weer op het **logo**. Stuitert de bal nu tegen de muur, voordat hij boven verdwijnt? 🎾

## 💡 Spiegelen @showdialog

Speler 2 zit **tegenover** je. Wat voor jou **links** is, is voor hem **rechts**! Net als wanneer je in een spiegel kijkt.

Vliegt de bal bij jou in kolom **1** naar boven? Dan komt hij bij de ander binnen in kolom **3**. Dat reken je uit met **4 min x**. En de richting draait om: **0 min stapX**.

![Twee micro:bits met de bovenkanten tegen elkaar: de bal vliegt van het ene scherm naar het andere](https://uitvindlab.nl/microbit/img/pong-veld.png)

**Wat:** Gaat de bal boven van je scherm af, dan stuur je **x** en **stapX** via de radio.

**Waarom:** Dan weet de ander waar de bal binnenkomt en welke kant hij op gaat.

## Boven van het scherm?

Sleep ``||logic:als dan||`` onderaan in het **als heeftBal**-blok. Sleep ``||logic:0 < 0||`` op **waar** en ``||variables:y||`` op de eerste 0.

```blocks
let heeftBal = false
let stapY = 0
let stapX = 0
let y = 0
let x = 0
let bat = 1
radio.setGroup(7)
input.onButtonPressed(Button.A, function () {
    if (bat > 0) {
        bat += -1
    }
})
input.onButtonPressed(Button.B, function () {
    if (bat < 3) {
        bat += 1
    }
})
input.onLogoEvent(TouchButtonEvent.Pressed, function () {
    x = bat
    y = 3
    stapX = 1
    stapY = -1
    heeftBal = true
})
loops.everyInterval(300, function () {
    if (heeftBal) {
        if (x == 0) {
            stapX = 1
        }
        if (x == 4) {
            stapX = -1
        }
        x += stapX
        y += stapY
        if (y < 0) {
        }
    }
})
basic.forever(function () {
    basic.clearScreen()
    led.plot(bat, 4)
    led.plot(bat + 1, 4)
    if (heeftBal) {
        led.plot(x, y)
    }
})
```

**Wat staat er nu?** _Als y kleiner is dan 0..._ Rij 0 is de bovenste rij. Is y **-1**, dan is de bal boven het scherm uit.

## Bal weg

Klik met de **rechtermuisknop** op ``||variables:stel heeftBal in op waar||`` en kies **Dupliceren**. Sleep de kopie in het nieuwe **als**-blok en kies **onwaar**.

```blocks
let heeftBal = false
let stapY = 0
let stapX = 0
let y = 0
let x = 0
let bat = 1
radio.setGroup(7)
input.onButtonPressed(Button.A, function () {
    if (bat > 0) {
        bat += -1
    }
})
input.onButtonPressed(Button.B, function () {
    if (bat < 3) {
        bat += 1
    }
})
input.onLogoEvent(TouchButtonEvent.Pressed, function () {
    x = bat
    y = 3
    stapX = 1
    stapY = -1
    heeftBal = true
})
loops.everyInterval(300, function () {
    if (heeftBal) {
        if (x == 0) {
            stapX = 1
        }
        if (x == 4) {
            stapX = -1
        }
        x += stapX
        y += stapY
        if (y < 0) {
            heeftBal = false
        }
    }
})
basic.forever(function () {
    basic.clearScreen()
    led.plot(bat, 4)
    led.plot(bat + 1, 4)
    if (heeftBal) {
        led.plot(x, y)
    }
})
```

## Stuur x

Klik op ``||radio:Radio||`` en sleep ``||radio:Radio verzend waarde||`` onder ``||variables:stel heeftBal in op onwaar||``. Typ **x** in het witte vakje met de naam. Sleep ``||variables:x||`` op de **0**.

```blocks
let heeftBal = false
let stapY = 0
let stapX = 0
let y = 0
let x = 0
let bat = 1
radio.setGroup(7)
input.onButtonPressed(Button.A, function () {
    if (bat > 0) {
        bat += -1
    }
})
input.onButtonPressed(Button.B, function () {
    if (bat < 3) {
        bat += 1
    }
})
input.onLogoEvent(TouchButtonEvent.Pressed, function () {
    x = bat
    y = 3
    stapX = 1
    stapY = -1
    heeftBal = true
})
loops.everyInterval(300, function () {
    if (heeftBal) {
        if (x == 0) {
            stapX = 1
        }
        if (x == 4) {
            stapX = -1
        }
        x += stapX
        y += stapY
        if (y < 0) {
            heeftBal = false
            radio.sendValue("x", x)
        }
    }
})
basic.forever(function () {
    basic.clearScreen()
    led.plot(bat, 4)
    led.plot(bat + 1, 4)
    if (heeftBal) {
        led.plot(x, y)
    }
})
```

**Wat doet dit blokje?** Het stuurt een **briefje** met een naam en een getal: _x = 2_ bijvoorbeeld. Dan weet de ander wat het getal betekent.

## Stuur stapX

Dupliceer ``||radio:Radio verzend waarde||`` en zet de kopie eronder. Typ **stapX** als naam en sleep ``||variables:stapX||`` op de waarde.

```blocks
let heeftBal = false
let stapY = 0
let stapX = 0
let y = 0
let x = 0
let bat = 1
radio.setGroup(7)
input.onButtonPressed(Button.A, function () {
    if (bat > 0) {
        bat += -1
    }
})
input.onButtonPressed(Button.B, function () {
    if (bat < 3) {
        bat += 1
    }
})
input.onLogoEvent(TouchButtonEvent.Pressed, function () {
    x = bat
    y = 3
    stapX = 1
    stapY = -1
    heeftBal = true
})
loops.everyInterval(300, function () {
    if (heeftBal) {
        if (x == 0) {
            stapX = 1
        }
        if (x == 4) {
            stapX = -1
        }
        x += stapX
        y += stapY
        if (y < 0) {
            heeftBal = false
            radio.sendValue("x", x)
            radio.sendValue("stapX", stapX)
        }
    }
})
basic.forever(function () {
    basic.clearScreen()
    led.plot(bat, 4)
    led.plot(bat + 1, 4)
    if (heeftBal) {
        led.plot(x, y)
    }
})
```

## 🧩 Nu: De bal ontvangen @showdialog

**Wat:** De andere micro:bit krijgt twee briefjes: eerst **x**, dan **stapX**. Hij spiegelt ze en laat de bal bovenaan binnenkomen.

**Waarom:** Zo vliegt de bal van het ene scherm naar het andere.

## Radio luistert

Sleep ``||radio:wanneer de radio ontvangt naam waarde||`` uit ``||radio:Radio||`` naar het werkveld.

```blocks
let heeftBal = false
let stapY = 0
let stapX = 0
let y = 0
let x = 0
let bat = 1
radio.setGroup(7)
input.onButtonPressed(Button.A, function () {
    if (bat > 0) {
        bat += -1
    }
})
input.onButtonPressed(Button.B, function () {
    if (bat < 3) {
        bat += 1
    }
})
input.onLogoEvent(TouchButtonEvent.Pressed, function () {
    x = bat
    y = 3
    stapX = 1
    stapY = -1
    heeftBal = true
})
radio.onReceivedValue(function (name, value) {
})
loops.everyInterval(300, function () {
    if (heeftBal) {
        if (x == 0) {
            stapX = 1
        }
        if (x == 4) {
            stapX = -1
        }
        x += stapX
        y += stapY
        if (y < 0) {
            heeftBal = false
            radio.sendValue("x", x)
            radio.sendValue("stapX", stapX)
        }
    }
})
basic.forever(function () {
    basic.clearScreen()
    led.plot(bat, 4)
    led.plot(bat + 1, 4)
    if (heeftBal) {
        led.plot(x, y)
    }
})
```

**Wat is dit?** Er komen nu **twee** dingen binnen: de **naam** van het briefje en de **waarde**, het getal.

## Welk briefje?

Sleep ``||logic:als dan anders||`` in het radioblok. Sleep ``||logic:0 = 0||`` op **waar** en ``||variables:naam||`` uit het radioblok op de eerste 0. Sleep een ``||text:" "||`` uit **Geavanceerd** > ``||text:Tekst||`` op de tweede 0.

```blocks
let heeftBal = false
let stapY = 0
let stapX = 0
let y = 0
let x = 0
let bat = 1
radio.setGroup(7)
input.onButtonPressed(Button.A, function () {
    if (bat > 0) {
        bat += -1
    }
})
input.onButtonPressed(Button.B, function () {
    if (bat < 3) {
        bat += 1
    }
})
input.onLogoEvent(TouchButtonEvent.Pressed, function () {
    x = bat
    y = 3
    stapX = 1
    stapY = -1
    heeftBal = true
})
radio.onReceivedValue(function (name, value) {
    if (name == "") {
    } else {
    }
})
loops.everyInterval(300, function () {
    if (heeftBal) {
        if (x == 0) {
            stapX = 1
        }
        if (x == 4) {
            stapX = -1
        }
        x += stapX
        y += stapY
        if (y < 0) {
            heeftBal = false
            radio.sendValue("x", x)
            radio.sendValue("stapX", stapX)
        }
    }
})
basic.forever(function () {
    basic.clearScreen()
    led.plot(bat, 4)
    led.plot(bat + 1, 4)
    if (heeftBal) {
        led.plot(x, y)
    }
})
```

## Is het x?

Typ **x** in het tekstvakje.

```blocks
let heeftBal = false
let stapY = 0
let stapX = 0
let y = 0
let x = 0
let bat = 1
radio.setGroup(7)
input.onButtonPressed(Button.A, function () {
    if (bat > 0) {
        bat += -1
    }
})
input.onButtonPressed(Button.B, function () {
    if (bat < 3) {
        bat += 1
    }
})
input.onLogoEvent(TouchButtonEvent.Pressed, function () {
    x = bat
    y = 3
    stapX = 1
    stapY = -1
    heeftBal = true
})
radio.onReceivedValue(function (name, value) {
    if (name == "x") {
    } else {
    }
})
loops.everyInterval(300, function () {
    if (heeftBal) {
        if (x == 0) {
            stapX = 1
        }
        if (x == 4) {
            stapX = -1
        }
        x += stapX
        y += stapY
        if (y < 0) {
            heeftBal = false
            radio.sendValue("x", x)
            radio.sendValue("stapX", stapX)
        }
    }
})
basic.forever(function () {
    basic.clearScreen()
    led.plot(bat, 4)
    led.plot(bat + 1, 4)
    if (heeftBal) {
        led.plot(x, y)
    }
})
```

**Wat staat er nu?** _Als het briefje x heet..._ Anders is het het **stapX**-briefje.

## Gespiegeld: x

Sleep ``||variables:stel x in op 0||`` in het **dan**-gat. Sleep ``||math:0 - 0||`` op de **0**. Typ links **4** en sleep ``||variables:waarde||`` uit het radioblok naar rechts.

```blocks
let heeftBal = false
let stapY = 0
let stapX = 0
let y = 0
let x = 0
let bat = 1
radio.setGroup(7)
input.onButtonPressed(Button.A, function () {
    if (bat > 0) {
        bat += -1
    }
})
input.onButtonPressed(Button.B, function () {
    if (bat < 3) {
        bat += 1
    }
})
input.onLogoEvent(TouchButtonEvent.Pressed, function () {
    x = bat
    y = 3
    stapX = 1
    stapY = -1
    heeftBal = true
})
radio.onReceivedValue(function (name, value) {
    if (name == "x") {
        x = 4 - value
    } else {
    }
})
loops.everyInterval(300, function () {
    if (heeftBal) {
        if (x == 0) {
            stapX = 1
        }
        if (x == 4) {
            stapX = -1
        }
        x += stapX
        y += stapY
        if (y < 0) {
            heeftBal = false
            radio.sendValue("x", x)
            radio.sendValue("stapX", stapX)
        }
    }
})
basic.forever(function () {
    basic.clearScreen()
    led.plot(bat, 4)
    led.plot(bat + 1, 4)
    if (heeftBal) {
        led.plot(x, y)
    }
})
```

**Wat doet dit?** 4 min x is de **spiegel**. Kolom 0 wordt 4, kolom 1 wordt 3, en het midden (2) blijft 2.

## Gespiegeld: stapX

Sleep ``||variables:stel stapX in op 0||`` in het **anders**-gat. Sleep ``||math:0 - 0||`` erop, met **0** links en ``||variables:waarde||`` rechts.

```blocks
let heeftBal = false
let stapY = 0
let stapX = 0
let y = 0
let x = 0
let bat = 1
radio.setGroup(7)
input.onButtonPressed(Button.A, function () {
    if (bat > 0) {
        bat += -1
    }
})
input.onButtonPressed(Button.B, function () {
    if (bat < 3) {
        bat += 1
    }
})
input.onLogoEvent(TouchButtonEvent.Pressed, function () {
    x = bat
    y = 3
    stapX = 1
    stapY = -1
    heeftBal = true
})
radio.onReceivedValue(function (name, value) {
    if (name == "x") {
        x = 4 - value
    } else {
        stapX = 0 - value
    }
})
loops.everyInterval(300, function () {
    if (heeftBal) {
        if (x == 0) {
            stapX = 1
        }
        if (x == 4) {
            stapX = -1
        }
        x += stapX
        y += stapY
        if (y < 0) {
            heeftBal = false
            radio.sendValue("x", x)
            radio.sendValue("stapX", stapX)
        }
    }
})
basic.forever(function () {
    basic.clearScreen()
    led.plot(bat, 4)
    led.plot(bat + 1, 4)
    if (heeftBal) {
        led.plot(x, y)
    }
})
```

**Wat doet dit?** 0 min 1 is -1 en 0 min -1 is 1. Rechts wordt links, en links wordt rechts.

## Bovenaan binnenkomen

Sleep ``||variables:stel y in op 0||`` eronder in het **anders**-gat.

```blocks
let heeftBal = false
let stapY = 0
let stapX = 0
let y = 0
let x = 0
let bat = 1
radio.setGroup(7)
input.onButtonPressed(Button.A, function () {
    if (bat > 0) {
        bat += -1
    }
})
input.onButtonPressed(Button.B, function () {
    if (bat < 3) {
        bat += 1
    }
})
input.onLogoEvent(TouchButtonEvent.Pressed, function () {
    x = bat
    y = 3
    stapX = 1
    stapY = -1
    heeftBal = true
})
radio.onReceivedValue(function (name, value) {
    if (name == "x") {
        x = 4 - value
    } else {
        stapX = 0 - value
        y = 0
    }
})
loops.everyInterval(300, function () {
    if (heeftBal) {
        if (x == 0) {
            stapX = 1
        }
        if (x == 4) {
            stapX = -1
        }
        x += stapX
        y += stapY
        if (y < 0) {
            heeftBal = false
            radio.sendValue("x", x)
            radio.sendValue("stapX", stapX)
        }
    }
})
basic.forever(function () {
    basic.clearScreen()
    led.plot(bat, 4)
    led.plot(bat + 1, 4)
    if (heeftBal) {
        led.plot(x, y)
    }
})
```

**Waarom 0?** Rij 0 is de bovenste rij. Daar komt de bal binnen.

## Naar beneden

Sleep ``||variables:stel stapY in op 0||`` eronder en typ **1**.

```blocks
let heeftBal = false
let stapY = 0
let stapX = 0
let y = 0
let x = 0
let bat = 1
radio.setGroup(7)
input.onButtonPressed(Button.A, function () {
    if (bat > 0) {
        bat += -1
    }
})
input.onButtonPressed(Button.B, function () {
    if (bat < 3) {
        bat += 1
    }
})
input.onLogoEvent(TouchButtonEvent.Pressed, function () {
    x = bat
    y = 3
    stapX = 1
    stapY = -1
    heeftBal = true
})
radio.onReceivedValue(function (name, value) {
    if (name == "x") {
        x = 4 - value
    } else {
        stapX = 0 - value
        y = 0
        stapY = 1
    }
})
loops.everyInterval(300, function () {
    if (heeftBal) {
        if (x == 0) {
            stapX = 1
        }
        if (x == 4) {
            stapX = -1
        }
        x += stapX
        y += stapY
        if (y < 0) {
            heeftBal = false
            radio.sendValue("x", x)
            radio.sendValue("stapX", stapX)
        }
    }
})
basic.forever(function () {
    basic.clearScreen()
    led.plot(bat, 4)
    led.plot(bat + 1, 4)
    if (heeftBal) {
        led.plot(x, y)
    }
})
```

**Waarom 1?** Op jouw scherm komt de bal van boven en gaat hij **omlaag**, naar jouw batje.

## Nu heb ik de bal

Dupliceer ``||variables:stel heeftBal in op waar||`` uit het logo-blok en zet de kopie eronder.

```blocks
let heeftBal = false
let stapY = 0
let stapX = 0
let y = 0
let x = 0
let bat = 1
radio.setGroup(7)
input.onButtonPressed(Button.A, function () {
    if (bat > 0) {
        bat += -1
    }
})
input.onButtonPressed(Button.B, function () {
    if (bat < 3) {
        bat += 1
    }
})
input.onLogoEvent(TouchButtonEvent.Pressed, function () {
    x = bat
    y = 3
    stapX = 1
    stapY = -1
    heeftBal = true
})
radio.onReceivedValue(function (name, value) {
    if (name == "x") {
        x = 4 - value
    } else {
        stapX = 0 - value
        y = 0
        stapY = 1
        heeftBal = true
    }
})
loops.everyInterval(300, function () {
    if (heeftBal) {
        if (x == 0) {
            stapX = 1
        }
        if (x == 4) {
            stapX = -1
        }
        x += stapX
        y += stapY
        if (y < 0) {
            heeftBal = false
            radio.sendValue("x", x)
            radio.sendValue("stapX", stapX)
        }
    }
})
basic.forever(function () {
    basic.clearScreen()
    led.plot(bat, 4)
    led.plot(bat + 1, 4)
    if (heeftBal) {
        led.plot(x, y)
    }
})
```

## Probeer het

Er staan nu **twee** micro:bits op het scherm. Klik op het **logo** van de **eerste**.

Vliegt de bal boven weg, en komt hij bovenaan binnen bij de **tweede**? Daar valt hij er nu onderaan nog uit. Dat los je nu op! 📡

![Twee micro:bits op het scherm die met de radio praten](https://uitvindlab.nl/microbit/img/sim-twee-microbits.png)

## 🧩 Nu: Raak of mis? @showdialog

**Wat:** Komt de bal op de **onderste rij**, dan kijkt de micro:bit: staat daar je batje? Raak: de bal stuitert terug. Mis: de ander krijgt een punt.

**Waarom:** Dat is het hele spel!

## Op de onderste rij?

Sleep ``||logic:als dan||`` onderaan in het **als heeftBal**-blok. Sleep ``||logic:0 = 0||`` op **waar**, ``||variables:y||`` op de eerste 0 en typ **4**.

```blocks
let heeftBal = false
let stapY = 0
let stapX = 0
let y = 0
let x = 0
let bat = 1
radio.setGroup(7)
input.onButtonPressed(Button.A, function () {
    if (bat > 0) {
        bat += -1
    }
})
input.onButtonPressed(Button.B, function () {
    if (bat < 3) {
        bat += 1
    }
})
input.onLogoEvent(TouchButtonEvent.Pressed, function () {
    x = bat
    y = 3
    stapX = 1
    stapY = -1
    heeftBal = true
})
radio.onReceivedValue(function (name, value) {
    if (name == "x") {
        x = 4 - value
    } else {
        stapX = 0 - value
        y = 0
        stapY = 1
        heeftBal = true
    }
})
loops.everyInterval(300, function () {
    if (heeftBal) {
        if (x == 0) {
            stapX = 1
        }
        if (x == 4) {
            stapX = -1
        }
        x += stapX
        y += stapY
        if (y < 0) {
            heeftBal = false
            radio.sendValue("x", x)
            radio.sendValue("stapX", stapX)
        }
        if (y == 4) {
        }
    }
})
basic.forever(function () {
    basic.clearScreen()
    led.plot(bat, 4)
    led.plot(bat + 1, 4)
    if (heeftBal) {
        led.plot(x, y)
    }
})
```

## Raak of mis

Sleep ``||logic:als dan anders||`` in het **als y = 4**-blok. Sleep ``||logic:of||`` op **waar**.

```blocks
let heeftBal = false
let stapY = 0
let stapX = 0
let y = 0
let x = 0
let bat = 1
radio.setGroup(7)
input.onButtonPressed(Button.A, function () {
    if (bat > 0) {
        bat += -1
    }
})
input.onButtonPressed(Button.B, function () {
    if (bat < 3) {
        bat += 1
    }
})
input.onLogoEvent(TouchButtonEvent.Pressed, function () {
    x = bat
    y = 3
    stapX = 1
    stapY = -1
    heeftBal = true
})
radio.onReceivedValue(function (name, value) {
    if (name == "x") {
        x = 4 - value
    } else {
        stapX = 0 - value
        y = 0
        stapY = 1
        heeftBal = true
    }
})
loops.everyInterval(300, function () {
    if (heeftBal) {
        if (x == 0) {
            stapX = 1
        }
        if (x == 4) {
            stapX = -1
        }
        x += stapX
        y += stapY
        if (y < 0) {
            heeftBal = false
            radio.sendValue("x", x)
            radio.sendValue("stapX", stapX)
        }
        if (y == 4) {
            if (false || false) {
            } else {
            }
        }
    }
})
basic.forever(function () {
    basic.clearScreen()
    led.plot(bat, 4)
    led.plot(bat + 1, 4)
    if (heeftBal) {
        led.plot(x, y)
    }
})
```

**Wat doet dit blokje?** **Of** is waar als het linker stuk **of** het rechter stuk waar is. De bal mag op het **linker** lampje van je batje komen, **of** op het rechter.

## Linker lampje

Sleep ``||logic:0 = 0||`` in het **linker** gat. Sleep ``||variables:x||`` op de eerste 0 en ``||variables:bat||`` op de tweede.

```blocks
let heeftBal = false
let stapY = 0
let stapX = 0
let y = 0
let x = 0
let bat = 1
radio.setGroup(7)
input.onButtonPressed(Button.A, function () {
    if (bat > 0) {
        bat += -1
    }
})
input.onButtonPressed(Button.B, function () {
    if (bat < 3) {
        bat += 1
    }
})
input.onLogoEvent(TouchButtonEvent.Pressed, function () {
    x = bat
    y = 3
    stapX = 1
    stapY = -1
    heeftBal = true
})
radio.onReceivedValue(function (name, value) {
    if (name == "x") {
        x = 4 - value
    } else {
        stapX = 0 - value
        y = 0
        stapY = 1
        heeftBal = true
    }
})
loops.everyInterval(300, function () {
    if (heeftBal) {
        if (x == 0) {
            stapX = 1
        }
        if (x == 4) {
            stapX = -1
        }
        x += stapX
        y += stapY
        if (y < 0) {
            heeftBal = false
            radio.sendValue("x", x)
            radio.sendValue("stapX", stapX)
        }
        if (y == 4) {
            if (x == bat || false) {
            } else {
            }
        }
    }
})
basic.forever(function () {
    basic.clearScreen()
    led.plot(bat, 4)
    led.plot(bat + 1, 4)
    if (heeftBal) {
        led.plot(x, y)
    }
})
```

## Rechter lampje

Dupliceer ``||logic:x = bat||`` en sleep de kopie in het **rechter** gat. Sleep ``||math:0 + 0||`` op **bat** en maak er **bat + 1** van.

```blocks
let heeftBal = false
let stapY = 0
let stapX = 0
let y = 0
let x = 0
let bat = 1
radio.setGroup(7)
input.onButtonPressed(Button.A, function () {
    if (bat > 0) {
        bat += -1
    }
})
input.onButtonPressed(Button.B, function () {
    if (bat < 3) {
        bat += 1
    }
})
input.onLogoEvent(TouchButtonEvent.Pressed, function () {
    x = bat
    y = 3
    stapX = 1
    stapY = -1
    heeftBal = true
})
radio.onReceivedValue(function (name, value) {
    if (name == "x") {
        x = 4 - value
    } else {
        stapX = 0 - value
        y = 0
        stapY = 1
        heeftBal = true
    }
})
loops.everyInterval(300, function () {
    if (heeftBal) {
        if (x == 0) {
            stapX = 1
        }
        if (x == 4) {
            stapX = -1
        }
        x += stapX
        y += stapY
        if (y < 0) {
            heeftBal = false
            radio.sendValue("x", x)
            radio.sendValue("stapX", stapX)
        }
        if (y == 4) {
            if (x == bat || x == bat + 1) {
            } else {
            }
        }
    }
})
basic.forever(function () {
    basic.clearScreen()
    led.plot(bat, 4)
    led.plot(bat + 1, 4)
    if (heeftBal) {
        led.plot(x, y)
    }
})
```

**Wat staat er nu?** _Als de bal op kolom bat is, **of** op kolom bat + 1..._ Dan is hij raak!

## Raak: terug omhoog

Sleep ``||variables:stel stapY in op 0||`` in het **dan**-gat en typ **-1**.

```blocks
let heeftBal = false
let stapY = 0
let stapX = 0
let y = 0
let x = 0
let bat = 1
radio.setGroup(7)
input.onButtonPressed(Button.A, function () {
    if (bat > 0) {
        bat += -1
    }
})
input.onButtonPressed(Button.B, function () {
    if (bat < 3) {
        bat += 1
    }
})
input.onLogoEvent(TouchButtonEvent.Pressed, function () {
    x = bat
    y = 3
    stapX = 1
    stapY = -1
    heeftBal = true
})
radio.onReceivedValue(function (name, value) {
    if (name == "x") {
        x = 4 - value
    } else {
        stapX = 0 - value
        y = 0
        stapY = 1
        heeftBal = true
    }
})
loops.everyInterval(300, function () {
    if (heeftBal) {
        if (x == 0) {
            stapX = 1
        }
        if (x == 4) {
            stapX = -1
        }
        x += stapX
        y += stapY
        if (y < 0) {
            heeftBal = false
            radio.sendValue("x", x)
            radio.sendValue("stapX", stapX)
        }
        if (y == 4) {
            if (x == bat || x == bat + 1) {
                stapY = -1
            } else {
            }
        }
    }
})
basic.forever(function () {
    basic.clearScreen()
    led.plot(bat, 4)
    led.plot(bat + 1, 4)
    if (heeftBal) {
        led.plot(x, y)
    }
})
```

**Wat doet dit?** De bal gaat weer **omhoog**, terug naar de ander. Pak aan! 🏓

## Mis: bal weg

Dupliceer ``||variables:stel heeftBal in op onwaar||`` en zet de kopie in het **anders**-gat.

```blocks
let heeftBal = false
let stapY = 0
let stapX = 0
let y = 0
let x = 0
let bat = 1
radio.setGroup(7)
input.onButtonPressed(Button.A, function () {
    if (bat > 0) {
        bat += -1
    }
})
input.onButtonPressed(Button.B, function () {
    if (bat < 3) {
        bat += 1
    }
})
input.onLogoEvent(TouchButtonEvent.Pressed, function () {
    x = bat
    y = 3
    stapX = 1
    stapY = -1
    heeftBal = true
})
radio.onReceivedValue(function (name, value) {
    if (name == "x") {
        x = 4 - value
    } else {
        stapX = 0 - value
        y = 0
        stapY = 1
        heeftBal = true
    }
})
loops.everyInterval(300, function () {
    if (heeftBal) {
        if (x == 0) {
            stapX = 1
        }
        if (x == 4) {
            stapX = -1
        }
        x += stapX
        y += stapY
        if (y < 0) {
            heeftBal = false
            radio.sendValue("x", x)
            radio.sendValue("stapX", stapX)
        }
        if (y == 4) {
            if (x == bat || x == bat + 1) {
                stapY = -1
            } else {
                heeftBal = false
            }
        }
    }
})
basic.forever(function () {
    basic.clearScreen()
    led.plot(bat, 4)
    led.plot(bat + 1, 4)
    if (heeftBal) {
        led.plot(x, y)
    }
})
```

## Punt voor de ander

Sleep ``||radio:Radio verzend zin||`` eronder. Typ **punt**.

```blocks
let heeftBal = false
let stapY = 0
let stapX = 0
let y = 0
let x = 0
let bat = 1
radio.setGroup(7)
input.onButtonPressed(Button.A, function () {
    if (bat > 0) {
        bat += -1
    }
})
input.onButtonPressed(Button.B, function () {
    if (bat < 3) {
        bat += 1
    }
})
input.onLogoEvent(TouchButtonEvent.Pressed, function () {
    x = bat
    y = 3
    stapX = 1
    stapY = -1
    heeftBal = true
})
radio.onReceivedValue(function (name, value) {
    if (name == "x") {
        x = 4 - value
    } else {
        stapX = 0 - value
        y = 0
        stapY = 1
        heeftBal = true
    }
})
loops.everyInterval(300, function () {
    if (heeftBal) {
        if (x == 0) {
            stapX = 1
        }
        if (x == 4) {
            stapX = -1
        }
        x += stapX
        y += stapY
        if (y < 0) {
            heeftBal = false
            radio.sendValue("x", x)
            radio.sendValue("stapX", stapX)
        }
        if (y == 4) {
            if (x == bat || x == bat + 1) {
                stapY = -1
            } else {
                heeftBal = false
                radio.sendString("punt")
            }
        }
    }
})
basic.forever(function () {
    basic.clearScreen()
    led.plot(bat, 4)
    led.plot(bat + 1, 4)
    if (heeftBal) {
        led.plot(x, y)
    }
})
```

## Jammer!

Klik op ``||music:Muziek||`` en sleep ``||music:speel giechelen tot het klaar is||`` eronder. Kies **droevig** en **op de achtergrond**.

```blocks
let heeftBal = false
let stapY = 0
let stapX = 0
let y = 0
let x = 0
let bat = 1
radio.setGroup(7)
input.onButtonPressed(Button.A, function () {
    if (bat > 0) {
        bat += -1
    }
})
input.onButtonPressed(Button.B, function () {
    if (bat < 3) {
        bat += 1
    }
})
input.onLogoEvent(TouchButtonEvent.Pressed, function () {
    x = bat
    y = 3
    stapX = 1
    stapY = -1
    heeftBal = true
})
radio.onReceivedValue(function (name, value) {
    if (name == "x") {
        x = 4 - value
    } else {
        stapX = 0 - value
        y = 0
        stapY = 1
        heeftBal = true
    }
})
loops.everyInterval(300, function () {
    if (heeftBal) {
        if (x == 0) {
            stapX = 1
        }
        if (x == 4) {
            stapX = -1
        }
        x += stapX
        y += stapY
        if (y < 0) {
            heeftBal = false
            radio.sendValue("x", x)
            radio.sendValue("stapX", stapX)
        }
        if (y == 4) {
            if (x == bat || x == bat + 1) {
                stapY = -1
            } else {
                heeftBal = false
                radio.sendString("punt")
                music.play(music.builtinPlayableSoundEffect(soundExpression.sad), music.PlaybackMode.InBackground)
            }
        }
    }
})
basic.forever(function () {
    basic.clearScreen()
    led.plot(bat, 4)
    led.plot(bat + 1, 4)
    if (heeftBal) {
        led.plot(x, y)
    }
})
```

Geluid hoor je op een micro:bit V2 (met luidsprekertje). 🔊

## Gescoord!

Sleep ``||radio:wanneer de radio ontvangt ontvangenTekenreeks||`` naar het werkveld. Sleep ``||music:speel melodie||`` erin. Kies **opstarten** en **op de achtergrond**.

```blocks
let heeftBal = false
let stapY = 0
let stapX = 0
let y = 0
let x = 0
let bat = 1
radio.setGroup(7)
input.onButtonPressed(Button.A, function () {
    if (bat > 0) {
        bat += -1
    }
})
input.onButtonPressed(Button.B, function () {
    if (bat < 3) {
        bat += 1
    }
})
input.onLogoEvent(TouchButtonEvent.Pressed, function () {
    x = bat
    y = 3
    stapX = 1
    stapY = -1
    heeftBal = true
})
radio.onReceivedValue(function (name, value) {
    if (name == "x") {
        x = 4 - value
    } else {
        stapX = 0 - value
        y = 0
        stapY = 1
        heeftBal = true
    }
})
radio.onReceivedString(function (receivedString) {
    music.play(music.builtInPlayableMelody(Melodies.PowerUp), music.PlaybackMode.InBackground)
})
loops.everyInterval(300, function () {
    if (heeftBal) {
        if (x == 0) {
            stapX = 1
        }
        if (x == 4) {
            stapX = -1
        }
        x += stapX
        y += stapY
        if (y < 0) {
            heeftBal = false
            radio.sendValue("x", x)
            radio.sendValue("stapX", stapX)
        }
        if (y == 4) {
            if (x == bat || x == bat + 1) {
                stapY = -1
            } else {
                heeftBal = false
                radio.sendString("punt")
                music.play(music.builtinPlayableSoundEffect(soundExpression.sad), music.PlaybackMode.InBackground)
            }
        }
    }
})
basic.forever(function () {
    basic.clearScreen()
    led.plot(bat, 4)
    led.plot(bat + 1, 4)
    if (heeftBal) {
        led.plot(x, y)
    }
})
```

**Wat doet dit?** Krijg je het woord **punt** binnen? Dan heeft de ander gemist. Feest: jij scoort! 🎉

## Probeer het

Klik op het **logo** van de **eerste** micro:bit. Zet bij de **tweede** je batje onder de bal met **A** en **B**. Stuitert hij terug?

Laat de bal nu eens **expres** vallen. Hoor je een droevig geluidje bij de één en een feestdeuntje bij de ander?

## 🧩 Nu: Echt spelen! @showdialog

**Wat:** Je zet het spel op twee echte micro:bits en speelt tegen iemand.

**Waarom:** Het mooiste deel van een spel maken: het spelen!

**Nodig:** **2 micro:bits V2** met elk een **batterijpakje**, en een tegenspeler.

## Op allebei de micro:bits

Klik op ``|Downloaden|``. Zet het programma op **beide** micro:bits. Sluit bij allebei een **batterijpakje** aan.

![De paarse knop Downloaden linksonder](https://uitvindlab.nl/microbit/img/downloaden.png)

## Het veld klaarleggen

Leg de twee micro:bits op tafel met de **bovenkanten** (het logo) tegen elkaar. Ga tegenover elkaar zitten, elk aan je eigen kant.

![Twee micro:bits met de bovenkanten tegen elkaar: de bal vliegt van het ene scherm naar het andere](https://uitvindlab.nl/microbit/img/pong-veld.png)

## Spelen

Eén speler tikt op zijn **logo** om op te slaan. Vang de bal met **A** en **B**!

**Spelregels:** Wie mist, slaat de volgende keer op. Hoor je het feestdeuntje? Dan krijg jij een punt. Tel hardop. Wie het eerst **5 punten** heeft, wint! 🏆

## Klaar! @showdialog

Super! Je hebt een echt **twee-spelers-spel** gemaakt. Je micro:bits praten met elkaar, rekenen met spiegels en stuiteren een bal. Echte spellenmakers doen het net zo! 🏓

🔑 **Geheime code: BATJE**. Typ hem op de lessenpagina bij deze les. Dan krijgt de les een vinkje en verdien je badges!

**Uitdagingen:**

1. Laat een kort **tikje** horen als je de bal raakt, met ``||music:speel toon||`` in het **dan**-gat.
2. Maak het spel **sneller**: verander **300** in **200**. Kun je het nog bijhouden?
3. Lastig: houd de **score** bij. Maak een variabele **score** en tel er 1 bij op bij elk feestdeuntje. Is de score **5**? Speel dan een extra lange winnaarsmelodie.
