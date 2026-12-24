# Les 87: Kattenluik-teller

## Welkom! @showdialog

Hoe vaak gaat jouw kat naar buiten als jij op school bent? En wanneer kwam hij voor het laatst door het luikje? 🐈

Je micro:bit gaat het **tellen**! Op het luikje plak je een **magneet**. Gaat het luikje open, dan voelt de micro:bit dat en telt hij **1** erbij. Met knop A zie je wanneer de kat voor het laatst door het luikje ging.

**Wat heb je nodig?** Je micro:bit, de USB-kabel, het **batterijpakje**, een **sterk rond magneetje** (geen platte reclamemagneet), **plakband** en een **potlood**. En een **kattenluik**. Heb je geen kat? Oefen dan met een **kastdeurtje**.

![Een kattenluik met een magneet onderaan het klepje en de micro:bit ernaast op de deur](https://uitvindlab.nl/microbit/img/kattenluik.png)

## 💡 Veilig met magneten @showdialog

Magneten zijn handig, maar let op: ⚠️

- Houd magneten **weg van telefoons, bankpassen en laptops**.
- Een magneet gaat **nooit in je mond**. Voor dieren geldt dat ook! Plak de magneet daarom heel **stevig** vast, zodat je kat hem er niet af kan krabben.
- Vraag eerst of je iets op de deur **mag** plakken.

## 💡 Hoe telt de micro:bit de kat? @showdialog

In je micro:bit zit een **kompas**: een chipje dat **magnetische kracht** meet. Dat ken je van het magneetslot in les 46. 🧲

De magneet zit op het **klepje** van het luikje. De micro:bit zit er vlak naast, op de deur.

- Luikje **dicht**: de magneet is dichtbij. De kracht is **groot**.
- Luikje **open**: de magneet zwaait weg. De kracht wordt **klein**.

**Wat:** Eerst meet je hoe groot de kracht is. **Waarom:** Dan weet je straks welk getal bij dicht en welk bij open hoort.

## Een getal laten zien

Sleep ``||basic:toon nummer||`` in ``||basic:de hele tijd||``.

```blocks
basic.forever(function () {
    basic.showNumber(0)
})
```

## Magnetische kracht

Klik op ``||input:Invoer||``. Sleep ``||input:magnetische kracht (µT) x||`` op de **0**. Zie je hem niet? Kijk dan onder **...meer**.

```blocks
basic.forever(function () {
    basic.showNumber(input.magneticForce(Dimension.X))
})
```

## Kies kracht

Klik op het pijltje bij **x** en kies **kracht**.

```blocks
basic.forever(function () {
    basic.showNumber(input.magneticForce(Dimension.Strength))
})
```

**Waarom kracht?** Dan meet je alle richtingen samen. Het maakt dan niet uit hoe de magneet zit.

## Op je echte micro:bit

Sluit je micro:bit aan met de **USB-kabel** en klik op ``|Downloaden|``. Haal de kabel eruit en sluit het **batterijpakje** aan.

![De paarse knop Downloaden linksonder](https://uitvindlab.nl/microbit/img/downloaden.png)

Laat hij eerst **TILT TO FILL SCREEN** zien? Kantel hem dan langzaam alle kanten op, tot alle lampjes aan zijn. Dat ken je nog van les 46.

## Zoek het sleutelgat

Beweeg de magneet langzaam over de **achterkant** van de micro:bit. Waar wordt het getal het **hoogst**? Daar zit het kompas-chipje: je **sleutelgat**. 🔑

Onthoud waar het zit. Die plek moet straks vlak bij de magneet op het luikje komen.

## 🧩 Nu: Meten bij het luikje @showdialog

**Wat:** Je plakt de magneet op het klepje en houdt de micro:bit ernaast. Je meet het getal bij **dicht** en bij **open**.

**Waarom:** Met die twee getallen kies je straks een drempel.

**Nodig:** De magneet, plakband, het batterijpakje en het luikje (of een kastdeurtje).

![Een kattenluik met een magneet onderaan het klepje en de micro:bit ernaast op de deur](https://uitvindlab.nl/microbit/img/kattenluik.png)

## Bouwen: de magneet

Plak de magneet onderaan op het **klepje**, in de **hoek** bij de rand, aan de kant van jouw huis. Gebruik veel plakband.

**Waarom onderaan?** Het klepje hangt aan de bovenkant. De onderkant zwaait het verst weg als de kat erdoor gaat.

**Een kastdeurtje?** Plak de magneet op de rand van het deurtje, aan de kant die opengaat.

## Bouwen: de micro:bit ernaast

Houd de micro:bit tegen de deur, **naast** het luikje, vlak bij de hoek met de magneet. Het sleutelgat zit zo dicht mogelijk bij de magneet. Plak hem nog **niet** vast.

De micro:bit mag het klepje **niet** raken. Je kat moet er gewoon door kunnen!

## Meet: dicht

Laat het luikje **dicht** hangen. Welk getal zie je? Schrijf het op. Dit is je **dicht-getal**.

**Is het getal klein?** Schuif de micro:bit dichter naar de magneet, en meet opnieuw.

## Meet: open

Duw het klepje met je hand **open**, zo ver als de kat dat ook doet. Schrijf het getal op. Dit is je **open-getal**.

Het open-getal moet veel **kleiner** zijn dan het dicht-getal.

**Verandert het getal bijna niet?** Dan is je magneet te zwak. Neem een sterker magneetje, of houd de micro:bit nog dichter bij de hoek van het klepje.

**Tip:** sommige kattenluiken hebben zelf al een **magneetje** om dicht te blijven. Dat geeft niet. Als het getal maar verandert als het luikje opengaat!

## Bouwen: de plek aftekenen

Gaat het goed? Trek dan met **potlood** een lijntje om de micro:bit heen, op de deur. Zo vind je de plek straks precies terug.

Plak hem nog **niet** vast. Je moet hem nog een paar keer aan de computer hangen.

## 💡 Een drempel kiezen @showdialog

Stel: dicht meet je **350** en open meet je **55**. (Alleen de aarde geeft al ongeveer **50**.) Kies een getal **ertussenin**, bijvoorbeeld **200**. Dat is je **drempel**.

Is de kracht **kleiner** dan 200? Dan is het luikje **open**. Er gaat een kat door! 🐈

Jouw getallen zijn vast anders. Gebruik je **eigen** getallen.

**Wat:** Nu maak je de teller. **Waarom:** Meten heb je gedaan, nu moet de micro:bit zelf gaan kijken en tellen.

## Het testblok weg

Sleep ``||basic:toon nummer||`` (met alles erin) naar de **prullenbak**.

```blocks
basic.forever(function () {
})
```

## Steeds kijken

Klik op ``||logic:Logisch||`` en sleep ``||logic:als dan||`` in ``||basic:de hele tijd||``.

```blocks
basic.forever(function () {
    if (true) {
    }
})
```

## Vergelijken

Sleep ``||logic:0 < 0||`` op het woord **waar**.

```blocks
basic.forever(function () {
    if (0 < 0) {
    }
})
```

## Meet de magneet

Sleep ``||input:magnetische kracht (µT) x||`` op de **eerste 0**. Kies weer **kracht**.

```blocks
basic.forever(function () {
    if (input.magneticForce(Dimension.Strength) < 0) {
    }
})
```

## Jouw drempel

Typ op de **tweede 0** jouw drempel, bijvoorbeeld **200**.

```blocks
basic.forever(function () {
    if (input.magneticForce(Dimension.Strength) < 200) {
    }
})
```

**Wat staat er nu?** _Als de magnetische kracht kleiner is dan 200..._ Dus: als het luikje open is.

## Maak een variabele

Klik op ``||variables:Variabelen||`` en dan op **Maak een variabele...** Noem hem **teller** en klik op **Ok**.

```blocks
let teller = 0
basic.forever(function () {
    if (input.magneticForce(Dimension.Strength) < 200) {
    }
})
```

## Eén kat erbij

Sleep ``||variables:verander teller met 1||`` in het **dan**-gat.

```blocks
let teller = 0
basic.forever(function () {
    if (input.magneticForce(Dimension.Strength) < 200) {
        teller += 1
    }
})
```

## Laat het zien

Sleep ``||basic:toon nummer||`` eronder. Sleep het rondje ``||variables:teller||`` op de **0**.

```blocks
let teller = 0
basic.forever(function () {
    if (input.magneticForce(Dimension.Strength) < 200) {
        teller += 1
        basic.showNumber(teller)
    }
})
```

## Test het luikje

Klik op ``|Downloaden|``. Haal de kabel eruit en sluit het batterijpakje aan. Moet hij kantelen (**TILT TO FILL SCREEN**)? Doe dat een flink stuk bij de magneet **vandaan**. Houd de micro:bit daarna op je potloodlijntje.

Duw het luikje **één keer** open en houd het **3 seconden** open. Laat het dan los.

Wat zie je? Waarschijnlijk telt hij veel te veel: **1**, **2**, **3**, **4**... 😮 Hoe kan dat?

## 💡 Eén kat, één keer tellen @showdialog

De micro:bit kijkt steeds opnieuw. Zolang het luikje open is, ziet hij elke keer weer: open! En dan telt hij steeds weer **1** erbij.

En na de kat **klappert** het luikje nog even heen en weer. Ook dat telt hij mee.

Zo los je het op:

- Na het tellen **wacht** de micro:bit tot het luikje weer **dicht** is.
- Daarna wacht hij nog **3 seconden**, tot het klapperen klaar is.

**Wat:** Je gebruikt de lus ``||loops:terwijl||``, net als in les 11. **Waarom:** _Terwijl_ het luikje open is, doet de teller niets.

## Wachten tot het dicht is

Klik op ``||loops:Lussen||`` en sleep ``||loops:terwijl||`` onder ``||basic:toon nummer||``.

```blocks
let teller = 0
basic.forever(function () {
    if (input.magneticForce(Dimension.Strength) < 200) {
        teller += 1
        basic.showNumber(teller)
        while (false) {
        }
    }
})
```

## Is het nog open?

Klik met de **rechtermuisknop** op het blok ``||logic:magnetische kracht < 200||`` in het ``||logic:als||`` blok en kies **Dupliceren**. Sleep de kopie op het lege vakje van ``||loops:terwijl||``.

```blocks
let teller = 0
basic.forever(function () {
    if (input.magneticForce(Dimension.Strength) < 200) {
        teller += 1
        basic.showNumber(teller)
        while (input.magneticForce(Dimension.Strength) < 200) {
        }
    }
})
```

**Wat staat er nu?** _Terwijl de magnetische kracht kleiner is dan 200..._ Dus: zolang het luikje open is.

## Even wachten

Zet een ``||basic:pauzeer (ms)||`` **in** de ``||loops:terwijl||`` lus en typ **100**.

```blocks
let teller = 0
basic.forever(function () {
    if (input.magneticForce(Dimension.Strength) < 200) {
        teller += 1
        basic.showNumber(teller)
        while (input.magneticForce(Dimension.Strength) < 200) {
            basic.pause(100)
        }
    }
})
```

**Wat doet dit blokje?** De micro:bit wacht een tiende seconde en kijkt dan weer. Zo kijkt hij **10 keer per seconde** of het luikje al dicht is.

## Klaar met klapperen

Sleep nog een ``||basic:pauzeer (ms)||`` **onder** de ``||loops:terwijl||`` lus (dus niet erin). Typ **3000**.

```blocks
let teller = 0
basic.forever(function () {
    if (input.magneticForce(Dimension.Strength) < 200) {
        teller += 1
        basic.showNumber(teller)
        while (input.magneticForce(Dimension.Strength) < 200) {
            basic.pause(100)
        }
        basic.pause(3000)
    }
})
```

**Waarom 3000?** Na de kat zwaait het klepje nog even heen en weer. **3 seconden** later hangt het weer stil.

## Probeer het

Kijk naar de micro:bit op het scherm. Hij laat een **1** zien, en daarna gebeurt er niets meer.

Klopt dat? Ja! Op het scherm is er **geen magneet**. Daarom denkt de micro:bit dat het luikje de hele tijd **open** staat. Hij telt één keer en wacht dan tot het dicht is. Tijd voor het echte luikje!

## Test het echte luikje

Klik op ``|Downloaden|``. Haal de kabel eruit en sluit het batterijpakje aan.

Zie je **TILT TO FILL SCREEN**? Kantel de micro:bit dan eerst, een flink stuk bij de magneet **vandaan**. Zo leert hij de aarde kennen en niet je magneet.

Zie je een 1? Dan meet de micro:bit nog **zonder** magneet. Houd hem op je potloodlijntje en druk op het knopje op de **achterkant** om opnieuw te beginnen.

Duw het luikje nu **één keer** open en laat het los. Telt hij precies **1**? Doe het nog een paar keer. Duw ook eens **hard**, zodat het lang klappert.

**Telt hij te veel?** Maak de pauze langer, bijvoorbeeld **5000**. **Telt hij niets?** Kies een hogere drempel.

## 🧩 Nu: Wanneer was de kat er? @showdialog

**Wat:** De micro:bit onthoudt **wanneer** de kat voor het laatst door het luikje ging. Met knop **A** zie je dat.

**Waarom:** Zo weet je of je kat net nog binnen was, of al uren buiten is.

De micro:bit heeft geen klok. Maar hij heeft wel een **stopwatch**: ``||input:looptijd (ms)||``. Die begint te lopen als je de micro:bit aanzet. Dat ken je van les 66.

## Nog een variabele

Maak nog een variabele: **laatste**. Sleep ``||variables:stel laatste in op 0||`` onder ``||basic:toon nummer||`` in het ``||logic:als||`` blok.

```blocks
let teller = 0
let laatste = 0
basic.forever(function () {
    if (input.magneticForce(Dimension.Strength) < 200) {
        teller += 1
        basic.showNumber(teller)
        laatste = 0
        while (input.magneticForce(Dimension.Strength) < 200) {
            basic.pause(100)
        }
        basic.pause(3000)
    }
})
```

**Let op:** kies met het pijltje **laatste**, niet teller.

## De stopwatch

Sleep ``||input:looptijd (ms)||`` op de **0**. Zie je hem niet? Kijk dan onder **...meer**.

```blocks
let teller = 0
let laatste = 0
basic.forever(function () {
    if (input.magneticForce(Dimension.Strength) < 200) {
        teller += 1
        basic.showNumber(teller)
        laatste = input.runningTime()
        while (input.magneticForce(Dimension.Strength) < 200) {
            basic.pause(100)
        }
        basic.pause(3000)
    }
})
```

**Wat doet dit blokje?** Op het moment dat de kat door het luikje gaat, schrijft de micro:bit de stand van zijn stopwatch in het doosje **laatste**.

## Knop A

Sleep ``||input:wanneer knop A wordt ingedrukt||`` naar het werkveld. Sleep ``||basic:toon nummer||`` erin.

```blocks
let teller = 0
let laatste = 0
input.onButtonPressed(Button.A, function () {
    basic.showNumber(0)
})
basic.forever(function () {
    if (input.magneticForce(Dimension.Strength) < 200) {
        teller += 1
        basic.showNumber(teller)
        laatste = input.runningTime()
        while (input.magneticForce(Dimension.Strength) < 200) {
            basic.pause(100)
        }
        basic.pause(3000)
    }
})
```

## 💡 Van milliseconden naar minuten @showdialog

De stopwatch telt in **milliseconden**. Na een uur staat er al **3600000**. Zo'n lang getal lees je niet makkelijk! 😵

Daarom reken je het om naar **minuten**. Een minuut is **60000** milliseconden. Dus: deel door 60000.

En dan rond je het af, zodat er geen komma in staat. Dat ken je van les 66.

## Afronden

Klik op ``||math:Rekenen||`` en sleep ``||math:afronden||`` op de **0** in het knop-A-blok.

```blocks
let teller = 0
let laatste = 0
input.onButtonPressed(Button.A, function () {
    basic.showNumber(Math.round(0))
})
basic.forever(function () {
    if (input.magneticForce(Dimension.Strength) < 200) {
        teller += 1
        basic.showNumber(teller)
        laatste = input.runningTime()
        while (input.magneticForce(Dimension.Strength) < 200) {
            basic.pause(100)
        }
        basic.pause(3000)
    }
})
```

## Delen

Sleep ``||math:0 ÷ 0||`` in ``||math:afronden||``.

```blocks
let teller = 0
let laatste = 0
input.onButtonPressed(Button.A, function () {
    basic.showNumber(Math.round(0 / 0))
})
basic.forever(function () {
    if (input.magneticForce(Dimension.Strength) < 200) {
        teller += 1
        basic.showNumber(teller)
        laatste = input.runningTime()
        while (input.magneticForce(Dimension.Strength) < 200) {
            basic.pause(100)
        }
        basic.pause(3000)
    }
})
```

## Laatste gedeeld door 60000

Sleep het rondje ``||variables:laatste||`` op de **eerste 0** van het deel-blok. Typ op de **tweede 0** het getal **60000**.

```blocks
let teller = 0
let laatste = 0
input.onButtonPressed(Button.A, function () {
    basic.showNumber(Math.round(laatste / 60000))
})
basic.forever(function () {
    if (input.magneticForce(Dimension.Strength) < 200) {
        teller += 1
        basic.showNumber(teller)
        laatste = input.runningTime()
        while (input.magneticForce(Dimension.Strength) < 200) {
            basic.pause(100)
        }
        basic.pause(3000)
    }
})
```

**Wat laat knop A nu zien?** Na hoeveel **minuten** de kat voor het laatst door het luikje ging, geteld vanaf het moment dat je de micro:bit aanzette.

## 🧩 Nu: Hoe vaak? @showdialog

**Wat:** Met knop **B** zie je hoe vaak de kat door het luikje ging.

**Waarom:** Het getal op het scherm blijft staan, maar een getal van twee cijfers schuift voorbij. Met B kun je het altijd nog een keer zien.

## Knop B

Sleep nog een ``||input:wanneer knop A wordt ingedrukt||`` naar het werkveld en kies **B**. Sleep ``||basic:toon nummer||`` erin, met het rondje ``||variables:teller||`` erop.

```blocks
let teller = 0
let laatste = 0
input.onButtonPressed(Button.A, function () {
    basic.showNumber(Math.round(laatste / 60000))
})
input.onButtonPressed(Button.B, function () {
    basic.showNumber(teller)
})
basic.forever(function () {
    if (input.magneticForce(Dimension.Strength) < 200) {
        teller += 1
        basic.showNumber(teller)
        laatste = input.runningTime()
        while (input.magneticForce(Dimension.Strength) < 200) {
            basic.pause(100)
        }
        basic.pause(3000)
    }
})
```

## Aan het werk

Klik op ``|Downloaden|``. Haal de kabel eruit en sluit het batterijpakje aan. Moet hij kantelen (**TILT TO FILL SCREEN**)? Doe dat een stuk bij de magneet vandaan.

Plak de micro:bit nu **vast** op je potloodlijntje, met het scherm naar je toe. Plak het batterijpakje eronder. Plak geen plakband over het scherm.

Haal daarna de stekker van het batterijpakje even uit de micro:bit en doe hem er weer in. Zo begint hij opnieuw te tellen, bij **0**. Kantelen hoeft dan meestal niet meer: dat onthoudt hij.

Kijk hoe laat het is als je hem **aanzet**, en schrijf dat op. Bijvoorbeeld: **8:00**. ⏰

## Wat deed de kat?

Kom later terug. Druk op **B**: hoe vaak ging de kat door het luikje? Druk op **A**: na hoeveel minuten was dat de laatste keer?

**Rekenen:** je zette hem om 8:00 aan en A zegt **95**. 95 minuten is 1 uur en 35 minuten. Dus de kat ging om **9:35** voor het laatst door het luikje! 🐾

**Let op:** de teller telt elke keer dat het luikje opengaat. Naar binnen **en** naar buiten. Twee keer is dus één keer heen en weer.

## Klaar! @showdialog

Goed gedaan! Je hebt een echte **kattenluik-teller** gebouwd. Wetenschappers tellen dieren ook zo: met sensoren bij een nest of een hol, zodat ze de dieren niet storen. 🌟

🔑 **Geheime code: SNORHAAR**. Typ hem op de lessenpagina bij deze les. Dan krijgt de les een vinkje en verdien je badges!

**Uitdagingen:**

1. Laat een **kattenkopje** zien met ``||basic:toon lichtjes||`` als het luikje opengaat.
2. Laat knop A zien hoeveel minuten het **geleden** is. Tip: reken ``||input:looptijd (ms)||`` **min** laatste uit, en deel dat door 60000.
3. Lastig: schrijf elke keer de tijd op in een **logboek**, zoals in les 48. Dan kun je later zien wanneer de kat er de hele dag was.
