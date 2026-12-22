# Les 12: Plantbewaker

## Welkom! @showdialog

Planten kunnen niet praten. Maar met jouw micro:bit wel! 🌱

Je steekt twee spijkers in de aarde van een plant. De micro:bit meet of de aarde **nat** of **droog** is. Heeft de plant dorst? Dan kijkt hij verdrietig en piept hij: **water geven!**

Dit heb je nodig:

- je micro:bit, de USB-kabel en een batterijhouder met batterijen
- een plant in een pot
- 2 spijkers, of 2 gewone metalen paperclips die je recht buigt
- keukenfolie, plakband en een glas water

![De micro:bit met twee spijkers in een plantenpot: één aan 3V, één aan pin 0](https://uitvindlab.nl/microbit/img/plantbewaker.png)

## 💡 Aan/uit of een getal? @showdialog

Een lichtknop is **aan** of **uit**. Meer smaken zijn er niet.

Een **dimmer** kan ook een beetje aan: half, of bijna helemaal. Dat heet **analoog**.

Pin **0** kan ook analoog meten. Hij geeft dan een getal van **0** tot **1023**: hoeveel stroom komt er binnen? Hoe meer stroom, hoe hoger het getal. 🔢

**Wat:** Nu laat je met knop A zien welk getal pin 0 meet.

**Waarom:** Met dat getal zie je straks of de aarde nat of droog is.

## Meten met knop A

Sleep ``||input:wanneer knop A wordt ingedrukt||`` naar het werkveld.

```blocks
input.onButtonPressed(Button.A, function () {
})
```

## Een getal laten zien

Sleep ``||basic:toon nummer||`` in het knop-A-blok.

```blocks
input.onButtonPressed(Button.A, function () {
    basic.showNumber(0)
})
```

## Meet pin 0

Klik op **Geavanceerd** en dan op ``||pins:Pinnen||``. Sleep ``||pins:lees analoog pin P0||`` op de **0**.

```blocks
input.onButtonPressed(Button.A, function () {
    basic.showNumber(pins.analogReadPin(AnalogPin.P0))
})
```

**Wat doet dit blokje?** Het meet hoeveel stroom er bij pin **0** binnenkomt. Dat getal laat de micro:bit zien.

## Probeer het

Klik op de micro:bit op het scherm op pin **P0** en sleep met de muis omhoog of omlaag. Er staat nu een getal bij de pin.

Druk op **A**. Ziet de micro:bit hetzelfde getal? 🔢

## 💡 Water geleidt @showdialog

Droge aarde laat bijna **geen** stroom door. Natte aarde wel een beetje: in kraanwater zitten piepkleine stukjes zout en kalk, en die helpen de stroom.

Je steekt twee spijkers in de aarde. Eén krijgt stroom van **3V**, de andere zit aan pin **0**. De stroom moet door de aarde van de ene spijker naar de andere.

**Natte aarde** = veel stroom = een **hoog** getal. **Droge aarde** = weinig stroom = een **laag** getal. 💧

**Wat:** Nu maak je twee draadjes en steek je twee spijkers in de aarde.

**Waarom:** Via de spijkers meet de micro:bit hoe nat de aarde is.

**Nodig:** Keukenfolie, plakband, de 2 spijkers en je plant.

## Bouwen: twee draadjes

Maak twee **foliedraadjes**: vouw lange stroken folie in de lengte heel vaak dubbel, tot smalle stevige lintjes.

Heb je krokodillenklemmen? Die mag je ook gebruiken.

![Een strook folie in de lengte vouwen en door het gaatje van een pin vastknijpen](https://uitvindlab.nl/microbit/img/foliedraadje.png)

## Bouwen: spijkers aansluiten

Draai het eind van elk draadje stevig om de kop van een spijker. Plak het vast met plakband.

Gebruik je paperclips? Neem dan gewone **metalen** paperclips, zonder plastic laagje. Plastic laat geen stroom door.

## Bouwen: in de aarde

Steek de twee spijkers in de aarde, ongeveer **3 vingers** uit elkaar. Ze mogen elkaar **niet** raken.

## Bouwen: aan de micro:bit

Knijp één draadje vast door het gat van **3V** en het andere door het gat van pin **0**.

Let op: het **3V**-draadje mag **nooit** het **GND**-gat raken. Dan krijg je kortsluiting.

![De micro:bit met twee spijkers in een plantenpot: één aan 3V, één aan pin 0](https://uitvindlab.nl/microbit/img/plantbewaker.png)

## 🧩 Nu: echt meten @showdialog

**Wat:** Je meet de aarde als hij droog is en als hij nat is, en schrijft de getallen op.

**Waarom:** Met die getallen kies je straks wanneer de plant dorst heeft.

**Nodig:** Een half glas water.

## Op je echte micro:bit

Sluit je micro:bit aan met de **USB-kabel** en klik op ``|Downloaden|``.

![De paarse knop Downloaden linksonder](https://uitvindlab.nl/microbit/img/downloaden.png)

## Meet droge aarde

Voel met je vinger: is de aarde **droog**? Druk dan op **A** en schrijf het getal op.

Is de aarde nog nat? Meet dan eerst in een bakje met droge aarde, of wacht een paar dagen.

## Meet natte aarde

Giet een **half glas water** bij de plant, vlak bij de spijkers. Wacht een minuutje en druk weer op **A**. 💧

Schrijf ook dit getal op. Is het hoger dan bij droge aarde? Dan werkt je meter!

**Let op:** houd de micro:bit en de batterijhouder **droog**. Water mag op de aarde, niet op de micro:bit.

## 💡 Een drempel kiezen @showdialog

Stel: droog meet je **600** en nat meet je **1000**. Waar ligt dan de grens tussen _dorst_ en _genoeg water_?

Kies een getal **ertussenin**, bijvoorbeeld **800**. Lager dan 800? Dan heeft de plant dorst! 🥵

Zo'n grens heet een **drempel**, net als de drempel bij een deur. Echte uitvinders doen het ook zo: **eerst meten**, dan een drempel kiezen.

Jouw getallen zijn vast anders. Elke plant, elke pot aarde en elke micro:bit meet net iets anders. Daarom meet je zelf!

**Wat:** Nu laat je de micro:bit de hele tijd kijken of het getal onder jouw drempel zit.

**Waarom:** Zo weet hij zelf of de plant dorst heeft.

## Steeds kijken

Klik op ``||logic:Logisch||`` en sleep ``||logic:als dan anders||`` in ``||basic:de hele tijd||``.

```blocks
input.onButtonPressed(Button.A, function () {
    basic.showNumber(pins.analogReadPin(AnalogPin.P0))
})
basic.forever(function () {
    if (true) {
    } else {
    }
})
```

## Vergelijken

Sleep ``||logic:0 < 0||`` op **waar** in het ``||logic:als||`` blok.

```blocks
input.onButtonPressed(Button.A, function () {
    basic.showNumber(pins.analogReadPin(AnalogPin.P0))
})
basic.forever(function () {
    if (0 < 0) {
    } else {
    }
})
```

## Meet de aarde

Sleep ``||pins:lees analoog pin P0||`` op de **eerste 0**.

```blocks
input.onButtonPressed(Button.A, function () {
    basic.showNumber(pins.analogReadPin(AnalogPin.P0))
})
basic.forever(function () {
    if (pins.analogReadPin(AnalogPin.P0) < 0) {
    } else {
    }
})
```

## Jouw drempel

Typ op de **tweede 0** de drempel die jij gekozen hebt, bijvoorbeeld **800**.

```blocks
input.onButtonPressed(Button.A, function () {
    basic.showNumber(pins.analogReadPin(AnalogPin.P0))
})
basic.forever(function () {
    if (pins.analogReadPin(AnalogPin.P0) < 800) {
    } else {
    }
})
```

**Wat staat er nu?** _Als het getal kleiner is dan 800..._ Dus: als de aarde droog is.

## 🧩 Nu: een blij of verdrietig gezicht @showdialog

**Wat:** De micro:bit kijkt verdrietig bij dorst, en blij als er genoeg water is.

**Waarom:** Zo zie je in één keer hoe het met je plant gaat.

## Dorst!

Zet ``||basic:toon pictogram||`` bij **dan** en kies het **verdrietige** gezicht. 😢

```blocks
input.onButtonPressed(Button.A, function () {
    basic.showNumber(pins.analogReadPin(AnalogPin.P0))
})
basic.forever(function () {
    if (pins.analogReadPin(AnalogPin.P0) < 800) {
        basic.showIcon(IconNames.Sad)
    } else {
    }
})
```

## Genoeg water

Zet ``||basic:toon pictogram||`` bij **anders** en kies het **blije** gezicht. 😀

```blocks
input.onButtonPressed(Button.A, function () {
    basic.showNumber(pins.analogReadPin(AnalogPin.P0))
})
basic.forever(function () {
    if (pins.analogReadPin(AnalogPin.P0) < 800) {
        basic.showIcon(IconNames.Sad)
    } else {
        basic.showIcon(IconNames.Happy)
    }
})
```

## Probeer het

Sleep op het scherm bij pin **P0** het getal **omlaag**, onder je drempel. Kijkt de plant verdrietig?

Sleep het weer **omhoog**. Is hij nu blij? 🌱

## 🧩 Nu: piepen bij dorst @showdialog

**Wat:** De plant piept als hij water nodig heeft, maar niet de hele tijd.

**Waarom:** Een geluid hoor je ook als je niet naar de plant kijkt.

## Water geven!

Klik op ``||music:Muziek||`` en sleep ``||music:speel||`` onder het verdrietige gezicht. Kies het geluid **droevig**.

```blocks
input.onButtonPressed(Button.A, function () {
    basic.showNumber(pins.analogReadPin(AnalogPin.P0))
})
basic.forever(function () {
    if (pins.analogReadPin(AnalogPin.P0) < 800) {
        basic.showIcon(IconNames.Sad)
        music.play(music.builtinPlayableSoundEffect(soundExpression.sad), music.PlaybackMode.UntilDone)
    } else {
        basic.showIcon(IconNames.Happy)
    }
})
```

**Tip:** geluid hoor je op een micro:bit **V2** (met luidsprekertje).

## Niet te vaak piepen

Sleep ``||basic:pauzeer (ms)||`` onder het geluid en typ **5000**.

```blocks
input.onButtonPressed(Button.A, function () {
    basic.showNumber(pins.analogReadPin(AnalogPin.P0))
})
basic.forever(function () {
    if (pins.analogReadPin(AnalogPin.P0) < 800) {
        basic.showIcon(IconNames.Sad)
        music.play(music.builtinPlayableSoundEffect(soundExpression.sad), music.PlaybackMode.UntilDone)
        basic.pause(5000)
    } else {
        basic.showIcon(IconNames.Happy)
    }
})
```

**Wat doet dit blokje?** Na het piepen wacht de micro:bit **5 seconden**. Zo piept hij niet de hele tijd, maar af en toe. Net een wekker die je eraan herinnert.

## Geluid alleen uit de luidspreker

Sleep uit ``||pins:Pinnen||`` het blok ``||pins:stel audio pin in ingeschakeld||`` in ``||basic:bij opstarten||`` en kies **onwaar**.

```blocks
pins.setAudioPinEnabled(false)
input.onButtonPressed(Button.A, function () {
    basic.showNumber(pins.analogReadPin(AnalogPin.P0))
})
basic.forever(function () {
    if (pins.analogReadPin(AnalogPin.P0) < 800) {
        basic.showIcon(IconNames.Sad)
        music.play(music.builtinPlayableSoundEffect(soundExpression.sad), music.PlaybackMode.UntilDone)
        basic.pause(5000)
    } else {
        basic.showIcon(IconNames.Happy)
    }
})
```

**Waarom?** De micro:bit stuurt geluid normaal **ook** naar pin 0. Maar pin 0 meet nu jouw plant! Met dit blokje stoort het geluid je meting niet.

## 🧩 Nu: de plantbewaker aan het werk @showdialog

**Wat:** Je zet het programma op je micro:bit en zet hem naast je plant.

**Waarom:** Zo let hij elke dag op of je plant dorst heeft.

**Nodig:** De batterijhouder met batterijen.

## Zet hem bij je plant

Klik op ``|Downloaden|``. Haal daarna de USB-kabel eruit en sluit de **batterijhouder** aan.

Zet de micro:bit naast de pot, op een droog plekje. Kijkt hij blij of verdrietig? 🌱

## Elke dag even kijken

Na een paar dagen droogt de aarde op. Druk af en toe op **A**: zie je het getal zakken?

Komt het onder je drempel, dan piept de plant: **water geven!** Geef je water, dan wordt hij weer blij. 😀

**Piept hij al terwijl de aarde nog nat is?** Kies dan een lagere drempel. **Piept hij nooit?** Kies een hogere.

## Klaar! @showdialog

Goed gedaan! Jouw plant krijgt nooit meer dorst. 🌱🌟

🔑 **Geheime code: GIETER**. Typ hem op de lessenpagina bij deze les. Dan krijgt de les een vinkje en verdien je badges!

**Uitdagingen:**

1. Kies een ander geluid of andere plaatjes, bijvoorbeeld een **paraplu** als de plant genoeg water heeft. ☂️
2. Laat het getal van pin 0 zien als een staafje met ``||led:plot staafdiagram van||``. Hoe hoger de balk, hoe natter de aarde.
3. Maak een derde stand met het plusje van het ``||logic:als||`` blok: veel te nat (boven een hoge drempel) laat een **eend** zien. 🦆
