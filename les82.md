# Les 82: Verkeersteller

## Welkom! @showdialog

Hoeveel **auto's** rijden er door jouw straat? En hoeveel **fietsen** en **voetgangers**? Je gaat het tellen, net als echte verkeersonderzoekers! 🚗🚲🚶

Je micro:bit wordt een **teller**: knop A is een auto, knop B een fiets en het **logo** een voetganger. Hij schrijft alles op in zijn **geheugen**, met de tijd erbij. Later bekijk je alles in een **tabel** en een **grafiek** op de computer.

**Wat heb je nodig?** Je micro:bit **V2** (met het gouden logo dat je kunt aanraken), de USB-kabel, het **batterijpakje** en een computer.

## 💡 Waarom tellen steden verkeer? @showdialog

Een stad wil weten hoe druk het is op elke straat. Rijden er veel auto's? Dan komt er misschien een **zebrapad** of een **drempel**. Fietsen er veel kinderen? Dan komt er misschien een **fietspad**.

Daarom tellen steden het verkeer. Soms met een **slang** over de weg: elke auto die eroverheen rijdt, telt mee. Soms met een **camera**. En soms gewoon met een mens en een **teller**, net als jij! 🏙️

**Wat:** Eerst maak je drie **doosjes** voor auto's, fietsen en voetgangers.

## Maak de variabele autos

Klik op ``||variables:Variabelen||`` en dan op **Maak een variabele...** Noem hem **autos** en klik op **Ok**. Sleep ``||variables:stel autos in op 0||`` in ``||basic:bij opstarten||``.

```blocks
let autos = 0
```

## Maak de variabele fietsen

Maak nog een variabele: **fietsen**. Sleep ook ``||variables:stel fietsen in op 0||`` in ``||basic:bij opstarten||``.

```blocks
let autos = 0
let fietsen = 0
```

## Maak de variabele voetgangers

Maak de derde variabele: **voetgangers**. Zet ook ``||variables:stel voetgangers in op 0||`` in ``||basic:bij opstarten||``.

```blocks
let autos = 0
let fietsen = 0
let voetgangers = 0
```

**Waarom drie?** Elk soort verkeer krijgt zijn eigen **doosje**. Zo houdt de micro:bit ze uit elkaar.

## 🧩 Nu: Tellen met de knoppen @showdialog

**Wat:** Knop **A** telt een auto, knop **B** een fiets en het **logo** een voetganger. Na elke klik zie je het nieuwe getal.

**Waarom:** Zo kun je tellen zonder te kijken: je voelt de knoppen met je vingers.

## Knop A: een auto

Klik op ``||input:Invoer||`` en sleep ``||input:wanneer knop A wordt ingedrukt||`` naar het werkveld.

```blocks
input.onButtonPressed(Button.A, function () {
})
let autos = 0
let fietsen = 0
let voetgangers = 0
```

## Eén auto erbij

Sleep ``||variables:verander autos met 1||`` in het knop-A-blok. Kies **autos** als het er nog niet staat.

```blocks
input.onButtonPressed(Button.A, function () {
    autos += 1
})
let autos = 0
let fietsen = 0
let voetgangers = 0
```

## Laat het zien

Sleep ``||basic:toon nummer||`` eronder. Sleep het rondje ``||variables:autos||`` op de **0**.

```blocks
input.onButtonPressed(Button.A, function () {
    autos += 1
    basic.showNumber(autos)
})
let autos = 0
let fietsen = 0
let voetgangers = 0
```

## Knop B: een fiets

Sleep nog een ``||input:wanneer knop A wordt ingedrukt||`` naar het werkveld en kies **B**. Sleep ``||variables:verander fietsen met 1||`` erin.

```blocks
input.onButtonPressed(Button.A, function () {
    autos += 1
    basic.showNumber(autos)
})
input.onButtonPressed(Button.B, function () {
    fietsen += 1
})
let autos = 0
let fietsen = 0
let voetgangers = 0
```

## Laat de fietsen zien

Sleep ``||basic:toon nummer||`` eronder, met ``||variables:fietsen||`` op de **0**.

```blocks
input.onButtonPressed(Button.A, function () {
    autos += 1
    basic.showNumber(autos)
})
input.onButtonPressed(Button.B, function () {
    fietsen += 1
    basic.showNumber(fietsen)
})
let autos = 0
let fietsen = 0
let voetgangers = 0
```

## Het logo: een voetganger

Sleep ``||input:bij logo ingedrukt||`` naar het werkveld. Sleep ``||variables:verander voetgangers met 1||`` erin.

```blocks
input.onButtonPressed(Button.A, function () {
    autos += 1
    basic.showNumber(autos)
})
input.onButtonPressed(Button.B, function () {
    fietsen += 1
    basic.showNumber(fietsen)
})
input.onLogoEvent(TouchButtonEvent.Pressed, function () {
    voetgangers += 1
})
let autos = 0
let fietsen = 0
let voetgangers = 0
```

**Wat is het logo?** Het gouden ovaaltje bovenaan je micro:bit V2. Het voelt je **vinger**, net als het scherm van een telefoon.

## Laat de voetgangers zien

Sleep ``||basic:toon nummer||`` eronder, met ``||variables:voetgangers||`` op de **0**.

```blocks
input.onButtonPressed(Button.A, function () {
    autos += 1
    basic.showNumber(autos)
})
input.onButtonPressed(Button.B, function () {
    fietsen += 1
    basic.showNumber(fietsen)
})
input.onLogoEvent(TouchButtonEvent.Pressed, function () {
    voetgangers += 1
    basic.showNumber(voetgangers)
})
let autos = 0
let fietsen = 0
let voetgangers = 0
```

## Probeer het

Klik op de micro:bit op het scherm een paar keer op **A**, op **B** en op het gouden **logo**. Telt hij goed? 🔢

## 💡 Wat is een datalogger? @showdialog

Een **datalogger** is een apparaat dat **metingen opschrijft** in zijn geheugen. Net als een **schrift** waarin je elke auto turft. 📒

Je micro:bit V2 heeft zo'n schrift ingebouwd. Wat hij opschrijft, blijft bewaard, ook als je hem **uitzet**! Later lees je het uit op de computer.

Elke keer dat je op een knop drukt, schrijft hij een nieuwe **rij** op. In elke rij staat wat er langskwam, hoeveel er tot nu toe waren, en hoe laat het was.

**Wat:** Eerst zet je de **tijd** aan. **Waarom:** Dan zie je later wanneer het druk was.

## De tijd erbij

Klik op ``||datalogger:Data Logger||`` en sleep ``||datalogger:set timestamp||`` in ``||basic:bij opstarten||``. Laat hem op **seconds** staan.

```blocks
input.onButtonPressed(Button.A, function () {
    autos += 1
    basic.showNumber(autos)
})
input.onButtonPressed(Button.B, function () {
    fietsen += 1
    basic.showNumber(fietsen)
})
input.onLogoEvent(TouchButtonEvent.Pressed, function () {
    voetgangers += 1
    basic.showNumber(voetgangers)
})
let autos = 0
let fietsen = 0
let voetgangers = 0
datalogger.includeTimestamp(FlashLogTimeStampFormat.Seconds)
```

**Wat doet dit blokje?** Bij elke rij schrijft de micro:bit de **tijd** op: hoeveel **seconden** hij al aan staat. De blokjes van de datalogger zijn in het Engels. **seconds** betekent seconden.

## 🧩 Nu: Een rij opschrijven @showdialog

**Wat:** Bij een auto schrijft de micro:bit een rij op met vier vakjes: wat het was, en hoeveel auto's, fietsen en voetgangers er tot nu toe waren.

**Waarom:** Met al die rijen maakt de computer straks een **tabel** en een **grafiek**.

## Log data

Sleep ``||datalogger:log data||`` in het knop-A-blok, **boven** ``||basic:toon nummer||``.

```blocks
input.onButtonPressed(Button.A, function () {
    autos += 1
    datalogger.log(datalogger.createCV("", 0))
    basic.showNumber(autos)
})
input.onButtonPressed(Button.B, function () {
    fietsen += 1
    basic.showNumber(fietsen)
})
input.onLogoEvent(TouchButtonEvent.Pressed, function () {
    voetgangers += 1
    basic.showNumber(voetgangers)
})
let autos = 0
let fietsen = 0
let voetgangers = 0
datalogger.includeTimestamp(FlashLogTimeStampFormat.Seconds)
```

**Wat is dat?** **log data** betekent: schrijf op. **column** is een **kolom**: een vakje met een naam. **value** is de **waarde**: wat erin komt.

## Wat kwam er langs?

Typ bij **column** het woord **type**. Typ bij **value** het woord **auto**.

```blocks
input.onButtonPressed(Button.A, function () {
    autos += 1
    datalogger.log(datalogger.createCV("type", "auto"))
    basic.showNumber(autos)
})
input.onButtonPressed(Button.B, function () {
    fietsen += 1
    basic.showNumber(fietsen)
})
input.onLogoEvent(TouchButtonEvent.Pressed, function () {
    voetgangers += 1
    basic.showNumber(voetgangers)
})
let autos = 0
let fietsen = 0
let voetgangers = 0
datalogger.includeTimestamp(FlashLogTimeStampFormat.Seconds)
```

## Een vakje erbij

Klik op het **plusje** ⊕ achter het log-blok. Typ bij de nieuwe **column** het woord **autos**. Sleep het rondje ``||variables:autos||`` op **value**.

```blocks
input.onButtonPressed(Button.A, function () {
    autos += 1
    datalogger.log(datalogger.createCV("type", "auto"), datalogger.createCV("autos", autos))
    basic.showNumber(autos)
})
input.onButtonPressed(Button.B, function () {
    fietsen += 1
    basic.showNumber(fietsen)
})
input.onLogoEvent(TouchButtonEvent.Pressed, function () {
    voetgangers += 1
    basic.showNumber(voetgangers)
})
let autos = 0
let fietsen = 0
let voetgangers = 0
datalogger.includeTimestamp(FlashLogTimeStampFormat.Seconds)
```

## Fietsen erbij

Klik weer op het **plusje**. Typ bij **column** het woord **fietsen** en sleep ``||variables:fietsen||`` op **value**.

```blocks
input.onButtonPressed(Button.A, function () {
    autos += 1
    datalogger.log(datalogger.createCV("type", "auto"), datalogger.createCV("autos", autos), datalogger.createCV("fietsen", fietsen))
    basic.showNumber(autos)
})
input.onButtonPressed(Button.B, function () {
    fietsen += 1
    basic.showNumber(fietsen)
})
input.onLogoEvent(TouchButtonEvent.Pressed, function () {
    voetgangers += 1
    basic.showNumber(voetgangers)
})
let autos = 0
let fietsen = 0
let voetgangers = 0
datalogger.includeTimestamp(FlashLogTimeStampFormat.Seconds)
```

## Voetgangers erbij

Klik nog een keer op het **plusje**. Typ bij **column** het woord **voetgangers** en sleep ``||variables:voetgangers||`` op **value**.

```blocks
input.onButtonPressed(Button.A, function () {
    autos += 1
    datalogger.log(datalogger.createCV("type", "auto"), datalogger.createCV("autos", autos), datalogger.createCV("fietsen", fietsen), datalogger.createCV("voetgangers", voetgangers))
    basic.showNumber(autos)
})
input.onButtonPressed(Button.B, function () {
    fietsen += 1
    basic.showNumber(fietsen)
})
input.onLogoEvent(TouchButtonEvent.Pressed, function () {
    voetgangers += 1
    basic.showNumber(voetgangers)
})
let autos = 0
let fietsen = 0
let voetgangers = 0
datalogger.includeTimestamp(FlashLogTimeStampFormat.Seconds)
```

**Wat staat er nu?** Bij een auto schrijft de micro:bit op: **type** = auto, en hoeveel auto's, fietsen en voetgangers er tot nu toe waren. Plus de tijd!

## 🧩 Nu: Ook voor fietsen en voetgangers @showdialog

**Wat:** Je maakt een kopie van het log-blok voor knop B en voor het logo.

**Waarom:** Ook een fiets en een voetganger moeten een rij krijgen. Met **Dupliceren** hoef je niet alles opnieuw te bouwen.

## Kopie voor knop B

Klik met de **rechtermuisknop** op ``||datalogger:log data||`` en kies **Dupliceren**. Sleep de kopie in het knop-B-blok, **boven** ``||basic:toon nummer||``.

```blocks
input.onButtonPressed(Button.A, function () {
    autos += 1
    datalogger.log(datalogger.createCV("type", "auto"), datalogger.createCV("autos", autos), datalogger.createCV("fietsen", fietsen), datalogger.createCV("voetgangers", voetgangers))
    basic.showNumber(autos)
})
input.onButtonPressed(Button.B, function () {
    fietsen += 1
    datalogger.log(datalogger.createCV("type", "auto"), datalogger.createCV("autos", autos), datalogger.createCV("fietsen", fietsen), datalogger.createCV("voetgangers", voetgangers))
    basic.showNumber(fietsen)
})
input.onLogoEvent(TouchButtonEvent.Pressed, function () {
    voetgangers += 1
    basic.showNumber(voetgangers)
})
let autos = 0
let fietsen = 0
let voetgangers = 0
datalogger.includeTimestamp(FlashLogTimeStampFormat.Seconds)
```

## Het is een fiets

In de kopie bij knop B: verander **auto** (achter **type**) in **fiets**.

```blocks
input.onButtonPressed(Button.A, function () {
    autos += 1
    datalogger.log(datalogger.createCV("type", "auto"), datalogger.createCV("autos", autos), datalogger.createCV("fietsen", fietsen), datalogger.createCV("voetgangers", voetgangers))
    basic.showNumber(autos)
})
input.onButtonPressed(Button.B, function () {
    fietsen += 1
    datalogger.log(datalogger.createCV("type", "fiets"), datalogger.createCV("autos", autos), datalogger.createCV("fietsen", fietsen), datalogger.createCV("voetgangers", voetgangers))
    basic.showNumber(fietsen)
})
input.onLogoEvent(TouchButtonEvent.Pressed, function () {
    voetgangers += 1
    basic.showNumber(voetgangers)
})
let autos = 0
let fietsen = 0
let voetgangers = 0
datalogger.includeTimestamp(FlashLogTimeStampFormat.Seconds)
```

## Kopie voor het logo

Dupliceer het log-blok nog een keer. Sleep de kopie in ``||input:bij logo ingedrukt||``, **boven** ``||basic:toon nummer||``. Verander **type** in **voetganger**.

```blocks
input.onButtonPressed(Button.A, function () {
    autos += 1
    datalogger.log(datalogger.createCV("type", "auto"), datalogger.createCV("autos", autos), datalogger.createCV("fietsen", fietsen), datalogger.createCV("voetgangers", voetgangers))
    basic.showNumber(autos)
})
input.onButtonPressed(Button.B, function () {
    fietsen += 1
    datalogger.log(datalogger.createCV("type", "fiets"), datalogger.createCV("autos", autos), datalogger.createCV("fietsen", fietsen), datalogger.createCV("voetgangers", voetgangers))
    basic.showNumber(fietsen)
})
input.onLogoEvent(TouchButtonEvent.Pressed, function () {
    voetgangers += 1
    datalogger.log(datalogger.createCV("type", "voetganger"), datalogger.createCV("autos", autos), datalogger.createCV("fietsen", fietsen), datalogger.createCV("voetgangers", voetgangers))
    basic.showNumber(voetgangers)
})
let autos = 0
let fietsen = 0
let voetgangers = 0
datalogger.includeTimestamp(FlashLogTimeStampFormat.Seconds)
```

## Probeer het

Klik op de micro:bit op het scherm een paar keer op **A**, **B** en het **logo**.

Klik dan onder de micro:bit op **Gegevens weergeven**. Zie je een **tabel** met een rij voor elke klik? Met **Terug** ga je weer naar je blokjes. 📋

## 🧩 Nu: Een schoon schrift @showdialog

**Wat:** Met **A+B** tegelijk gum je alles uit. Alle getallen gaan terug naar 0.

**Waarom:** Je micro:bit onthoudt alles, ook je proefjes van daarnet. Vlak voor je echt gaat tellen, begin je met een **leeg** schrift.

## Knop A+B

Sleep nog een ``||input:wanneer knop A wordt ingedrukt||`` naar het werkveld en kies **A + B**. Sleep ``||datalogger:delete log||`` erin.

```blocks
input.onButtonPressed(Button.AB, function () {
    datalogger.deleteLog()
})
input.onButtonPressed(Button.A, function () {
    autos += 1
    datalogger.log(datalogger.createCV("type", "auto"), datalogger.createCV("autos", autos), datalogger.createCV("fietsen", fietsen), datalogger.createCV("voetgangers", voetgangers))
    basic.showNumber(autos)
})
input.onButtonPressed(Button.B, function () {
    fietsen += 1
    datalogger.log(datalogger.createCV("type", "fiets"), datalogger.createCV("autos", autos), datalogger.createCV("fietsen", fietsen), datalogger.createCV("voetgangers", voetgangers))
    basic.showNumber(fietsen)
})
input.onLogoEvent(TouchButtonEvent.Pressed, function () {
    voetgangers += 1
    datalogger.log(datalogger.createCV("type", "voetganger"), datalogger.createCV("autos", autos), datalogger.createCV("fietsen", fietsen), datalogger.createCV("voetgangers", voetgangers))
    basic.showNumber(voetgangers)
})
let autos = 0
let fietsen = 0
let voetgangers = 0
datalogger.includeTimestamp(FlashLogTimeStampFormat.Seconds)
```

**Wat doet dit blokje?** **delete log** betekent: gum het schrift uit.

## Alles op 0

Sleep ``||variables:stel autos in op 0||`` eronder. Dupliceer hem twee keer en kies **fietsen** en **voetgangers**.

```blocks
input.onButtonPressed(Button.AB, function () {
    datalogger.deleteLog()
    autos = 0
    fietsen = 0
    voetgangers = 0
})
input.onButtonPressed(Button.A, function () {
    autos += 1
    datalogger.log(datalogger.createCV("type", "auto"), datalogger.createCV("autos", autos), datalogger.createCV("fietsen", fietsen), datalogger.createCV("voetgangers", voetgangers))
    basic.showNumber(autos)
})
input.onButtonPressed(Button.B, function () {
    fietsen += 1
    datalogger.log(datalogger.createCV("type", "fiets"), datalogger.createCV("autos", autos), datalogger.createCV("fietsen", fietsen), datalogger.createCV("voetgangers", voetgangers))
    basic.showNumber(fietsen)
})
input.onLogoEvent(TouchButtonEvent.Pressed, function () {
    voetgangers += 1
    datalogger.log(datalogger.createCV("type", "voetganger"), datalogger.createCV("autos", autos), datalogger.createCV("fietsen", fietsen), datalogger.createCV("voetgangers", voetgangers))
    basic.showNumber(voetgangers)
})
let autos = 0
let fietsen = 0
let voetgangers = 0
datalogger.includeTimestamp(FlashLogTimeStampFormat.Seconds)
```

## Een vinkje

Sleep ``||basic:toon pictogram||`` eronder en kies het **vinkje**.

```blocks
input.onButtonPressed(Button.AB, function () {
    datalogger.deleteLog()
    autos = 0
    fietsen = 0
    voetgangers = 0
    basic.showIcon(IconNames.Yes)
})
input.onButtonPressed(Button.A, function () {
    autos += 1
    datalogger.log(datalogger.createCV("type", "auto"), datalogger.createCV("autos", autos), datalogger.createCV("fietsen", fietsen), datalogger.createCV("voetgangers", voetgangers))
    basic.showNumber(autos)
})
input.onButtonPressed(Button.B, function () {
    fietsen += 1
    datalogger.log(datalogger.createCV("type", "fiets"), datalogger.createCV("autos", autos), datalogger.createCV("fietsen", fietsen), datalogger.createCV("voetgangers", voetgangers))
    basic.showNumber(fietsen)
})
input.onLogoEvent(TouchButtonEvent.Pressed, function () {
    voetgangers += 1
    datalogger.log(datalogger.createCV("type", "voetganger"), datalogger.createCV("autos", autos), datalogger.createCV("fietsen", fietsen), datalogger.createCV("voetgangers", voetgangers))
    basic.showNumber(voetgangers)
})
let autos = 0
let fietsen = 0
let voetgangers = 0
datalogger.includeTimestamp(FlashLogTimeStampFormat.Seconds)
```

## Probeer het

Klik op de micro:bit op het scherm op **A+B**. Zie je het vinkje? Klik op **A**: begint hij weer bij **1**?

## 💡 Een echt onderzoek @showdialog

Een **onderzoek** begint met een **vraag**. Bijvoorbeeld: _Wat komt er het meest door onze straat: auto's, fietsen of voetgangers?_

Schrijf eerst op wat **jij denkt**. Dan ga je tellen. Echte onderzoekers spreken van tevoren af:

- **Waar** tel je? Altijd op dezelfde plek.
- **Hoe lang** tel je? Bijvoorbeeld een kwartier.
- **Wat** tel je? Een scooter: is dat een fiets of een auto? Spreek het af!

Een onderzoek waarin je mensen of dingen telt of vragen stelt, heet ook wel een **enquête** of **survey**. 📋

## Wat denk jij?

Pak een papiertje. Schrijf op: **auto's**, **fietsen** en **voetgangers**. Zet erachter hoeveel je er denkt te zien in een **kwartier**.

Zo kun je straks kijken of je het goed had. 🤔

## 💡 Veilig tellen @showdialog

Tellen doe je **veilig**:

- Tel **binnen**, achter het raam. Dat is het makkelijkst!
- Wil je buiten tellen? Alleen samen met een **volwassene**. Blijf op de **stoep**, een flink stuk van de weg af.
- Ga **nooit** op de weg staan, ook niet even.
- Let op het verkeer, niet alleen op je micro:bit.

## Op je echte micro:bit

Sluit je micro:bit aan met de **USB-kabel** en klik op ``|Downloaden|``. Haal daarna de kabel eruit en steek het **batterijpakje** erin.

![De paarse knop Downloaden linksonder](https://uitvindlab.nl/microbit/img/downloaden.png)

## Begin met een leeg schrift

Druk op **A+B** tegelijk. Zie je het vinkje? Nu is het geheugen leeg en staat alles op 0.

## Tel maar!

Ga bij het raam zitten, of met een volwassene op de stoep. Druk op **A** bij elke **auto**, op **B** bij elke **fiets** en raak het **logo** aan bij elke **voetganger**.

Tel een **kwartier**. Lukt het om niemand te missen? 🚗🚲🚶

## 🧩 Nu: De tabel en de grafiek @showdialog

**Wat:** Je bekijkt je metingen op de computer.

**Waarom:** In een tabel en een grafiek zie je in één keer wat er het meest langskwam, en wanneer het druk was.

**Nodig:** De USB-kabel en een computer.

## Open het schrift

Sluit je micro:bit met de **USB-kabel** aan op de computer. Open de schijf **MICROBIT**, net als een USB-stick.

Dubbelklik op het bestand **MY_DATA.HTM**. Er gaat een webpagina open met je **tabel**. Elke klik is een rij! 📋

## De grafiek

Klik op **Visual preview**. Nu zie je een **grafiek**: voor elk soort verkeer een lijn die omhoog gaat.

Welke lijn gaat het **hoogst**? Waar gaat een lijn **steil** omhoog? Daar was het even heel druk!

## 💡 Wat zie je in de grafiek? @showdialog

Onderaan de grafiek staat de **tijd**, in seconden. Omhoog staat **hoeveel** er waren.

- Een lijn die **steil** omhoog gaat: er kwam veel tegelijk langs. Misschien ging de school net uit?
- Een lijn die **plat** blijft: er kwam even niets.

Klopt het met wat je dacht? Zo trekken echte onderzoekers een **conclusie**: wat heb je ontdekt? 🔬

## Klaar! @showdialog

Super! Je bent nu een echte **verkeersonderzoeker**. Je hebt geteld, opgeschreven en een grafiek gemaakt, net als de stad! 🏙️

```blocks
input.onButtonPressed(Button.AB, function () {
    datalogger.deleteLog()
    autos = 0
    fietsen = 0
    voetgangers = 0
    basic.showIcon(IconNames.Yes)
})
input.onButtonPressed(Button.A, function () {
    autos += 1
    datalogger.log(datalogger.createCV("type", "auto"), datalogger.createCV("autos", autos), datalogger.createCV("fietsen", fietsen), datalogger.createCV("voetgangers", voetgangers))
    basic.showNumber(autos)
})
input.onButtonPressed(Button.B, function () {
    fietsen += 1
    datalogger.log(datalogger.createCV("type", "fiets"), datalogger.createCV("autos", autos), datalogger.createCV("fietsen", fietsen), datalogger.createCV("voetgangers", voetgangers))
    basic.showNumber(fietsen)
})
input.onLogoEvent(TouchButtonEvent.Pressed, function () {
    voetgangers += 1
    datalogger.log(datalogger.createCV("type", "voetganger"), datalogger.createCV("autos", autos), datalogger.createCV("fietsen", fietsen), datalogger.createCV("voetgangers", voetgangers))
    basic.showNumber(voetgangers)
})
let autos = 0
let fietsen = 0
let voetgangers = 0
datalogger.includeTimestamp(FlashLogTimeStampFormat.Seconds)
```

🔑 **Geheime code: TURFLIJST**. Typ hem op de lessenpagina bij deze les. Dan krijgt de les een vinkje en verdien je badges!

**Uitdagingen:**

1. Tel op een **ander moment** van de dag: 's ochtends en 's middags. Wanneer is het drukker?
2. Tel nog iets extra's, bijvoorbeeld **honden**. Tip: gebruik ``||input:bij schudden||`` en maak een vierde variabele.
3. Lastig: laat de micro:bit bij de **10e** auto een vrolijk geluidje maken. Tip: een ``||logic:als||``-blok bij knop A: is **autos** gelijk aan **10**?

```package
datalogger
```
