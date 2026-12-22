# Les 60: Tandenpoets-trainer

## Welkom! @showdialog

Poets jij echt **2 minuten**? De meeste mensen poetsen korter dan ze denken! 🪥

Je maakt een **tandenpoets-trainer**. De micro:bit zit aan je tandenborstel. Hij **herkent** of je poetst, en telt alleen de seconden dat je echt poetst. Een staafje laat zien hoe ver je bent. Na 2 minuten: **feest**!

Het model train je met **CreateAI**, en daar bouw je ook de code, net als in les 58.

**Wat heb je nodig?** Een **micro:bit V2**, de USB-kabel, een **batterijhouder** met 2 batterijen, een computer met **Chrome** of **Edge**, een **tandenborstel**, een klein **plastic zakje** dat dicht kan, en plakband of elastiekjes.

## 💡 Een slimme tandenborstel @showdialog

Er bestaan echte **slimme tandenborstels**. Ze voelen hoe je beweegt en vertellen in een app of je goed poetst.

Daar zit ook **machine learning** in. Het model heeft geleerd hoe poetsen voelt, van heel veel voorbeelden.

Jij maakt er zelf een! Het model leert van **jouw** voorbeelden. En het werkt **op de micro:bit zelf**, zonder internet.

**Wat:** Je verbindt je micro:bit met CreateAI. Daarna maak je hem vast aan een tandenborstel.

**Waarom:** De micro:bit moet precies zo bewegen als de tandenborstel.

**Nodig:** Je micro:bit V2, de USB-kabel, de batterijhouder, een tandenborstel, een plastic zakje, plakband of elastiekjes.

## Nieuw project

1. Open [createai.microbit.org](https://createai.microbit.org) in een **nieuw tabblad**.
2. Klik op **Nieuw project** (New project).
3. Typ als naam **Tandenpoetser** en klik op **Project aanmaken** (Create project).
4. Klik op **Verbinden** (Connect) en volg de stappen.

Zegt CreateAI dat je de USB-kabel eruit mag halen? Sluit dan de **batterijhouder** aan. Zie je de lijnen bewegen als je de micro:bit beweegt? Dan ben je verbonden. 📈

## Bouwen: in een zakje

Stop de micro:bit **en** de batterijhouder samen in het plastic zakje. Doe het zakje dicht.

**Waarom?** Bij het poetsen spat er water. Het zakje houdt je micro:bit **droog**. 💧

## Bouwen: aan de borstel

Plak het zakje met plakband of elastiekjes vast aan het **handvat** van de tandenborstel. De voorkant met de lampjes naar boven.

Zit het stevig? Schud er eens aan. Hij mag niet wiebelen.

![Een micro:bit met batterijhouder in een dicht plastic zakje, met plakband vast op een tandenborstel](https://uitvindlab.nl/microbit/img/tandenborstel.png)

**Tip:** Train eerst met een **droge** tandenborstel, zonder tandpasta.

## 🧩 Nu: Het model trainen @showdialog

**Wat:** Je maakt in CreateAI twee acties: **poetsen** en **niets**.

**Waarom:** Het model moet het verschil leren tussen echt poetsen en al het andere.

**Let op:** Typ de namen **precies** zo, met kleine letters: **poetsen** en **niets**.

## Poetsen opnemen

Typ bij **Actie** (Action): **poetsen**

Klik op **Opnemen** (Record) en doe alsof je poetst. Neem **10** voorbeelden op: boven, onder, links, rechts, voor en achter.

## 💡 Goede voorbeelden @showdialog

Poets je in je voorbeelden alleen je **voortanden**? Dan herkent het model straks je **kiezen** misschien niet.

Je voorbeelden moeten lijken op **alles** wat er echt gebeurt. Daarom poets je overal: boven, onder, links, rechts, voor en achter.

Dat is heel belangrijk bij AI: het model is maar zo goed als de **voorbeelden** die je geeft. 🎯

**Wat:** Nu neem je de actie **niets** op.

**Waarom:** Het model moet ook weten hoe **niet poetsen** eruitziet.

## Niets opnemen

Klik op **Voeg actie toe** (Add action). Typ: **niets**

Neem **10** voorbeelden op: de borstel ligt op tafel, je houdt hem stil, je loopt ermee, je zet hem in de beker.

## Trainen en testen

1. Klik op **Train model** en dan op **Start de training** (Start training).
2. Poets en stop om de beurt. Wordt de goede balk vol?

Gaat het vaak fout? Klik op **Bewerk data samples** (Edit data samples), neem meer voorbeelden op en train opnieuw.

## 🧩 Nu: Code bouwen in CreateAI @showdialog

**Wat:** Je opent MakeCode in CreateAI en maakt een variabele **seconden**. Elke seconde dat je poetst, komt er 1 bij.

**Waarom:** Je model staat in CreateAI, dus daar bouw je. En zo telt de micro:bit alleen de tijd dat je **echt** poetst. Even stoppen telt niet mee!

**Tip:** Hier lees je wat je moet doen. Klik op het **lampje** voor een plaatje van de code.

## Bewerken in MakeCode

Klik in CreateAI rechtsonder op **Bewerken in MakeCode** (Edit in MakeCode). Klik in het venstertje op **Afsluiten** (Close).

## Opruimen

CreateAI heeft al blokken voor je gemaakt. Sleep ze **allemaal** naar de **prullenbak**. Zo begin je met een lege werkruimte.

## Variabele seconden

Klik op ``||variables:Variabelen||`` en dan op **Maak een variabele...**. Noem hem **seconden**.

```blocks
let seconden = 0
```

## Poets je?

Klik op ``||logic:Logisch||`` en sleep ``||logic:als dan||`` in ``||basic:de hele tijd||``.

```blocks
let seconden = 0
basic.forever(function () {
    if (true) {
    }
})
```

## Vraag het model

Klik op ``||ml:Machine Learning||`` en sleep ``||ml:is ML poetsen gedetecteerd||`` op **waar**.

```blocks
let seconden = 0
basic.forever(function () {
    if (ml.isDetected(ml.event.Poetsen)) {
    }
})
```

**Wat doet dit blokje?** Het vraagt aan het model: _poetst hij nu?_ Het antwoord is **waar** of **onwaar**.

## Eentje erbij

Sleep ``||variables:verander seconden met 1||`` in het **dan**-gat.

```blocks
let seconden = 0
basic.forever(function () {
    if (ml.isDetected(ml.event.Poetsen)) {
        seconden += 1
    }
})
```

## Elke seconde

Sleep ``||basic:pauzeer (ms)||`` onder het ``||logic:als||``-blok, niet erin. Typ **1000**.

```blocks
let seconden = 0
basic.forever(function () {
    if (ml.isDetected(ml.event.Poetsen)) {
        seconden += 1
    }
    basic.pause(1000)
})
```

**Wat doet dit?** **1000** milliseconden is **1 seconde**. Zo kijkt de micro:bit één keer per seconde: _poets je?_ Ja? Dan komt er een seconde bij.

## 🧩 Nu: Een staafje dat groeit @showdialog

**Wat:** Je maakt een variabele **doel**: hoeveel seconden je moet poetsen. Een staafje laat zien hoe ver je bent.

**Waarom:** Zo zie je tijdens het poetsen of je al bijna klaar bent.

## Variabele doel

Maak een variabele **doel**. Sleep ``||variables:stel doel in op 0||`` in ``||basic:bij opstarten||``. Typ **20** in plaats van 0.

```blocks
let seconden = 0
let doel = 20
basic.forever(function () {
    if (ml.isDetected(ml.event.Poetsen)) {
        seconden += 1
    }
    basic.pause(1000)
})
```

**Waarom 20 en niet 120?** Om te **testen** wil je niet steeds 2 minuten wachten. Echte programmeurs testen ook eerst met een korte tijd. Straks maak je er 120 van.

## Het staafje

Klik op ``||led:Led||`` en sleep ``||led:plot staafdiagram van 0 tot en met 0||`` onder ``||variables:verander seconden met 1||``.

```blocks
let seconden = 0
let doel = 20
basic.forever(function () {
    if (ml.isDetected(ml.event.Poetsen)) {
        seconden += 1
        led.plotBarGraph(0, 0)
    }
    basic.pause(1000)
})
```

## Seconden en doel

Sleep ``||variables:seconden||`` op de **eerste 0**. Sleep ``||variables:doel||`` op de **tweede 0**.

```blocks
let seconden = 0
let doel = 20
basic.forever(function () {
    if (ml.isDetected(ml.event.Poetsen)) {
        seconden += 1
        led.plotBarGraph(seconden, doel)
    }
    basic.pause(1000)
})
```

**Wat staat er?** Het staafje is **vol** als seconden even groot is als doel.

## Probeer het

Kies onder de micro:bit bij **ML event** de actie **poetsen**. Groeit het staafje?

Kies nu **niets**. Stopt het staafje met groeien? ⏸️

## 🧩 Nu: Feest! @showdialog

**Wat:** Haal je je doel? Dan zie je een blij gezicht en hoor je een melodie.

**Waarom:** Een beloning maakt poetsen leuker! 🎉

## Nog een keuze

Sleep een ``||logic:als dan||`` onder het staafdiagram, in het poets-blok.

```blocks
let seconden = 0
let doel = 20
basic.forever(function () {
    if (ml.isDetected(ml.event.Poetsen)) {
        seconden += 1
        led.plotBarGraph(seconden, doel)
        if (true) {
        }
    }
    basic.pause(1000)
})
```

## Vergelijken

Sleep ``||logic:0 = 0||`` op **waar**.

```blocks
let seconden = 0
let doel = 20
basic.forever(function () {
    if (ml.isDetected(ml.event.Poetsen)) {
        seconden += 1
        led.plotBarGraph(seconden, doel)
        if (0 == 0) {
        }
    }
    basic.pause(1000)
})
```

## Doel gehaald?

Sleep ``||variables:seconden||`` op de **eerste 0** en ``||variables:doel||`` op de **tweede 0**.

```blocks
let seconden = 0
let doel = 20
basic.forever(function () {
    if (ml.isDetected(ml.event.Poetsen)) {
        seconden += 1
        led.plotBarGraph(seconden, doel)
        if (seconden == doel) {
        }
    }
    basic.pause(1000)
})
```

**Waarom binnen het poets-blok?** Dan gebeurt het feest maar **één keer**: precies op het moment dat seconden het doel bereikt.

## Blij gezicht

Sleep ``||basic:toon pictogram||`` in het nieuwe **dan**-gat. Kies het **blije gezicht**. 😁

```blocks
let seconden = 0
let doel = 20
basic.forever(function () {
    if (ml.isDetected(ml.event.Poetsen)) {
        seconden += 1
        led.plotBarGraph(seconden, doel)
        if (seconden == doel) {
            basic.showIcon(IconNames.Happy)
        }
    }
    basic.pause(1000)
})
```

## Feestmuziek

Klik op ``||music:Muziek||`` en sleep ``||music:speel melodie dadadum tot het klaar is||`` onder het blije gezicht. Kies een vrolijke melodie, zoals **entertainer**.

```blocks
let seconden = 0
let doel = 20
basic.forever(function () {
    if (ml.isDetected(ml.event.Poetsen)) {
        seconden += 1
        led.plotBarGraph(seconden, doel)
        if (seconden == doel) {
            basic.showIcon(IconNames.Happy)
            music.play(music.builtInPlayableMelody(Melodies.Entertainer), music.PlaybackMode.UntilDone)
        }
    }
    basic.pause(1000)
})
```

Geluid hoor je op een micro:bit V2 (met luidsprekertje). 🔊

## Opnieuw beginnen

Sleep ``||input:wanneer knop A wordt ingedrukt||`` in de werkruimte.

```blocks
let seconden = 0
let doel = 20
input.onButtonPressed(Button.A, function () {
})
basic.forever(function () {
    if (ml.isDetected(ml.event.Poetsen)) {
        seconden += 1
        led.plotBarGraph(seconden, doel)
        if (seconden == doel) {
            basic.showIcon(IconNames.Happy)
            music.play(music.builtInPlayableMelody(Melodies.Entertainer), music.PlaybackMode.UntilDone)
        }
    }
    basic.pause(1000)
})
```

## Teller op 0

Sleep ``||variables:stel seconden in op 0||`` in het knop-A-blok.

```blocks
let seconden = 0
let doel = 20
input.onButtonPressed(Button.A, function () {
    seconden = 0
})
basic.forever(function () {
    if (ml.isDetected(ml.event.Poetsen)) {
        seconden += 1
        led.plotBarGraph(seconden, doel)
        if (seconden == doel) {
            basic.showIcon(IconNames.Happy)
            music.play(music.builtInPlayableMelody(Melodies.Entertainer), music.PlaybackMode.UntilDone)
        }
    }
    basic.pause(1000)
})
```

**Waarom?** Morgen poets je weer. Met knop A begin je opnieuw bij **0**.

## Probeer het

Kies bij **ML event** de actie **poetsen** en wacht 20 seconden. Komt het feest?

Klik op knop **A** om opnieuw te beginnen.

## Echt 2 minuten

Verander de **20** in ``||variables:stel doel in op||`` in **120**.

```blocks
let seconden = 0
let doel = 120
input.onButtonPressed(Button.A, function () {
    seconden = 0
})
basic.forever(function () {
    if (ml.isDetected(ml.event.Poetsen)) {
        seconden += 1
        led.plotBarGraph(seconden, doel)
        if (seconden == doel) {
            basic.showIcon(IconNames.Happy)
            music.play(music.builtInPlayableMelody(Melodies.Entertainer), music.PlaybackMode.UntilDone)
        }
    }
    basic.pause(1000)
})
```

**Wat doet dit?** 2 minuten is **120 seconden**. Het staafje heeft 25 lampjes, dus er gaat ongeveer elke **5 seconden** een lampje aan.

## 💡 Klaar om te poetsen @showdialog

Straks zet je code **en** model samen op de micro:bit. Het model werkt dan op de micro:bit zelf, zonder computer. Zelfs in de badkamer!

Houd de micro:bit altijd in het **dichte zakje**. Water en elektronica gaan niet samen. 💧

**Nodig:** De USB-kabel, de batterijhouder en je tandenborstel met zakje.

## Downloaden

Haal de micro:bit even uit het zakje. Klik in CreateAI op ``|Downloaden|`` en volg de stappen op het scherm.

Sluit de micro:bit aan met de USB-kabel als CreateAI daarom vraagt. Kies je micro:bit in het venstertje en klik op **Verbinden** (Connect).

## Poetsen!

Haal de USB-kabel eruit, stop de **batterijhouder** erin en doe alles terug in het zakje. Druk op **A** en poets je tanden.

Groeit het staafje alleen als je poetst? Telt hij niet goed? Ga in CreateAI terug, neem meer voorbeelden op en train opnieuw. 🔁


## Klaar! @showdialog

Wauw! Je hebt een **slimme tandenborstel** gemaakt. Je micro:bit weet zelf of je poetst, en telt mee. Je tandarts wordt blij van jou! 😁

🔑 **Geheime code: POETSKANJER**. Typ hem op de lessenpagina bij deze les. Dan krijgt de les een vinkje en verdien je badges!

**Uitdagingen:**

1. Laat bij **niets** een slapend gezicht zien. Dan zie je meteen dat de teller stilstaat. Tip: gebruik ``||ml:op ML niets start||``.
2. Laat elke **30 seconden** een kort piepje horen. Dan weet je: tijd voor een ander stukje van je gebit. Tip: gebruik ``||math:rest van||``.
3. Lastig: train een derde actie, **te hard**: heel hard en snel schrobben. Laat dan een waarschuwing zien. Tandartsen zeggen namelijk: rustig en zacht poetsen is beter!

```package
machine-learning=github:microbit-foundation/pxt-microbit-ml#v1.0.16
```

```customts
namespace ml {
    export namespace event {
        //% fixedInstance block="poetsen"
        export const Poetsen = new MlEvent(2, "poetsen")
        //% fixedInstance block="niets"
        export const Niets = new MlEvent(3, "niets")
    }
    events = [event.Unknown, event.Poetsen, event.Niets]
    control.onEvent(MlRunnerIds.MlRunnerInference, 1, () => {
        if (!event.Unknown.onStartHandler) {
            maybeUpdateEventStats(event.Unknown)
        }
    })
    control.onEvent(MlRunnerIds.MlRunnerInference, 2, () => {
        if (!event.Poetsen.onStartHandler) {
            maybeUpdateEventStats(event.Poetsen)
        }
    })
    control.onEvent(MlRunnerIds.MlRunnerInference, 3, () => {
        if (!event.Niets.onStartHandler) {
            maybeUpdateEventStats(event.Niets)
        }
    })
}
```
