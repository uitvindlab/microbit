# Les 94: Valtest: het veiligste pakketje

## Welkom! @showdialog

Elke dag gaan er duizenden **pakketjes** door de post. Ze vallen, ze stoten, ze worden gegooid. Hoe zorg je dat er niets **kapotgaat**? 📦

Je doet je micro:bit in een doosje en laat het vallen, op een **kussen**. De micro:bit meet zelf hoe hard de **klap** is. Daarna probeer je verschillende **vullingen**: niets, keukenpapier en een sok. Welke vulling beschermt het best?

**Wat heb je nodig?** Je micro:bit, de USB-kabel, het **batterijpakje**, een klein **doosje** (zoals een theedoosje), **keukenpapier**, een **sok**, plakband, een groot **kussen** en een papiertje en een potlood.

![Een doosje valt van de tafelrand op een kussen. Een grafiek laat zien wat de micro:bit voelt: bijna 0 tijdens het vallen en een klap bij de landing. Daaronder drie doosjes met verschillende vullingen: niets, keukenpapier en een sok](https://uitvindlab.nl/microbit/img/valtest.png)

## 💡 Veilig vallen @showdialog

Je micro:bit is stevig, maar niet onbreekbaar. Daarom deze afspraken: ⚠️

- Laat het doosje **alleen** op een **kussen** vallen. Nooit op de vloer of op tafel.
- Nooit **hoger** dan de tafel. Nooit **gooien**: je laat alleen **los**.
- Plak het batterijpakje en de stekker **goed** vast. Anders schieten ze los.
- Laat niets vallen op mensen of dieren, en houd je voeten weg.

## 💡 Wat voelt de micro:bit als hij valt? @showdialog

In je micro:bit zit een **versnellingsmeter**. Ligt hij stil, dan voelt hij de zwaartekracht: ongeveer **1000**. Dat weet je nog van les 83. 🌍

Maar tijdens het **vallen** gebeurt er iets geks: dan voelt hij bijna **niets**. Bijna **0**! Net als astronauten die zweven in de ruimte. 🧑‍🚀

En bij de **landing** voelt hij ineens een grote **klap**: veel meer dan 1000.

**Wat:** Eerst zet je de micro:bit op **8 g**, net als bij de schopkracht. **Waarom:** Een klap kan veel groter zijn dan 2000. Op 8 g meet hij in elke richting tot ongeveer **8000**.

## Tot 8 g

Klik op ``||input:Invoer||`` en dan op **...meer**. Sleep ``||input:zet accelerometer bereik||`` in ``||basic:bij opstarten||`` en kies **8G**.

```blocks
input.setAccelerometerRange(AcceleratorRange.EightG)
```

## Maak de variabele piek

Klik op ``||variables:Variabelen||`` en dan op **Maak een variabele...** Noem hem **piek** en klik op **Ok**. Sleep ``||variables:stel piek in op 0||`` in ``||basic:bij opstarten||``, onder het bereik-blok.

```blocks
input.setAccelerometerRange(AcceleratorRange.EightG)
let piek = 0
```

**Waarom?** In **piek** komt straks de **grootste** klap van een val.

## 🧩 Nu: Valt hij? @showdialog

**Wat:** De micro:bit kijkt de hele tijd: is de kracht bijna **0**? Kleiner dan **400**? Dan valt hij!

**Waarom:** Zo weet de micro:bit zelf wanneer hij moet gaan meten. Jij hoeft geen knop in te drukken, want het doosje is dicht.

## Steeds kijken

Klik op ``||logic:Logisch||`` en sleep ``||logic:als dan||`` in ``||basic:de hele tijd||``. Sleep ``||logic:0 < 0||`` op het woord **waar**.

```blocks
input.setAccelerometerRange(AcceleratorRange.EightG)
let piek = 0
basic.forever(function () {
    if (0 < 0) {
    }
})
```

## Bijna 0?

Sleep ``||input:versnelling (mg) x||`` op de **eerste 0** en kies **kracht**. Typ op de **tweede 0** het getal **400**.

```blocks
input.setAccelerometerRange(AcceleratorRange.EightG)
let piek = 0
basic.forever(function () {
    if (input.acceleration(Dimension.Strength) < 400) {
    }
})
```

**Wat staat er nu?** _Als de kracht kleiner is dan 400..._ Dus: als de micro:bit **valt**.

## 💡 De grootste klap @showdialog

Een val is heel snel voorbij. Van de tafel naar het kussen duurt nog geen **halve seconde**! ⏱️

Daarom meet de micro:bit na het vallen **1 seconde** lang, heel vaak achter elkaar. En hij onthoudt de **grootste** klap, net als de grootste schop in les 83:

- Begin met piek op **0**.
- Is de klap van **nu** groter dan de piek? Dan wordt dat de nieuwe piek.

## Piek op 0

Sleep ``||variables:stel piek in op 0||`` in het **dan**-gat.

```blocks
input.setAccelerometerRange(AcceleratorRange.EightG)
let piek = 0
basic.forever(function () {
    if (input.acceleration(Dimension.Strength) < 400) {
        piek = 0
    }
})
```

## 100 keer

Klik op ``||loops:Lussen||`` en sleep ``||loops:4 keer herhalen||`` onder ``||variables:stel piek in op 0||``. Klik op de **4** en typ **100**.

```blocks
input.setAccelerometerRange(AcceleratorRange.EightG)
let piek = 0
basic.forever(function () {
    if (input.acceleration(Dimension.Strength) < 400) {
        piek = 0
        for (let index = 0; index < 100; index++) {
        }
    }
})
```

## Een kort pauzetje

Sleep ``||basic:pauzeer (ms)||`` **in** de lus. Typ **10**.

```blocks
input.setAccelerometerRange(AcceleratorRange.EightG)
let piek = 0
basic.forever(function () {
    if (input.acceleration(Dimension.Strength) < 400) {
        piek = 0
        for (let index = 0; index < 100; index++) {
            basic.pause(10)
        }
    }
})
```

**Waarom 100 keer en 10?** 100 keer 10 milliseconden is **1000** milliseconden. Dat is **1 seconde**.

## Maak de variabele klap

Maak een variabele **klap**. Sleep ``||variables:stel klap in op 0||`` in ``||basic:bij opstarten||``, onder ``||variables:stel piek in op 0||``.

```blocks
input.setAccelerometerRange(AcceleratorRange.EightG)
let piek = 0
let klap = 0
basic.forever(function () {
    if (input.acceleration(Dimension.Strength) < 400) {
        piek = 0
        for (let index = 0; index < 100; index++) {
            basic.pause(10)
        }
    }
})
```

**Waarom?** In **klap** komt steeds de klap van **nu**. Die vergelijk je straks met de piek.

## De klap van nu

Sleep nog een ``||variables:stel klap in op 0||`` in de lus, **boven** het pauzeblok. Sleep ``||input:versnelling (mg) x||`` op de **0** en kies **kracht**.

```blocks
input.setAccelerometerRange(AcceleratorRange.EightG)
let piek = 0
let klap = 0
basic.forever(function () {
    if (input.acceleration(Dimension.Strength) < 400) {
        piek = 0
        for (let index = 0; index < 100; index++) {
            klap = input.acceleration(Dimension.Strength)
            basic.pause(10)
        }
    }
})
```

## Is de klap groter?

Sleep ``||logic:als dan||`` onder ``||variables:stel klap in op||``, ook **boven** het pauzeblok. Sleep ``||logic:0 < 0||`` op het woord **waar** en kies **>**.

```blocks
input.setAccelerometerRange(AcceleratorRange.EightG)
let piek = 0
let klap = 0
basic.forever(function () {
    if (input.acceleration(Dimension.Strength) < 400) {
        piek = 0
        for (let index = 0; index < 100; index++) {
            klap = input.acceleration(Dimension.Strength)
            if (0 > 0) {
            }
            basic.pause(10)
        }
    }
})
```

## Klap en piek

Sleep het rondje ``||variables:klap||`` op de **eerste 0**. Sleep het rondje ``||variables:piek||`` op de **tweede 0**.

```blocks
input.setAccelerometerRange(AcceleratorRange.EightG)
let piek = 0
let klap = 0
basic.forever(function () {
    if (input.acceleration(Dimension.Strength) < 400) {
        piek = 0
        for (let index = 0; index < 100; index++) {
            klap = input.acceleration(Dimension.Strength)
            if (klap > piek) {
            }
            basic.pause(10)
        }
    }
})
```

**Wat staat er nu?** _Als de klap van nu groter is dan de piek..._

## Nieuwe piek

Sleep ``||variables:stel piek in op 0||`` in het **dan**-gat. Sleep het rondje ``||variables:klap||`` op de **0**.

```blocks
input.setAccelerometerRange(AcceleratorRange.EightG)
let piek = 0
let klap = 0
basic.forever(function () {
    if (input.acceleration(Dimension.Strength) < 400) {
        piek = 0
        for (let index = 0; index < 100; index++) {
            klap = input.acceleration(Dimension.Strength)
            if (klap > piek) {
                piek = klap
            }
            basic.pause(10)
        }
    }
})
```

**Waarom eerst in een doosje?** Zo onthoudt de piek precies de klap die je net vergeleek. Meet je twee keer, dan kan de tweede meting al anders zijn.

**Wat doet dit?** Na 1 seconde zit de **grootste** klap van de val in het doosje **piek**.

## Knop A: de laatste klap

Sleep ``||input:wanneer knop A wordt ingedrukt||`` naar het werkveld. Sleep ``||basic:toon nummer||`` erin, met het rondje ``||variables:piek||`` erop.

```blocks
input.onButtonPressed(Button.A, function () {
    basic.showNumber(piek)
})
input.setAccelerometerRange(AcceleratorRange.EightG)
let piek = 0
let klap = 0
basic.forever(function () {
    if (input.acceleration(Dimension.Strength) < 400) {
        piek = 0
        for (let index = 0; index < 100; index++) {
            klap = input.acceleration(Dimension.Strength)
            if (klap > piek) {
                piek = klap
            }
            basic.pause(10)
        }
    }
})
```

## Op je echte micro:bit

Op het scherm kan de micro:bit niet echt vallen. Daarom test je dit op je **echte** micro:bit.

Sluit hem aan met de **USB-kabel** en klik op ``|Downloaden|``. Haal de kabel eruit en sluit het **batterijpakje** aan. Plak het pakje met plakband tegen de **achterkant** van de micro:bit, en plak ook de stekker vast.

![De paarse knop Downloaden linksonder](https://uitvindlab.nl/microbit/img/downloaden.png)

## Test: een klein valletje

Leg het kussen op de grond. Houd de micro:bit een **hand hoog** boven het kussen en laat hem **los**. Druk op **A**. Welk getal zie je?

Laat hem nu vallen van **twee handen** hoog. Is de klap **groter**? 🙂

**Zie je 0?** Dan zag de micro:bit de val niet. Laat hem gewoon los, en houd hem niet vast tot het laatste moment.

## 💡 Een eerlijke proef @showdialog

Je wilt weten welke **vulling** het best beschermt. Dan moet de proef **eerlijk** zijn. Je verandert maar **één ding**: de vulling. De rest blijft hetzelfde:

- Altijd **hetzelfde** doosje en hetzelfde kussen.
- Altijd van **dezelfde hoogte**: de rand van de tafel.
- Altijd gewoon **loslaten**, niet gooien.

En één keer is niet genoeg. Soms valt het doosje op zijn kant, soms plat. En de micro:bit meet ongeveer **50 keer per seconde**: een heel korte klap kan er soms tussendoor glippen. Daarom laat je elk pakketje **5 keer** vallen, en neem je het **gemiddelde**. 📊

## 💡 Het gemiddelde @showdialog

Het **gemiddelde** is het getal dat er **middenin** ligt. Zo reken je het uit:

- Tel alle klappen **bij elkaar** op. Bijvoorbeeld: 3000 + 4000 + 5000 + 4000 + 4000 = **20000**.
- Deel door het **aantal** vallen: 20000 ÷ 5 = **4000**.

Dat rekenwerk laat je de micro:bit doen! Hij heeft twee doosjes nodig: **totaal** voor alle klappen samen, en **vallen** voor het aantal keer.

## Maak de variabele totaal

Maak een variabele **totaal**. Sleep ``||variables:stel totaal in op 0||`` in ``||basic:bij opstarten||``, onder de andere.

```blocks
input.onButtonPressed(Button.A, function () {
    basic.showNumber(piek)
})
input.setAccelerometerRange(AcceleratorRange.EightG)
let piek = 0
let klap = 0
let totaal = 0
basic.forever(function () {
    if (input.acceleration(Dimension.Strength) < 400) {
        piek = 0
        for (let index = 0; index < 100; index++) {
            klap = input.acceleration(Dimension.Strength)
            if (klap > piek) {
                piek = klap
            }
            basic.pause(10)
        }
    }
})
```

## Maak de variabele vallen

Maak nog een variabele: **vallen**. Sleep ``||variables:stel vallen in op 0||`` onder ``||variables:stel totaal in op 0||``.

```blocks
input.onButtonPressed(Button.A, function () {
    basic.showNumber(piek)
})
input.setAccelerometerRange(AcceleratorRange.EightG)
let piek = 0
let klap = 0
let totaal = 0
let vallen = 0
basic.forever(function () {
    if (input.acceleration(Dimension.Strength) < 400) {
        piek = 0
        for (let index = 0; index < 100; index++) {
            klap = input.acceleration(Dimension.Strength)
            if (klap > piek) {
                piek = klap
            }
            basic.pause(10)
        }
    }
})
```

## Optellen

Sleep ``||variables:verander totaal met 1||`` **onder** de lus, maar nog in het grote ``||logic:als||``-blok. Sleep het rondje ``||variables:piek||`` op de **1**.

```blocks
input.onButtonPressed(Button.A, function () {
    basic.showNumber(piek)
})
input.setAccelerometerRange(AcceleratorRange.EightG)
let piek = 0
let klap = 0
let totaal = 0
let vallen = 0
basic.forever(function () {
    if (input.acceleration(Dimension.Strength) < 400) {
        piek = 0
        for (let index = 0; index < 100; index++) {
            klap = input.acceleration(Dimension.Strength)
            if (klap > piek) {
                piek = klap
            }
            basic.pause(10)
        }
        totaal += piek
    }
})
```

**Wat doet dit?** De klap van deze val komt **bij** het totaal.

## Tellen

Sleep ``||variables:verander vallen met 1||`` eronder.

```blocks
input.onButtonPressed(Button.A, function () {
    basic.showNumber(piek)
})
input.setAccelerometerRange(AcceleratorRange.EightG)
let piek = 0
let klap = 0
let totaal = 0
let vallen = 0
basic.forever(function () {
    if (input.acceleration(Dimension.Strength) < 400) {
        piek = 0
        for (let index = 0; index < 100; index++) {
            klap = input.acceleration(Dimension.Strength)
            if (klap > piek) {
                piek = klap
            }
            basic.pause(10)
        }
        totaal += piek
        vallen += 1
    }
})
```

## Laat het zien

Sleep ``||basic:toon nummer||`` eronder, met het rondje ``||variables:vallen||`` erop.

```blocks
input.onButtonPressed(Button.A, function () {
    basic.showNumber(piek)
})
input.setAccelerometerRange(AcceleratorRange.EightG)
let piek = 0
let klap = 0
let totaal = 0
let vallen = 0
basic.forever(function () {
    if (input.acceleration(Dimension.Strength) < 400) {
        piek = 0
        for (let index = 0; index < 100; index++) {
            klap = input.acceleration(Dimension.Strength)
            if (klap > piek) {
                piek = klap
            }
            basic.pause(10)
        }
        totaal += piek
        vallen += 1
        basic.showNumber(vallen)
    }
})
```

**Waarom?** Doe je het doosje open, dan zie je meteen hoe vaak de micro:bit een val heeft gemeten. Na 5 keer vallen moet er een **5** staan.

## Knop B: het gemiddelde

Sleep nog een ``||input:wanneer knop A wordt ingedrukt||`` naar het werkveld en kies **B**. Sleep ``||basic:toon nummer||`` erin. Klik op ``||math:Rekenen||`` en sleep ``||math:afronden||`` op de **0**.

```blocks
input.onButtonPressed(Button.A, function () {
    basic.showNumber(piek)
})
input.onButtonPressed(Button.B, function () {
    basic.showNumber(Math.round(0))
})
input.setAccelerometerRange(AcceleratorRange.EightG)
let piek = 0
let klap = 0
let totaal = 0
let vallen = 0
basic.forever(function () {
    if (input.acceleration(Dimension.Strength) < 400) {
        piek = 0
        for (let index = 0; index < 100; index++) {
            klap = input.acceleration(Dimension.Strength)
            if (klap > piek) {
                piek = klap
            }
            basic.pause(10)
        }
        totaal += piek
        vallen += 1
        basic.showNumber(vallen)
    }
})
```

## Totaal gedeeld door vallen

Sleep ``||math:0 ÷ 0||`` in ``||math:afronden||``. Sleep ``||variables:totaal||`` op de **eerste 0** en ``||variables:vallen||`` op de **tweede 0**.

```blocks
input.onButtonPressed(Button.A, function () {
    basic.showNumber(piek)
})
input.onButtonPressed(Button.B, function () {
    basic.showNumber(Math.round(totaal / vallen))
})
input.setAccelerometerRange(AcceleratorRange.EightG)
let piek = 0
let klap = 0
let totaal = 0
let vallen = 0
basic.forever(function () {
    if (input.acceleration(Dimension.Strength) < 400) {
        piek = 0
        for (let index = 0; index < 100; index++) {
            klap = input.acceleration(Dimension.Strength)
            if (klap > piek) {
                piek = klap
            }
            basic.pause(10)
        }
        totaal += piek
        vallen += 1
        basic.showNumber(vallen)
    }
})
```

**Wat staat er nu?** Totaal gedeeld door het aantal vallen, afgerond. Dat is je **gemiddelde** klap!

## Knop A+B: opnieuw

Sleep nog een ``||input:wanneer knop A wordt ingedrukt||`` naar het werkveld en kies **A+B**. Sleep ``||variables:stel totaal in op 0||`` erin, en ook ``||variables:stel vallen in op 0||``. Sleep ``||basic:toon pictogram||`` eronder en kies het **vinkje**.

```blocks
input.onButtonPressed(Button.A, function () {
    basic.showNumber(piek)
})
input.onButtonPressed(Button.AB, function () {
    totaal = 0
    vallen = 0
    basic.showIcon(IconNames.Yes)
})
input.onButtonPressed(Button.B, function () {
    basic.showNumber(Math.round(totaal / vallen))
})
input.setAccelerometerRange(AcceleratorRange.EightG)
let piek = 0
let klap = 0
let totaal = 0
let vallen = 0
basic.forever(function () {
    if (input.acceleration(Dimension.Strength) < 400) {
        piek = 0
        for (let index = 0; index < 100; index++) {
            klap = input.acceleration(Dimension.Strength)
            if (klap > piek) {
                piek = klap
            }
            basic.pause(10)
        }
        totaal += piek
        vallen += 1
        basic.showNumber(vallen)
    }
})
```

**Waarom?** Bij elk nieuw pakketje begin je weer bij **0**.

## Probeer het

Klik op de micro:bit op het scherm op **B**. Zie je een **vraagteken**? Dat klopt! Er is nog niets gevallen, dus **vallen** is 0. En delen door 0 kan niet. ❓

Op het scherm kan hij niet vallen. Daarom test je de rest met je echte micro:bit.

## 🧩 Nu: Drie pakketjes @showdialog

**Wat:** Je maakt drie pakketjes en laat elk pakketje 5 keer vallen, van de tafelrand op het kussen.

**Waarom:** Zo zie je welke vulling de klap het best **opvangt**.

**Nodig:** Het doosje, keukenpapier, een sok, plakband, het kussen, een papiertje en een potlood.

![Een doosje valt van de tafelrand op een kussen. Een grafiek laat zien wat de micro:bit voelt: bijna 0 tijdens het vallen en een klap bij de landing. Daaronder drie doosjes met verschillende vullingen: niets, keukenpapier en een sok](https://uitvindlab.nl/microbit/img/valtest.png)

## Wat denk jij?

Klik op ``|Downloaden|``. Haal de kabel eruit en sluit het batterijpakje weer aan.

Maak op je papiertje een tabel met drie rijen: **niets**, **keukenpapier** en **sok**. Welke vulling beschermt volgens jou het **best**? Zet er een sterretje bij. ⭐

## Pakketje 1: niets

Druk op **A+B**. Leg de micro:bit **zonder** vulling in het doosje, met het scherm naar boven. Doe het doosje dicht.

Leg het kussen op de grond, vlak naast de tafel. Houd het doosje bij de **rand** van de tafel en laat het **los**. Doe dat **5 keer**. Til het doosje steeds **rustig** op, niet met een ruk: een snelle ruk omhoog kan ook als val tellen.

Doe het doosje open. Staat er een **5**? Druk op **B** en schrijf het gemiddelde op.

**Staat er geen 5?** Druk op **A+B** en doe het opnieuw.

## Pakketje 2: keukenpapier

Druk op **A+B**. Maak een paar **proppen** keukenpapier. Leg de micro:bit er middenin, in het doosje, met proppen onder, naast en boven hem. Doe het doosje dicht.

Laat het weer **5 keer** vallen, van dezelfde hoogte. Staat er een **5**? Druk op **B** en schrijf het gemiddelde op.

## Pakketje 3: sok

Druk op **A+B**. Stop de micro:bit in een **sok** en vouw de sok een paar keer om hem heen. Stop alles in het doosje en doe het dicht.

Laat het weer **5 keer** vallen. Staat er een **5**? Druk op **B** en schrijf het gemiddelde op. 🧦

**Zie je een heel groot getal, boven de 8000?** Dan ging de micro:bit tegen zijn **grens**: de klap is te hard om goed te meten. Kies een lagere hoogte: laat de doosjes dan allemaal van de **zitting van een stoel** vallen.

## 💡 Wat zie je? @showdialog

Welk pakketje had het **kleinste** getal? Die vulling beschermt het best! Had je het goed geraden? 🎉

Hoe komt dat? Een zachte vulling wordt bij de landing een beetje **ingedrukt**. Daardoor stopt de micro:bit niet in één keer, maar een klein beetje **langzamer**. En dan is de klap kleiner.

Dat zie je overal: een **fietshelm** heeft zacht schuim, een **auto** heeft airbags, en jij buigt je **knieën** als je ergens af springt.

## Klaar! @showdialog

Super! Je hebt een echte **valtest** gedaan, met een eerlijke proef en een gemiddelde. Fabrieken testen hun dozen en telefoons precies zo: met een sensor erin, en heel vaak laten vallen. 🌟

🔑 **Geheime code: ZACHTELANDING**. Typ hem op de lessenpagina bij deze les. Dan krijgt de les een vinkje en verdien je badges!

**Uitdagingen:**

1. Bedenk zelf een **vierde** vulling, bijvoorbeeld een washandje of proppen krantenpapier. Is die nog beter?
2. Laat de micro:bit een **blij** gezicht zien als de klap kleiner is dan **2000**, en een **boos** gezicht als hij groter is.
3. Lastig: laat knop **A** ook de **kleinste** klap van alle vallen zien. Tip: een nieuw doosje dat begint bij een heel groot getal, zoals **20000**.
