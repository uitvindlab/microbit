# Les 59: Dansspel

## Welkom! @showdialog

Je maakt een **dansspel**! De micro:bit laat een plaatje zien: dat is je **dansopdracht**. Doe je de goede dansbeweging, dan krijg je een **punt** en een vrolijk geluidje. 💃

Na **30 seconden** is het spel voorbij en zie je je score.

De micro:bit ziet zelf welke beweging je maakt. Dat leer je hem met **CreateAI**, net als in de vorige les.

**Wat heb je nodig?** Een **micro:bit V2**, de USB-kabel, een **batterijhouder** met 2 batterijen en een computer met **Chrome** of **Edge**. Zonder Bluetooth op je computer: een **tweede micro:bit V2**. En ruimte om te dansen!

## 💡 Drie dansbewegingen @showdialog

Je leert het model drie dansbewegingen. Houd de micro:bit steeds in je **rechterhand**.

🐇 **springen**: spring op en neer.
✋ **schudden**: schud je hand heel snel, als een rammelaar.
⭕ **rondjes**: draai grote rondjes met je arm.

En een vierde actie: **stilstaan**. Dan weet het model ook wanneer je **niet** danst.

**Hoe meer acties, hoe moeilijker** het kiezen wordt voor het model. Daarom kies je bewegingen die **heel verschillend** zijn.

**Wat:** Je maakt in CreateAI een nieuw project met vier acties, en je traint het model.

**Waarom:** Het model moet je dansbewegingen leren herkennen.

**Let op:** Typ de namen **precies** zo, met kleine letters: **springen**, **schudden**, **rondjes**, **stilstaan**.

## Nieuw project

1. Open [createai.microbit.org](https://createai.microbit.org) in een **nieuw tabblad**.
2. Klik op **Nieuw project** (New project).
3. Typ als naam **Dansspel** en klik op **Project aanmaken** (Create project).
4. Klik op **Verbinden** (Connect) en volg de stappen.

Zie je de lijnen bewegen als je de micro:bit beweegt? Dan ben je verbonden. 📈

## Springen

Typ bij **Actie** (Action): **springen**

Klik op **Opnemen** (Record) en spring meteen op en neer. Neem **8** voorbeelden op.

## Schudden

Klik op **Voeg actie toe** (Add action). Typ: **schudden**

Neem **8** voorbeelden op terwijl je je hand snel schudt.

## Rondjes

Klik op **Voeg actie toe**. Typ: **rondjes**

Neem **8** voorbeelden op terwijl je grote rondjes draait met je arm. ⭕

## Stilstaan

Klik op **Voeg actie toe**. Typ: **stilstaan**

Neem **8** voorbeelden op terwijl je stilstaat. Houd je hand eens hoog, eens laag, eens langs je lichaam.

## 💡 Wie danst er? @showdialog

Het model leert **alleen** van de voorbeelden die jij opneemt. Het leert dus hoe **jij** springt.

Gaat je zus of vriend spelen? Dan springt die misschien anders: hoger, sneller, met de micro:bit in de andere hand. Het model kan dan in de war raken. 🤔

Dat heet **bias**: het model werkt het best voor de mensen in de trainingsdata. Echte AI-makers letten daar goed op. Ze gebruiken voorbeelden van **veel verschillende** mensen.

## Trainen en testen

1. Klik op **Train model** en dan op **Start de training** (Start training).
2. Doe elke dansbeweging. Wordt de goede balk vol?

Gaat het vaak fout? Klik op **Bewerk data samples** (Edit data samples), neem meer voorbeelden op en train opnieuw.

## 🧩 Nu: Code bouwen in CreateAI @showdialog

**Wat:** Je opent MakeCode in CreateAI en maakt twee variabelen: **punten** en **opdracht**.

**Waarom:** Je model staat in CreateAI, dus daar bouw je, net als in de vorige les. In **opdracht** onthoudt de micro:bit welke dans je moet doen: **1** is springen, **2** is schudden, **3** is rondjes. In **punten** telt hij je score.

**Tip:** Hier lees je wat je moet doen. Klik op het **lampje** voor een plaatje van de code.

## Bewerken in MakeCode

Klik in CreateAI rechtsonder op **Bewerken in MakeCode** (Edit in MakeCode). Klik in het venstertje op **Afsluiten** (Close).

## Opruimen

CreateAI heeft al blokken voor je gemaakt. Sleep ze **allemaal** naar de **prullenbak**. Zo begin je met een lege werkruimte.

**Waarom?** In dit spel bepaal jij zelf wanneer er een plaatje komt.

## Variabelen maken

Klik op ``||variables:Variabelen||`` en dan op **Maak een variabele...**. Maak de variabele **punten**. Maak daarna ook **opdracht**.

```blocks
let punten = 0
let opdracht = 0
```

## Starten met knop A

Sleep ``||input:wanneer knop A wordt ingedrukt||`` in de werkruimte.

```blocks
let opdracht = 0
let punten = 0
input.onButtonPressed(Button.A, function () {
})
```

## Punten op 0

Sleep ``||variables:stel punten in op 0||`` in het knop-A-blok.

```blocks
let opdracht = 0
let punten = 0
input.onButtonPressed(Button.A, function () {
    punten = 0
})
```

**Waarom?** Bij elk nieuw spel begin je weer met **0** punten.

## Een opdracht kiezen

Sleep nog een ``||variables:stel punten in op 0||`` eronder. Kies **opdracht** in het lijstje.

```blocks
let opdracht = 0
let punten = 0
input.onButtonPressed(Button.A, function () {
    punten = 0
    opdracht = 0
})
```

## Een dobbelsteen

Klik op ``||math:Rekenen||`` en sleep ``||math:kies willekeurig 0 tot 10||`` op de **0** van opdracht. Maak er **1 tot 3** van.

```blocks
let opdracht = 0
let punten = 0
input.onButtonPressed(Button.A, function () {
    punten = 0
    opdracht = randint(1, 3)
})
```

**Wat doet dit blokje?** De micro:bit gooit een dobbelsteen met **1**, **2** of **3**. Zo weet je nooit welke dans er komt! 🎲

## 🧩 Nu: De opdracht laten zien @showdialog

**Wat:** Bij elke opdracht laat de micro:bit een eigen plaatje zien.

**Waarom:** Zo weet je welke dans je moet doen.

## Een keuze maken

Klik op ``||logic:Logisch||`` en sleep ``||logic:als dan anders||`` in ``||basic:de hele tijd||``.

```blocks
let opdracht = 0
let punten = 0
input.onButtonPressed(Button.A, function () {
    punten = 0
    opdracht = randint(1, 3)
})
basic.forever(function () {
    if (true) {
    } else {
    }
})
```

## Vergelijken

Sleep ``||logic:0 = 0||`` op **waar**.

```blocks
let opdracht = 0
let punten = 0
input.onButtonPressed(Button.A, function () {
    punten = 0
    opdracht = randint(1, 3)
})
basic.forever(function () {
    if (0 == 0) {
    } else {
    }
})
```

## Is het opdracht 1?

Sleep ``||variables:opdracht||`` op de **eerste 0**. Typ **1** in de tweede.

```blocks
let opdracht = 0
let punten = 0
input.onButtonPressed(Button.A, function () {
    punten = 0
    opdracht = randint(1, 3)
})
basic.forever(function () {
    if (opdracht == 1) {
    } else {
    }
})
```

## Het konijn

Sleep ``||basic:toon pictogram||`` in het **dan**-gat. Kies het **konijn**: springen! 🐇

```blocks
let opdracht = 0
let punten = 0
input.onButtonPressed(Button.A, function () {
    punten = 0
    opdracht = randint(1, 3)
})
basic.forever(function () {
    if (opdracht == 1) {
        basic.showIcon(IconNames.Rabbit)
    } else {
    }
})
```

## Nog twee keuzes

Klik **twee keer** op het **plusje** onderaan het ``||logic:als||``-blok. Nu heb je twee keer **anders als**.

```blocks
let opdracht = 0
let punten = 0
input.onButtonPressed(Button.A, function () {
    punten = 0
    opdracht = randint(1, 3)
})
basic.forever(function () {
    if (opdracht == 1) {
        basic.showIcon(IconNames.Rabbit)
    } else if (false) {
    } else if (false) {
    } else {
    }
})
```

## Opdracht 2 en 3

Maak de vergelijkingen **opdracht = 2** en **opdracht = 3**. Tip: klik met de rechtermuisknop op ``||logic:opdracht = 1||`` en kies **Dupliceren**.

```blocks
let opdracht = 0
let punten = 0
input.onButtonPressed(Button.A, function () {
    punten = 0
    opdracht = randint(1, 3)
})
basic.forever(function () {
    if (opdracht == 1) {
        basic.showIcon(IconNames.Rabbit)
    } else if (opdracht == 2) {
    } else if (opdracht == 3) {
    } else {
    }
})
```

## Schudden en rondjes

Zet bij **2** een ``||basic:toon pictogram||`` met het **schaakbord** (dat lijkt op trillen). Zet bij **3** het **doelwit**: een rondje in een rondje. 🎯

```blocks
let opdracht = 0
let punten = 0
input.onButtonPressed(Button.A, function () {
    punten = 0
    opdracht = randint(1, 3)
})
basic.forever(function () {
    if (opdracht == 1) {
        basic.showIcon(IconNames.Rabbit)
    } else if (opdracht == 2) {
        basic.showIcon(IconNames.Chessboard)
    } else if (opdracht == 3) {
        basic.showIcon(IconNames.Target)
    } else {
    }
})
```

## De score

Sleep ``||basic:toon nummer||`` in het laatste **anders**-gat. Sleep ``||variables:punten||`` op de **0**.

```blocks
let opdracht = 0
let punten = 0
input.onButtonPressed(Button.A, function () {
    punten = 0
    opdracht = randint(1, 3)
})
basic.forever(function () {
    if (opdracht == 1) {
        basic.showIcon(IconNames.Rabbit)
    } else if (opdracht == 2) {
        basic.showIcon(IconNames.Chessboard)
    } else if (opdracht == 3) {
        basic.showIcon(IconNames.Target)
    } else {
        basic.showNumber(punten)
    }
})
```

**Waarom?** Is er geen opdracht (opdracht is **0**)? Dan is het spel niet bezig. Dan zie je je score.

## Probeer het

Zie je een **0** op de micro:bit op het scherm? Klik op knop **A**. Komt er een dansplaatje?

## 🧩 Nu: Punten verdienen @showdialog

**Wat:** Doe je de goede dans? Dan krijg je een punt, een geluidje en een nieuwe opdracht.

**Waarom:** Zo wordt het een echt spel.

## Springen herkend

Klik op ``||ml:Machine Learning||`` en sleep ``||ml:op ML springen start||`` in de werkruimte. Kies **springen** in het lijstje.

```blocks
let opdracht = 0
let punten = 0
input.onButtonPressed(Button.A, function () {
    punten = 0
    opdracht = randint(1, 3)
})
basic.forever(function () {
    if (opdracht == 1) {
        basic.showIcon(IconNames.Rabbit)
    } else if (opdracht == 2) {
        basic.showIcon(IconNames.Chessboard)
    } else if (opdracht == 3) {
        basic.showIcon(IconNames.Target)
    } else {
        basic.showNumber(punten)
    }
})
ml.onStart(ml.event.Springen, function () {
})
```

## Was het de goede dans?

Zet een ``||logic:als dan||`` in ``||ml:op ML springen start||``. Klik met de rechtermuisknop op ``||logic:opdracht = 1||`` uit ``||basic:de hele tijd||``, kies **Dupliceren** en zet de kopie op **waar**.

```blocks
let opdracht = 0
let punten = 0
input.onButtonPressed(Button.A, function () {
    punten = 0
    opdracht = randint(1, 3)
})
basic.forever(function () {
    if (opdracht == 1) {
        basic.showIcon(IconNames.Rabbit)
    } else if (opdracht == 2) {
        basic.showIcon(IconNames.Chessboard)
    } else if (opdracht == 3) {
        basic.showIcon(IconNames.Target)
    } else {
        basic.showNumber(punten)
    }
})
ml.onStart(ml.event.Springen, function () {
    if (opdracht == 1) {
    }
})
```

**Wat staat er?** _Als het model springen ziet, en de opdracht is springen..._ Dan heb je het goed!

## Een punt erbij

Sleep ``||variables:verander punten met 1||`` in het **dan**-gat.

```blocks
let opdracht = 0
let punten = 0
input.onButtonPressed(Button.A, function () {
    punten = 0
    opdracht = randint(1, 3)
})
basic.forever(function () {
    if (opdracht == 1) {
        basic.showIcon(IconNames.Rabbit)
    } else if (opdracht == 2) {
        basic.showIcon(IconNames.Chessboard)
    } else if (opdracht == 3) {
        basic.showIcon(IconNames.Target)
    } else {
        basic.showNumber(punten)
    }
})
ml.onStart(ml.event.Springen, function () {
    if (opdracht == 1) {
        punten += 1
    }
})
```

## Een blij geluid

Klik op ``||music:Muziek||`` en sleep ``||music:speel giechelen tot het klaar is||`` eronder. Kies **blij** en **op de achtergrond**.

```blocks
let opdracht = 0
let punten = 0
input.onButtonPressed(Button.A, function () {
    punten = 0
    opdracht = randint(1, 3)
})
basic.forever(function () {
    if (opdracht == 1) {
        basic.showIcon(IconNames.Rabbit)
    } else if (opdracht == 2) {
        basic.showIcon(IconNames.Chessboard)
    } else if (opdracht == 3) {
        basic.showIcon(IconNames.Target)
    } else {
        basic.showNumber(punten)
    }
})
ml.onStart(ml.event.Springen, function () {
    if (opdracht == 1) {
        punten += 1
        music.play(music.builtinPlayableSoundEffect(soundExpression.happy), music.PlaybackMode.InBackground)
    }
})
```

Geluid hoor je op een micro:bit V2 (met luidsprekertje). 🔊

## Een nieuwe opdracht

Klik met de rechtermuisknop op ``||variables:stel opdracht in op kies willekeurig 1 tot 3||`` in het knop-A-blok. Kies **Dupliceren** en sleep de kopie onder het geluid.

```blocks
let opdracht = 0
let punten = 0
input.onButtonPressed(Button.A, function () {
    punten = 0
    opdracht = randint(1, 3)
})
basic.forever(function () {
    if (opdracht == 1) {
        basic.showIcon(IconNames.Rabbit)
    } else if (opdracht == 2) {
        basic.showIcon(IconNames.Chessboard)
    } else if (opdracht == 3) {
        basic.showIcon(IconNames.Target)
    } else {
        basic.showNumber(punten)
    }
})
ml.onStart(ml.event.Springen, function () {
    if (opdracht == 1) {
        punten += 1
        music.play(music.builtinPlayableSoundEffect(soundExpression.happy), music.PlaybackMode.InBackground)
        opdracht = randint(1, 3)
    }
})
```

## Probeer het

Klik op knop **A**. Zie je het **konijn**? Kies onder de micro:bit bij **ML event** de actie **springen**.

Hoor je het geluidje en komt er een nieuwe opdracht? Komt er geen konijn? Klik dan nog eens op A.

## 💡 Waarom even stilstaan? @showdialog

``||ml:op ML springen start||`` werkt alleen als je **begint** met springen. Daarvoor moet het model eerst iets **anders** zien.

Was je al aan het springen, en komt er weer een konijn? Dan moet je **even stilstaan** en daarna opnieuw springen.

Daarom heb je de actie **stilstaan** getraind. Zo ziet het model het verschil tussen twee dansjes.

**Wat:** Nu doe je hetzelfde voor schudden en rondjes.

## Schudden herkend

Klik met de rechtermuisknop op ``||ml:op ML springen start||`` en kies **Dupliceren**. Kies in de kopie **schudden** en verander de **1** in **2**.

```blocks
let opdracht = 0
let punten = 0
input.onButtonPressed(Button.A, function () {
    punten = 0
    opdracht = randint(1, 3)
})
basic.forever(function () {
    if (opdracht == 1) {
        basic.showIcon(IconNames.Rabbit)
    } else if (opdracht == 2) {
        basic.showIcon(IconNames.Chessboard)
    } else if (opdracht == 3) {
        basic.showIcon(IconNames.Target)
    } else {
        basic.showNumber(punten)
    }
})
ml.onStart(ml.event.Springen, function () {
    if (opdracht == 1) {
        punten += 1
        music.play(music.builtinPlayableSoundEffect(soundExpression.happy), music.PlaybackMode.InBackground)
        opdracht = randint(1, 3)
    }
})
ml.onStart(ml.event.Schudden, function () {
    if (opdracht == 2) {
        punten += 1
        music.play(music.builtinPlayableSoundEffect(soundExpression.happy), music.PlaybackMode.InBackground)
        opdracht = randint(1, 3)
    }
})
```

## Rondjes herkend

Dupliceer het blok nog een keer. Kies **rondjes** en verander het getal in **3**.

```blocks
let opdracht = 0
let punten = 0
input.onButtonPressed(Button.A, function () {
    punten = 0
    opdracht = randint(1, 3)
})
basic.forever(function () {
    if (opdracht == 1) {
        basic.showIcon(IconNames.Rabbit)
    } else if (opdracht == 2) {
        basic.showIcon(IconNames.Chessboard)
    } else if (opdracht == 3) {
        basic.showIcon(IconNames.Target)
    } else {
        basic.showNumber(punten)
    }
})
ml.onStart(ml.event.Springen, function () {
    if (opdracht == 1) {
        punten += 1
        music.play(music.builtinPlayableSoundEffect(soundExpression.happy), music.PlaybackMode.InBackground)
        opdracht = randint(1, 3)
    }
})
ml.onStart(ml.event.Schudden, function () {
    if (opdracht == 2) {
        punten += 1
        music.play(music.builtinPlayableSoundEffect(soundExpression.happy), music.PlaybackMode.InBackground)
        opdracht = randint(1, 3)
    }
})
ml.onStart(ml.event.Rondjes, function () {
    if (opdracht == 3) {
        punten += 1
        music.play(music.builtinPlayableSoundEffect(soundExpression.happy), music.PlaybackMode.InBackground)
        opdracht = randint(1, 3)
    }
})
```

## 🧩 Nu: Een spel van 30 seconden @showdialog

**Wat:** Na 30 seconden stopt het spel, met een melodie. Dan zie je je score.

**Waarom:** Zo kun je proberen je record te verbeteren!

## Wachten

Klik op ``||basic:Basis||`` en sleep ``||basic:pauzeer (ms)||`` onderaan in het knop-A-blok. Typ **30000**.

```blocks
let opdracht = 0
let punten = 0
input.onButtonPressed(Button.A, function () {
    punten = 0
    opdracht = randint(1, 3)
    basic.pause(30000)
})
basic.forever(function () {
    if (opdracht == 1) {
        basic.showIcon(IconNames.Rabbit)
    } else if (opdracht == 2) {
        basic.showIcon(IconNames.Chessboard)
    } else if (opdracht == 3) {
        basic.showIcon(IconNames.Target)
    } else {
        basic.showNumber(punten)
    }
})
ml.onStart(ml.event.Springen, function () {
    if (opdracht == 1) {
        punten += 1
        music.play(music.builtinPlayableSoundEffect(soundExpression.happy), music.PlaybackMode.InBackground)
        opdracht = randint(1, 3)
    }
})
ml.onStart(ml.event.Schudden, function () {
    if (opdracht == 2) {
        punten += 1
        music.play(music.builtinPlayableSoundEffect(soundExpression.happy), music.PlaybackMode.InBackground)
        opdracht = randint(1, 3)
    }
})
ml.onStart(ml.event.Rondjes, function () {
    if (opdracht == 3) {
        punten += 1
        music.play(music.builtinPlayableSoundEffect(soundExpression.happy), music.PlaybackMode.InBackground)
        opdracht = randint(1, 3)
    }
})
```

**Wat doet dit?** **30000** milliseconden is **30 seconden**. Terwijl dit blok wacht, werken je andere blokken gewoon door.

## Spel voorbij

Sleep ``||variables:stel opdracht in op 0||`` onder de pauze.

```blocks
let opdracht = 0
let punten = 0
input.onButtonPressed(Button.A, function () {
    punten = 0
    opdracht = randint(1, 3)
    basic.pause(30000)
    opdracht = 0
})
basic.forever(function () {
    if (opdracht == 1) {
        basic.showIcon(IconNames.Rabbit)
    } else if (opdracht == 2) {
        basic.showIcon(IconNames.Chessboard)
    } else if (opdracht == 3) {
        basic.showIcon(IconNames.Target)
    } else {
        basic.showNumber(punten)
    }
})
ml.onStart(ml.event.Springen, function () {
    if (opdracht == 1) {
        punten += 1
        music.play(music.builtinPlayableSoundEffect(soundExpression.happy), music.PlaybackMode.InBackground)
        opdracht = randint(1, 3)
    }
})
ml.onStart(ml.event.Schudden, function () {
    if (opdracht == 2) {
        punten += 1
        music.play(music.builtinPlayableSoundEffect(soundExpression.happy), music.PlaybackMode.InBackground)
        opdracht = randint(1, 3)
    }
})
ml.onStart(ml.event.Rondjes, function () {
    if (opdracht == 3) {
        punten += 1
        music.play(music.builtinPlayableSoundEffect(soundExpression.happy), music.PlaybackMode.InBackground)
        opdracht = randint(1, 3)
    }
})
```

**Waarom?** Opdracht **0** betekent: geen dans meer. Dan laat ``||basic:de hele tijd||`` je **score** zien.

## Een melodie

Sleep ``||music:speel melodie dadadum op de achtergrond||`` eronder. Kies de melodie **opstarten**. 🏆

```blocks
let opdracht = 0
let punten = 0
input.onButtonPressed(Button.A, function () {
    punten = 0
    opdracht = randint(1, 3)
    basic.pause(30000)
    opdracht = 0
    music.play(music.builtInPlayableMelody(Melodies.PowerUp), music.PlaybackMode.InBackground)
})
basic.forever(function () {
    if (opdracht == 1) {
        basic.showIcon(IconNames.Rabbit)
    } else if (opdracht == 2) {
        basic.showIcon(IconNames.Chessboard)
    } else if (opdracht == 3) {
        basic.showIcon(IconNames.Target)
    } else {
        basic.showNumber(punten)
    }
})
ml.onStart(ml.event.Springen, function () {
    if (opdracht == 1) {
        punten += 1
        music.play(music.builtinPlayableSoundEffect(soundExpression.happy), music.PlaybackMode.InBackground)
        opdracht = randint(1, 3)
    }
})
ml.onStart(ml.event.Schudden, function () {
    if (opdracht == 2) {
        punten += 1
        music.play(music.builtinPlayableSoundEffect(soundExpression.happy), music.PlaybackMode.InBackground)
        opdracht = randint(1, 3)
    }
})
ml.onStart(ml.event.Rondjes, function () {
    if (opdracht == 3) {
        punten += 1
        music.play(music.builtinPlayableSoundEffect(soundExpression.happy), music.PlaybackMode.InBackground)
        opdracht = randint(1, 3)
    }
})
```

## Probeer het

Klik op **A** en kies bij **ML event** steeds de goede dans. Tussendoor even **stilstaan** kiezen!

Na 30 seconden: hoor je de melodie en zie je je punten? 🎉

## 💡 Klaar voor de dansvloer @showdialog

Straks zet je code **en** model samen op de micro:bit. Het model werkt dan op de micro:bit zelf, zonder computer.

Tijdens het dansen beweeg je veel. Zorg dat de **batterijhouder** goed vastzit, en dat er niets in de buurt staat dat kan vallen. 💃

**Nodig:** De USB-kabel en de batterijhouder.

## Downloaden

Klik in CreateAI op ``|Downloaden|`` en volg de stappen op het scherm.

Sluit de micro:bit aan met de USB-kabel als CreateAI daarom vraagt. Kies je micro:bit in het venstertje en klik op **Verbinden** (Connect).

## Dansen!

Haal de USB-kabel eruit en stop de **batterijhouder** erin. Druk op **A** en dans!

Herkent de micro:bit een dans niet goed? Ga in CreateAI terug naar je data samples, neem meer voorbeelden op en train opnieuw. Klik daarna weer op ``|Downloaden|``. 🔁


## Klaar! @showdialog

Super! Je hebt een **dansspel met AI** gemaakt. De micro:bit kijkt zelf of je goed danst. 🕺

🔑 **Geheime code: DANSKAMPIOEN**. Typ hem op de lessenpagina bij deze les. Dan krijgt de les een vinkje en verdien je badges!

**Uitdagingen:**

1. Speel het spel samen. Wie haalt de meeste punten in 30 seconden?
2. Laat bij een **verkeerde** dans een droevig geluid horen. Tip: gebruik ``||logic:als dan anders||`` in plaats van ``||logic:als dan||``.
3. Lastig: voeg in CreateAI een vierde dans toe, bijvoorbeeld **klappen**. Train opnieuw en maak er opdracht **4** van, met een eigen plaatje.

```package
machine-learning=github:microbit-foundation/pxt-microbit-ml#v1.0.16
```

```customts
namespace ml {
    export namespace event {
        //% fixedInstance block="springen"
        export const Springen = new MlEvent(2, "springen")
        //% fixedInstance block="schudden"
        export const Schudden = new MlEvent(3, "schudden")
        //% fixedInstance block="rondjes"
        export const Rondjes = new MlEvent(4, "rondjes")
        //% fixedInstance block="stilstaan"
        export const Stilstaan = new MlEvent(5, "stilstaan")
    }
    events = [event.Unknown, event.Springen, event.Schudden, event.Rondjes, event.Stilstaan]
    control.onEvent(MlRunnerIds.MlRunnerInference, 1, () => {
        if (!event.Unknown.onStartHandler) {
            maybeUpdateEventStats(event.Unknown)
        }
    })
    control.onEvent(MlRunnerIds.MlRunnerInference, 2, () => {
        if (!event.Springen.onStartHandler) {
            maybeUpdateEventStats(event.Springen)
        }
    })
    control.onEvent(MlRunnerIds.MlRunnerInference, 3, () => {
        if (!event.Schudden.onStartHandler) {
            maybeUpdateEventStats(event.Schudden)
        }
    })
    control.onEvent(MlRunnerIds.MlRunnerInference, 4, () => {
        if (!event.Rondjes.onStartHandler) {
            maybeUpdateEventStats(event.Rondjes)
        }
    })
    control.onEvent(MlRunnerIds.MlRunnerInference, 5, () => {
        if (!event.Stilstaan.onStartHandler) {
            maybeUpdateEventStats(event.Stilstaan)
        }
    })
}
```
