# Les 18: Reactie-duel

## Welkom! @showdialog

Wie is het **snelst**? Jullie spelen met z'n tweeën op **één** micro:bit. ⚡

Speler 1 zit **links** en drukt op knop **A**. Speler 2 zit **rechts** en drukt op knop **B**.

Schud de micro:bit: hij telt af, wacht even en laat dan een **doelwit** zien. Wie dan het eerst drukt, wint. Maar pas op: druk je **te vroeg**, dan verlies je!

**Wat heb je nodig?** Je micro:bit (handig: met **batterijpakje**) en een tegenstander.

## 💡 Waar of onwaar @showdialog

Een variabele is een **doosje met een naam erop**. Meestal zit er een getal in. Maar er kan ook **waar** of **onwaar** in zitten.

Dat is net een **lichtknopje**: aan of uit, ja of nee. Iets anders kan niet.

Jij maakt twee van die doosjes:

- **bezig**: is er nu een ronde bezig?
- **klaar**: staat het doelwit al op het scherm?

![Een doosje met het label diamanten en een getal erin](https://uitvindlab.nl/microbit/img/variabele.png)

**Wat:** Nu maak je de doosjes klaar en bezig, en zet je ze allebei op onwaar.

**Waarom:** Als de micro:bit aangaat, is er nog geen ronde en nog geen doelwit.

## Maak twee variabelen

Klik op ``||variables:Variabelen||`` en dan op **Maak een variabele...** Noem hem **klaar**. Doe het nog een keer en noem de tweede **bezig**.

```blocks
let klaar = false
let bezig = false
```

## Nog niet klaar

Sleep ``||variables:stel klaar in op 0||`` in ``||basic:bij opstarten||``. Sleep dan ``||logic:onwaar||`` uit ``||logic:Logisch||`` op de **0**.

```blocks
let klaar = false
let bezig = false
```

**Wat doet dit blokje?** Als de micro:bit aangaat, staat er nog geen doelwit. Dus klaar is **onwaar**.

## Nog geen ronde

Klik met de **rechtermuisknop** op ``||variables:stel klaar in op onwaar||`` en kies **Dupliceren**. Zet de kopie eronder en kies bij de naam **bezig**.

```blocks
let klaar = false
let bezig = false
```

**Wat doet dit blokje?** Bij het aanzetten is er ook nog geen ronde **bezig**.

## 🧩 Nu: schudden en aftellen @showdialog

**Wat:** Als je schudt, begint een ronde en telt de micro:bit af: 3, 2, 1.

**Waarom:** Zo weten allebei de spelers dat het eraan komt.

## Schudden om te beginnen

Klik op ``||input:Invoer||`` en sleep ``||input:bij schudden||`` naar het werkveld.

```blocks
let klaar = false
let bezig = false
input.onGesture(Gesture.Shake, function () {
})
```

## De ronde begint

Sleep ``||variables:stel bezig in op 0||`` in ``||input:bij schudden||``. Sleep ``||logic:waar||`` op de **0**.

```blocks
let klaar = false
let bezig = false
input.onGesture(Gesture.Shake, function () {
    bezig = true
})
```

**Wat doet dit blokje?** Schud je, dan begint er een ronde. Het doosje bezig zegt nu: **waar**.

## Nog geen doelwit

Sleep ``||variables:stel klaar in op 0||`` onder ``||variables:stel bezig in op waar||``. Sleep ``||logic:onwaar||`` op de **0**.

```blocks
let klaar = false
let bezig = false
input.onGesture(Gesture.Shake, function () {
    bezig = true
    klaar = false
})
```

**Wat doet dit blokje?** Na de vorige ronde stond klaar nog op **waar**. Zo begin je elke ronde weer netjes op **onwaar**.

## Aftellen

Sleep ``||basic:toon nummer||`` eronder en typ **3**.

```blocks
let klaar = false
let bezig = false
input.onGesture(Gesture.Shake, function () {
    bezig = true
    klaar = false
    basic.showNumber(3)
})
```

## Twee, één...

Sleep nog twee keer ``||basic:toon nummer||`` eronder. Typ **2** en **1**.

```blocks
let klaar = false
let bezig = false
input.onGesture(Gesture.Shake, function () {
    bezig = true
    klaar = false
    basic.showNumber(3)
    basic.showNumber(2)
    basic.showNumber(1)
})
```

**Wat doet dit blokje?** 3, 2, 1... Zo weten allebei de spelers dat het eraan komt. Vingers klaar!

## Scherm leeg

Sleep ``||basic:Wis scherm||`` onder de 1. Je vindt hem bij ``||basic:Basis||`` onder **meer**.

```blocks
let klaar = false
let bezig = false
input.onGesture(Gesture.Shake, function () {
    bezig = true
    klaar = false
    basic.showNumber(3)
    basic.showNumber(2)
    basic.showNumber(1)
    basic.clearScreen()
})
```

**Wat doet dit blokje?** Alle lampjes gaan uit. Nu is het spannend: wanneer komt het doelwit?

## 💡 Waarom wachten op goed geluk? @showdialog

Stel dat het doelwit **altijd** precies 2 seconden na de 1 komt. Dan kun je stiekem meetellen en op tijd drukken zonder te kijken. Dat is niet **eerlijk**: dan wint wie het best kan tellen, niet wie het snelst reageert.

Daarom wacht de micro:bit **elke keer anders**: soms 1 seconde, soms 4. Dat laat je hem kiezen met ``||math:kies willekeurig||``, net als bij de dobbelsteen. 🎲

Bij hardlopen doet de starter dat ook: niemand weet precies wanneer het startschot klinkt.

**Wat:** Nu laat je de micro:bit na het aftellen tussen 1 en 5 seconden wachten.

**Waarom:** Zo kan niemand stiekem meetellen, en is het spel eerlijk.

## Wachten

Sleep ``||basic:pauzeer (ms) 100||`` onder ``||basic:Wis scherm||``.

```blocks
let klaar = false
let bezig = false
input.onGesture(Gesture.Shake, function () {
    bezig = true
    klaar = false
    basic.showNumber(3)
    basic.showNumber(2)
    basic.showNumber(1)
    basic.clearScreen()
    basic.pause(100)
})
```

## Hoe lang? Niemand weet het!

Klik op ``||math:Rekenen||`` en sleep ``||math:kies willekeurig 0 tot 10||`` op de **100**. Typ **1000** en **5000**.

```blocks
let klaar = false
let bezig = false
input.onGesture(Gesture.Shake, function () {
    bezig = true
    klaar = false
    basic.showNumber(3)
    basic.showNumber(2)
    basic.showNumber(1)
    basic.clearScreen()
    basic.pause(randint(1000, 5000))
})
```

**Wat doet dit blokje?** 1000 milliseconden is **1 seconde**. Dus de micro:bit wacht ergens tussen **1 en 5 seconden**. Dat kiest hij zelf, elke ronde opnieuw.

## 🧩 Nu: het doelwit verschijnt @showdialog

**Wat:** Na het wachten zet de micro:bit klaar op waar en laat hij het doelwit zien.

**Waarom:** Vanaf dat moment mag je drukken.

## Nog steeds bezig?

Klik op ``||logic:Logisch||`` en sleep ``||logic:als dan||`` onder het pauzeer-blok.

```blocks
let klaar = false
let bezig = false
input.onGesture(Gesture.Shake, function () {
    bezig = true
    klaar = false
    basic.showNumber(3)
    basic.showNumber(2)
    basic.showNumber(1)
    basic.clearScreen()
    basic.pause(randint(1000, 5000))
    if (true) {
    }
})
```

## Bezig?

Sleep het ronde blokje ``||variables:bezig||`` op **waar** in het ``||logic:als||`` blok.

```blocks
let klaar = false
let bezig = false
input.onGesture(Gesture.Shake, function () {
    bezig = true
    klaar = false
    basic.showNumber(3)
    basic.showNumber(2)
    basic.showNumber(1)
    basic.clearScreen()
    basic.pause(randint(1000, 5000))
    if (bezig) {
    }
})
```

**Wat doet dit blokje?** Heeft iemand **te vroeg** gedrukt, dan is de ronde al voorbij. Dan hoeft het doelwit niet meer te komen.

## Nu ben je klaar!

Sleep ``||variables:stel klaar in op 0||`` in het ``||logic:als||`` blok. Sleep ``||logic:waar||`` op de **0**.

```blocks
let klaar = false
let bezig = false
input.onGesture(Gesture.Shake, function () {
    bezig = true
    klaar = false
    basic.showNumber(3)
    basic.showNumber(2)
    basic.showNumber(1)
    basic.clearScreen()
    basic.pause(randint(1000, 5000))
    if (bezig) {
        klaar = true
    }
})
```

**Wat doet dit blokje?** Vanaf nu mag je drukken. Wie nu drukt, is op tijd.

## Het doelwit

Sleep ``||basic:toon pictogram||`` onder ``||variables:stel klaar in op waar||``. Kies het **doelwit** (de rondjes). 🎯

```blocks
let klaar = false
let bezig = false
input.onGesture(Gesture.Shake, function () {
    bezig = true
    klaar = false
    basic.showNumber(3)
    basic.showNumber(2)
    basic.showNumber(1)
    basic.clearScreen()
    basic.pause(randint(1000, 5000))
    if (bezig) {
        klaar = true
        basic.showIcon(IconNames.Target)
    }
})
```

## Probeer het

Klik op de knop **SHAKE** op de micro:bit op het scherm. Zie je 3, 2, 1, dan niks, en dan het doelwit?

Schud een paar keer. Duurt het wachten elke keer anders lang?

![De SHAKE-knop op de micro:bit op het scherm](https://uitvindlab.nl/microbit/img/sim-schudden.png)

## Goed bezig! @showdialog

Je bent al een flink eind op weg! 💪

Even pauze nodig? Dat mag. MakeCode bewaart je werk. Wil je later verder? Open MakeCode en klik bij **Mijn projecten** op dit project. Dan ga je verder waar je was.

**Wat:** Nu maak je knop A, en telt een druk alleen mee tijdens een ronde.

**Waarom:** Per ronde mag maar één speler winnen.

## Speler A drukt

Sleep ``||input:wanneer knop A wordt ingedrukt||`` naar het werkveld.

```blocks
let klaar = false
let bezig = false
input.onGesture(Gesture.Shake, function () {
    bezig = true
    klaar = false
    basic.showNumber(3)
    basic.showNumber(2)
    basic.showNumber(1)
    basic.clearScreen()
    basic.pause(randint(1000, 5000))
    if (bezig) {
        klaar = true
        basic.showIcon(IconNames.Target)
    }
})
input.onButtonPressed(Button.A, function () {
})
```

## Telt deze druk mee?

Sleep ``||logic:als dan||`` in het blok van knop A.

```blocks
let klaar = false
let bezig = false
input.onGesture(Gesture.Shake, function () {
    bezig = true
    klaar = false
    basic.showNumber(3)
    basic.showNumber(2)
    basic.showNumber(1)
    basic.clearScreen()
    basic.pause(randint(1000, 5000))
    if (bezig) {
        klaar = true
        basic.showIcon(IconNames.Target)
    }
})
input.onButtonPressed(Button.A, function () {
    if (true) {
    }
})
```

## Alleen tijdens een ronde

Sleep ``||variables:bezig||`` op **waar** in het nieuwe ``||logic:als||`` blok.

```blocks
let klaar = false
let bezig = false
input.onGesture(Gesture.Shake, function () {
    bezig = true
    klaar = false
    basic.showNumber(3)
    basic.showNumber(2)
    basic.showNumber(1)
    basic.clearScreen()
    basic.pause(randint(1000, 5000))
    if (bezig) {
        klaar = true
        basic.showIcon(IconNames.Target)
    }
})
input.onButtonPressed(Button.A, function () {
    if (bezig) {
    }
})
```

**Wat doet dit blokje?** Drukken telt alleen als er een ronde **bezig** is. Daarbuiten gebeurt er niks.

## Eén druk per ronde

Sleep ``||variables:stel bezig in op 0||`` in het ``||logic:als bezig||`` blok. Sleep ``||logic:onwaar||`` op de **0**.

```blocks
let klaar = false
let bezig = false
input.onGesture(Gesture.Shake, function () {
    bezig = true
    klaar = false
    basic.showNumber(3)
    basic.showNumber(2)
    basic.showNumber(1)
    basic.clearScreen()
    basic.pause(randint(1000, 5000))
    if (bezig) {
        klaar = true
        basic.showIcon(IconNames.Target)
    }
})
input.onButtonPressed(Button.A, function () {
    if (bezig) {
        bezig = false
    }
})
```

**Wat doet dit blokje?** Wie het eerst drukt, maakt de ronde af. Daarna telt niemand meer mee, ook de winnaar niet als hij nog eens drukt.

## 🧩 Nu: winnen of te vroeg @showdialog

**Wat:** De micro:bit kijkt of het doelwit er al was, en wijst met een pijl de winnaar aan.

**Waarom:** Wie te vroeg drukt, verliest. Zo kun je niet valsspelen.

## Op tijd of te vroeg?

Sleep ``||logic:als dan anders||`` onder ``||variables:stel bezig in op onwaar||``.

```blocks
let klaar = false
let bezig = false
input.onGesture(Gesture.Shake, function () {
    bezig = true
    klaar = false
    basic.showNumber(3)
    basic.showNumber(2)
    basic.showNumber(1)
    basic.clearScreen()
    basic.pause(randint(1000, 5000))
    if (bezig) {
        klaar = true
        basic.showIcon(IconNames.Target)
    }
})
input.onButtonPressed(Button.A, function () {
    if (bezig) {
        bezig = false
        if (true) {
        } else {
        }
    }
})
```

**Wat doet dit blokje?** Net als "als het regent neem je een jas, anders niet". Hier: **als** het doelwit er al is, win je. **Anders** was je te vroeg.

## Klaar?

Sleep ``||variables:klaar||`` op **waar** in het ``||logic:als dan anders||`` blok.

```blocks
let klaar = false
let bezig = false
input.onGesture(Gesture.Shake, function () {
    bezig = true
    klaar = false
    basic.showNumber(3)
    basic.showNumber(2)
    basic.showNumber(1)
    basic.clearScreen()
    basic.pause(randint(1000, 5000))
    if (bezig) {
        klaar = true
        basic.showIcon(IconNames.Target)
    }
})
input.onButtonPressed(Button.A, function () {
    if (bezig) {
        bezig = false
        if (klaar) {
        } else {
        }
    }
})
```

## Speler A wint

Sleep ``||basic:toon pijl||`` bij **dan**. Kies **West**: dat is links, naar speler A. ⬅️

```blocks
let klaar = false
let bezig = false
input.onGesture(Gesture.Shake, function () {
    bezig = true
    klaar = false
    basic.showNumber(3)
    basic.showNumber(2)
    basic.showNumber(1)
    basic.clearScreen()
    basic.pause(randint(1000, 5000))
    if (bezig) {
        klaar = true
        basic.showIcon(IconNames.Target)
    }
})
input.onButtonPressed(Button.A, function () {
    if (bezig) {
        bezig = false
        if (klaar) {
            basic.showArrow(ArrowNames.West)
        } else {
        }
    }
})
```

## Te vroeg!

Sleep nog een ``||basic:toon pijl||`` bij **anders**. Kies **Oost**: dat is rechts, naar speler B. ➡️

```blocks
let klaar = false
let bezig = false
input.onGesture(Gesture.Shake, function () {
    bezig = true
    klaar = false
    basic.showNumber(3)
    basic.showNumber(2)
    basic.showNumber(1)
    basic.clearScreen()
    basic.pause(randint(1000, 5000))
    if (bezig) {
        klaar = true
        basic.showIcon(IconNames.Target)
    }
})
input.onButtonPressed(Button.A, function () {
    if (bezig) {
        bezig = false
        if (klaar) {
            basic.showArrow(ArrowNames.West)
        } else {
            basic.showArrow(ArrowNames.East)
        }
    }
})
```

**Wat doet dit blokje?** Druk je te vroeg, dan wijst de pijl naar de **ander**. Die wint dus!

## Probeer het

Klik op **SHAKE**. Wacht op het doelwit en klik dan op **A**. Wijst de pijl naar links?

Schud nog een keer en klik **meteen** op **A**, nog vóór het doelwit. Wijst de pijl nu naar rechts? Komt het doelwit daarna niet meer?

## 🧩 Nu: speler B en het duel @showdialog

**Wat:** Je maakt hetzelfde voor knop B, en speelt het duel op je echte micro:bit.

**Waarom:** Een duel heb je pas met twee spelers.

**Nodig:** Een tegenstander, en handig: het batterijpakje.

## Speler B

Klik met de **rechtermuisknop** op ``||input:wanneer knop A wordt ingedrukt||`` en kies **Dupliceren**. Klik in de kopie op de **A** en kies **B**.

```blocks
let klaar = false
let bezig = false
input.onGesture(Gesture.Shake, function () {
    bezig = true
    klaar = false
    basic.showNumber(3)
    basic.showNumber(2)
    basic.showNumber(1)
    basic.clearScreen()
    basic.pause(randint(1000, 5000))
    if (bezig) {
        klaar = true
        basic.showIcon(IconNames.Target)
    }
})
input.onButtonPressed(Button.A, function () {
    if (bezig) {
        bezig = false
        if (klaar) {
            basic.showArrow(ArrowNames.West)
        } else {
            basic.showArrow(ArrowNames.East)
        }
    }
})
input.onButtonPressed(Button.B, function () {
    if (bezig) {
        bezig = false
        if (klaar) {
            basic.showArrow(ArrowNames.West)
        } else {
            basic.showArrow(ArrowNames.East)
        }
    }
})
```

**Wat doet dit blokje?** De kopie doet precies hetzelfde. Alleen de pijlen kloppen nog niet voor speler B.

## Pijlen omdraaien

Kies in het blok van knop **B** bij **dan** de pijl **Oost** en bij **anders** de pijl **West**.

```blocks
let klaar = false
let bezig = false
input.onGesture(Gesture.Shake, function () {
    bezig = true
    klaar = false
    basic.showNumber(3)
    basic.showNumber(2)
    basic.showNumber(1)
    basic.clearScreen()
    basic.pause(randint(1000, 5000))
    if (bezig) {
        klaar = true
        basic.showIcon(IconNames.Target)
    }
})
input.onButtonPressed(Button.A, function () {
    if (bezig) {
        bezig = false
        if (klaar) {
            basic.showArrow(ArrowNames.West)
        } else {
            basic.showArrow(ArrowNames.East)
        }
    }
})
input.onButtonPressed(Button.B, function () {
    if (bezig) {
        bezig = false
        if (klaar) {
            basic.showArrow(ArrowNames.East)
        } else {
            basic.showArrow(ArrowNames.West)
        }
    }
})
```

**Wat doet dit blokje?** Speler B zit rechts. Wint B, dan wijst de pijl naar **rechts**. Is B te vroeg, dan wijst hij naar A, **links**.

## Probeer het

Schud en klik na het doelwit op **B**. Wijst de pijl naar rechts? Probeer ook **B te vroeg**.

Wie klikt er sneller met de muis: A of B? 🖱️

## Op je echte micro:bit

Sluit je micro:bit aan met de **USB-kabel** en klik op ``|Downloaden|``.

## Duel!

Leg de micro:bit op tafel, tussen jullie in. Speler 1 links bij **A**, speler 2 rechts bij **B**. Eén van jullie schudt hem even. Wie is de snelste? 🏆

**Tip:** druk snel en laat meteen weer los. De micro:bit telt een druk als je de knop **loslaat**.

## Klaar! @showdialog

Je hebt een eerlijk **reactiespel** gemaakt! Met willekeurig wachten kan niemand valsspelen. 🌟

🔑 **Geheime code: BLIKSEM**. Typ hem op de lessenpagina bij deze les. Dan krijgt de les een vinkje en verdien je badges!

**Uitdagingen:**

1. Laat de wachttijd nog spannender worden: verander **5000** in **8000**.
2. Speel een geluidje als iemand wint, met ``||music:speel melodie||``.
3. Houd de stand bij: maak de variabelen **puntenA** en **puntenB** en tel er 1 bij als iemand wint. Laat met knop **A+B** de stand zien.
