# Les 88: Kattenspeeltje

## Welkom! @showdialog

Katten houden van jagen. Je bouwt een **speeltje** dat je kat steeds weer verrast! 🐈

Op de **servo** zit een stokje met een veertje of brede papieren stroken. Op een **onverwacht** moment komt het tot leven: soms springt het wild heen en weer, soms sluipt het langzaam. En tikt je kat ertegen? Dan schrikt het speeltje en springt het weg!

**Wat heb je nodig?** Je micro:bit met de USB-kabel en het **batterijpakje**, de **servo SG90** met **3 krokodillenklemmen** en **3 jumperdraadjes** (van les 41), een **doos** (bijvoorbeeld een schoenendoos), een **rietje** of een strook stevig karton, een **veertje** of papier, een schaar en plakband.

![Een doos met een servo, op het armpje een rietje met een veertje en brede papieren stroken, de micro:bit op de achterkant van de doos](https://uitvindlab.nl/microbit/img/kattenspeeltje.png)

## 💡 Veilig spelen met je kat @showdialog

Je kat moet het leuk vinden, en het moet veilig zijn:

- Speel alleen als jij **erbij** bent. Na het spelen haal je het batterijpakje eraf en zet je het speeltje weg.
- Geen **touwtjes**, **elastiekjes** of **dunne slingers** aan het speeltje. Katten slikken die soms in, en dat is gevaarlijk.
- Kijk na het spelen of er geen **stukjes** los zijn of ontbreken.
- Plak alles heel **stevig** vast, zodat er geen stukjes af kunnen.
- Katten bijten graag in draadjes. Plak de draadjes vast **in** of **achter** de doos.
- Schrikt je kat of loopt hij weg? Stop dan. Misschien vindt hij het een andere keer wel leuk.

## 💡 Waarom is toeval spannend? @showdialog

Een muis loopt niet netjes heen en weer. Hij zit stil, en ineens rent hij weg. Daarom blijft een kat kijken: wanneer gebeurt het? 🐭

Een speeltje dat elke 5 seconden hetzelfde doet, is snel saai. Daarom laat je de micro:bit **zelf kiezen**: wanneer hij beweegt, en hoe. Dat doe je met ``||math:kies willekeurig||``. Dat ken je van de dobbelsteen in les 3. 🎲

**Wat:** Eerst sluit je de servo aan, net als in les 41. **Nodig:** de servo, 3 krokodillenklemmen en 3 jumperdraadjes.

## Bouwen: de servo aansluiten

Haal de USB-kabel uit je micro:bit. Sluit de servo aan zoals in les 41: **bruin** aan **GND**, **rood** aan **3V** en **oranje** aan **P0**.

![De servo aan de micro:bit: bruin aan GND, rood aan 3V, oranje aan P0](https://uitvindlab.nl/microbit/img/servo-aansluiten.png)

**Let op:** de klemmen bij 3V en GND mogen elkaar **niet** raken.

## Servo in het midden

Klik op **Geavanceerd** en dan op ``||pins:Pinnen||``. Sleep ``||pins:schrijf servo op pin P0 naar waarde||`` in ``||basic:bij opstarten||``. Typ **90**.

```blocks
pins.servoWritePin(AnalogPin.P0, 90)
```

**Waarom?** Zo begint het speeltje altijd **recht omhoog**.

## 🧩 Nu: Springen @showdialog

**Wat:** Je maakt een functie **speel**. Daarin springt het stokje **5 keer** naar een plek die de micro:bit zelf kiest.

**Waarom:** Dan weet je kat nooit waar het stokje heen gaat. Net een vlieg!

## Maak de functie

Klik op **Geavanceerd** en dan op ``||functions:Functies||``. Klik op **Maak een functie...** Klik op **doeIets**, typ **speel** en klik op **Klaar**.

```blocks
function speel () {
}
pins.servoWritePin(AnalogPin.P0, 90)
```

## Vijf keer

Klik op ``||loops:Lussen||`` en sleep ``||loops:4 keer herhalen||`` in de functie **speel**. Typ **5**.

```blocks
function speel () {
    for (let index = 0; index < 5; index++) {
    }
}
pins.servoWritePin(AnalogPin.P0, 90)
```

## Servo in de lus

Sleep ``||pins:schrijf servo op pin P0 naar waarde||`` **in** de lus.

```blocks
function speel () {
    for (let index = 0; index < 5; index++) {
        pins.servoWritePin(AnalogPin.P0, 180)
    }
}
pins.servoWritePin(AnalogPin.P0, 90)
```

## Een willekeurige plek

Klik op ``||math:Rekenen||`` en sleep ``||math:kies willekeurig 0 tot 10||`` op de **180**.

```blocks
function speel () {
    for (let index = 0; index < 5; index++) {
        pins.servoWritePin(AnalogPin.P0, randint(0, 10))
    }
}
pins.servoWritePin(AnalogPin.P0, 90)
```

## Van 20 tot 160

Klik op de **0** en typ **20**. Klik op de **10** en typ **160**.

```blocks
function speel () {
    for (let index = 0; index < 5; index++) {
        pins.servoWritePin(AnalogPin.P0, randint(20, 160))
    }
}
pins.servoWritePin(AnalogPin.P0, 90)
```

**Waarom niet 0 tot 180?** Dan komt het stokje niet helemaal tot op de doos. Zo blijft het vrij in de lucht.

## Even wachten

Sleep ``||basic:pauzeer (ms)||`` onder het servo-blokje, **in** de lus. Typ **300**.

```blocks
function speel () {
    for (let index = 0; index < 5; index++) {
        pins.servoWritePin(AnalogPin.P0, randint(20, 160))
        basic.pause(300)
    }
}
pins.servoWritePin(AnalogPin.P0, 90)
```

**Waarom?** De servo heeft even **tijd** nodig om er te komen. Zonder pauze krijgt hij meteen het volgende bericht.

## Weer recht

Sleep ``||pins:schrijf servo op pin P0 naar waarde||`` **onder** de lus (niet erin). Typ **90**.

```blocks
function speel () {
    for (let index = 0; index < 5; index++) {
        pins.servoWritePin(AnalogPin.P0, randint(20, 160))
        basic.pause(300)
    }
    pins.servoWritePin(AnalogPin.P0, 90)
}
pins.servoWritePin(AnalogPin.P0, 90)
```

## 🧩 Nu: Op een onverwacht moment @showdialog

**Wat:** De micro:bit wacht steeds een **willekeurige** tijd: soms 2 seconden, soms 10. Daarna speelt hij.

**Waarom:** Zo weet je kat nooit **wanneer** het stokje gaat bewegen. Spannend! 👀

## Wachten

Sleep ``||basic:pauzeer (ms)||`` in ``||basic:de hele tijd||``.

```blocks
function speel () {
    for (let index = 0; index < 5; index++) {
        pins.servoWritePin(AnalogPin.P0, randint(20, 160))
        basic.pause(300)
    }
    pins.servoWritePin(AnalogPin.P0, 90)
}
pins.servoWritePin(AnalogPin.P0, 90)
basic.forever(function () {
    basic.pause(100)
})
```

## Hoe lang? Toeval!

Sleep ``||math:kies willekeurig 0 tot 10||`` op de **100**. Typ **2000** en **10000**.

```blocks
function speel () {
    for (let index = 0; index < 5; index++) {
        pins.servoWritePin(AnalogPin.P0, randint(20, 160))
        basic.pause(300)
    }
    pins.servoWritePin(AnalogPin.P0, 90)
}
pins.servoWritePin(AnalogPin.P0, 90)
basic.forever(function () {
    basic.pause(randint(2000, 10000))
})
```

**Wat doet dit?** De micro:bit wacht een tijd tussen **2** en **10** seconden. Elke keer een andere tijd.

## Aanroep speel

Klik op ``||functions:Functies||`` en sleep ``||functions:aanroep speel||`` onder de pauze.

```blocks
function speel () {
    for (let index = 0; index < 5; index++) {
        pins.servoWritePin(AnalogPin.P0, randint(20, 160))
        basic.pause(300)
    }
    pins.servoWritePin(AnalogPin.P0, 90)
}
pins.servoWritePin(AnalogPin.P0, 90)
basic.forever(function () {
    basic.pause(randint(2000, 10000))
    speel()
})
```

## Probeer het

Kijk naar de servo onder de micro:bit op het scherm. Even niets... en dan ineens springt hij heen en weer! Kun jij raden wanneer hij weer gaat? 😄

![Een servo op het scherm onder de micro:bit](https://uitvindlab.nl/microbit/img/sim-servo.png)

## Op je echte micro:bit

Steek de USB-kabel in je micro:bit en klik op ``|Downloaden|``. Springt je echte servo ook op onverwachte momenten?

![De paarse knop Downloaden linksonder](https://uitvindlab.nl/microbit/img/downloaden.png)

## 🧩 Nu: Het speeltje bouwen @showdialog

**Wat:** Je zet de servo op een doos en maakt een stokje met een veertje of brede stroken.

**Waarom:** Een kat jaagt niet op een servo. Wel op iets dat **fladdert**!

**Nodig:** De doos, een rietje of strook karton, papier of een veertje, een schaar en plakband.

## Bouwen: de servo op de doos

Zet de doos **op zijn kant**. Plak de servo bovenop, aan de voorkant. Het **asje** wijst naar voren, naar jou toe. Gebruik veel plakband, maar plak **niet** over het asje.

![Een doos met een servo, op het armpje een rietje met een veertje en brede papieren stroken, de micro:bit op de achterkant van de doos](https://uitvindlab.nl/microbit/img/kattenspeeltje.png)

## Bouwen: het stokje

Plak een **veertje** aan het eind van het rietje. Of knip twee **brede** stroken papier, zo breed als je duim en zo lang als je hand. Plak ze heel stevig vast.

**Waarom breed?** Dunne slingers kan een kat afbijten en inslikken. Een brede strook niet zo makkelijk.

Maak het stokje niet te zwaar. De servo is op 3 volt niet zo sterk.

## Bouwen: stokje op de servo

Plak het rietje stevig op het **witte armpje**. Druk het armpje op het asje, zo dat het stokje **recht omhoog** wijst.

**Let op:** draai het armpje nooit hard met je hand. Dan kunnen de tandwieltjes kapotgaan.

## Bouwen: de micro:bit

Plak de micro:bit en het batterijpakje op de **achterkant** van de doos, weg van je kat. Leid de draadjes van de servo over de bovenkant naar achteren en plak ze vast, zodat ze niet los hangen.

## Test met je kat

Sluit het batterijpakje aan en zet het speeltje op de grond. Ga erbij zitten en kijk wat je kat doet. 🐈

Kijkt hij? Sluipt hij erheen? Slaat hij met zijn poot? Sommige katten moeten er eerst even aan **wennen**.

## 💡 Kop of munt @showdialog

Je speeltje springt nu altijd op dezelfde manier. Kan het ook **anders**?

Ja! De micro:bit gooit eerst een **munt**: hij kiest **1** of **2**.

- Bij een **1** **springt** het stokje, net als nu.
- Bij een **2** **sluipt** het stokje heel langzaam opzij, en springt dan terug. Net een muis die wegsluipt! 🐭

**Wat:** Je gebruikt ``||logic:als dan anders||``. **Waarom:** Nu kiest de micro:bit niet alleen **wanneer**, maar ook **hoe** hij speelt.

## Een keuze

Klik op ``||logic:Logisch||`` en sleep ``||logic:als dan anders||`` **bovenaan** in de functie **speel**.

```blocks
function speel () {
    if (true) {
    } else {
    }
    for (let index = 0; index < 5; index++) {
        pins.servoWritePin(AnalogPin.P0, randint(20, 160))
        basic.pause(300)
    }
    pins.servoWritePin(AnalogPin.P0, 90)
}
pins.servoWritePin(AnalogPin.P0, 90)
basic.forever(function () {
    basic.pause(randint(2000, 10000))
    speel()
})
```

## Springen in het dan-gat

Pak de lus ``||loops:5 keer herhalen||`` en sleep hem in het **dan**-gat. Het servo-blokje eronder gaat mee.

```blocks
function speel () {
    if (true) {
        for (let index = 0; index < 5; index++) {
            pins.servoWritePin(AnalogPin.P0, randint(20, 160))
            basic.pause(300)
        }
        pins.servoWritePin(AnalogPin.P0, 90)
    } else {
    }
}
pins.servoWritePin(AnalogPin.P0, 90)
basic.forever(function () {
    basic.pause(randint(2000, 10000))
    speel()
})
```

## Recht onderaan

Sleep het blokje ``||pins:schrijf servo op pin P0 naar waarde 90||`` uit het dan-gat. Zet het **onder** het hele ``||logic:als||`` blok.

```blocks
function speel () {
    if (true) {
        for (let index = 0; index < 5; index++) {
            pins.servoWritePin(AnalogPin.P0, randint(20, 160))
            basic.pause(300)
        }
    } else {
    }
    pins.servoWritePin(AnalogPin.P0, 90)
}
pins.servoWritePin(AnalogPin.P0, 90)
basic.forever(function () {
    basic.pause(randint(2000, 10000))
    speel()
})
```

**Waarom?** Hoe het stokje ook speelt, aan het eind gaat het altijd weer **recht omhoog**.

## Is gelijk aan

Sleep ``||logic:0 = 0||`` op het woord **waar**.

```blocks
function speel () {
    if (0 == 0) {
        for (let index = 0; index < 5; index++) {
            pins.servoWritePin(AnalogPin.P0, randint(20, 160))
            basic.pause(300)
        }
    } else {
    }
    pins.servoWritePin(AnalogPin.P0, 90)
}
pins.servoWritePin(AnalogPin.P0, 90)
basic.forever(function () {
    basic.pause(randint(2000, 10000))
    speel()
})
```

## De munt

Sleep ``||math:kies willekeurig 0 tot 10||`` op de **eerste 0**. Typ **1** en **2**. Typ op de **laatste 0** een **1**.

```blocks
function speel () {
    if (randint(1, 2) == 1) {
        for (let index = 0; index < 5; index++) {
            pins.servoWritePin(AnalogPin.P0, randint(20, 160))
            basic.pause(300)
        }
    } else {
    }
    pins.servoWritePin(AnalogPin.P0, 90)
}
pins.servoWritePin(AnalogPin.P0, 90)
basic.forever(function () {
    basic.pause(randint(2000, 10000))
    speel()
})
```

**Wat staat er nu?** _Als de micro:bit een 1 kiest, dan springen._ Anders gebeurt wat er in het **anders**-gat staat.

## Sluipen: de tellende lus

Sleep ``||loops:voor index van 0 tot 4||`` in het **anders**-gat. Typ **70** op de plek van de **4**.

```blocks
function speel () {
    if (randint(1, 2) == 1) {
        for (let index = 0; index < 5; index++) {
            pins.servoWritePin(AnalogPin.P0, randint(20, 160))
            basic.pause(300)
        }
    } else {
        for (let index = 0; index <= 70; index++) {
        }
    }
    pins.servoWritePin(AnalogPin.P0, 90)
}
pins.servoWritePin(AnalogPin.P0, 90)
basic.forever(function () {
    basic.pause(randint(2000, 10000))
    speel()
})
```

**Ken je hem nog?** Zo'n lus kent je uit les 41. Deze telt van **0** tot **70**.

## Graad voor graad

Sleep ``||pins:schrijf servo op pin P0 naar waarde||`` in de tellende lus. Klik op ``||math:Rekenen||`` en sleep ``||math:0 + 0||`` op de waarde. Typ **90** in het **linker** gat.

```blocks
function speel () {
    if (randint(1, 2) == 1) {
        for (let index = 0; index < 5; index++) {
            pins.servoWritePin(AnalogPin.P0, randint(20, 160))
            basic.pause(300)
        }
    } else {
        for (let index = 0; index <= 70; index++) {
            pins.servoWritePin(AnalogPin.P0, 90 + 0)
        }
    }
    pins.servoWritePin(AnalogPin.P0, 90)
}
pins.servoWritePin(AnalogPin.P0, 90)
basic.forever(function () {
    basic.pause(randint(2000, 10000))
    speel()
})
```

## Vanaf het midden

Sleep het rondje ``||variables:index||`` in het **rechter** gat van het plus-blokje.

```blocks
function speel () {
    if (randint(1, 2) == 1) {
        for (let index = 0; index < 5; index++) {
            pins.servoWritePin(AnalogPin.P0, randint(20, 160))
            basic.pause(300)
        }
    } else {
        for (let index = 0; index <= 70; index++) {
            pins.servoWritePin(AnalogPin.P0, 90 + index)
        }
    }
    pins.servoWritePin(AnalogPin.P0, 90)
}
pins.servoWritePin(AnalogPin.P0, 90)
basic.forever(function () {
    basic.pause(randint(2000, 10000))
    speel()
})
```

**Waarom 90 + index?** De lus telt van 0 tot 70. Met 90 erbij gaat de servo van **90** (het midden) tot **160**. Zo blijft hij ver van 0 en 180, net als bij het springen.

## Langzaam sluipen

Sleep ``||basic:pauzeer (ms)||`` onder het servo-blokje in de tellende lus. Typ **40**.

```blocks
function speel () {
    if (randint(1, 2) == 1) {
        for (let index = 0; index < 5; index++) {
            pins.servoWritePin(AnalogPin.P0, randint(20, 160))
            basic.pause(300)
        }
    } else {
        for (let index = 0; index <= 70; index++) {
            pins.servoWritePin(AnalogPin.P0, 90 + index)
            basic.pause(40)
        }
    }
    pins.servoWritePin(AnalogPin.P0, 90)
}
pins.servoWritePin(AnalogPin.P0, 90)
basic.forever(function () {
    basic.pause(randint(2000, 10000))
    speel()
})
```

**Wat doet het nu?** Het stokje sluipt in bijna 3 seconden van het **midden** naar **160**. Daarna springt het in één keer terug naar het midden. Hup, weg! 🐭

## Probeer het

Kijk naar de servo op het scherm. Soms springt hij wild, soms sluipt hij langzaam. Hoe vaak zie je elke manier?

## 💡 Tik terug! @showdialog

Tikt je kat tegen het stokje of de doos? Dan **schudt** de doos een heel klein beetje. De micro:bit voelt dat met zijn **bewegingssensor**, net als de aardbevingsmeter in les 49.

Maar let op: als het stokje zelf beweegt, schudt de doos **ook**. Dan zou het speeltje van zichzelf schrikken! 😵

Daarom luistert het speeltje alleen als het **stil** staat. Dat onthoudt de micro:bit in een variabele **rust**: **waar** als hij stil staat, **onwaar** als hij speelt. Net als de wekker in les 36.

## Maak een variabele

Klik op ``||variables:Variabelen||`` en dan op **Maak een variabele...** Noem hem **rust** en klik op **Ok**. Sleep ``||variables:stel rust in op 0||`` in ``||basic:bij opstarten||``.

```blocks
let rust = 0
function speel () {
    if (randint(1, 2) == 1) {
        for (let index = 0; index < 5; index++) {
            pins.servoWritePin(AnalogPin.P0, randint(20, 160))
            basic.pause(300)
        }
    } else {
        for (let index = 0; index <= 70; index++) {
            pins.servoWritePin(AnalogPin.P0, 90 + index)
            basic.pause(40)
        }
    }
    pins.servoWritePin(AnalogPin.P0, 90)
}
pins.servoWritePin(AnalogPin.P0, 90)
basic.forever(function () {
    basic.pause(randint(2000, 10000))
    speel()
})
```

## Bij het begin: rust

Klik op ``||logic:Logisch||`` en sleep ``||logic:waar||`` op de **0**.

```blocks
let rust = true
function speel () {
    if (randint(1, 2) == 1) {
        for (let index = 0; index < 5; index++) {
            pins.servoWritePin(AnalogPin.P0, randint(20, 160))
            basic.pause(300)
        }
    } else {
        for (let index = 0; index <= 70; index++) {
            pins.servoWritePin(AnalogPin.P0, 90 + index)
            basic.pause(40)
        }
    }
    pins.servoWritePin(AnalogPin.P0, 90)
}
pins.servoWritePin(AnalogPin.P0, 90)
basic.forever(function () {
    basic.pause(randint(2000, 10000))
    speel()
})
```

**Wat doet dit?** Als je de micro:bit aanzet, staat het speeltje stil. Dus: rust is **waar**.

## Spelen: geen rust

Klik met de **rechtermuisknop** op ``||variables:stel rust in op waar||`` en kies **Dupliceren**. Zet de kopie **bovenaan** in de functie **speel**. Kies **onwaar**.

```blocks
let rust = true
function speel () {
    rust = false
    if (randint(1, 2) == 1) {
        for (let index = 0; index < 5; index++) {
            pins.servoWritePin(AnalogPin.P0, randint(20, 160))
            basic.pause(300)
        }
    } else {
        for (let index = 0; index <= 70; index++) {
            pins.servoWritePin(AnalogPin.P0, 90 + index)
            basic.pause(40)
        }
    }
    pins.servoWritePin(AnalogPin.P0, 90)
}
pins.servoWritePin(AnalogPin.P0, 90)
basic.forever(function () {
    basic.pause(randint(2000, 10000))
    speel()
})
```

## Uitbibberen

Sleep ``||basic:pauzeer (ms)||`` **onderaan** in de functie **speel**. Typ **500**.

```blocks
let rust = true
function speel () {
    rust = false
    if (randint(1, 2) == 1) {
        for (let index = 0; index < 5; index++) {
            pins.servoWritePin(AnalogPin.P0, randint(20, 160))
            basic.pause(300)
        }
    } else {
        for (let index = 0; index <= 70; index++) {
            pins.servoWritePin(AnalogPin.P0, 90 + index)
            basic.pause(40)
        }
    }
    pins.servoWritePin(AnalogPin.P0, 90)
    basic.pause(500)
}
pins.servoWritePin(AnalogPin.P0, 90)
basic.forever(function () {
    basic.pause(randint(2000, 10000))
    speel()
})
```

**Waarom?** Na het spelen wiebelt het stokje nog even na. Een halve seconde later staat het stil.

## Klaar: weer rust

Dupliceer ``||variables:stel rust in op waar||`` nog een keer. Zet de kopie **onder** de pauze van 500, onderaan in **speel**.

```blocks
let rust = true
function speel () {
    rust = false
    if (randint(1, 2) == 1) {
        for (let index = 0; index < 5; index++) {
            pins.servoWritePin(AnalogPin.P0, randint(20, 160))
            basic.pause(300)
        }
    } else {
        for (let index = 0; index <= 70; index++) {
            pins.servoWritePin(AnalogPin.P0, 90 + index)
            basic.pause(40)
        }
    }
    pins.servoWritePin(AnalogPin.P0, 90)
    basic.pause(500)
    rust = true
}
pins.servoWritePin(AnalogPin.P0, 90)
basic.forever(function () {
    basic.pause(randint(2000, 10000))
    speel()
})
```

## Nog een keer de hele tijd

Sleep nog een ``||basic:de hele tijd||`` naar het werkveld. Sleep ``||logic:als dan||`` erin.

```blocks
let rust = true
function speel () {
    rust = false
    if (randint(1, 2) == 1) {
        for (let index = 0; index < 5; index++) {
            pins.servoWritePin(AnalogPin.P0, randint(20, 160))
            basic.pause(300)
        }
    } else {
        for (let index = 0; index <= 70; index++) {
            pins.servoWritePin(AnalogPin.P0, 90 + index)
            basic.pause(40)
        }
    }
    pins.servoWritePin(AnalogPin.P0, 90)
    basic.pause(500)
    rust = true
}
pins.servoWritePin(AnalogPin.P0, 90)
basic.forever(function () {
    basic.pause(randint(2000, 10000))
    speel()
})
basic.forever(function () {
    if (true) {
    }
})
```

**Twee keer de hele tijd?** Dat mag! De micro:bit doet ze allebei tegelijk. De ene speelt, de andere voelt.

## Twee dingen tegelijk

Sleep ``||logic:en||`` op het woord **waar**.

```blocks
let rust = true
function speel () {
    rust = false
    if (randint(1, 2) == 1) {
        for (let index = 0; index < 5; index++) {
            pins.servoWritePin(AnalogPin.P0, randint(20, 160))
            basic.pause(300)
        }
    } else {
        for (let index = 0; index <= 70; index++) {
            pins.servoWritePin(AnalogPin.P0, 90 + index)
            basic.pause(40)
        }
    }
    pins.servoWritePin(AnalogPin.P0, 90)
    basic.pause(500)
    rust = true
}
pins.servoWritePin(AnalogPin.P0, 90)
basic.forever(function () {
    basic.pause(randint(2000, 10000))
    speel()
})
basic.forever(function () {
    if (false && false) {
    }
})
```

**Wat doet dit blokje?** Het speeltje schrikt alleen als **twee** dingen waar zijn: het staat stil **en** er komt een tik.

## Staat hij stil?

Sleep het ronde blokje ``||variables:rust||`` in het **linker** gat van ``||logic:en||``.

```blocks
let rust = true
function speel () {
    rust = false
    if (randint(1, 2) == 1) {
        for (let index = 0; index < 5; index++) {
            pins.servoWritePin(AnalogPin.P0, randint(20, 160))
            basic.pause(300)
        }
    } else {
        for (let index = 0; index <= 70; index++) {
            pins.servoWritePin(AnalogPin.P0, 90 + index)
            basic.pause(40)
        }
    }
    pins.servoWritePin(AnalogPin.P0, 90)
    basic.pause(500)
    rust = true
}
pins.servoWritePin(AnalogPin.P0, 90)
basic.forever(function () {
    basic.pause(randint(2000, 10000))
    speel()
})
basic.forever(function () {
    if (rust && false) {
    }
})
```

## Groter dan

Sleep ``||logic:0 < 0||`` in het **rechter** gat. Klik op het teken **<** en kies **>**.

```blocks
let rust = true
function speel () {
    rust = false
    if (randint(1, 2) == 1) {
        for (let index = 0; index < 5; index++) {
            pins.servoWritePin(AnalogPin.P0, randint(20, 160))
            basic.pause(300)
        }
    } else {
        for (let index = 0; index <= 70; index++) {
            pins.servoWritePin(AnalogPin.P0, 90 + index)
            basic.pause(40)
        }
    }
    pins.servoWritePin(AnalogPin.P0, 90)
    basic.pause(500)
    rust = true
}
pins.servoWritePin(AnalogPin.P0, 90)
basic.forever(function () {
    basic.pause(randint(2000, 10000))
    speel()
})
basic.forever(function () {
    if (rust && 0 > 0) {
    }
})
```

## Een tik voelen

Klik op ``||input:Invoer||`` en sleep ``||input:versnelling (mg) x||`` op de **eerste 0**. Kies **kracht**. Typ op de **tweede 0** het getal **1500**.

```blocks
let rust = true
function speel () {
    rust = false
    if (randint(1, 2) == 1) {
        for (let index = 0; index < 5; index++) {
            pins.servoWritePin(AnalogPin.P0, randint(20, 160))
            basic.pause(300)
        }
    } else {
        for (let index = 0; index <= 70; index++) {
            pins.servoWritePin(AnalogPin.P0, 90 + index)
            basic.pause(40)
        }
    }
    pins.servoWritePin(AnalogPin.P0, 90)
    basic.pause(500)
    rust = true
}
pins.servoWritePin(AnalogPin.P0, 90)
basic.forever(function () {
    basic.pause(randint(2000, 10000))
    speel()
})
basic.forever(function () {
    if (rust && input.acceleration(Dimension.Strength) > 1500) {
    }
})
```

**Waarom 1500?** Stilliggend meet de micro:bit ongeveer **1000**: dat is de zwaartekracht. Een tik geeft er even een flinke duw bij.

## Schrikken!

Sleep ``||basic:toon pictogram||`` in het **dan**-gat en kies **verbaasd**.

```blocks
let rust = true
function speel () {
    rust = false
    if (randint(1, 2) == 1) {
        for (let index = 0; index < 5; index++) {
            pins.servoWritePin(AnalogPin.P0, randint(20, 160))
            basic.pause(300)
        }
    } else {
        for (let index = 0; index <= 70; index++) {
            pins.servoWritePin(AnalogPin.P0, 90 + index)
            basic.pause(40)
        }
    }
    pins.servoWritePin(AnalogPin.P0, 90)
    basic.pause(500)
    rust = true
}
pins.servoWritePin(AnalogPin.P0, 90)
basic.forever(function () {
    basic.pause(randint(2000, 10000))
    speel()
})
basic.forever(function () {
    if (rust && input.acceleration(Dimension.Strength) > 1500) {
        basic.showIcon(IconNames.Surprised)
    }
})
```

## Wegspringen

Sleep ``||functions:aanroep speel||`` onder het verbaasde gezicht. Sleep ``||basic:Wis scherm||`` daaronder. Je vindt hem bij ``||basic:Basis||``, misschien onder **...meer**.

```blocks
let rust = true
function speel () {
    rust = false
    if (randint(1, 2) == 1) {
        for (let index = 0; index < 5; index++) {
            pins.servoWritePin(AnalogPin.P0, randint(20, 160))
            basic.pause(300)
        }
    } else {
        for (let index = 0; index <= 70; index++) {
            pins.servoWritePin(AnalogPin.P0, 90 + index)
            basic.pause(40)
        }
    }
    pins.servoWritePin(AnalogPin.P0, 90)
    basic.pause(500)
    rust = true
}
pins.servoWritePin(AnalogPin.P0, 90)
basic.forever(function () {
    basic.pause(randint(2000, 10000))
    speel()
})
basic.forever(function () {
    if (rust && input.acceleration(Dimension.Strength) > 1500) {
        basic.showIcon(IconNames.Surprised)
        speel()
        basic.clearScreen()
    }
})
```

**Wat staat er nu?** _Als het speeltje stil staat **en** er een tik komt, dan: verbaasd kijken, spelen en het scherm weer leeg._

## 💡 Niet allebei tegelijk @showdialog

Nog één ding. Stel: de eerste lus is net klaar met wachten, en precies dan tikt je kat. Dan willen **allebei** de lussen spelen. Het stokje krijgt dan steeds andere opdrachten door elkaar! 😵

Zo los je het op: ook de eerste lus speelt alleen als het speeltje **rust** heeft.

## Eerst kijken

Sleep ``||logic:als dan||`` in de **eerste** ``||basic:de hele tijd||``, onder de pauze. Sleep ``||functions:aanroep speel||`` in het **dan**-gat.

```blocks
let rust = true
function speel () {
    rust = false
    if (randint(1, 2) == 1) {
        for (let index = 0; index < 5; index++) {
            pins.servoWritePin(AnalogPin.P0, randint(20, 160))
            basic.pause(300)
        }
    } else {
        for (let index = 0; index <= 70; index++) {
            pins.servoWritePin(AnalogPin.P0, 90 + index)
            basic.pause(40)
        }
    }
    pins.servoWritePin(AnalogPin.P0, 90)
    basic.pause(500)
    rust = true
}
pins.servoWritePin(AnalogPin.P0, 90)
basic.forever(function () {
    basic.pause(randint(2000, 10000))
    if (true) {
        speel()
    }
})
basic.forever(function () {
    if (rust && input.acceleration(Dimension.Strength) > 1500) {
        basic.showIcon(IconNames.Surprised)
        speel()
        basic.clearScreen()
    }
})
```

## Alleen in rust

Sleep het ronde blokje ``||variables:rust||`` op het woord **waar** in dit nieuwe ``||logic:als||`` blok.

```blocks
let rust = true
function speel () {
    rust = false
    if (randint(1, 2) == 1) {
        for (let index = 0; index < 5; index++) {
            pins.servoWritePin(AnalogPin.P0, randint(20, 160))
            basic.pause(300)
        }
    } else {
        for (let index = 0; index <= 70; index++) {
            pins.servoWritePin(AnalogPin.P0, 90 + index)
            basic.pause(40)
        }
    }
    pins.servoWritePin(AnalogPin.P0, 90)
    basic.pause(500)
    rust = true
}
pins.servoWritePin(AnalogPin.P0, 90)
basic.forever(function () {
    basic.pause(randint(2000, 10000))
    if (rust) {
        speel()
    }
})
basic.forever(function () {
    if (rust && input.acceleration(Dimension.Strength) > 1500) {
        basic.showIcon(IconNames.Surprised)
        speel()
        basic.clearScreen()
    }
})
```

## Meteen bezet

Klik met de **rechtermuisknop** op ``||variables:stel rust in op onwaar||`` in de functie **speel** en kies **Dupliceren**. Zet de kopie in de **tweede** lus, boven het verbaasde gezicht.

```blocks
let rust = true
function speel () {
    rust = false
    if (randint(1, 2) == 1) {
        for (let index = 0; index < 5; index++) {
            pins.servoWritePin(AnalogPin.P0, randint(20, 160))
            basic.pause(300)
        }
    } else {
        for (let index = 0; index <= 70; index++) {
            pins.servoWritePin(AnalogPin.P0, 90 + index)
            basic.pause(40)
        }
    }
    pins.servoWritePin(AnalogPin.P0, 90)
    basic.pause(500)
    rust = true
}
pins.servoWritePin(AnalogPin.P0, 90)
basic.forever(function () {
    basic.pause(randint(2000, 10000))
    if (rust) {
        speel()
    }
})
basic.forever(function () {
    if (rust && input.acceleration(Dimension.Strength) > 1500) {
        rust = false
        basic.showIcon(IconNames.Surprised)
        speel()
        basic.clearScreen()
    }
})
```

**Waarom?** Het gezicht tonen duurt even. Zo weet de eerste lus meteen: het speeltje is bezet, niet spelen!

## Test de tik

Op het scherm kun je niet tikken. Klik op ``|Downloaden|`` en zet het speeltje op tafel.

Wacht tot het stil staat. Geef dan met je vinger een **tikje** tegen het stokje. Schrikt het en springt het weg? 😮

**Reageert hij niet?** Maak de **1500** kleiner, bijvoorbeeld **1300**. **Schrikt hij ook zonder tik?** Maak het getal groter, bijvoorbeeld **1800**.

## Spelen maar!

Sluit het batterijpakje aan en zet het speeltje bij je kat. Blijf erbij en kijk: wat vindt je kat het leukst, springen of sluipen? 🐾

Klaar met spelen? Haal het batterijpakje eraf en zet het speeltje weg.

## Klaar! @showdialog

Super! Je hebt een **kattenspeeltje** gebouwd dat zelf beslist wanneer en hoe het speelt. En het voelt het als je kat terugtikt! 🌟

🔑 **Geheime code: KATTENKWAAD**. Typ hem op de lessenpagina bij deze les. Dan krijgt de les een vinkje en verdien je badges!

**Uitdagingen:**

1. Maak het speeltje **rustiger**: laat het tussen **5** en **20** seconden wachten.
2. Laat het sluipen ook weer **terug** sluipen. Tip: een tweede tellende lus met **160 min index**.
3. Lastig: maak een **derde** manier van spelen. Kies willekeurig **1 tot 3**, en gebruik het plusje van het ``||logic:als||`` blok voor een extra keuze.
