# Les 58: Bewegingen herkennen

## Welkom! @showdialog

Je micro:bit gaat **leren** of je zwaait, klapt of stilstaat. Bij elke beweging laat hij een eigen plaatje zien. 🤖

Je schrijft daarvoor geen regels. Je laat de micro:bit **voorbeelden** zien, en hij leert het zelf. Dat heet **machine learning**.

Dat doe je op de website **CreateAI**. Daar bouw je ook de code. Deze les vertelt je stap voor stap wat je moet doen.

**Wat heb je nodig?** Een **micro:bit V2**, de USB-kabel, een **batterijhouder** met 2 batterijen en een computer met **Chrome** of **Edge**. Heeft je computer geen Bluetooth? Dan heb je ook een **tweede micro:bit V2** nodig.

## 💡 Wat is AI? @showdialog

**AI** betekent: een computer die iets doet wat slim lijkt. Hij herkent een gezicht, een stem of een beweging.

Hoe heb jij geleerd wat een **hond** is? Niemand gaf je een lijst met regels. Je zag gewoon heel veel honden: grote, kleine, bruine, witte. 🐕

**Machine learning** werkt net zo. De computer krijgt heel veel **voorbeelden** en zoekt zelf wat ze gemeen hebben. Wat hij daarvan leert, heet een **model**.

## 💡 Hoe voelt de micro:bit beweging? @showdialog

In de micro:bit zit een **bewegingssensor**. Hij voelt hoe de micro:bit beweegt: naar links en rechts, naar voren en achteren, en omhoog en omlaag.

CreateAI tekent dat als **drie lijnen**. Zwaai je, dan gaan de lijnen golven. Sta je stil, dan zijn ze plat. Klap je, dan zie je een korte piek.

Elke beweging maakt zijn eigen **patroon** van lijnen. Het model leert die patronen herkennen.

**Wat:** Je opent CreateAI in een nieuw tabblad en verbindt je micro:bit.

**Waarom:** CreateAI moet je bewegingen kunnen zien om ervan te leren.

**Nodig:** Je micro:bit V2, de USB-kabel en de batterijhouder.

**Tip:** Laat dit tabblad open. Hier staan de stappen. CreateAI staat in het **Nederlands**. Staat het bij jou in het Engels? Dan staat de Engelse naam van elke knop er tussen haakjes bij.

## CreateAI openen

1. Open [createai.microbit.org](https://createai.microbit.org) in een **nieuw tabblad**.
2. Klik op **Nieuw project** (New project).
3. Typ als naam **Bewegingen** en klik op **Project aanmaken** (Create project).

## Verbinden

Klik op **Verbinden** (Connect) en volg de stappen. Je doet dit:
1. USB-kabel erin. Kies je micro:bit en klik op **Verbinden**.
2. Kabel eruit, **batterijhouder** erin.
3. Klik het **patroon** van je micro:bit na.
4. Kies je micro:bit en klik op **Koppelen** (Pair).

## Klaar met verbinden?

Beweeg je micro:bit. Zie je onderaan in CreateAI de **lijnen** bewegen? Dan is hij verbonden! 📈

Lukt het verbinden niet? Vraag een volwassene om te helpen.

## 🧩 Nu: Voorbeelden opnemen @showdialog

**Wat:** Je maakt drie **acties**: zwaaien, klappen en stilstaan. Van elke actie neem je voorbeelden op.

**Waarom:** Met die voorbeelden leert het model hoe elke beweging eruitziet.

**Tip:** Gebruik dezelfde namen als hier, met kleine letters. Straks heten je blokken in MakeCode ook zo.

## Actie 1: zwaaien

Klik in CreateAI in het vak bij **Actie** (Action). Typ: **zwaaien**

Klik op het pijltje naast het plaatje links en kies het **blije gezicht**. 😊

## Zwaaien opnemen

Houd de micro:bit in je hand. Klik op **Opnemen** (Record) en **zwaai** meteen, tot het opnemen stopt.

Elke opname duurt **1 seconde**. Doe het **8 keer**. Je kunt ook op **knop B** van de micro:bit drukken in plaats van op Opnemen.

## 💡 Wat zijn trainingsdata? @showdialog

Elke opname heet een **data sample**: een voorbeeld van 1 seconde. Alle voorbeelden samen heten de **trainingsdata**.

Het model leert **alleen** van jouw voorbeelden. Zwaai je altijd met je rechterhand? Dan leert het model dat zwaaien met rechts gaat.

Daarom: **veel** voorbeelden, en een beetje **verschillend**. Zwaai eens snel, eens langzaam, eens hoog, eens laag. Zo leert het model wat **alle** zwaaien gemeen hebben. 👋

**Wat:** Je maakt nu nog twee acties.

**Waarom:** Het model moet kunnen **kiezen**. Daarvoor heeft het minstens twee acties nodig.

## Actie 2: klappen

Klik op **Voeg actie toe** (Add action). Typ: **klappen**

Kies als plaatje de **muzieknoot**. Houd de micro:bit in één hand en klap in je handen. Neem **8 keer** klappen op. 👏

## Actie 3: stilstaan

Klik weer op **Voeg actie toe**. Typ: **stilstaan**

Kies als plaatje het **slapende gezicht**. Neem **8 keer** op terwijl je **niets** doet. Houd de micro:bit eens plat, eens rechtop, eens scheef, en leg hem ook eens op tafel.

**Waarom stilstaan?** Zonder deze actie denkt het model bij stilstaan ook dat je zwaait of klapt. Het **moet** iets kiezen!

## 🧩 Nu: Het model trainen @showdialog

**Wat:** CreateAI maakt van jouw voorbeelden een **model**. Daarna test je of het werkt.

**Waarom:** Nu wordt het echt slim: het model zoekt de patronen in jouw lijnen.

## Trainen

1. Klik op **Train model**.
2. Klik op **Start de training** (Start training).

Het trainen duurt maar een paar seconden. ⏳

## 💡 Waarom raadt hij soms fout? @showdialog

Het model **weet** het nooit zeker. Het **gokt**, net als jij als je een hond van heel ver ziet. Daarom zie je een **zekerheid**: hoe zeker het model is, van 0 tot 100 procent.

Onder elke balk zit een schuifje: het **herkenningspunt** (Recognition point). Komt de zekerheid daarboven? Dan kiest het model die actie.

Raadt hij vaak fout? Klik linksboven op **Bewerk data samples** (Edit data samples). Neem meer voorbeelden op, of maak ze meer verschillend. Train dan opnieuw. Echte AI-makers doen dit ook heel vaak! 🔁

## Testen

Zwaai, klap en sta stil. Kijk bij **Zekerheid** (Certainty): welke balk wordt vol?

Rechtsonder bij **Geschatte actie** (Estimated action) zie je wat het model denkt dat je doet.

## 🧩 Nu: Code bouwen in CreateAI @showdialog

**Wat:** Je maakt de code: bij elke beweging een eigen plaatje.

**Waarom:** Het model herkent de beweging. Jouw code bepaalt **wat** de micro:bit dan doet.

**Let op, deze les is anders!** Je bouwt de code **in CreateAI**, want daar staat je model. Hier lees je wat je moet doen. Klik op het **lampje** voor een plaatje van de code.

## Bewerken in MakeCode

Klik in CreateAI rechtsonder op **Bewerken in MakeCode** (Edit in MakeCode). Klik in het venstertje op **Afsluiten** (Close).

Je ziet nu MakeCode, net als hier. Met een nieuwe groep blokken: ``||ml:Machine Learning||``.

## Code van CreateAI

CreateAI heeft al code gemaakt! Voor elke actie een ``||ml:op ML start||``-blok met jouw plaatje erin. Kies in elk ``||basic:toon pictogram||`` het plaatje dat jij wilt.

```blocks
ml.onStart(ml.event.Zwaaien, function () {
    basic.showIcon(IconNames.Happy)
})
ml.onStart(ml.event.Klappen, function () {
    basic.showIcon(IconNames.EighthNote)
})
ml.onStart(ml.event.Stilstaan, function () {
    basic.showIcon(IconNames.Asleep)
})
```

**Wat doet dit blokje?** ``||ml:op ML zwaaien start||`` start zodra het model denkt: _nu zwaai je_. Net als ``||input:wanneer knop A wordt ingedrukt||``, maar dan voor een beweging.

## Probeer het

Onder de micro:bit op het scherm in CreateAI staat **ML event**. Kies daar om de beurt **zwaaien**, **klappen** en **stilstaan**.

Krijgt elke beweging zijn eigen plaatje? Zo doe je net alsof het model iets herkent.

## 💡 Wat is onbekend? @showdialog

In het lijstje bij **ML event** staat ook **unknown**. Dat is Engels voor **onbekend**.

Dat kiest het model als het **niet zeker genoeg** is. Geen enkele balk komt boven het herkenningspunt. Bijvoorbeeld als je iets heel anders doet, zoals springen.

Dan is het slim om het scherm **leeg** te maken. Zo zie je niet nog het oude plaatje.

**Wat:** Je maakt het scherm leeg bij onbekend.

## Nog een ML-blok

Klik in CreateAI op ``||ml:Machine Learning||``. Sleep ``||ml:op ML zwaaien start||`` in de werkruimte en kies **onbekend** in het lijstje.

```blocks
ml.onStart(ml.event.Zwaaien, function () {
    basic.showIcon(IconNames.Happy)
})
ml.onStart(ml.event.Klappen, function () {
    basic.showIcon(IconNames.EighthNote)
})
ml.onStart(ml.event.Stilstaan, function () {
    basic.showIcon(IconNames.Asleep)
})
ml.onStart(ml.event.Unknown, function () {
})
```

## Scherm leeg

Sleep ``||basic:Wis scherm||`` in ``||ml:op ML onbekend start||``. Je vindt het in ``||basic:Basis||`` onder **...meer**.

```blocks
ml.onStart(ml.event.Zwaaien, function () {
    basic.showIcon(IconNames.Happy)
})
ml.onStart(ml.event.Klappen, function () {
    basic.showIcon(IconNames.EighthNote)
})
ml.onStart(ml.event.Stilstaan, function () {
    basic.showIcon(IconNames.Asleep)
})
ml.onStart(ml.event.Unknown, function () {
    basic.clearScreen()
})
```

## 🧩 Nu: Hallo zeggen @showdialog

**Wat:** Zwaai je naar de micro:bit? Dan zegt hij _hallo_ terug.

**Waarom:** Met geluid voelt het alsof de micro:bit je echt ziet. 👋

## Hallo

Klik op ``||music:Muziek||`` en sleep ``||music:speel giechelen tot het klaar is||`` onder het blije gezicht. Kies **hallo** in plaats van giechelen.

```blocks
ml.onStart(ml.event.Zwaaien, function () {
    basic.showIcon(IconNames.Happy)
    music.play(music.builtinPlayableSoundEffect(soundExpression.hello), music.PlaybackMode.UntilDone)
})
ml.onStart(ml.event.Klappen, function () {
    basic.showIcon(IconNames.EighthNote)
})
ml.onStart(ml.event.Stilstaan, function () {
    basic.showIcon(IconNames.Asleep)
})
ml.onStart(ml.event.Unknown, function () {
    basic.clearScreen()
})
```

Geluid hoor je op een micro:bit V2 (met luidsprekertje). 🔊

## Probeer het

Kies bij **ML event** eerst **unknown** en dan **zwaaien**. Hoor je _hallo_?

## 💡 Het model op je micro:bit @showdialog

Straks zet je je code **en** je model samen op de micro:bit.

Het model werkt dan **op de micro:bit zelf**. Hij heeft geen computer en geen internet meer nodig. Vier keer per seconde kijkt hij naar zijn bewegingssensor en vraagt het model: _wat doet dit kind nu?_

Dat het model zo klein is dat het op een micro:bit past, is best knap. Veel AI werkt op grote computers ver weg. 🧠

**Nodig:** De USB-kabel. Je kunt de micro:bit gebruiken waarmee je hebt opgenomen.

## Downloaden

Klik in CreateAI op ``|Downloaden|`` en volg de stappen op het scherm.

Sluit de micro:bit aan met de USB-kabel als CreateAI daarom vraagt. Kies je micro:bit in het venstertje en klik op **Verbinden** (Connect).

## Test het echt

Haal de USB-kabel eruit en stop de **batterijhouder** erin. Zwaai, klap en sta stil.

Ziet je micro:bit wat je doet? Raadt hij vaak fout? Ga in CreateAI terug, neem meer voorbeelden op en train opnieuw. Klik daarna weer op ``|Downloaden|``. 🔁

## Klaar! @showdialog

Knap gedaan! Je hebt je eerste **AI** getraind. Je micro:bit herkent nu jouw bewegingen, helemaal zelf, zonder computer. 🌟

🔑 **Geheime code: LEERMACHINE**. Typ hem op de lessenpagina bij deze les. Dan krijgt de les een vinkje en verdien je badges!

**Uitdagingen:**

1. Laat een vriend of je ouder de micro:bit proberen. Herkent het model hun zwaai ook? Neem ook van hen voorbeelden op en train opnieuw.
2. Voeg in CreateAI een vierde actie toe, bijvoorbeeld **springen**. Train opnieuw en geef springen een eigen plaatje en geluid.
3. Lastig: gebruik ``||ml:zekerheid (%) ML zwaaien||`` met ``||led:plot staafdiagram||``. Zo zie je op het scherm hoe zeker het model is.

```package
machine-learning=github:microbit-foundation/pxt-microbit-ml#v1.0.16
```

```customts
namespace ml {
    export namespace event {
        //% fixedInstance block="zwaaien"
        export const Zwaaien = new MlEvent(2, "zwaaien")
        //% fixedInstance block="klappen"
        export const Klappen = new MlEvent(3, "klappen")
        //% fixedInstance block="stilstaan"
        export const Stilstaan = new MlEvent(4, "stilstaan")
    }
    events = [event.Unknown, event.Zwaaien, event.Klappen, event.Stilstaan]
    control.onEvent(MlRunnerIds.MlRunnerInference, 1, () => {
        if (!event.Unknown.onStartHandler) {
            maybeUpdateEventStats(event.Unknown)
        }
    })
    control.onEvent(MlRunnerIds.MlRunnerInference, 2, () => {
        if (!event.Zwaaien.onStartHandler) {
            maybeUpdateEventStats(event.Zwaaien)
        }
    })
    control.onEvent(MlRunnerIds.MlRunnerInference, 3, () => {
        if (!event.Klappen.onStartHandler) {
            maybeUpdateEventStats(event.Klappen)
        }
    })
    control.onEvent(MlRunnerIds.MlRunnerInference, 4, () => {
        if (!event.Stilstaan.onStartHandler) {
            maybeUpdateEventStats(event.Stilstaan)
        }
    })
}
```
