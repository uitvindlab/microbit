# Les 86: Voerautomaat

## Welkom! @showdialog

Je bouwt een **voerautomaat** voor een huisdier! 🐹

In een koker zit droog voer. Onderin zit een klepje op de **servo**. Gaat het klepje heel even open, dan valt er een **klein beetje** voer in het bakje. Dat heet een **portie**. Met knop A geef je een portie, en de automaat kan het ook **vanzelf**, om de paar uur. Hij telt mee: niet meer dan 4 porties, tot iemand op B drukt.

**Wat heb je nodig?** Je micro:bit met de USB-kabel en het **batterijpakje**, de **servo SG90** met **3 krokodillenklemmen** en **3 jumperdraadjes** (van les 41), een **wc-rol**, een **hoge doos** (bijvoorbeeld een cornflakesdoos), karton, een schaar, plakband, een bakje en een kopje **rijst**.

![Een wc-rol rechtop tegen een doos, onderin een kartonnen klepje op een servo, daaronder een bakje met voer. De micro:bit en het batterijpakje zitten op de achterkant](https://uitvindlab.nl/microbit/img/voerautomaat.png)

## 💡 Veilig voor je dier @showdialog

Een dier kan zelf niet zeggen dat er iets misgaat. Daarom deze afspraken:

- Alleen **droog** voer, zoals brokjes. Nooit nat voer.
- Een **volwassene** beslist hoeveel voer je dier krijgt, en kijkt mee.
- Test eerst met **rijst**. Pas als alles goed werkt, doe je er voer in.
- Je automaat is een **hulpje**, geen oppas. Laat je dier er nooit dagen alleen mee. En zorg altijd zelf voor vers **water**.
- Dieren knagen graag aan draadjes. Zet de micro:bit en de draadjes **buiten bereik**.

## 💡 Hoe werkt een voerautomaat? @showdialog

Het voer zit in een **koker**: een wc-rol die rechtop staat. Onder de koker zit een **klepje** van karton, op het armpje van de servo.

- Klepje **dicht**: het voer blijft in de koker.
- Klepje **even open**: er valt voer uit, in het bakje.
- Hoe **langer** het klepje open is, hoe **meer** voer eruit valt.

**Wat:** Eerst sluit je de servo aan, net als in les 41. **Nodig:** de servo, 3 krokodillenklemmen en 3 jumperdraadjes.

## Bouwen: de servo aansluiten

Haal de USB-kabel uit je micro:bit. Sluit de servo aan zoals in les 41: **bruin** aan **GND**, **rood** aan **3V** en **oranje** aan **P0**.

![De servo aan de micro:bit: bruin aan GND, rood aan 3V, oranje aan P0](https://uitvindlab.nl/microbit/img/servo-aansluiten.png)

**Let op:** de klemmen bij 3V en GND mogen elkaar **niet** raken.

## 🧩 Nu: Het klepje dicht @showdialog

**Wat:** Bij het opstarten draait de servo naar **0**. Dat wordt de stand **dicht**.

**Waarom:** Zo valt er geen voer uit als je de automaat aanzet.

## Klepje dicht

Klik op **Geavanceerd** en dan op ``||pins:Pinnen||``. Sleep ``||pins:schrijf servo op pin P0 naar waarde||`` in ``||basic:bij opstarten||``. Typ **0**.

```blocks
pins.servoWritePin(AnalogPin.P0, 0)
```

**Wat doet dit blokje?** De servo draait helemaal naar de kant van **0**. Daar zet je straks het klepje onder de koker.

## 💡 Een functie voor één portie @showdialog

Weet je nog van **les 45**? Een **functie** is een rijtje blokjes met een **naam**. Net als een recept: je zegt alleen de naam, en alle stappen gebeuren. 🥣

Je automaat gaat voeren als je op **A** drukt, en straks ook **vanzelf**. Allebei doen ze precies hetzelfde. Daarom maak je één functie **voeren**.

**Wat:** In de functie gaat het klepje open, even wachten, en weer dicht. **Waarom:** Dan hoef je het voeren maar één keer te bouwen.

## Maak de functie

Klik op **Geavanceerd** en dan op ``||functions:Functies||``. Klik op **Maak een functie...** Klik op **doeIets**, typ **voeren** en klik op **Klaar**.

```blocks
function voeren () {
}
pins.servoWritePin(AnalogPin.P0, 0)
```

## Klepje open

Sleep ``||pins:schrijf servo op pin P0 naar waarde||`` in de functie **voeren**. Typ **90**.

```blocks
function voeren () {
    pins.servoWritePin(AnalogPin.P0, 90)
}
pins.servoWritePin(AnalogPin.P0, 0)
```

**Waarom 90?** Dan draait het klepje een kwartslag opzij. De onderkant van de koker is nu **open**.

## Even openhouden

Sleep ``||basic:pauzeer (ms)||`` eronder. Typ **300**.

```blocks
function voeren () {
    pins.servoWritePin(AnalogPin.P0, 90)
    basic.pause(300)
}
pins.servoWritePin(AnalogPin.P0, 0)
```

**Waarom?** In die 300 milliseconden valt er voer uit de koker. Dat is ongeveer een **derde seconde**.

## Klepje weer dicht

Sleep nog een ``||pins:schrijf servo op pin P0 naar waarde||`` eronder. Typ **0**.

```blocks
function voeren () {
    pins.servoWritePin(AnalogPin.P0, 90)
    basic.pause(300)
    pins.servoWritePin(AnalogPin.P0, 0)
}
pins.servoWritePin(AnalogPin.P0, 0)
```

**Wat doet de functie nu?** Klepje open, een derde seconde wachten, klepje dicht. Dat is **één portie**.

## Knop A

Klik op ``||input:Invoer||`` en sleep ``||input:wanneer knop A wordt ingedrukt||`` naar het werkveld.

```blocks
function voeren () {
    pins.servoWritePin(AnalogPin.P0, 90)
    basic.pause(300)
    pins.servoWritePin(AnalogPin.P0, 0)
}
input.onButtonPressed(Button.A, function () {
})
pins.servoWritePin(AnalogPin.P0, 0)
```

## Aanroep voeren

Klik op ``||functions:Functies||`` en sleep ``||functions:aanroep voeren||`` in het knop-A-blok.

```blocks
function voeren () {
    pins.servoWritePin(AnalogPin.P0, 90)
    basic.pause(300)
    pins.servoWritePin(AnalogPin.P0, 0)
}
input.onButtonPressed(Button.A, function () {
    voeren()
})
pins.servoWritePin(AnalogPin.P0, 0)
```

**Wat doet dit blokje?** Het zegt: doe nu alle blokjes van **voeren**.

## Probeer het

Kijk naar de servo onder de micro:bit op het scherm. Klik op knop **A**.

Springt het armpje even opzij en weer terug? 🎉

![Een servo op het scherm onder de micro:bit](https://uitvindlab.nl/microbit/img/sim-servo.png)

## Op je echte micro:bit

Steek de USB-kabel in je micro:bit en klik op ``|Downloaden|``. Druk op **A**. Hoor je de servo twee keer kort zoemen?

![De paarse knop Downloaden linksonder](https://uitvindlab.nl/microbit/img/downloaden.png)

## 🧩 Nu: De automaat bouwen @showdialog

**Wat:** Je plakt de koker tegen de doos, met de servo en het klepje eronder.

**Waarom:** Zo kan het voer naar beneden vallen, in het bakje.

**Nodig:** De wc-rol, de hoge doos, karton, een schaar, plakband en het bakje.

![Een wc-rol rechtop tegen een doos, onderin een kartonnen klepje op een servo, daaronder een bakje met voer. De micro:bit en het batterijpakje zitten op de achterkant](https://uitvindlab.nl/microbit/img/voerautomaat.png)

## Bouwen: de koker

Zet de doos rechtop. Plak de **wc-rol** rechtop tegen de voorkant, met veel plakband. De onderkant van de rol zit ongeveer **een hand** boven de tafel.

**Waarom zo hoog?** Eronder moeten straks het klepje en het bakje passen.

## Bouwen: de servo

Plak de servo met zijn **zijkant** tegen de doos, een klein stukje **onder** de koker, **rechts naast** de koker. Het **asje** wijst naar **boven** en zit aan de kant van de koker.

Plak **niet** over het asje: dat moet kunnen draaien.

## Bouwen: het klepje

Knip een vierkantje karton, iets **groter** dan het gat van de wc-rol. Plak het stevig op het **witte armpje** van de servo.

**Waarom groter?** Dan valt er ook langs de randjes geen voer uit.

## Bouwen: klepje onder de koker

Je servo staat nu op **0**, want dat doet hij bij het opstarten. Druk het armpje met het klepje zo op het asje, dat het klepje **precies onder** de koker zit.

**Slaat het klepje straks tegen de doos als het opengaat?** Zet de servo dan aan de andere kant van de koker.

Tussen de koker en het klepje zit een heel **dun spleetje**. Ze mogen elkaar net niet raken.

**Let op:** draai het armpje nooit hard met je hand. Dan kunnen de tandwieltjes kapotgaan.

## Bouwen: micro:bit en bakje

Plak de micro:bit en het batterijpakje hoog op de **achterkant** van de doos. Leid de draadjes van de servo om de zijkant van de doos heen naar achteren. Laat knop A en B vrij. Zet het bakje onder de koker.

Zet de automaat zo neer dat je dier **alleen bij het bakje** kan. Bijvoorbeeld met de achterkant tegen de muur.

## Test met rijst

Doe een paar lepels **rijst** in de koker, tot hij ongeveer **half vol** is. Druk op **A**. 🍚

Gaat het klepje opzij? Valt er rijst in het bakje? Gaat het klepje weer dicht?

**Valt er rijst naast het bakje?** Schuif het bakje een stukje. **Blijft het klepje haken?** Doe minder rijst in de koker, of maak het spleetje iets groter.

## 💡 Hoe groot is een portie? @showdialog

Druk een paar keer op **A** en kijk hoeveel rijst er in het bakje ligt. Is dat te veel of te weinig?

Vraag een **volwassene** hoeveel voer je dier per keer mag krijgen. Dan maak je de portie precies goed.

- Te **veel**? Maak de pauze **korter**, bijvoorbeeld **200**.
- Te **weinig**? Maak de pauze **langer**, bijvoorbeeld **500**.

**Wat:** Je verandert de pauze in de functie. **Waarom:** De tijd dat het klepje open is, bepaalt hoe groot de portie is.

## Jouw portie

Klik in de functie **voeren** op **300** en typ jouw tijd. Download opnieuw en test met rijst. Doe dit tot de portie goed is.

```blocks
function voeren () {
    pins.servoWritePin(AnalogPin.P0, 90)
    basic.pause(300)
    pins.servoWritePin(AnalogPin.P0, 0)
}
input.onButtonPressed(Button.A, function () {
    voeren()
})
pins.servoWritePin(AnalogPin.P0, 0)
```

**Tip:** brokjes zijn groter dan rijst. Test daarom straks nog een keer met echt voer.

## 💡 Porties tellen @showdialog

Hoeveel porties heeft je dier vandaag al gehad? Dat moet de automaat **onthouden**.

Daarvoor maak je een **variabele**: een doosje met een naam. Elke keer dat de automaat voert, komt er **1** bij.

![Een doosje met het label diamanten en een getal erin](https://uitvindlab.nl/microbit/img/variabele.png)

**Wat:** Je maakt het doosje **porties** en telt elke portie. **Waarom:** Straks zorg je ermee dat je dier niet te veel krijgt.

## Maak een variabele

Klik op ``||variables:Variabelen||`` en dan op **Maak een variabele...** Noem hem **porties** en klik op **Ok**.

```blocks
let porties = 0
function voeren () {
    pins.servoWritePin(AnalogPin.P0, 90)
    basic.pause(300)
    pins.servoWritePin(AnalogPin.P0, 0)
}
input.onButtonPressed(Button.A, function () {
    voeren()
})
pins.servoWritePin(AnalogPin.P0, 0)
```

## Eén portie erbij

Sleep ``||variables:verander porties met 1||`` in de functie, **onder** het laatste servo-blokje.

```blocks
let porties = 0
function voeren () {
    pins.servoWritePin(AnalogPin.P0, 90)
    basic.pause(300)
    pins.servoWritePin(AnalogPin.P0, 0)
    porties += 1
}
input.onButtonPressed(Button.A, function () {
    voeren()
})
pins.servoWritePin(AnalogPin.P0, 0)
```

## Laat het zien

Sleep ``||basic:toon nummer||`` eronder. Sleep het rondje ``||variables:porties||`` op de **0**.

```blocks
let porties = 0
function voeren () {
    pins.servoWritePin(AnalogPin.P0, 90)
    basic.pause(300)
    pins.servoWritePin(AnalogPin.P0, 0)
    porties += 1
    basic.showNumber(porties)
}
input.onButtonPressed(Button.A, function () {
    voeren()
})
pins.servoWritePin(AnalogPin.P0, 0)
```

## Probeer het

Klik op de micro:bit op het scherm een paar keer op **A**. Telt hij **1**, **2**, **3**?

## 💡 Niet te veel! @showdialog

Te veel eten is niet goed voor een dier. Daarom krijgt je automaat een **maximum**: zoveel porties per dag, en niet meer.

Stel: de volwassene zegt **4** porties per dag. Dan doet de automaat dit:

- **Als** er minder dan 4 porties zijn gegeven, **dan** voert hij.
- **Anders** laat hij een **kruisje** zien. Op is op! ❌

**Wat:** Je zet het voeren in een ``||logic:als dan anders||`` blok. **Waarom:** Zo geeft ook knop A niet meer dan 4 porties, tot iemand op B drukt.

## Een keuze

Klik op ``||logic:Logisch||`` en sleep ``||logic:als dan anders||`` **bovenaan** in de functie **voeren**.

```blocks
let porties = 0
function voeren () {
    if (true) {
    } else {
    }
    pins.servoWritePin(AnalogPin.P0, 90)
    basic.pause(300)
    pins.servoWritePin(AnalogPin.P0, 0)
    porties += 1
    basic.showNumber(porties)
}
input.onButtonPressed(Button.A, function () {
    voeren()
})
pins.servoWritePin(AnalogPin.P0, 0)
```

## Alles in het dan-gat

Pak het eerste blokje **onder** het ``||logic:als||`` blok: ``||pins:schrijf servo op pin P0 naar waarde 90||``. Sleep het in het **dan**-gat. Alle blokjes eronder gaan vanzelf mee.

```blocks
let porties = 0
function voeren () {
    if (true) {
        pins.servoWritePin(AnalogPin.P0, 90)
        basic.pause(300)
        pins.servoWritePin(AnalogPin.P0, 0)
        porties += 1
        basic.showNumber(porties)
    } else {
    }
}
input.onButtonPressed(Button.A, function () {
    voeren()
})
pins.servoWritePin(AnalogPin.P0, 0)
```

## Vergelijken

Sleep ``||logic:0 < 0||`` op het woord **waar**.

```blocks
let porties = 0
function voeren () {
    if (0 < 0) {
        pins.servoWritePin(AnalogPin.P0, 90)
        basic.pause(300)
        pins.servoWritePin(AnalogPin.P0, 0)
        porties += 1
        basic.showNumber(porties)
    } else {
    }
}
input.onButtonPressed(Button.A, function () {
    voeren()
})
pins.servoWritePin(AnalogPin.P0, 0)
```

## Minder dan 4

Sleep het rondje ``||variables:porties||`` op de **eerste 0**. Typ op de **tweede 0** het getal **4**.

```blocks
let porties = 0
function voeren () {
    if (porties < 4) {
        pins.servoWritePin(AnalogPin.P0, 90)
        basic.pause(300)
        pins.servoWritePin(AnalogPin.P0, 0)
        porties += 1
        basic.showNumber(porties)
    } else {
    }
}
input.onButtonPressed(Button.A, function () {
    voeren()
})
pins.servoWritePin(AnalogPin.P0, 0)
```

**Wat staat er nu?** _Als porties kleiner is dan 4..._ Dan pas gaat het klepje open.

## Op is op

Sleep ``||basic:toon pictogram||`` in het **anders**-gat. Kies het **kruisje**.

```blocks
let porties = 0
function voeren () {
    if (porties < 4) {
        pins.servoWritePin(AnalogPin.P0, 90)
        basic.pause(300)
        pins.servoWritePin(AnalogPin.P0, 0)
        porties += 1
        basic.showNumber(porties)
    } else {
        basic.showIcon(IconNames.No)
    }
}
input.onButtonPressed(Button.A, function () {
    voeren()
})
pins.servoWritePin(AnalogPin.P0, 0)
```

## Probeer het

Klik op de micro:bit op het scherm **5 keer** op **A**. Bij **1** tot en met **4** beweegt het klepje. Bij de vijfde keer zie je het kruisje, en blijft het klepje dicht. 👍

## 🧩 Nu: Een nieuwe dag @showdialog

**Wat:** Met knop **B** zet je de teller weer op **0**.

**Waarom:** De volgende dag mag je dier weer 4 porties. Laat een volwassene op B drukken, dan weet die ook dat er een nieuwe dag begint.

**Let op:** haal je het batterijpakje eraf, of start de micro:bit opnieuw? Dan begint de teller ook weer bij **0**. En de klok begint opnieuw.

## Knop B

Sleep nog een ``||input:wanneer knop A wordt ingedrukt||`` naar het werkveld. Klik op **A** en kies **B**.

```blocks
let porties = 0
function voeren () {
    if (porties < 4) {
        pins.servoWritePin(AnalogPin.P0, 90)
        basic.pause(300)
        pins.servoWritePin(AnalogPin.P0, 0)
        porties += 1
        basic.showNumber(porties)
    } else {
        basic.showIcon(IconNames.No)
    }
}
input.onButtonPressed(Button.A, function () {
    voeren()
})
input.onButtonPressed(Button.B, function () {
})
pins.servoWritePin(AnalogPin.P0, 0)
```

## Teller op 0

Sleep ``||variables:stel porties in op 0||`` in het knop-B-blok. Sleep er ``||basic:toon nummer||`` onder, met het rondje ``||variables:porties||`` erop.

```blocks
let porties = 0
function voeren () {
    if (porties < 4) {
        pins.servoWritePin(AnalogPin.P0, 90)
        basic.pause(300)
        pins.servoWritePin(AnalogPin.P0, 0)
        porties += 1
        basic.showNumber(porties)
    } else {
        basic.showIcon(IconNames.No)
    }
}
input.onButtonPressed(Button.A, function () {
    voeren()
})
input.onButtonPressed(Button.B, function () {
    porties = 0
    basic.showNumber(porties)
})
pins.servoWritePin(AnalogPin.P0, 0)
```

## 🧩 Nu: Vanzelf voeren @showdialog

**Wat:** De automaat voert **vanzelf**, om de paar uur.

**Waarom:** Dan krijgt je dier ook eten als jij op school bent. De volwassene heeft wel gezegd hoe vaak.

Je gebruikt ``||loops:elk 500 ms||``, net als bij het horloge in les 77. Eerst test je met **10 seconden**, anders moet je uren wachten!

## Elke 10 seconden

Klik op ``||loops:Lussen||`` en sleep ``||loops:elk 500 ms||`` naar het werkveld. Klik op **500** en typ **10000**.

```blocks
let porties = 0
function voeren () {
    if (porties < 4) {
        pins.servoWritePin(AnalogPin.P0, 90)
        basic.pause(300)
        pins.servoWritePin(AnalogPin.P0, 0)
        porties += 1
        basic.showNumber(porties)
    } else {
        basic.showIcon(IconNames.No)
    }
}
input.onButtonPressed(Button.A, function () {
    voeren()
})
input.onButtonPressed(Button.B, function () {
    porties = 0
    basic.showNumber(porties)
})
pins.servoWritePin(AnalogPin.P0, 0)
loops.everyInterval(10000, function () {
})
```

## Voeren op tijd

Sleep ``||functions:aanroep voeren||`` in ``||loops:elk 10000 ms||``.

```blocks
let porties = 0
function voeren () {
    if (porties < 4) {
        pins.servoWritePin(AnalogPin.P0, 90)
        basic.pause(300)
        pins.servoWritePin(AnalogPin.P0, 0)
        porties += 1
        basic.showNumber(porties)
    } else {
        basic.showIcon(IconNames.No)
    }
}
input.onButtonPressed(Button.A, function () {
    voeren()
})
input.onButtonPressed(Button.B, function () {
    porties = 0
    basic.showNumber(porties)
})
pins.servoWritePin(AnalogPin.P0, 0)
loops.everyInterval(10000, function () {
    voeren()
})
```

**Zie je het?** Voor het hele voeren heb je weer maar **één** blokje nodig. En ook hier telt de automaat mee: na 4 porties stopt hij, tot iemand op B drukt.

## Probeer het

Wacht even bij de micro:bit op het scherm. Gaat het klepje elke **10 seconden** vanzelf open? Zie je na 4 keer het kruisje? Klik op **B**: begint hij weer bij 0?

## 💡 Hoeveel milliseconden is 4 uur? @showdialog

De micro:bit rekent in **milliseconden**. 1 minuut is **60000** ms. Een uur is 60 minuten:

60 × 60000 = **3600000** ms. Dat is 3,6 miljoen! ⏰

En **4 uur** is 4 × 3600000 = **14400000** ms.

**Wat:** Je zet de echte tijd in je automaat. **Waarom:** 10 seconden was alleen om te testen.

## Elke 4 uur

Klik op **10000** en typ **14400000**. Vraag de volwassene hoe vaak je dier eten mag krijgen. Is dat anders, reken dan je eigen getal uit.

```blocks
let porties = 0
function voeren () {
    if (porties < 4) {
        pins.servoWritePin(AnalogPin.P0, 90)
        basic.pause(300)
        pins.servoWritePin(AnalogPin.P0, 0)
        porties += 1
        basic.showNumber(porties)
    } else {
        basic.showIcon(IconNames.No)
    }
}
input.onButtonPressed(Button.A, function () {
    voeren()
})
input.onButtonPressed(Button.B, function () {
    porties = 0
    basic.showNumber(porties)
})
pins.servoWritePin(AnalogPin.P0, 0)
loops.everyInterval(14400000, function () {
    voeren()
})
```

**Let op:** de eerste portie komt pas **4 uur** nadat je hem aanzet. De micro:bit weet niet hoe laat het is. Hij telt alleen de tijd sinds hij aanging.

## Een middag testen

Wil je niet 4 uur wachten? Zet er voor deze test **3600000** in: elk uur een portie.

Klik op ``|Downloaden|``. Haal de USB-kabel eruit en sluit het **batterijpakje** aan. Doe **rijst** in de koker.

Laat de automaat een middag staan. Heeft hij vanzelf gevoerd? Het getal op het scherm blijft staan: zo zie je hoeveel porties er al zijn gegeven. Zet daarna je echte tijd terug.

## Met echt voer

Werkt alles met rijst? Doe dan samen met de volwassene **droog voer** in de koker. Druk op **B** om bij 0 te beginnen.

Blijf de eerste dagen goed kijken: eet je dier zijn porties op, en gaat het klepje steeds goed dicht? 🐾

**Blijft de servo zoemen na het dichtgaan?** Dan zit er een brokje klem. Haal het batterijpakje eraf, maak het spleetje groter of de koker minder vol.

## Klaar! @showdialog

Super! Je hebt een echte **voerautomaat** gebouwd. Hij voert op tijd, telt mee en stopt na 4 porties. Grote voerautomaten in dierentuinen en op boerderijen werken ook zo. 🌟

🔑 **Geheime code: SMULTIJD**. Typ hem op de lessenpagina bij deze les. Dan krijgt de les een vinkje en verdien je badges!

**Uitdagingen:**

1. Laat een **etensbakje** of een hartje zien met ``||basic:toon lichtjes||`` als de automaat voert.
2. Alleen met een **V2**: speel een kort deuntje voordat het klepje opengaat. Veel dieren leren dan: dat geluid betekent eten! Zet wel eerst ``||pins:stel audio pin in ingeschakeld||`` op **onwaar** in ``||basic:bij opstarten||``, net als in les 45. Anders stoort het geluid je servo.
3. Lastig: laat het klepje **twee keer** kort opengaan in plaats van één keer lang. Komt het voer er dan beter uit?
