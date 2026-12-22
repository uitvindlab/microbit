# Les 48: Weerstation met logboek

## Welkom! @showdialog

Je micro:bit wordt een **weerstation**! ⛅ Hij meet de hele dag de **temperatuur** en hoe **licht** het is.

Alles schrijft hij op in een **logboek**. Aan het eind van de dag zie je op de computer een **tabel** en een **grafiek**. Wanneer was het het warmst? Wanneer werd het donker?

**Wat heb je nodig?** Een micro:bit **V2** (met luidsprekertje op de achterkant), de USB-kabel, het batterijpakje met volle batterijen en een plekje bij het raam.

![De micro:bit bij het raam in de schaduw, niet in de zon en niet bij de verwarming, met een grafiek](https://uitvindlab.nl/microbit/img/weerstation.png)

## 💡 Wat is een logboek? @showdialog

Een weerman kijkt niet maar één keer op de thermometer. Hij schrijft **elk uur** op hoe warm het is. Zo'n rij metingen achter elkaar heet een **meetreeks**. 📋

Eén meting zegt niet zoveel. Maar een hele rij laat zien wat er **verandert**: wordt het warmer of kouder? Lichter of donkerder?

Jouw micro:bit V2 heeft een **logboek** in zijn geheugen. Daar schrijft hij elke meting in, ook als je hem uitzet.

**Wat:** Eerst vertel je het logboek welke **kolommen** er komen. **Waarom:** Net als de kopjes boven een tabel: temperatuur en licht.

## Kolommen maken

Klik op ``||datalogger:Data Logger||`` en sleep ``||datalogger:set columns||`` in ``||basic:bij opstarten||``. Typ in het witte vakje **temperatuur**.

```blocks
datalogger.setColumnTitles("temperatuur")
```

**Engels?** De blokjes van het logboek zijn in het Engels. **set columns** betekent: _maak kolommen_.

## Nog een kolom

Klik op het **plusje** van ``||datalogger:set columns||``. Typ in het nieuwe vakje **licht**.

```blocks
datalogger.setColumnTitles("temperatuur", "licht")
```

## 💡 Een wekker voor metingen @showdialog

Het weerstation moet **vanzelf** meten, ook als jij er niet bij bent. Bijvoorbeeld **elke 5 minuten**.

Daarvoor heb je ``||loops:elk 500 ms||``. Dat is net een **wekker** die steeds opnieuw afgaat. Elke keer gebeurt wat erin zit. ⏰

De micro:bit rekent in **milliseconden**: 1000 is 1 seconde. Dus 5 minuten is 5 × 60 × 1000 = **300000**.

## Elke 5 minuten

Klik op ``||loops:Lussen||`` en sleep ``||loops:elk 500 ms||`` naar het werkveld. Klik op **500** en typ **300000**.

```blocks
datalogger.setColumnTitles("temperatuur", "licht")
loops.everyInterval(300000, function () {
})
```

## Opschrijven

Sleep ``||datalogger:log data||`` in ``||loops:elk 300000 ms||``. Typ bij **column** het woord **temperatuur**.

```blocks
datalogger.setColumnTitles("temperatuur", "licht")
loops.everyInterval(300000, function () {
    datalogger.log(datalogger.createCV("temperatuur", 0))
})
```

**Wat doet dit blokje?** Het schrijft een nieuwe regel in het logboek. **column** is de kolom en **value** is het getal dat erin komt.

## De temperatuur

Klik op ``||input:Invoer||`` en sleep ``||input:temperatuur (°C)||`` op de **0** achter **value**.

```blocks
datalogger.setColumnTitles("temperatuur", "licht")
loops.everyInterval(300000, function () {
    datalogger.log(datalogger.createCV("temperatuur", input.temperature()))
})
```

## Licht erbij

Klik op het **plusje** van ``||datalogger:log data||``. Typ bij de nieuwe **column** het woord **licht**.

```blocks
datalogger.setColumnTitles("temperatuur", "licht")
loops.everyInterval(300000, function () {
    datalogger.log(datalogger.createCV("temperatuur", input.temperature()), datalogger.createCV("licht", 0))
})
```

## Het lichtniveau

Sleep ``||input:lichtniveau||`` op de nieuwe **0**.

```blocks
datalogger.setColumnTitles("temperatuur", "licht")
loops.everyInterval(300000, function () {
    datalogger.log(datalogger.createCV("temperatuur", input.temperature()), datalogger.createCV("licht", input.lightLevel()))
})
```

**Wist je dat?** De micro:bit meet licht met zijn **lampjes**! Ze werken ook een beetje als lichtsensor. 0 is donker, 255 is heel licht.

## 💡 De thermometer zit in de chip @showdialog

De micro:bit heeft geen echte thermometer. Hij meet hoe warm zijn **eigen chip** is. 🌡️

Daarom: zet hem **niet in de zon**. Dan wordt de chip heet en meet hij veel te warm. Zet hem ook **niet bij de verwarming**.

Als de micro:bit al een tijdje aan staat, wordt de chip een klein beetje warmer dan de kamer. Dat is niet erg: je kijkt vooral of het **warmer of kouder wordt**.

**Wat:** Nu laat je knop A **meteen** een meting doen. **Waarom:** Dan hoef je geen 5 minuten te wachten om te testen.

## Knop A

Sleep ``||input:wanneer knop A wordt ingedrukt||`` naar het werkveld.

```blocks
input.onButtonPressed(Button.A, function () {
})
datalogger.setColumnTitles("temperatuur", "licht")
loops.everyInterval(300000, function () {
    datalogger.log(datalogger.createCV("temperatuur", input.temperature()), datalogger.createCV("licht", input.lightLevel()))
})
```

## Meten met A

Klik met de **rechtermuisknop** op ``||datalogger:log data||`` en kies **Dupliceren**. Sleep de kopie in ``||input:wanneer knop A wordt ingedrukt||``.

```blocks
input.onButtonPressed(Button.A, function () {
    datalogger.log(datalogger.createCV("temperatuur", input.temperature()), datalogger.createCV("licht", input.lightLevel()))
})
datalogger.setColumnTitles("temperatuur", "licht")
loops.everyInterval(300000, function () {
    datalogger.log(datalogger.createCV("temperatuur", input.temperature()), datalogger.createCV("licht", input.lightLevel()))
})
```

## Een vinkje

Sleep ``||basic:toon pictogram||`` onder ``||datalogger:log data||`` bij knop A. Kies het **vinkje**. ✔️

```blocks
input.onButtonPressed(Button.A, function () {
    datalogger.log(datalogger.createCV("temperatuur", input.temperature()), datalogger.createCV("licht", input.lightLevel()))
    basic.showIcon(IconNames.Yes)
})
datalogger.setColumnTitles("temperatuur", "licht")
loops.everyInterval(300000, function () {
    datalogger.log(datalogger.createCV("temperatuur", input.temperature()), datalogger.createCV("licht", input.lightLevel()))
})
```

**Waarom?** Zo zie je dat de meting is opgeschreven.

## Vinkje weg

Sleep ``||basic:pauzeer (ms) 100||`` onder het vinkje en typ **500**. Sleep daaronder ``||basic:Wis scherm||``. Je vindt hem bij ``||basic:Basis||`` onder **...meer**.

```blocks
input.onButtonPressed(Button.A, function () {
    datalogger.log(datalogger.createCV("temperatuur", input.temperature()), datalogger.createCV("licht", input.lightLevel()))
    basic.showIcon(IconNames.Yes)
    basic.pause(500)
    basic.clearScreen()
})
datalogger.setColumnTitles("temperatuur", "licht")
loops.everyInterval(300000, function () {
    datalogger.log(datalogger.createCV("temperatuur", input.temperature()), datalogger.createCV("licht", input.lightLevel()))
})
```

**Waarom het scherm leeg?** Als de lampjes aan staan, meten ze het licht niet goed.

## Probeer het

Klik op de micro:bit op het scherm op knop **A**. Zie je het vinkje?

Sleep de **zon** en de **thermometer** naar een ander getal en druk nog eens op **A**. Klik onder de simulator op **Gegevens weergeven Simulator**. Staan je metingen in de tabel? Zie je eerst iets anders, klik dan op **Data Log**. 📋 Met **Terug** ga je terug naar je blokjes.

![De lichtschuif naast de micro:bit op het scherm](https://uitvindlab.nl/microbit/img/sim-licht.png)

## 🧩 Nu: metingen tellen @showdialog

**Wat:** De micro:bit telt hoeveel metingen hij heeft gedaan. Met knop B zie je dat getal.

**Waarom:** Zo weet je zonder computer of je weerstation goed meet.

## Maak een variabele

Klik op ``||variables:Variabelen||`` en dan op **Maak een variabele...** Noem hem **aantal** en klik op **Ok**.

```blocks
let aantal = 0
input.onButtonPressed(Button.A, function () {
    datalogger.log(datalogger.createCV("temperatuur", input.temperature()), datalogger.createCV("licht", input.lightLevel()))
    basic.showIcon(IconNames.Yes)
    basic.pause(500)
    basic.clearScreen()
})
datalogger.setColumnTitles("temperatuur", "licht")
loops.everyInterval(300000, function () {
    datalogger.log(datalogger.createCV("temperatuur", input.temperature()), datalogger.createCV("licht", input.lightLevel()))
})
```

**Tip:** in de hint zie je ook ``||variables:stel aantal in op 0||`` in ``||basic:bij opstarten||``. Die mag je erbij zetten: zo begint het tellen bij 0.

## Tellen bij de wekker

Sleep ``||variables:verander aantal met 1||`` in ``||loops:elk 300000 ms||``, onder ``||datalogger:log data||``.

```blocks
let aantal = 0
input.onButtonPressed(Button.A, function () {
    datalogger.log(datalogger.createCV("temperatuur", input.temperature()), datalogger.createCV("licht", input.lightLevel()))
    basic.showIcon(IconNames.Yes)
    basic.pause(500)
    basic.clearScreen()
})
datalogger.setColumnTitles("temperatuur", "licht")
loops.everyInterval(300000, function () {
    datalogger.log(datalogger.createCV("temperatuur", input.temperature()), datalogger.createCV("licht", input.lightLevel()))
    aantal += 1
})
```

## Tellen bij knop A

Sleep nog een ``||variables:verander aantal met 1||`` in het blok van knop **A**, onder ``||datalogger:log data||``.

```blocks
let aantal = 0
input.onButtonPressed(Button.A, function () {
    datalogger.log(datalogger.createCV("temperatuur", input.temperature()), datalogger.createCV("licht", input.lightLevel()))
    aantal += 1
    basic.showIcon(IconNames.Yes)
    basic.pause(500)
    basic.clearScreen()
})
datalogger.setColumnTitles("temperatuur", "licht")
loops.everyInterval(300000, function () {
    datalogger.log(datalogger.createCV("temperatuur", input.temperature()), datalogger.createCV("licht", input.lightLevel()))
    aantal += 1
})
```

## Knop B

Sleep ``||input:wanneer knop A wordt ingedrukt||`` naar het werkveld en kies **B**.

```blocks
let aantal = 0
input.onButtonPressed(Button.A, function () {
    datalogger.log(datalogger.createCV("temperatuur", input.temperature()), datalogger.createCV("licht", input.lightLevel()))
    aantal += 1
    basic.showIcon(IconNames.Yes)
    basic.pause(500)
    basic.clearScreen()
})
input.onButtonPressed(Button.B, function () {
})
datalogger.setColumnTitles("temperatuur", "licht")
loops.everyInterval(300000, function () {
    datalogger.log(datalogger.createCV("temperatuur", input.temperature()), datalogger.createCV("licht", input.lightLevel()))
    aantal += 1
})
```

## Het aantal laten zien

Sleep ``||basic:toon nummer||`` in het blok van knop **B**. Sleep ``||variables:aantal||`` op de **0**.

```blocks
let aantal = 0
input.onButtonPressed(Button.A, function () {
    datalogger.log(datalogger.createCV("temperatuur", input.temperature()), datalogger.createCV("licht", input.lightLevel()))
    aantal += 1
    basic.showIcon(IconNames.Yes)
    basic.pause(500)
    basic.clearScreen()
})
input.onButtonPressed(Button.B, function () {
    basic.showNumber(aantal)
})
datalogger.setColumnTitles("temperatuur", "licht")
loops.everyInterval(300000, function () {
    datalogger.log(datalogger.createCV("temperatuur", input.temperature()), datalogger.createCV("licht", input.lightLevel()))
    aantal += 1
})
```

## Probeer het

Druk op de micro:bit op het scherm **3 keer** op **A**. Druk dan op **B**.

Zie je een **3**? Dan telt je weerstation goed. 🎉

## 🧩 Nu: het weerstation neerzetten @showdialog

**Wat:** Je zet het programma op je micro:bit en laat hem een hele dag meten.

**Waarom:** Pas na een hele dag zie je echt wat er verandert.

**Nodig:** Het batterijpakje met **volle** batterijen.

## Op je echte micro:bit

Sluit je micro:bit aan met de **USB-kabel** en klik op ``|Downloaden|``. Druk op **A**: zie je het vinkje?

Het logboek werkt alleen op een micro:bit **V2**. Die herken je aan het **luidsprekertje** op de achterkant.

![De paarse knop Downloaden linksonder](https://uitvindlab.nl/microbit/img/downloaden.png)

## Bouwen: de goede plek

Haal de USB-kabel eruit en sluit het **batterijpakje** aan.

Zet de micro:bit bij een **raam**, met het scherm naar het raam. Kies een plek in de **schaduw**, ver van de **verwarming**.

![De micro:bit bij het raam in de schaduw, niet in de zon en niet bij de verwarming, met een grafiek](https://uitvindlab.nl/microbit/img/weerstation.png)

## Een dag meten

Zet het weerstation 's **ochtends** neer en laat het staan tot je naar bed gaat. Niet aankomen!

Druk tussendoor af en toe op **B**. Wordt het aantal steeds groter? Elk uur komen er **12** metingen bij.

## 💡 Je logboek lezen @showdialog

Als je de micro:bit met de USB-kabel op de computer aansluit, verschijnt hij als een **USB-stick** met de naam **MICROBIT**. 💾

Daarop staat een bestand: **MY_DATA.HTM**. Dat is jouw logboek! Je opent het met de internetbrowser.

Je ziet een **tabel** met alle metingen. De eerste kolom is de **tijd** in seconden: hoe lang de micro:bit al aan stond.

## Het logboek openen

Sluit de micro:bit aan met de USB-kabel. Open de **MICROBIT**-stick en dubbelklik op **MY_DATA.HTM**.

Zie je de tabel met temperatuur en licht? Klik op **Visual preview** voor een **grafiek**. 📈

## Onderzoek: warm en koud

Kijk naar de lijn van de **temperatuur**. Wanneer was het het **warmst**? En wanneer het **koudst**?

Weet je waarom? Scheen de zon toen naar binnen, ging de verwarming aan, of ging er een raam open?

## Onderzoek: donker worden

Kijk naar de lijn van **licht**. Wanneer werd het **donker**? Daar zakt de lijn naar beneden.

Ging er 's avonds een **lamp** aan? Dan zie je misschien een klein bultje. Echte onderzoekers schrijven zulke dingen erbij. 🔬

**Staat er bij de allereerste meting licht 0?** Dat is normaal. De lichtsensor moet de eerste keer even opstarten.

## Klaar! @showdialog

Super! Je hebt een echt **weerstation** gebouwd dat zelf een logboek bijhoudt. Zo meten echte weerstations ook: dag en nacht, elke paar minuten. 🌟

🔑 **Geheime code: WEERBERICHT**. Typ hem op de lessenpagina bij deze les. Dan krijgt de les een vinkje en verdien je badges!

**Uitdagingen:**

1. Meet een dag op een **andere plek**: in de slaapkamer, in de gang of op de vensterbank in de keuken. Waar is het het warmst?
2. Voeg een derde kolom **geluid** toe met ``||input:geluidsniveau||``. Wanneer is het het drukst in huis?
3. Lastig: meet **buiten** in de schaduw, in een doorzichtig plastic bakje zodat hij droog blijft. Hoeveel kouder is het buiten 's nachts dan binnen?

```package
datalogger
```
