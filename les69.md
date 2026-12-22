# Les 69: Goocheltruc

## Welkom! @showdialog

Word een echte **goochelaar**! 🎩 Je micro:bit lijkt te kunnen **gedachten lezen**. Maar het geheim zit in jouw hand: een verstopt **magneetje**.

Truc 1: de micro:bit lacht **alleen** naar de goochelaar. Truc 2: iemand fluistert een getal en de micro:bit **raadt** het!

**Dit heb je nodig:** je micro:bit, de USB-kabel, het **batterijpakje** en een klein **magneetje** (bijvoorbeeld van de koelkast). Leuk erbij: een paar speelkaarten of briefjes met **1** tot **5**.

![Een magneetje verstopt in een hand vlak bij de micro:bit, met lijnen van de magnetische kracht](https://uitvindlab.nl/microbit/img/goocheltruc.png)

## 💡 Veilig met magneten @showdialog

Magneten zijn leuk, maar let op: ⚠️

- Houd magneten **weg van telefoons, bankpassen en laptops**. Die kunnen er kapot van gaan.
- Stop een magneet **nooit in je mond**. Een ingeslikte magneet is heel gevaarlijk. Laat kleine magneetjes ook niet slingeren bij kleine broertjes of zusjes.
- Bij je micro:bit mag een magneet wel. Daar gaat niets van stuk.

## 💡 Een kompas in je micro:bit @showdialog

In je micro:bit zit een piepklein **kompas**. Het voelt **magnetische kracht**. 🧲

De **aarde** is zelf een enorme, maar zwakke magneet. Die voelt je micro:bit altijd een beetje. Komt er een magneetje vlakbij, dan voelt hij opeens **veel meer**!

De kracht meet hij in **microtesla** (µT). Hoe **dichterbij** de magneet, hoe **groter** het getal. Een paar centimeter verder weg is het getal al veel kleiner.

**Wat:** Eerst laat je dat getal zien. **Waarom:** Zo zie je wat jouw micro:bit voelt, met en zonder magneet.

## Een getal laten zien

Sleep ``||basic:toon nummer||`` in ``||basic:de hele tijd||``.

```blocks
basic.forever(function () {
    basic.showNumber(0)
})
```

## Afronden

Klik op ``||math:Rekenen||`` en sleep ``||math:afronden||`` op de **0**.

```blocks
basic.forever(function () {
    basic.showNumber(Math.round(0))
})
```

**Waarom?** De micro:bit meet heel precies, met cijfers achter de komma. Afgerond is het getal korter en makkelijker te lezen.

## Magnetische kracht

Klik op ``||input:Invoer||`` en dan op **meer**. Sleep ``||input:magnetische kracht (µT) x||`` in het ``||math:afronden||``-blok.

```blocks
basic.forever(function () {
    basic.showNumber(Math.round(input.magneticForce(Dimension.X)))
})
```

## Kracht

Klik in dat blok op **x** en kies **kracht**.

```blocks
basic.forever(function () {
    basic.showNumber(Math.round(input.magneticForce(Dimension.Strength)))
})
```

**Waarom kracht?** **x**, **y** en **z** zijn de richtingen. **Kracht** is hoe sterk het samen is. De goocheltruc moet werken, hoe je de micro:bit ook vasthoudt.

## Probeer het

Kijk naar de micro:bit op het scherm. Hij laat steeds **0** zien.

Dat klopt! De micro:bit op het scherm heeft **geen** kompas. De magneet werkt alleen op je **echte** micro:bit.

## 🧩 Nu: Meten met de magneet @showdialog

**Wat:** Je meet het getal **zonder** magneet en **met** de magneet in je hand.

**Waarom:** Daarmee kies je straks een **drempel**: de grens tussen _geen magneet_ en _wel magneet_. Die is bij elke micro:bit en elke magneet anders. Daarom meet je eerst zelf!

**Nodig:** je magneetje.

## Op je echte micro:bit

Sluit je micro:bit aan met de **USB-kabel** en klik op ``|Downloaden|``. Sluit daarna het **batterijpakje** aan.

![De paarse knop Downloaden linksonder](https://uitvindlab.nl/microbit/img/downloaden.png)

## Meet: zonder magneet

Leg de magneet **ver weg**. Draai de micro:bit langzaam alle kanten op. Welke getallen zie je? Schrijf het **hoogste** getal op.

Dit is je **niets-getal**, bijvoorbeeld **60**.

**Waarom draaien?** Je micro:bit voelt de aarde. Draai je hem, dan verandert het getal een beetje.

## Zoek de beste plek

Houd de magneet **vlak boven** de micro:bit en schuif hem langzaam rond. Waar wordt het getal het **grootst**? Daar zit het kompas-chipje, aan de achterkant.

**Tip:** onthoud die beste plek. Daar zweef je straks met je goochelhand.

## Meet: magneet in je hand

Klem het magneetje tussen je **vingers**, aan de binnenkant van je hand. Houd je hand ongeveer **3 cm** boven de beste plek. Schrijf het getal op, bijvoorbeeld **900**.

![Een magneetje verstopt in een hand vlak bij de micro:bit, met lijnen van de magnetische kracht](https://uitvindlab.nl/microbit/img/goocheltruc.png)

## 💡 Een drempel kiezen @showdialog

Stel: zonder magneet zag je **60**, met de magneet **900**. Kies een getal **ertussenin**, bijvoorbeeld **300**. 🎯

Groter dan 300? Dan is de **goochelhand** dichtbij. Kleiner? Dan niet.

Kies de drempel niet te dicht bij je niets-getal. Anders denkt de micro:bit soms dat er een magneet is, terwijl dat niet zo is.

**Wat:** Truc 1: druk op **A**. Is de magneet dichtbij, dan lacht de micro:bit. Anders kijkt hij verdrietig.

**Waarom:** Zo lijkt het alsof de micro:bit **alleen** naar de goochelaar luistert.

## Het meetblok weg

Sleep ``||basic:toon nummer||`` (met alles erin) naar de **prullenbak**.

```blocks
basic.forever(function () {
})
```

## Knop A

Sleep ``||input:wanneer knop A wordt ingedrukt||`` naar het werkveld.

```blocks
input.onButtonPressed(Button.A, function () {
})
basic.forever(function () {
})
```

## Een keuze

Klik op ``||logic:Logisch||`` en sleep ``||logic:als dan anders||`` in het knop-A-blok.

```blocks
input.onButtonPressed(Button.A, function () {
    if (true) {
    } else {
    }
})
basic.forever(function () {
})
```

## Vergelijken

Sleep ``||logic:0 < 0||`` op het woord **waar**.

```blocks
input.onButtonPressed(Button.A, function () {
    if (0 < 0) {
    } else {
    }
})
basic.forever(function () {
})
```

## Groter dan

Klik op het **<** teken en kies **>**: **groter dan**.

```blocks
input.onButtonPressed(Button.A, function () {
    if (0 > 0) {
    } else {
    }
})
basic.forever(function () {
})
```

## Voel de magneet

Sleep ``||input:magnetische kracht (µT) x||`` op de **eerste 0**. Kies **kracht**.

```blocks
input.onButtonPressed(Button.A, function () {
    if (input.magneticForce(Dimension.Strength) > 0) {
    } else {
    }
})
basic.forever(function () {
})
```

## Jouw drempel

Typ op de **tweede 0** jouw drempel, bijvoorbeeld **300**.

```blocks
input.onButtonPressed(Button.A, function () {
    if (input.magneticForce(Dimension.Strength) > 300) {
    } else {
    }
})
basic.forever(function () {
})
```

**Wat staat er nu?** _Als de magnetische kracht groter is dan 300..._ Dus: als de goochelhand dichtbij is.

## Blij

Sleep ``||basic:toon pictogram||`` in het **dan**-gat. Kies het **blije** gezicht. 😀

```blocks
input.onButtonPressed(Button.A, function () {
    if (input.magneticForce(Dimension.Strength) > 300) {
        basic.showIcon(IconNames.Happy)
    } else {
    }
})
basic.forever(function () {
})
```

## Giechelen

Klik op ``||music:Muziek||`` en sleep ``||music:speel giechelen tot het klaar is||`` onder het blije gezicht. Kies **op de achtergrond**.

```blocks
input.onButtonPressed(Button.A, function () {
    if (input.magneticForce(Dimension.Strength) > 300) {
        basic.showIcon(IconNames.Happy)
        music.play(music.builtinPlayableSoundEffect(soundExpression.giggle), music.PlaybackMode.InBackground)
    } else {
    }
})
basic.forever(function () {
})
```

Geluid hoor je op een micro:bit V2 (met luidsprekertje). 🔊

## Verdrietig

Sleep nog een ``||basic:toon pictogram||`` in het **anders**-gat. Kies het **verdrietige** gezicht.

```blocks
input.onButtonPressed(Button.A, function () {
    if (input.magneticForce(Dimension.Strength) > 300) {
        basic.showIcon(IconNames.Happy)
        music.play(music.builtinPlayableSoundEffect(soundExpression.giggle), music.PlaybackMode.InBackground)
    } else {
        basic.showIcon(IconNames.Sad)
    }
})
basic.forever(function () {
})
```

## Even wachten

Sleep ``||basic:pauzeer (ms) 100||`` onder het hele **als**-blok, nog in knop A. Typ **1500**.

```blocks
input.onButtonPressed(Button.A, function () {
    if (input.magneticForce(Dimension.Strength) > 300) {
        basic.showIcon(IconNames.Happy)
        music.play(music.builtinPlayableSoundEffect(soundExpression.giggle), music.PlaybackMode.InBackground)
    } else {
        basic.showIcon(IconNames.Sad)
    }
    basic.pause(1500)
})
basic.forever(function () {
})
```

## Scherm leeg

Sleep ``||basic:Wis scherm||`` onder de pauze.

```blocks
input.onButtonPressed(Button.A, function () {
    if (input.magneticForce(Dimension.Strength) > 300) {
        basic.showIcon(IconNames.Happy)
        music.play(music.builtinPlayableSoundEffect(soundExpression.giggle), music.PlaybackMode.InBackground)
    } else {
        basic.showIcon(IconNames.Sad)
    }
    basic.pause(1500)
    basic.clearScreen()
})
basic.forever(function () {
})
```

**Waarom?** Een leeg scherm verklapt niets. Klaar voor de volgende poging!

## Probeer het

Klik op **A** op de micro:bit op het scherm. Zie je het **verdrietige** gezicht? Dat klopt: hier is geen magneet.

Klik op ``|Downloaden|``. Druk op je echte micro:bit op **A**, met en zonder de magneet in je hand. Lacht hij alleen naar de goochelhand? 🎩

## 💡 Goochelaars en verstopte wetenschap @showdialog

Goochelaars gebruiken vaak **wetenschap** die het publiek niet ziet. Een verstopte **magneet** in een tafel. Een **spiegel** in een doos. Een kaart met een geheim **teken**. 🪄

En ze gebruiken **afleiding**: mensen kijken waar de goochelaar kijkt, en luisteren naar zijn verhaal. Zo let niemand op zijn hand.

Voor truc 2 laat je de micro:bit **stiekem tellen**. Elke keer dat jouw goochelhand vlak langs komt, telt hij **1** erbij. Niemand ziet het: het scherm blijft leeg!

**Wat:** Je maakt een doosje **getal** dat stiekem telt. **Waarom:** Zo kun jij het getal in de micro:bit stoppen, zonder een knop aan te raken.

## Een doosje getal

Klik op ``||variables:Variabelen||`` en dan op **Maak een variabele...** Typ **getal** en klik op **Ok**.

```blocks
let getal = 0
input.onButtonPressed(Button.A, function () {
    if (input.magneticForce(Dimension.Strength) > 300) {
        basic.showIcon(IconNames.Happy)
        music.play(music.builtinPlayableSoundEffect(soundExpression.giggle), music.PlaybackMode.InBackground)
    } else {
        basic.showIcon(IconNames.Sad)
    }
    basic.pause(1500)
    basic.clearScreen()
})
basic.forever(function () {
})
```

## Een vraag

Klik op ``||logic:Logisch||`` en sleep ``||logic:als dan||`` in ``||basic:de hele tijd||``.

```blocks
let getal = 0
input.onButtonPressed(Button.A, function () {
    if (input.magneticForce(Dimension.Strength) > 300) {
        basic.showIcon(IconNames.Happy)
        music.play(music.builtinPlayableSoundEffect(soundExpression.giggle), music.PlaybackMode.InBackground)
    } else {
        basic.showIcon(IconNames.Sad)
    }
    basic.pause(1500)
    basic.clearScreen()
})
basic.forever(function () {
    if (true) {
    }
})
```

## Is de hand dichtbij?

Klik met de **rechtermuisknop** op het blok ``||logic:0 > 0||`` in knop A, met de magneet erin, en kies **Dupliceren**. Sleep de kopie op **waar** in ``||basic:de hele tijd||``.

```blocks
let getal = 0
input.onButtonPressed(Button.A, function () {
    if (input.magneticForce(Dimension.Strength) > 300) {
        basic.showIcon(IconNames.Happy)
        music.play(music.builtinPlayableSoundEffect(soundExpression.giggle), music.PlaybackMode.InBackground)
    } else {
        basic.showIcon(IconNames.Sad)
    }
    basic.pause(1500)
    basic.clearScreen()
})
basic.forever(function () {
    if (input.magneticForce(Dimension.Strength) > 300) {
    }
})
```

## Stiekem tellen

Sleep ``||variables:verander getal met 1||`` in het **als**-blok.

```blocks
let getal = 0
input.onButtonPressed(Button.A, function () {
    if (input.magneticForce(Dimension.Strength) > 300) {
        basic.showIcon(IconNames.Happy)
        music.play(music.builtinPlayableSoundEffect(soundExpression.giggle), music.PlaybackMode.InBackground)
    } else {
        basic.showIcon(IconNames.Sad)
    }
    basic.pause(1500)
    basic.clearScreen()
})
basic.forever(function () {
    if (input.magneticForce(Dimension.Strength) > 300) {
        getal += 1
    }
})
```

## Probeer het

Klik op ``|Downloaden|`` en houd je goochelhand **één** tel boven je echte micro:bit. Je ziet niets, maar hij telt.

Maar pas op: hij telt **heel snel** door zolang je hand er is, wel tien keer per seconde! Dat los je zo op. 🤔

## 💡 Wachten tot de hand weg is @showdialog

De micro:bit kijkt heel vaak: **is de hand er?** Zolang jouw hand blijft hangen, zegt hij steeds _ja_, en telt hij steeds door. ⏩

Daarom laat je hem na het tellen **wachten**, **zolang** de magneet nog dichtbij is. Daar is de lus ``||loops:terwijl||`` voor.

Net als bij het oversteken: je wacht **zolang** er een auto aankomt. Pas als hij weg is, loop je verder. 🚗

## Terwijl

Klik op ``||loops:Lussen||`` en sleep ``||loops:terwijl||`` onder ``||variables:verander getal met 1||``.

```blocks
let getal = 0
input.onButtonPressed(Button.A, function () {
    if (input.magneticForce(Dimension.Strength) > 300) {
        basic.showIcon(IconNames.Happy)
        music.play(music.builtinPlayableSoundEffect(soundExpression.giggle), music.PlaybackMode.InBackground)
    } else {
        basic.showIcon(IconNames.Sad)
    }
    basic.pause(1500)
    basic.clearScreen()
})
basic.forever(function () {
    if (input.magneticForce(Dimension.Strength) > 300) {
        getal += 1
        while (false) {
        }
    }
})
```

## Zolang de hand er is

Dupliceer nog een keer ``||logic:0 > 0||`` met de magneet erin. Sleep de kopie op **onwaar** in ``||loops:terwijl||``.

```blocks
let getal = 0
input.onButtonPressed(Button.A, function () {
    if (input.magneticForce(Dimension.Strength) > 300) {
        basic.showIcon(IconNames.Happy)
        music.play(music.builtinPlayableSoundEffect(soundExpression.giggle), music.PlaybackMode.InBackground)
    } else {
        basic.showIcon(IconNames.Sad)
    }
    basic.pause(1500)
    basic.clearScreen()
})
basic.forever(function () {
    if (input.magneticForce(Dimension.Strength) > 300) {
        getal += 1
        while (input.magneticForce(Dimension.Strength) > 300) {
        }
    }
})
```

## Even wachten

Sleep ``||basic:pauzeer (ms) 100||`` in de **terwijl**-lus en typ **50**.

```blocks
let getal = 0
input.onButtonPressed(Button.A, function () {
    if (input.magneticForce(Dimension.Strength) > 300) {
        basic.showIcon(IconNames.Happy)
        music.play(music.builtinPlayableSoundEffect(soundExpression.giggle), music.PlaybackMode.InBackground)
    } else {
        basic.showIcon(IconNames.Sad)
    }
    basic.pause(1500)
    basic.clearScreen()
})
basic.forever(function () {
    if (input.magneticForce(Dimension.Strength) > 300) {
        getal += 1
        while (input.magneticForce(Dimension.Strength) > 300) {
            basic.pause(50)
        }
    }
})
```

**Wat staat er nu?** _Komt de hand, tel 1. Wacht dan zolang de hand er nog is._ Zo telt elke **zwaai** precies één keer.

## 🧩 Nu: Het getal laten zien @showdialog

**Wat:** **Schudt** iemand de micro:bit, dan laat hij het getal zien. Daarna begint hij weer bij **0**.

**Waarom:** Het publiek schudt zelf. Dan lijkt het alsof de micro:bit het **zelf** weet!

## Bij schudden

Klik op ``||input:Invoer||`` en sleep ``||input:bij schudden||`` naar het werkveld.

```blocks
let getal = 0
input.onButtonPressed(Button.A, function () {
    if (input.magneticForce(Dimension.Strength) > 300) {
        basic.showIcon(IconNames.Happy)
        music.play(music.builtinPlayableSoundEffect(soundExpression.giggle), music.PlaybackMode.InBackground)
    } else {
        basic.showIcon(IconNames.Sad)
    }
    basic.pause(1500)
    basic.clearScreen()
})
input.onGesture(Gesture.Shake, function () {
})
basic.forever(function () {
    if (input.magneticForce(Dimension.Strength) > 300) {
        getal += 1
        while (input.magneticForce(Dimension.Strength) > 300) {
            basic.pause(50)
        }
    }
})
```

## Toon nummer

Sleep ``||basic:toon nummer||`` in ``||input:bij schudden||``.

```blocks
let getal = 0
input.onButtonPressed(Button.A, function () {
    if (input.magneticForce(Dimension.Strength) > 300) {
        basic.showIcon(IconNames.Happy)
        music.play(music.builtinPlayableSoundEffect(soundExpression.giggle), music.PlaybackMode.InBackground)
    } else {
        basic.showIcon(IconNames.Sad)
    }
    basic.pause(1500)
    basic.clearScreen()
})
input.onGesture(Gesture.Shake, function () {
    basic.showNumber(0)
})
basic.forever(function () {
    if (input.magneticForce(Dimension.Strength) > 300) {
        getal += 1
        while (input.magneticForce(Dimension.Strength) > 300) {
            basic.pause(50)
        }
    }
})
```

## Het getal

Sleep ``||variables:getal||`` op de **0**.

```blocks
let getal = 0
input.onButtonPressed(Button.A, function () {
    if (input.magneticForce(Dimension.Strength) > 300) {
        basic.showIcon(IconNames.Happy)
        music.play(music.builtinPlayableSoundEffect(soundExpression.giggle), music.PlaybackMode.InBackground)
    } else {
        basic.showIcon(IconNames.Sad)
    }
    basic.pause(1500)
    basic.clearScreen()
})
input.onGesture(Gesture.Shake, function () {
    basic.showNumber(getal)
})
basic.forever(function () {
    if (input.magneticForce(Dimension.Strength) > 300) {
        getal += 1
        while (input.magneticForce(Dimension.Strength) > 300) {
            basic.pause(50)
        }
    }
})
```

## Weer bij 0

Sleep ``||variables:stel getal in op 0||`` onder ``||basic:toon nummer||``.

```blocks
let getal = 0
input.onButtonPressed(Button.A, function () {
    if (input.magneticForce(Dimension.Strength) > 300) {
        basic.showIcon(IconNames.Happy)
        music.play(music.builtinPlayableSoundEffect(soundExpression.giggle), music.PlaybackMode.InBackground)
    } else {
        basic.showIcon(IconNames.Sad)
    }
    basic.pause(1500)
    basic.clearScreen()
})
input.onGesture(Gesture.Shake, function () {
    basic.showNumber(getal)
    getal = 0
})
basic.forever(function () {
    if (input.magneticForce(Dimension.Strength) > 300) {
        getal += 1
        while (input.magneticForce(Dimension.Strength) > 300) {
            basic.pause(50)
        }
    }
})
```

## Na truc 1 ook bij 0

Sleep nog een ``||variables:stel getal in op 0||`` onderaan in het knop-A-blok, onder **Wis scherm**.

```blocks
let getal = 0
input.onButtonPressed(Button.A, function () {
    if (input.magneticForce(Dimension.Strength) > 300) {
        basic.showIcon(IconNames.Happy)
        music.play(music.builtinPlayableSoundEffect(soundExpression.giggle), music.PlaybackMode.InBackground)
    } else {
        basic.showIcon(IconNames.Sad)
    }
    basic.pause(1500)
    basic.clearScreen()
    getal = 0
})
input.onGesture(Gesture.Shake, function () {
    basic.showNumber(getal)
    getal = 0
})
basic.forever(function () {
    if (input.magneticForce(Dimension.Strength) > 300) {
        getal += 1
        while (input.magneticForce(Dimension.Strength) > 300) {
            basic.pause(50)
        }
    }
})
```

**Waarom?** Bij truc 1 komt je goochelhand ook langs. Die zwaai mag niet meetellen voor truc 2.

## Probeer het

Klik op **SHAKE** bij de micro:bit op het scherm. Zie je een **0**? Klopt: hier is geen magneet.

![De knop SHAKE onder de micro:bit op het scherm](https://uitvindlab.nl/microbit/img/sim-schudden.png)

## Test op je echte micro:bit

Klik op ``|Downloaden|``. Zwaai je goochelhand **3 keer** rustig vlak over de beste plek. Schud dan de micro:bit.

Zie je een **3**? Telt hij te veel of te weinig? Zwaai dan langzamer, of kies een andere drempel. 🔧

## 🧩 Nu: De voorstelling @showdialog

**Wat:** Je oefent de trucs, met een **goochelpraatje**. Het praatje is net zo belangrijk als de techniek!

**Waarom:** Het publiek moet naar je **verhaal** luisteren, en niet naar je **hand** kijken.

**Nodig:** je micro:bit met batterijpakje, het magneetje, en briefjes of kaarten met **1** tot **5**.

## Voorbereiden

Klem het magneetje tussen je **vingers**, aan de binnenkant van je hand. Oefen voor de spiegel: zie je het magneetje nog? 🪞

Leg de micro:bit met het scherm omhoog op tafel.

## Truc 1: alleen voor goochelaars

Zeg: _Deze micro:bit is betoverd. Hij lacht alleen naar échte goochelaars._

Laat iemand uit het publiek op **A** drukken: verdrietig! Pak de micro:bit dan zelf op, met je goochelhand **eronder**, en druk op **A**: hij lacht! 😀

## Truc 2: de fluister-truc

Laat iemand een kaartje kiezen van **1** tot **5**. Zeg: _Fluister je getal tegen de micro:bit. Hij heeft een microfoontje, hij luistert!_ Jij luistert stiekem mee. 🤫

Zeg: _Hij moet even nadenken..._ en zwaai met je goochelhand vlak over de micro:bit, precies zo vaak als het getal.

## Het grote moment

Zeg: _Schud hem maar, dan zegt hij je getal!_ Het publiek schudt, en daar is het getal! 🎉

**Goocheltip:** zwaai ook een paar keer **hoog** in de lucht. Die tellen niet mee, want de magneet is dan te ver weg. Zo kan niemand meetellen!

## Nooit verklappen

Een echte goochelaar verklapt zijn truc **nooit**. Alleen aan iemand die ook goochelaar wil worden. 🎩

Oefen een paar keer, dan voer je het op voor je familie.

## Klaar! @showdialog

Applaus! 👏 Je bent nu een **goochelaar** én een **wetenschapper**. Je weet hoe een kompas magneten voelt, en hoe je dat verstopt in een truc.

🔑 **Geheime code: ABRACADABRA**. Typ hem op de lessenpagina bij deze les. Dan krijgt de les een vinkje en verdien je badges!

**Uitdagingen:**

1. Laat de micro:bit bij truc 1 een **hart** of een **konijn** laten zien in plaats van een blij gezicht. 🐰
2. Laat bij truc 2 niet een getal zien, maar een **plaatje**: zwaai 1 keer voor een hart, 2 keer voor een ster, 3 keer voor een konijn. Gebruik ``||logic:als||`` met **getal = 1**, **getal = 2** en **getal = 3**.
3. Lastig: maak de **verwisselde knoppen**-truc. Plak briefjes met **A** en **B** op de knoppen. Is de goochelhand dichtbij, dan laat knop A een **B** zien en knop B een **A**!
