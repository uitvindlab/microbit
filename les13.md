# Les 13: Overstromingsalarm

## Welkom! @showdialog

Loopt het bad over? Staat er water naast de plantenpot? Jouw micro:bit **slaat alarm**! 🌊

Je maakt een **watersensor** van twee stroken keukenfolie op een vel keukenpapier. Wordt het papier nat, dan gaat de sirene af.

**Wat heb je nodig?** Je micro:bit met **batterijpakje**, keukenfolie, keukenpapier, plakband, een kopje water en een snufje zout.

![Twee stroken folie naast elkaar op keukenpapier, één naar P0 en één naar GND](https://uitvindlab.nl/microbit/img/overstroming.png)

## 💡 Hoe voelt de micro:bit water? @showdialog

Weet je nog van de **drukmat** en de **fruitpiano**? De micro:bit merkt het als **pin P0** verbonden wordt met **GND**, via iets dat een beetje **stroom geleidt**.

**Water** geleidt een beetje stroom. Dat komt door de kleine beetjes zout en kalk die erin zitten.

Liggen er twee folie-stroken naast elkaar en wordt het papier ertussen nat? Dan kan er een piepklein stroompje van de ene strook naar de andere. Voor de micro:bit is dat net alsof je P0 aanraakt! 💧

Dit is heel veilig: de micro:bit werkt met een heel klein beetje stroom.

## 💡 Als ... anders @showdialog

Het alarm moet **kiezen**: is het nat, dan sirene. Anders: alles goed.

Dat is net als: **als** het regent, neem je een jas. **Anders** niet.

Zo'n keuze maak je met het blok ``||logic:als dan anders||``.

![Een splitsing: is het donker? Ja gaat naar een spook, nee naar een blij gezicht](https://uitvindlab.nl/microbit/img/als-dan.png)

**Wat:** Nu laat je de micro:bit steeds kijken of pin P0 nat is: golfjes of een vinkje.

**Waarom:** Zo zie je meteen of er water ligt, en of je alarm aan staat.

## Een keuze maken

Klik op ``||logic:Logisch||`` en sleep ``||logic:als dan anders||`` in ``||basic:de hele tijd||``.

```blocks
basic.forever(function () {
    if (true) {
    } else {
    }
})
```

**Wat doet dit blokje?** Het kijkt of iets **waar** is. Zo ja, dan doet het wat bij **dan** staat. Zo nee, wat bij **anders** staat.

## Is het nat?

Klik op ``||input:Invoer||`` en sleep ``||input:pin P0 wordt ingedrukt||`` op het woord **waar**.

```blocks
basic.forever(function () {
    if (input.pinIsPressed(TouchPin.P0)) {
    } else {
    }
})
```

**Wat doet dit blokje?** Het kijkt **op dit moment**: is P0 verbonden met GND? Omdat het in **de hele tijd** staat, kijkt de micro:bit steeds opnieuw. Zo blijft het alarm gaan zolang het papier nat is.

## Golven tekenen

Sleep ``||basic:toon lichtjes||`` in het **dan**-gat. Klik op de vakjes en teken **golfjes**. 🌊

```blocks
basic.forever(function () {
    if (input.pinIsPressed(TouchPin.P0)) {
        basic.showLeds(`
            . . . . .
            . # . # .
            # . # . #
            . . . . .
            . . . . .
            `)
    } else {
    }
})
```

**Tip:** je mag ook iets anders tekenen, zoals een druppel of een uitroepteken.

## Alles droog

Sleep ``||basic:toon pictogram||`` in het **anders**-gat. Kies het **vinkje**. ✔️

```blocks
basic.forever(function () {
    if (input.pinIsPressed(TouchPin.P0)) {
        basic.showLeds(`
            . . . . .
            . # . # .
            # . # . #
            . . . . .
            . . . . .
            `)
    } else {
        basic.showIcon(IconNames.Yes)
    }
})
```

**Wat doet dit blokje?** Zolang alles droog is, zie je een vinkje. Zo weet je dat je alarm **aan staat** en goed oplet.

## Probeer het

Kijk naar de micro:bit op het scherm. Zie je het vinkje?

Klik nu op **pin P0** en **houd de muisknop ingedrukt**. Dat is net alsof het papier nat is. Komen de golfjes? Laat los: komt het vinkje terug?

![Met de muis op pin P0 van de micro:bit op het scherm klikken](https://uitvindlab.nl/microbit/img/sim-pinnen.png)

## 🧩 Nu: de sirene @showdialog

**Wat:** Bij water speelt de micro:bit een toon: hoog, laag, hoog, laag.

**Waarom:** Een alarm moet je ook horen als je er niet naar kijkt.

## Sirene hoog

Klik op ``||music:Muziek||`` en sleep ``||music:speel toon voor 1 beat tot het klaar is||`` onder de golfjes. Klik op de toon en kies een **hoge** toets (rechts op het pianootje).

```blocks
basic.forever(function () {
    if (input.pinIsPressed(TouchPin.P0)) {
        basic.showLeds(`
            . . . . .
            . # . # .
            # . # . #
            . . . . .
            . . . . .
            `)
        music.play(music.tonePlayable(Note.C5, music.beat(BeatFraction.Whole)), music.PlaybackMode.UntilDone)
    } else {
        basic.showIcon(IconNames.Yes)
    }
})
```

**Geluid** hoor je op een micro:bit V2 (met luidsprekertje). Op het scherm hoor je het via je computer. 🔊

## Sirene laag

Sleep nog een ``||music:speel toon voor 1 beat tot het klaar is||`` eronder. Kies nu een **lagere** toets.

```blocks
basic.forever(function () {
    if (input.pinIsPressed(TouchPin.P0)) {
        basic.showLeds(`
            . . . . .
            . # . # .
            # . # . #
            . . . . .
            . . . . .
            `)
        music.play(music.tonePlayable(Note.C5, music.beat(BeatFraction.Whole)), music.PlaybackMode.UntilDone)
        music.play(music.tonePlayable(Note.G4, music.beat(BeatFraction.Whole)), music.PlaybackMode.UntilDone)
    } else {
        basic.showIcon(IconNames.Yes)
    }
})
```

**Wat doet dit blokje?** Hoog, laag, hoog, laag... Zo klinkt een echte **sirene**! 🚨

## Probeer de sirene

Houd **pin P0** weer ingedrukt met je muis. Hoor je de sirene, steeds opnieuw?

Laat je los, dan stopt hij en komt het vinkje terug.

## 🧩 Nu: de watersensor bouwen @showdialog

**Wat:** Je zet het programma op je micro:bit en maakt een sensor van folie en keukenpapier.

**Waarom:** Met de stroken folie kan de micro:bit echt water voelen.

**Nodig:** Het batterijpakje, keukenfolie, keukenpapier en plakband.

## Op je echte micro:bit

Sluit je micro:bit aan met de **USB-kabel** en klik op ``|Downloaden|``.

Haal daarna de USB-kabel eruit en sluit het **batterijpakje** aan. Water en een computer zijn geen goede vrienden! 💻

![De paarse knop Downloaden linksonder](https://uitvindlab.nl/microbit/img/downloaden.png)

## Bouwen: twee stroken folie

Scheur een stuk keukenfolie af. Vouw het in de lengte een paar keer dubbel, tot een **platte strook** van 2 cm breed.

Maak er zo **twee**, allebei ongeveer zo lang als je hand.

## Bouwen: op het keukenpapier

Vouw een vel keukenpapier dubbel. Leg de twee stroken erop, **naast elkaar**, met een gaatje van **1 vinger** ertussen.

Plak de uiteinden vast met plakband. De stroken mogen elkaar **niet raken**!

![Twee stroken folie naast elkaar op keukenpapier, één naar P0 en één naar GND](https://uitvindlab.nl/microbit/img/overstroming.png)

## Bouwen: foliedraadjes maken

Maak twee **foliedraadjes**: een lange strook folie, in de lengte heel smal gevouwen.

Steek het eind van het ene door het grote gat van **P0**, en het andere door **GND**. Knijp ze vast en zet er plakband over.

![Een strook folie wordt smal gevouwen en door het gat van een pin gestoken](https://uitvindlab.nl/microbit/img/foliedraadje.png)

**Let op:** de folie mag alleen het grote gat raken, niet de andere pinnen. Heb je krokodillenklemmen? Die mogen ook.

## Bouwen: aansluiten

Leg het andere eind van het **P0-draadje** op de ene strook, en het **GND-draadje** op de andere strook. Plak ze vast.

Zie je het **vinkje** op je micro:bit? Dan is alles droog en klaar. ✔️

## 🧩 Nu: testen en op wacht zetten @showdialog

**Wat:** Je maakt het papier nat en kijkt of de sirene afgaat.

**Waarom:** Zo weet je zeker dat je alarm echt werkt, voordat je hem neerlegt.

**Nodig:** Het kopje water en een snufje zout.

## Testen met druppels

Doe een vinger in het kopje water. Laat een paar **druppels** op het papier vallen, precies **tussen** de twee stroken.

Gaat de sirene af? 🚨

**Tip:** reageert hij niet? Doe een **snufje zout** in het water en probeer het opnieuw. Zout water geleidt stroom veel beter!

## Droog maken

Haal het natte papier weg en leg de stroken op een **nieuw, droog** vel. Komt het vinkje terug?

**Waarom?** Zolang het papier nat is, blijft de stroom lopen en blijft het alarm gaan. Precies wat een goed alarm moet doen!

## Op wacht zetten

Leg je sensor op de vloer naast het **bad**, of onder een **plantenpot** in het schoteltje.

Zet de micro:bit zelf op een **droge plek** ernaast, met de foliedraadjes naar de sensor. De micro:bit mag zelf niet nat worden. 💧

## Klaar! @showdialog

Super! Je hebt een echt **overstromingsalarm** gebouwd. Zo werken alarmen in kelders en wasruimtes ook. 🌟

🔑 **Geheime code: WATERVAL**. Typ hem op de lessenpagina bij deze les. Dan krijgt de les een vinkje en verdien je badges!

**Uitdagingen:**

1. Maak de sirene sneller: kies bij ``||music:speel toon||`` **1/2 beat** in plaats van 1 beat.
2. Teken bij **dan** een tweede plaatje (golfjes die omhoog gaan), zodat het water lijkt te bewegen.
3. Lastig: laat het alarm met ``||radio:Radio||`` een bericht sturen naar een **tweede micro:bit** in een andere kamer, net als in les 8.
