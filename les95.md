# Les 95: Basketbal-scorebord

## Welkom! @showdialog

Je bouwt je eigen **basket** van een doos! 🏀

Gooi een **papieren bal** door de ring. Onder de ring zit een **klepje** van karton en folie. Valt de bal erop, dan telt de micro:bit een **punt**. Je hebt **30 seconden**: hoeveel punten scoor jij? En wie haalt het **record**?

**Wat heb je nodig?** Je micro:bit, de USB-kabel, het **batterijpakje**, een **schoenendoos** met deksel, een stuk **stevig karton**, een stukje **dun karton** (van een cornflakesdoos), keukenfolie, plakband, een schaar, **2 krokodillenklemmen** en een paar vellen **oud papier**. Geluid hoor je alleen op een micro:bit **V2**.

![Een schoenendoos met een rond gat in het deksel, een uitgang onderaan de voorkant en een bord erachter. Onder het gat hangt een schuin klepje van karton en folie. De micro:bit hangt op het bord en laat de score zien](https://uitvindlab.nl/microbit/img/basketbal.png)

## 💡 Veilig spelen @showdialog

Basketbal binnen is leuk, als je deze afspraken maakt: ⚠️

- Speel **alleen** met ballen van **papier**. Nooit met een echte bal, een knikker of iets hards.
- Gooi **nooit** naar mensen, dieren, ramen of lampen.
- Zorg voor genoeg **ruimte**. Haal breekbare dingen weg.
- Karton knippen is zwaar werk. Vraag een volwassene om te helpen met het gat. ✂️

## 💡 Hoe telt de basket? @showdialog

Onder de ring zitten **twee** brede reepjes karton, boven elkaar. Ze hangen **schuin** naar beneden. Ze hebben folie aan de kant waar ze naar elkaar kijken. Er zit een klein **spleetje** tussen: ze raken elkaar **niet**.

- Het **bovenste** reepje zit aan **P0**. Het **onderste** aan **GND**.
- Valt de bal op het bovenste reepje, dan buigt het naar beneden. Folie raakt folie: de kring is **dicht**! ⚡
- Omdat het klepje schuin hangt, rolt de bal er meteen af. Dan veert het reepje weer omhoog.

Dat is een **schakelaar**, net als de knikkerschakelaar van les 57. De micro:bit voelt het met ``||input:pin P0 wordt ingedrukt||``.

**Wat:** Eerst maak je twee doosjes: **score** en **spelen**.

## Maak de variabele score

Klik op ``||variables:Variabelen||`` en dan op **Maak een variabele...** Noem hem **score** en klik op **Ok**. Sleep ``||variables:stel score in op 0||`` in ``||basic:bij opstarten||``.

```blocks
let score = 0
```

## Maak de variabele spelen

Maak nog een variabele: **spelen**. Sleep ``||variables:stel spelen in op 0||`` onder het vorige blok. Klik op ``||logic:Logisch||`` en sleep ``||logic:onwaar||`` op de **0**.

```blocks
let score = 0
let spelen = false
```

**Waarom?** **spelen** is een **vlaggetje**. Het staat alleen op **waar** in de 30 seconden van het spel. Daarbuiten telt de basket niet mee.

## 🧩 Nu: Een punt! @showdialog

**Wat:** De micro:bit kijkt de hele tijd: speel je, **en** is het klepje ingedrukt? Dan telt hij een punt.

**Waarom twee dingen?** Na de 30 seconden mag een bal niet meer tellen. Daarom moeten ze **allebei** waar zijn. Net als: je mag buiten spelen **als** je huiswerk af is **en** het droog is. Dat ken je van les 35.

## Steeds kijken

Sleep ``||logic:als dan||`` in ``||basic:de hele tijd||``. Sleep ``||logic:en||`` op het woord **waar**.

```blocks
let score = 0
let spelen = false
basic.forever(function () {
    if (false && false) {
    }
})
```

## Speel je?

Sleep het rondje ``||variables:spelen||`` in het **linker** gat van ``||logic:en||``.

```blocks
let score = 0
let spelen = false
basic.forever(function () {
    if (spelen && false) {
    }
})
```

## Een bal?

Klik op ``||input:Invoer||`` en sleep ``||input:pin P0 wordt ingedrukt||`` in het **rechter** gat van ``||logic:en||``.

```blocks
let score = 0
let spelen = false
basic.forever(function () {
    if (spelen && input.pinIsPressed(TouchPin.P0)) {
    }
})
```

**Wat staat er nu?** _Als je speelt, en pin P0 is ingedrukt..._ Dan is er een bal op het klepje gevallen!

## Een punt erbij

Sleep ``||variables:verander score met 1||`` in het **dan**-gat. Sleep ``||basic:toon nummer||`` eronder, met het rondje ``||variables:score||`` erop.

```blocks
let score = 0
let spelen = false
basic.forever(function () {
    if (spelen && input.pinIsPressed(TouchPin.P0)) {
        score += 1
        basic.showNumber(score)
    }
})
```

## 💡 Eén bal, één punt @showdialog

Een bal ligt even op het klepje. En daarna veert het klepje nog een beetje na. In die tijd kijkt de micro:bit heel vaak. Dan telt hij één bal als 5 punten! 😮

Zo los je het op, net als bij de kattenluik-teller van les 87:

- Na het punt **wacht** de micro:bit tot het klepje los is.
- Daarna wacht hij nog heel even, tot het klapperen klaar is.

## Wachten tot het los is

Klik op ``||loops:Lussen||`` en sleep ``||loops:terwijl||`` onder ``||basic:toon nummer||``. Sleep ``||input:pin P0 wordt ingedrukt||`` op het lege vakje.

```blocks
let score = 0
let spelen = false
basic.forever(function () {
    if (spelen && input.pinIsPressed(TouchPin.P0)) {
        score += 1
        basic.showNumber(score)
        while (input.pinIsPressed(TouchPin.P0)) {
        }
    }
})
```

## Even wachten

Zet een ``||basic:pauzeer (ms)||`` **in** de ``||loops:terwijl||`` lus en typ **20**. Zet er nog een **onder** de lus (niet erin) en typ **300**.

```blocks
let score = 0
let spelen = false
basic.forever(function () {
    if (spelen && input.pinIsPressed(TouchPin.P0)) {
        score += 1
        basic.showNumber(score)
        while (input.pinIsPressed(TouchPin.P0)) {
            basic.pause(20)
        }
        basic.pause(300)
    }
})
```

**Wat doet dit?** Zolang het klepje ingedrukt is, wacht hij. Daarna nog **300** milliseconden: dat is ongeveer een derde seconde. Dan is het klepje weer stil.

## 🧩 Nu: 30 seconden spelen @showdialog

**Wat:** Druk je op **A**, dan begint het spel. De score gaat naar 0, en het vlaggetje **spelen** gaat op **waar**. Na 30 seconden gaat het weer op **onwaar**.

**Waarom:** Zo heeft iedereen precies **even lang**. Dat is eerlijk!

## Knop A

Sleep ``||input:wanneer knop A wordt ingedrukt||`` naar het werkveld. Sleep ``||variables:stel score in op 0||`` erin. Sleep ``||basic:toon nummer||`` eronder, met het rondje ``||variables:score||`` erop.

```blocks
input.onButtonPressed(Button.A, function () {
    score = 0
    basic.showNumber(score)
})
let score = 0
let spelen = false
basic.forever(function () {
    if (spelen && input.pinIsPressed(TouchPin.P0)) {
        score += 1
        basic.showNumber(score)
        while (input.pinIsPressed(TouchPin.P0)) {
            basic.pause(20)
        }
        basic.pause(300)
    }
})
```

## Start!

Sleep ``||variables:stel spelen in op 0||`` eronder. Sleep er ``||logic:waar||`` op.

```blocks
input.onButtonPressed(Button.A, function () {
    score = 0
    basic.showNumber(score)
    spelen = true
})
let score = 0
let spelen = false
basic.forever(function () {
    if (spelen && input.pinIsPressed(TouchPin.P0)) {
        score += 1
        basic.showNumber(score)
        while (input.pinIsPressed(TouchPin.P0)) {
            basic.pause(20)
        }
        basic.pause(300)
    }
})
```

## 30 seconden

Sleep ``||basic:pauzeer (ms)||`` eronder en typ **30000**.

```blocks
input.onButtonPressed(Button.A, function () {
    score = 0
    basic.showNumber(score)
    spelen = true
    basic.pause(30000)
})
let score = 0
let spelen = false
basic.forever(function () {
    if (spelen && input.pinIsPressed(TouchPin.P0)) {
        score += 1
        basic.showNumber(score)
        while (input.pinIsPressed(TouchPin.P0)) {
            basic.pause(20)
        }
        basic.pause(300)
    }
})
```

**Waarom 30000?** Het is in milliseconden: **30000 ms** is **30 seconden**. In die tijd telt de micro:bit af, en jij gooit zoveel ballen als je kunt.

**Tegelijk?** Ja! Terwijl knop A wacht, blijft ``||basic:de hele tijd||`` gewoon punten tellen.

## Stop!

Sleep nog een ``||variables:stel spelen in op 0||`` eronder. Sleep er ``||logic:onwaar||`` op.

```blocks
input.onButtonPressed(Button.A, function () {
    score = 0
    basic.showNumber(score)
    spelen = true
    basic.pause(30000)
    spelen = false
})
let score = 0
let spelen = false
basic.forever(function () {
    if (spelen && input.pinIsPressed(TouchPin.P0)) {
        score += 1
        basic.showNumber(score)
        while (input.pinIsPressed(TouchPin.P0)) {
            basic.pause(20)
        }
        basic.pause(300)
    }
})
```

## Toeter

Klik op ``||music:Muziek||`` en sleep ``||music:speel toon voor 1 beat tot het klaar is||`` eronder. Kies een **lage** toets en **2** beats.

```blocks
input.onButtonPressed(Button.A, function () {
    score = 0
    basic.showNumber(score)
    spelen = true
    basic.pause(30000)
    spelen = false
    music.play(music.tonePlayable(Note.C3, music.beat(BeatFraction.Double)), music.PlaybackMode.UntilDone)
})
let score = 0
let spelen = false
basic.forever(function () {
    if (spelen && input.pinIsPressed(TouchPin.P0)) {
        score += 1
        basic.showNumber(score)
        while (input.pinIsPressed(TouchPin.P0)) {
            basic.pause(20)
        }
        basic.pause(300)
    }
})
```

**Wat doet dit?** Een lange, lage toon: de tijd is op! Net als de **toeter** bij een echte basketbalwedstrijd. 📣

## Je score

Sleep ``||basic:toon nummer||`` onder de toon, met het rondje ``||variables:score||`` erop.

```blocks
input.onButtonPressed(Button.A, function () {
    score = 0
    basic.showNumber(score)
    spelen = true
    basic.pause(30000)
    spelen = false
    music.play(music.tonePlayable(Note.C3, music.beat(BeatFraction.Double)), music.PlaybackMode.UntilDone)
    basic.showNumber(score)
})
let score = 0
let spelen = false
basic.forever(function () {
    if (spelen && input.pinIsPressed(TouchPin.P0)) {
        score += 1
        basic.showNumber(score)
        while (input.pinIsPressed(TouchPin.P0)) {
            basic.pause(20)
        }
        basic.pause(300)
    }
})
```

## Geluid niet via pin 0

Klik op **Geavanceerd** en dan op ``||pins:Pinnen||``. Sleep ``||pins:stel audio pin in ingeschakeld||`` **bovenaan** in ``||basic:bij opstarten||`` en kies **onwaar**.

```blocks
input.onButtonPressed(Button.A, function () {
    score = 0
    basic.showNumber(score)
    spelen = true
    basic.pause(30000)
    spelen = false
    music.play(music.tonePlayable(Note.C3, music.beat(BeatFraction.Double)), music.PlaybackMode.UntilDone)
    basic.showNumber(score)
})
pins.setAudioPinEnabled(false)
let score = 0
let spelen = false
basic.forever(function () {
    if (spelen && input.pinIsPressed(TouchPin.P0)) {
        score += 1
        basic.showNumber(score)
        while (input.pinIsPressed(TouchPin.P0)) {
            basic.pause(20)
        }
        basic.pause(300)
    }
})
```

**Waarom?** De micro:bit stuurt geluid normaal **ook** naar pin 0. Maar P0 is nu je klepje! Met dit blokje komt het geluid alleen uit het luidsprekertje.

## Probeer het

Klik op de micro:bit op het scherm op **A**. Klik dan een paar keer op pin **P0**: elke klik is een bal. Telt de score mee? 🏀

Wacht 30 seconden. Hoor je de toeter, en zie je je score? Klik daarna nog eens op P0: nu telt hij niet meer.

![Met de muis op pin P0 van de micro:bit op het scherm klikken](https://uitvindlab.nl/microbit/img/sim-pinnen.png)

## 🧩 Nu: Het record @showdialog

**Wat:** De micro:bit onthoudt de **hoogste** score. Is je score hoger? Dan is het een nieuw **record**, met een feestje. Met knop **B** zie je het record.

**Waarom:** Zo kun je het tegen elkaar opnemen. Wie verslaat het record? 🏆

## Maak de variabele record

Maak een variabele **record**. Sleep ``||variables:stel record in op 0||`` in ``||basic:bij opstarten||``, onder de andere.

```blocks
input.onButtonPressed(Button.A, function () {
    score = 0
    basic.showNumber(score)
    spelen = true
    basic.pause(30000)
    spelen = false
    music.play(music.tonePlayable(Note.C3, music.beat(BeatFraction.Double)), music.PlaybackMode.UntilDone)
    basic.showNumber(score)
})
pins.setAudioPinEnabled(false)
let score = 0
let spelen = false
let record = 0
basic.forever(function () {
    if (spelen && input.pinIsPressed(TouchPin.P0)) {
        score += 1
        basic.showNumber(score)
        while (input.pinIsPressed(TouchPin.P0)) {
            basic.pause(20)
        }
        basic.pause(300)
    }
})
```

## Is het een record?

Sleep ``||logic:als dan||`` onder het laatste ``||basic:toon nummer||`` in het knop-A-blok. Sleep ``||logic:0 < 0||`` op **waar** en kies **>**. Sleep ``||variables:score||`` op de eerste 0 en ``||variables:record||`` op de tweede.

```blocks
input.onButtonPressed(Button.A, function () {
    score = 0
    basic.showNumber(score)
    spelen = true
    basic.pause(30000)
    spelen = false
    music.play(music.tonePlayable(Note.C3, music.beat(BeatFraction.Double)), music.PlaybackMode.UntilDone)
    basic.showNumber(score)
    if (score > record) {
    }
})
pins.setAudioPinEnabled(false)
let score = 0
let spelen = false
let record = 0
basic.forever(function () {
    if (spelen && input.pinIsPressed(TouchPin.P0)) {
        score += 1
        basic.showNumber(score)
        while (input.pinIsPressed(TouchPin.P0)) {
            basic.pause(20)
        }
        basic.pause(300)
    }
})
```

## Nieuw record

Sleep ``||variables:stel record in op 0||`` in het **dan**-gat. Sleep het rondje ``||variables:score||`` op de **0**.

```blocks
input.onButtonPressed(Button.A, function () {
    score = 0
    basic.showNumber(score)
    spelen = true
    basic.pause(30000)
    spelen = false
    music.play(music.tonePlayable(Note.C3, music.beat(BeatFraction.Double)), music.PlaybackMode.UntilDone)
    basic.showNumber(score)
    if (score > record) {
        record = score
    }
})
pins.setAudioPinEnabled(false)
let score = 0
let spelen = false
let record = 0
basic.forever(function () {
    if (spelen && input.pinIsPressed(TouchPin.P0)) {
        score += 1
        basic.showNumber(score)
        while (input.pinIsPressed(TouchPin.P0)) {
            basic.pause(20)
        }
        basic.pause(300)
    }
})
```

## Feest!

Sleep ``||basic:toon pictogram||`` eronder en kies het **blije** gezicht. Klik op ``||music:Muziek||`` en sleep ``||music:speel giechelen tot het klaar is||`` eronder. Klik op **giechelen** en kies **blij**.

```blocks
input.onButtonPressed(Button.A, function () {
    score = 0
    basic.showNumber(score)
    spelen = true
    basic.pause(30000)
    spelen = false
    music.play(music.tonePlayable(Note.C3, music.beat(BeatFraction.Double)), music.PlaybackMode.UntilDone)
    basic.showNumber(score)
    if (score > record) {
        record = score
        basic.showIcon(IconNames.Happy)
        music.play(music.builtinPlayableSoundEffect(soundExpression.happy), music.PlaybackMode.UntilDone)
    }
})
pins.setAudioPinEnabled(false)
let score = 0
let spelen = false
let record = 0
basic.forever(function () {
    if (spelen && input.pinIsPressed(TouchPin.P0)) {
        score += 1
        basic.showNumber(score)
        while (input.pinIsPressed(TouchPin.P0)) {
            basic.pause(20)
        }
        basic.pause(300)
    }
})
```

## Knop B: het record

Sleep nog een ``||input:wanneer knop A wordt ingedrukt||`` naar het werkveld en kies **B**. Sleep ``||basic:toon nummer||`` erin, met het rondje ``||variables:record||`` erop.

```blocks
input.onButtonPressed(Button.A, function () {
    score = 0
    basic.showNumber(score)
    spelen = true
    basic.pause(30000)
    spelen = false
    music.play(music.tonePlayable(Note.C3, music.beat(BeatFraction.Double)), music.PlaybackMode.UntilDone)
    basic.showNumber(score)
    if (score > record) {
        record = score
        basic.showIcon(IconNames.Happy)
        music.play(music.builtinPlayableSoundEffect(soundExpression.happy), music.PlaybackMode.UntilDone)
    }
})
input.onButtonPressed(Button.B, function () {
    basic.showNumber(record)
})
pins.setAudioPinEnabled(false)
let score = 0
let spelen = false
let record = 0
basic.forever(function () {
    if (spelen && input.pinIsPressed(TouchPin.P0)) {
        score += 1
        basic.showNumber(score)
        while (input.pinIsPressed(TouchPin.P0)) {
            basic.pause(20)
        }
        basic.pause(300)
    }
})
```

## Probeer het

Klik op **A** en scoor **2** punten met pin P0. Na de toeter zie je het blije gezicht: een record!

Klik nog eens op **A** en scoor maar **1** punt. Komt het feestje nu niet? Klik op **B**: het record is nog steeds **2**. 👍

**Let op:** druk pas weer op **A** als de ronde helemaal klaar is. Druk je tijdens het spel op A, dan onthoudt de micro:bit dat. Dan begint er na de toeter meteen nog een ronde.

## 🧩 Nu: De basket bouwen @showdialog

**Wat:** Je maakt van een schoenendoos een basket, met een bord, een ring, een schuin klepje en een gat waar de ballen weer uit komen.

**Waarom:** Dan kun je echt gaan gooien!

**Nodig:** De schoenendoos met deksel, stevig karton, dun karton, keukenfolie, plakband, een schaar en de krokodillenklemmen.

![Een schoenendoos met een rond gat in het deksel, een uitgang onderaan de voorkant en een bord erachter. Onder het gat hangt een schuin klepje van karton en folie. De micro:bit hangt op het bord en laat de score zien](https://uitvindlab.nl/microbit/img/basketbal.png)

## Bouwen: de ring

Zet een **ontbijtkom** op het deksel van de doos, een beetje naar voren. Trek er met een potlood omheen. Laat een volwassene het **rondje** uitsnijden. Dat gat is je **ring**. 🏀

Tip: maak je papieren ballen zo groot als een **mandarijn**. Dan passen ze makkelijk door de ring.

## Bouwen: de uitgang

Laat de volwassene ook een gat knippen **onderaan** in de **voorkant** van de doos, zo breed als de ring en zo hoog als een bal. Daar pak je straks de ballen weer uit. 🏀

## Bouwen: het bord

Knip een groot stuk **stevig karton**, zo breed als de doos en twee keer zo hoog. Plak het **rechtop** aan de achterkant van de doos, met veel plakband. Teken er een vierkant op, net boven de ring. Zo ziet het eruit als een echte basket!

## Bouwen: twee reepjes

Knip uit het **dunne karton** twee brede reepjes. Ze zijn **bijna zo breed als de ring**: een vinger smaller. Dan valt een bal er niet naast.

- Het **bovenste** reepje is zo **lang** als de ring breed is. Plak er aan de **onderkant** folie op, met een **staartje** folie dat aan het begin uitsteekt.
- Het **onderste** reepje is **2 vingers korter**. Vouw het **dubbel**, dan is het stijver. Plak er aan de **bovenkant** folie op, ook met een staartje aan het begin.

## Bouwen: het klepje

Leg het onderste reepje neer, met de folie naar boven. Leg op het **begin** een stapeltje van **2 stukjes karton**: dat is het afstandje. Leg het bovenste reepje erop, met de folie naar **beneden**. Plak de drie lagen aan het begin stevig aan elkaar.

Kijk van opzij: tussen de twee folies zit nu een **spleetje**, ongeveer zo dik als een **potlood**. Druk zacht op het puntje van het bovenste reepje. Raakt de folie het onderste reepje? Laat los: veert hij terug? 👌

## Bouwen: een wigje

Vouw een stuk **stevig karton** twee keer, tot een **driehoekje** zo lang als het klepje breed is. Plak het dicht. Dat is een **wigje**.

Plak het wigje aan de **binnenkant** van het deksel, vlak achter het gat. De **dikke** kant zit bij het gat, de dunne kant naar achteren. Nu kijkt de **schuine** kant naar beneden.

## Bouwen: onder de ring

Plak het begin van het klepje **onder** het wigje, tegen de schuine kant. Het **bovenste** reepje zit tegen het wigje. Nu hangt het klepje **schuin** onder de ring, naar voren en naar beneden. Het puntje komt bijna tot de **voorkant** van de ring.

Valt er een bal door de ring? Dan landt hij op het klepje, rolt eraf en valt in de doos. Door het gat in de voorkant pak je hem er weer uit.

## Bouwen: aansluiten

Haal de USB-kabel uit de micro:bit. Zet een krokodillenklem op **P0** en een op **GND**.

Leid de staartjes folie naar buiten, onder de rand van het deksel door. Zet de klem van **P0** op het staartje van het **bovenste** reepje. Zet de klem van **GND** op het staartje van het **onderste** reepje.

**Let op:** de twee klemmen en staartjes mogen elkaar **niet** raken.

## Bouwen: het scorebord

Plak de micro:bit op het **bord**, boven de ring, met het scherm naar voren. Laat knop A en B vrij. Plak het batterijpakje op de **achterkant** van het bord.

## Op je echte micro:bit

Sluit je micro:bit aan met de **USB-kabel** en klik op ``|Downloaden|``. Haal de kabel eruit en sluit het **batterijpakje** aan.

![De paarse knop Downloaden linksonder](https://uitvindlab.nl/microbit/img/downloaden.png)

## Test het klepje

Druk op **A**. Duw met je vinger **één keer** op het klepje, onder de ring. Zie je een **1**?

Maak dan een **papieren bal**: prop een half vel papier stevig in elkaar. Laat hem van een stukje boven de ring door het gat **vallen**. Telt hij mee? 🎉

- **Telt hij niets?** Maak het spleetje kleiner, of het bovenste reepje van dunner karton.
- **Telt hij twee keer?** Maak de pauze van **300** langer, bijvoorbeeld **500**.
- **Telt hij vanzelf?** Dan raken de folies elkaar al. Maak het spleetje iets groter.
- **Blijft de bal liggen?** Laat het klepje schuiner hangen, met een dikker wigje.

## 💡 Spelregels @showdialog

Zet de basket op de grond of op een stoel, tegen de muur. Plak met plakband een **streep** op de vloer, een paar grote stappen ervandaan. Daar sta je achter als je gooit.

- Maak **5** papieren ballen. Gooi ze allemaal. Pak de ballen in de doos snel uit het gat aan de voorkant, en raap de missers op.
- Druk op **A** en gooi wat je kunt, tot de **toeter**. Druk pas weer op A als de ronde klaar is.
- Daarna is de volgende aan de beurt. Wie verslaat het **record**? 🏆

## Klaar! @showdialog

Goed gedaan! Je hebt een echt **scorebord** gebouwd, met een sensor die zelf telt. In echte sporthallen hangen ook scoreborden met een klok die aftelt, net als jouw 30 seconden. 🌟

🔑 **Geheime code: SLAMDUNK**. Typ hem op de lessenpagina bij deze les. Dan krijgt de les een vinkje en verdien je badges!

**Uitdagingen:**

1. Laat bij elk punt een kort **piepje** horen, op een V2. Tip: ``||music:speel toon||`` en kies **op de achtergrond**, zodat het tellen gewoon doorgaat.
2. Laat de micro:bit vóór het spel aftellen: **3**, **2**, **1**. Dan kan iedereen klaarstaan.
3. Lastig: speel met z'n tweeën om de beurt. Knop **A** is speler 1 en knop **B** speler 2. Wie de meeste punten heeft, wint!
