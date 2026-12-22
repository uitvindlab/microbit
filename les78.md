# Les 78: Stemkastje

## Welkom! @showdialog

Gaan we naar het **bos** of naar het **zwembad**? Wie mag kiezen? Laat iedereen **stemmen**! 🗳️

Je maakt een echt **stemkastje**. Elke stemmer drukt op zijn micro:bit op **A** (ja) of **B** (nee). Eén micro:bit is de **teller**. Hij telt de stemmen en laat zien wie er wint.

Het slimste: iedereen kan maar **één keer** stemmen. Valsspelen lukt niet!

**Wat heb je nodig?** **Twee of meer** micro:bits (hoe meer, hoe leuker), met voor elk een USB-kabel of batterijpakje. En mensen die willen stemmen!

## 💡 Eerlijk stemmen @showdialog

Bij een echte verkiezing mag iedereen **één stem** uitbrengen. Stel je voor dat iemand tien keer stemt. Dan wint altijd wat **hij** wil. Dat is niet eerlijk!

Ook is stemmen **geheim**. Niemand ziet wat jij kiest. Zo kun je stemmen wat je echt wilt, zonder dat iemand boos wordt.

Jouw stemkastje doet allebei: één stem per micro:bit, en het scherm verraadt niet of je **ja** of **nee** koos.

## 💡 Stemmen door de lucht @showdialog

De micro:bits praten met elkaar via de **radio**. Dat zijn onzichtbare golfjes door de lucht, net als bij een walkietalkie. 📻

Alle micro:bits moeten op **hetzelfde kanaal** staan. Dat heet de **groep**.

**Wat:** Je maakt de stemmer: knop A stuurt **ja**, knop B stuurt **nee**.

**Waarom:** Zo komt jouw stem bij de teller.

## De radiogroep

Klik op ``||radio:Radio||`` en sleep ``||radio:Radio instellen groep 1||`` in ``||basic:bij opstarten||``. Typ **7**.

```blocks
radio.setGroup(7)
```

**Tip:** Stemmen er in dezelfde kamer nog andere groepjes? Kies dan elk een **ander** getal.

## Knop A

Klik op ``||input:Invoer||`` en sleep ``||input:wanneer knop A wordt ingedrukt||`` naar het werkveld.

```blocks
radio.setGroup(7)
input.onButtonPressed(Button.A, function () {
})
```

## Stuur ja

Sleep uit ``||radio:Radio||`` het blok ``||radio:Radio verzend waarde = 0||`` in ``||input:wanneer knop A wordt ingedrukt||``. Typ in het eerste vakje **ja**.

```blocks
radio.setGroup(7)
input.onButtonPressed(Button.A, function () {
    radio.sendValue("ja", 0)
})
```

**Wat doet dit blokje?** Het stuurt **twee** dingen tegelijk: een woord (**ja**) en een getal. Welk getal? Dat zie je zo.

## 💡 Een nummer voor elke micro:bit @showdialog

Elke micro:bit heeft een **eigen serienummer**. Dat is een lang getal dat in de fabriek is ingebouwd. Geen twee micro:bits hebben hetzelfde nummer.

Het is net als jouw **vingerafdruk**: die heeft niemand anders. 👆

Stuurt de stemmer zijn serienummer mee, dan weet de teller **van wie** de stem komt. Zo kan hij zien of iemand al gestemd heeft.

## Het serienummer

Klik op **Geavanceerd** en dan op ``||control:Besturen||``. Sleep ``||control:apparaat serienummer||`` op de **0**. Staat hij er niet? Kijk dan onder **meer**.

```blocks
radio.setGroup(7)
input.onButtonPressed(Button.A, function () {
    radio.sendValue("ja", control.deviceSerialNumber())
})
```

## Een vinkje

Sleep ``||basic:toon pictogram||`` onder het radio-blok. Kies het **vinkje**.

```blocks
radio.setGroup(7)
input.onButtonPressed(Button.A, function () {
    radio.sendValue("ja", control.deviceSerialNumber())
    basic.showIcon(IconNames.Yes)
})
```

**Waarom een vinkje?** Zo weet je dat je stem **verstuurd** is. Maar niemand ziet of je ja of nee koos. Geheim!

## Knop B stuurt nee

Klik met de **rechtermuisknop** op ``||input:wanneer knop A wordt ingedrukt||`` en kies **Dupliceren**. Kies in de kopie **B** en typ **nee** in plaats van **ja**.

```blocks
radio.setGroup(7)
input.onButtonPressed(Button.A, function () {
    radio.sendValue("ja", control.deviceSerialNumber())
    basic.showIcon(IconNames.Yes)
})
input.onButtonPressed(Button.B, function () {
    radio.sendValue("nee", control.deviceSerialNumber())
    basic.showIcon(IconNames.Yes)
})
```

**Ook een vinkje bij nee?** Ja! Anders kan iedereen op je scherm zien wat je stemde.

## 🧩 Nu: Stemmen tellen @showdialog

**Wat:** Komt er een stem binnen, dan telt de micro:bit hem: ja of nee.

**Waarom:** Zonder tellen weet je niet wie er wint!

Je maakt **één** programma voor alle micro:bits. Elke micro:bit kan dus stemmer én teller zijn.

## Twee tellers

Klik op ``||variables:Variabelen||`` en maak twee variabelen: **jaStemmen** en **neeStemmen**.

```blocks
let neeStemmen = 0
let jaStemmen = 0
radio.setGroup(7)
input.onButtonPressed(Button.A, function () {
    radio.sendValue("ja", control.deviceSerialNumber())
    basic.showIcon(IconNames.Yes)
})
input.onButtonPressed(Button.B, function () {
    radio.sendValue("nee", control.deviceSerialNumber())
    basic.showIcon(IconNames.Yes)
})
```

## Een stem komt binnen

Sleep uit ``||radio:Radio||`` het blok ``||radio:wanneer de radio ontvangt naam waarde||`` naar het werkveld.

```blocks
let neeStemmen = 0
let jaStemmen = 0
radio.onReceivedValue(function (name, value) {
})
radio.setGroup(7)
input.onButtonPressed(Button.A, function () {
    radio.sendValue("ja", control.deviceSerialNumber())
    basic.showIcon(IconNames.Yes)
})
input.onButtonPressed(Button.B, function () {
    radio.sendValue("nee", control.deviceSerialNumber())
    basic.showIcon(IconNames.Yes)
})
```

**Wat doet dit blok?** In **naam** zit het woord (**ja** of **nee**). In **waarde** zit het serienummer van de stemmer.

## Ja of nee?

Klik op ``||logic:Logisch||`` en sleep ``||logic:als dan anders||`` in het radio-blok.

```blocks
let neeStemmen = 0
let jaStemmen = 0
radio.onReceivedValue(function (name, value) {
    if (true) {
    } else {
    }
})
radio.setGroup(7)
input.onButtonPressed(Button.A, function () {
    radio.sendValue("ja", control.deviceSerialNumber())
    basic.showIcon(IconNames.Yes)
})
input.onButtonPressed(Button.B, function () {
    radio.sendValue("nee", control.deviceSerialNumber())
    basic.showIcon(IconNames.Yes)
})
```

## Is het woord ja?

Sleep ``||logic:0 = 0||`` op het woord **waar**. Sleep **naam** uit het radio-blok op de **eerste 0**.

```blocks
let neeStemmen = 0
let jaStemmen = 0
radio.onReceivedValue(function (name, value) {
    if (name == "") {
    } else {
    }
})
radio.setGroup(7)
input.onButtonPressed(Button.A, function () {
    radio.sendValue("ja", control.deviceSerialNumber())
    basic.showIcon(IconNames.Yes)
})
input.onButtonPressed(Button.B, function () {
    radio.sendValue("nee", control.deviceSerialNumber())
    basic.showIcon(IconNames.Yes)
})
```

## Het woord ja

Klik op ``||text:Tekst||`` en sleep het lege tekstblok **" "** op de **tweede 0**. Typ erin: **ja**.

```blocks
let neeStemmen = 0
let jaStemmen = 0
radio.onReceivedValue(function (name, value) {
    if (name == "ja") {
    } else {
    }
})
radio.setGroup(7)
input.onButtonPressed(Button.A, function () {
    radio.sendValue("ja", control.deviceSerialNumber())
    basic.showIcon(IconNames.Yes)
})
input.onButtonPressed(Button.B, function () {
    radio.sendValue("nee", control.deviceSerialNumber())
    basic.showIcon(IconNames.Yes)
})
```

**Let op:** Typ het precies zoals bij knop A: **ja**, met kleine letters.

## Tel ja en nee

Sleep ``||variables:verander jaStemmen met 1||`` in het **dan**-gat. Sleep nog een ``||variables:verander||``-blok in het **anders**-gat en kies **neeStemmen**.

```blocks
let neeStemmen = 0
let jaStemmen = 0
radio.onReceivedValue(function (name, value) {
    if (name == "ja") {
        jaStemmen += 1
    } else {
        neeStemmen += 1
    }
})
radio.setGroup(7)
input.onButtonPressed(Button.A, function () {
    radio.sendValue("ja", control.deviceSerialNumber())
    basic.showIcon(IconNames.Yes)
})
input.onButtonPressed(Button.B, function () {
    radio.sendValue("nee", control.deviceSerialNumber())
    basic.showIcon(IconNames.Yes)
})
```

## 🧩 Nu: Wie is de teller? @showdialog

**Wat:** Raak je het **logo** aan (het goudkleurige plaatje bovenaan), dan wordt die micro:bit de **teller**. Op de teller laten **A** en **B** de stemmen zien, in plaats van te stemmen.

**Waarom:** De teller moet de uitslag laten zien. Hij stemt zelf niet mee, net als de voorzitter van een vergadering.

## Een variabele teller

Maak een variabele en noem hem **teller**.

```blocks
let teller = 0
let neeStemmen = 0
let jaStemmen = 0
radio.onReceivedValue(function (name, value) {
    if (name == "ja") {
        jaStemmen += 1
    } else {
        neeStemmen += 1
    }
})
radio.setGroup(7)
input.onButtonPressed(Button.A, function () {
    radio.sendValue("ja", control.deviceSerialNumber())
    basic.showIcon(IconNames.Yes)
})
input.onButtonPressed(Button.B, function () {
    radio.sendValue("nee", control.deviceSerialNumber())
    basic.showIcon(IconNames.Yes)
})
```

## Het logo

Klik op ``||input:Invoer||`` en sleep ``||input:bij logo ingedrukt||`` naar het werkveld.

```blocks
let teller = 0
let neeStemmen = 0
let jaStemmen = 0
radio.onReceivedValue(function (name, value) {
    if (name == "ja") {
        jaStemmen += 1
    } else {
        neeStemmen += 1
    }
})
input.onLogoEvent(TouchButtonEvent.Pressed, function () {
})
radio.setGroup(7)
input.onButtonPressed(Button.A, function () {
    radio.sendValue("ja", control.deviceSerialNumber())
    basic.showIcon(IconNames.Yes)
})
input.onButtonPressed(Button.B, function () {
    radio.sendValue("nee", control.deviceSerialNumber())
    basic.showIcon(IconNames.Yes)
})
```

## Ik ben de teller

Sleep ``||variables:stel teller in op 0||`` in ``||input:bij logo ingedrukt||``. Sleep uit ``||logic:Logisch||`` het blok ``||logic:waar||`` op de **0**.

```blocks
let teller = false
let neeStemmen = 0
let jaStemmen = 0
radio.onReceivedValue(function (name, value) {
    if (name == "ja") {
        jaStemmen += 1
    } else {
        neeStemmen += 1
    }
})
input.onLogoEvent(TouchButtonEvent.Pressed, function () {
    teller = true
})
radio.setGroup(7)
input.onButtonPressed(Button.A, function () {
    radio.sendValue("ja", control.deviceSerialNumber())
    basic.showIcon(IconNames.Yes)
})
input.onButtonPressed(Button.B, function () {
    radio.sendValue("nee", control.deviceSerialNumber())
    basic.showIcon(IconNames.Yes)
})
```

## Een T

Sleep ``||basic:toon tekens||`` onder ``||variables:stel teller in op waar||`` en typ **T**.

```blocks
let teller = false
let neeStemmen = 0
let jaStemmen = 0
radio.onReceivedValue(function (name, value) {
    if (name == "ja") {
        jaStemmen += 1
    } else {
        neeStemmen += 1
    }
})
input.onLogoEvent(TouchButtonEvent.Pressed, function () {
    teller = true
    basic.showString("T")
})
radio.setGroup(7)
input.onButtonPressed(Button.A, function () {
    radio.sendValue("ja", control.deviceSerialNumber())
    basic.showIcon(IconNames.Yes)
})
input.onButtonPressed(Button.B, function () {
    radio.sendValue("nee", control.deviceSerialNumber())
    basic.showIcon(IconNames.Yes)
})
```

**Waarom?** Zo zie je meteen welke micro:bit de teller is. **T** van teller!

## Teller of stemmer?

Sleep ``||logic:als dan anders||`` in ``||input:wanneer knop A wordt ingedrukt||``. Schuif de twee blokken die er al stonden in het **anders**-gat.

```blocks
let teller = false
let neeStemmen = 0
let jaStemmen = 0
radio.onReceivedValue(function (name, value) {
    if (name == "ja") {
        jaStemmen += 1
    } else {
        neeStemmen += 1
    }
})
input.onLogoEvent(TouchButtonEvent.Pressed, function () {
    teller = true
    basic.showString("T")
})
radio.setGroup(7)
input.onButtonPressed(Button.A, function () {
    if (true) {
    } else {
        radio.sendValue("ja", control.deviceSerialNumber())
        basic.showIcon(IconNames.Yes)
    }
})
input.onButtonPressed(Button.B, function () {
    radio.sendValue("nee", control.deviceSerialNumber())
    basic.showIcon(IconNames.Yes)
})
```

## Ben ik de teller?

Sleep ``||variables:teller||`` op het woord **waar**.

```blocks
let teller = false
let neeStemmen = 0
let jaStemmen = 0
radio.onReceivedValue(function (name, value) {
    if (name == "ja") {
        jaStemmen += 1
    } else {
        neeStemmen += 1
    }
})
input.onLogoEvent(TouchButtonEvent.Pressed, function () {
    teller = true
    basic.showString("T")
})
radio.setGroup(7)
input.onButtonPressed(Button.A, function () {
    if (teller) {
    } else {
        radio.sendValue("ja", control.deviceSerialNumber())
        basic.showIcon(IconNames.Yes)
    }
})
input.onButtonPressed(Button.B, function () {
    radio.sendValue("nee", control.deviceSerialNumber())
    basic.showIcon(IconNames.Yes)
})
```

## Laat de ja-stemmen zien

Sleep ``||basic:toon nummer||`` in het **dan**-gat. Sleep ``||variables:jaStemmen||`` op de **0**.

```blocks
let teller = false
let neeStemmen = 0
let jaStemmen = 0
radio.onReceivedValue(function (name, value) {
    if (name == "ja") {
        jaStemmen += 1
    } else {
        neeStemmen += 1
    }
})
input.onLogoEvent(TouchButtonEvent.Pressed, function () {
    teller = true
    basic.showString("T")
})
radio.setGroup(7)
input.onButtonPressed(Button.A, function () {
    if (teller) {
        basic.showNumber(jaStemmen)
    } else {
        radio.sendValue("ja", control.deviceSerialNumber())
        basic.showIcon(IconNames.Yes)
    }
})
input.onButtonPressed(Button.B, function () {
    radio.sendValue("nee", control.deviceSerialNumber())
    basic.showIcon(IconNames.Yes)
})
```

## Hetzelfde bij B

Doe bij knop **B** precies hetzelfde: een ``||logic:als dan anders||`` met **teller**, de twee blokken in **anders**, en ``||basic:toon nummer||`` met **neeStemmen** in **dan**.

```blocks
let teller = false
let neeStemmen = 0
let jaStemmen = 0
radio.onReceivedValue(function (name, value) {
    if (name == "ja") {
        jaStemmen += 1
    } else {
        neeStemmen += 1
    }
})
input.onLogoEvent(TouchButtonEvent.Pressed, function () {
    teller = true
    basic.showString("T")
})
radio.setGroup(7)
input.onButtonPressed(Button.A, function () {
    if (teller) {
        basic.showNumber(jaStemmen)
    } else {
        radio.sendValue("ja", control.deviceSerialNumber())
        basic.showIcon(IconNames.Yes)
    }
})
input.onButtonPressed(Button.B, function () {
    if (teller) {
        basic.showNumber(neeStemmen)
    } else {
        radio.sendValue("nee", control.deviceSerialNumber())
        basic.showIcon(IconNames.Yes)
    }
})
```

## Probeer het

Links zie je nu **twee** micro:bits. Raak bij de **bovenste** het **logo** aan: komt er een **T**? Druk bij de **onderste** op **A**: een vinkje.

Druk dan bij de bovenste (de teller) op **A**. Zie je **1**? Druk nu nog **drie keer** op A bij de onderste, en kijk weer bij de teller... 🤔

![Twee micro:bits in de simulator](https://uitvindlab.nl/microbit/img/sim-twee-microbits.png)

## 💡 Een lijst van wie al stemde @showdialog

Oei! De teller zegt **4**, maar er stemde maar **één** micro:bit. Zo kan iemand valsspelen.

Bij een echte verkiezing krijg je een **vinkje achter je naam** op een lijst. Kom je nog een keer, dan zegt de mevrouw: "Jij hebt al gestemd!"

Jouw teller krijgt ook zo'n **lijst**. Daarin schrijft hij het **serienummer** van elke stemmer. Staat een nummer er al in? Dan telt de stem **niet**.

**Wat:** Je maakt een lijst **gestemd** en controleert elke stem.

## Een lege lijst

Maak een variabele **gestemd** en sleep ``||variables:stel gestemd in op 0||`` in ``||basic:bij opstarten||``. Klik op **Geavanceerd** en dan op ``||arrays:Matrices||``. Sleep ``||arrays:lege lijst||`` op de **0**.

```blocks
let gestemd: number[] = []
let teller = false
let neeStemmen = 0
let jaStemmen = 0
radio.onReceivedValue(function (name, value) {
    if (name == "ja") {
        jaStemmen += 1
    } else {
        neeStemmen += 1
    }
})
input.onLogoEvent(TouchButtonEvent.Pressed, function () {
    teller = true
    basic.showString("T")
})
radio.setGroup(7)
gestemd = []
input.onButtonPressed(Button.A, function () {
    if (teller) {
        basic.showNumber(jaStemmen)
    } else {
        radio.sendValue("ja", control.deviceSerialNumber())
        basic.showIcon(IconNames.Yes)
    }
})
input.onButtonPressed(Button.B, function () {
    if (teller) {
        basic.showNumber(neeStemmen)
    } else {
        radio.sendValue("nee", control.deviceSerialNumber())
        basic.showIcon(IconNames.Yes)
    }
})
```

**Wat is een lijst?** Een variabele waar **veel** dingen in passen, op een rijtje. Net als een boodschappenlijstje.

## Een nieuwe stemmer?

Sleep een ``||logic:als dan||`` in het radio-blok, **boven** het blok dat er al staat. Schuif het ``||logic:als naam = ja||``-blok erin.

```blocks
let gestemd: number[] = []
let teller = false
let neeStemmen = 0
let jaStemmen = 0
radio.onReceivedValue(function (name, value) {
    if (true) {
        if (name == "ja") {
            jaStemmen += 1
        } else {
            neeStemmen += 1
        }
    }
})
input.onLogoEvent(TouchButtonEvent.Pressed, function () {
    teller = true
    basic.showString("T")
})
radio.setGroup(7)
gestemd = []
input.onButtonPressed(Button.A, function () {
    if (teller) {
        basic.showNumber(jaStemmen)
    } else {
        radio.sendValue("ja", control.deviceSerialNumber())
        basic.showIcon(IconNames.Yes)
    }
})
input.onButtonPressed(Button.B, function () {
    if (teller) {
        basic.showNumber(neeStemmen)
    } else {
        radio.sendValue("nee", control.deviceSerialNumber())
        basic.showIcon(IconNames.Yes)
    }
})
```

## Kleiner dan

Sleep ``||logic:0 < 0||`` op het woord **waar** van het nieuwe ``||logic:als||``-blok.

```blocks
let gestemd: number[] = []
let teller = false
let neeStemmen = 0
let jaStemmen = 0
radio.onReceivedValue(function (name, value) {
    if (0 < 0) {
        if (name == "ja") {
            jaStemmen += 1
        } else {
            neeStemmen += 1
        }
    }
})
input.onLogoEvent(TouchButtonEvent.Pressed, function () {
    teller = true
    basic.showString("T")
})
radio.setGroup(7)
gestemd = []
input.onButtonPressed(Button.A, function () {
    if (teller) {
        basic.showNumber(jaStemmen)
    } else {
        radio.sendValue("ja", control.deviceSerialNumber())
        basic.showIcon(IconNames.Yes)
    }
})
input.onButtonPressed(Button.B, function () {
    if (teller) {
        basic.showNumber(neeStemmen)
    } else {
        radio.sendValue("nee", control.deviceSerialNumber())
        basic.showIcon(IconNames.Yes)
    }
})
```

## Zoek in de lijst

Sleep uit ``||arrays:Matrices||`` het blok ``||arrays:zoek index van||`` op de **eerste 0**. Kies **gestemd**. Sleep **waarde** uit het radio-blok op het laatste vakje.

```blocks
let gestemd: number[] = []
let teller = false
let neeStemmen = 0
let jaStemmen = 0
radio.onReceivedValue(function (name, value) {
    if (gestemd.indexOf(value) < 0) {
        if (name == "ja") {
            jaStemmen += 1
        } else {
            neeStemmen += 1
        }
    }
})
input.onLogoEvent(TouchButtonEvent.Pressed, function () {
    teller = true
    basic.showString("T")
})
radio.setGroup(7)
gestemd = []
input.onButtonPressed(Button.A, function () {
    if (teller) {
        basic.showNumber(jaStemmen)
    } else {
        radio.sendValue("ja", control.deviceSerialNumber())
        basic.showIcon(IconNames.Yes)
    }
})
input.onButtonPressed(Button.B, function () {
    if (teller) {
        basic.showNumber(neeStemmen)
    } else {
        radio.sendValue("nee", control.deviceSerialNumber())
        basic.showIcon(IconNames.Yes)
    }
})
```

**Wat doet dit blokje?** Het zoekt het serienummer in de lijst. Staat het er **niet** in? Dan geeft het **-1**. En -1 is **kleiner dan 0**. Dus: _als dit nummer nog niet in de lijst staat..._

## Op de lijst zetten

Sleep uit ``||arrays:Matrices||`` het blok ``||arrays:voeg waarde toe aan einde||`` in het nieuwe ``||logic:als||``-blok, **boven** ``||logic:als naam = ja||``. Kies **gestemd** en sleep **waarde** op het vakje.

```blocks
let gestemd: number[] = []
let teller = false
let neeStemmen = 0
let jaStemmen = 0
radio.onReceivedValue(function (name, value) {
    if (gestemd.indexOf(value) < 0) {
        gestemd.push(value)
        if (name == "ja") {
            jaStemmen += 1
        } else {
            neeStemmen += 1
        }
    }
})
input.onLogoEvent(TouchButtonEvent.Pressed, function () {
    teller = true
    basic.showString("T")
})
radio.setGroup(7)
gestemd = []
input.onButtonPressed(Button.A, function () {
    if (teller) {
        basic.showNumber(jaStemmen)
    } else {
        radio.sendValue("ja", control.deviceSerialNumber())
        basic.showIcon(IconNames.Yes)
    }
})
input.onButtonPressed(Button.B, function () {
    if (teller) {
        basic.showNumber(neeStemmen)
    } else {
        radio.sendValue("nee", control.deviceSerialNumber())
        basic.showIcon(IconNames.Yes)
    }
})
```

**Wat staat er nu?** _Staat deze stemmer nog niet op de lijst? Zet hem erop, en tel zijn stem._ Staat hij er al wel op? Dan gebeurt er **niets**.

## Probeer het

Raak bij de bovenste micro:bit het **logo** aan. Druk bij de onderste **vier keer** op **A**. Druk dan bij de teller op **A**. Zie je nu **1**? 🎉

Druk bij de onderste op **B**. Telt die stem nog? Kijk bij de teller op **B**.

## 🧩 Nu: Wie wint? @showdialog

**Wat:** Druk je op de teller op **A+B**, dan zie je de winnaar: **JA**, **NEE** of **GELIJK**.

**Waarom:** Dan hoef je zelf niet te vergelijken.

## Knop A+B

Sleep ``||input:wanneer knop A wordt ingedrukt||`` naar het werkveld en kies **A+B**. Sleep er een ``||logic:als dan anders||`` in.

```blocks
let gestemd: number[] = []
let teller = false
let neeStemmen = 0
let jaStemmen = 0
radio.onReceivedValue(function (name, value) {
    if (gestemd.indexOf(value) < 0) {
        gestemd.push(value)
        if (name == "ja") {
            jaStemmen += 1
        } else {
            neeStemmen += 1
        }
    }
})
input.onLogoEvent(TouchButtonEvent.Pressed, function () {
    teller = true
    basic.showString("T")
})
input.onButtonPressed(Button.AB, function () {
    if (true) {
    } else {
    }
})
radio.setGroup(7)
gestemd = []
input.onButtonPressed(Button.A, function () {
    if (teller) {
        basic.showNumber(jaStemmen)
    } else {
        radio.sendValue("ja", control.deviceSerialNumber())
        basic.showIcon(IconNames.Yes)
    }
})
input.onButtonPressed(Button.B, function () {
    if (teller) {
        basic.showNumber(neeStemmen)
    } else {
        radio.sendValue("nee", control.deviceSerialNumber())
        basic.showIcon(IconNames.Yes)
    }
})
```

## Meer ja dan nee?

Sleep ``||logic:0 < 0||`` op **waar** en klik op het **<** om **>** te kiezen. Sleep ``||variables:jaStemmen||`` op de eerste 0 en ``||variables:neeStemmen||`` op de tweede.

```blocks
let gestemd: number[] = []
let teller = false
let neeStemmen = 0
let jaStemmen = 0
radio.onReceivedValue(function (name, value) {
    if (gestemd.indexOf(value) < 0) {
        gestemd.push(value)
        if (name == "ja") {
            jaStemmen += 1
        } else {
            neeStemmen += 1
        }
    }
})
input.onLogoEvent(TouchButtonEvent.Pressed, function () {
    teller = true
    basic.showString("T")
})
input.onButtonPressed(Button.AB, function () {
    if (jaStemmen > neeStemmen) {
    } else {
    }
})
radio.setGroup(7)
gestemd = []
input.onButtonPressed(Button.A, function () {
    if (teller) {
        basic.showNumber(jaStemmen)
    } else {
        radio.sendValue("ja", control.deviceSerialNumber())
        basic.showIcon(IconNames.Yes)
    }
})
input.onButtonPressed(Button.B, function () {
    if (teller) {
        basic.showNumber(neeStemmen)
    } else {
        radio.sendValue("nee", control.deviceSerialNumber())
        basic.showIcon(IconNames.Yes)
    }
})
```

## JA wint

Sleep ``||basic:toon tekens||`` in het **dan**-gat en typ **JA**.

```blocks
let gestemd: number[] = []
let teller = false
let neeStemmen = 0
let jaStemmen = 0
radio.onReceivedValue(function (name, value) {
    if (gestemd.indexOf(value) < 0) {
        gestemd.push(value)
        if (name == "ja") {
            jaStemmen += 1
        } else {
            neeStemmen += 1
        }
    }
})
input.onLogoEvent(TouchButtonEvent.Pressed, function () {
    teller = true
    basic.showString("T")
})
input.onButtonPressed(Button.AB, function () {
    if (jaStemmen > neeStemmen) {
        basic.showString("JA")
    } else {
    }
})
radio.setGroup(7)
gestemd = []
input.onButtonPressed(Button.A, function () {
    if (teller) {
        basic.showNumber(jaStemmen)
    } else {
        radio.sendValue("ja", control.deviceSerialNumber())
        basic.showIcon(IconNames.Yes)
    }
})
input.onButtonPressed(Button.B, function () {
    if (teller) {
        basic.showNumber(neeStemmen)
    } else {
        radio.sendValue("nee", control.deviceSerialNumber())
        basic.showIcon(IconNames.Yes)
    }
})
```

## Nog een keuze

Klik op het **plusje** onderaan het ``||logic:als||``-blok. Er komt een **anders als** bij.

```blocks
let gestemd: number[] = []
let teller = false
let neeStemmen = 0
let jaStemmen = 0
radio.onReceivedValue(function (name, value) {
    if (gestemd.indexOf(value) < 0) {
        gestemd.push(value)
        if (name == "ja") {
            jaStemmen += 1
        } else {
            neeStemmen += 1
        }
    }
})
input.onLogoEvent(TouchButtonEvent.Pressed, function () {
    teller = true
    basic.showString("T")
})
input.onButtonPressed(Button.AB, function () {
    if (jaStemmen > neeStemmen) {
        basic.showString("JA")
    } else if (false) {
    } else {
    }
})
radio.setGroup(7)
gestemd = []
input.onButtonPressed(Button.A, function () {
    if (teller) {
        basic.showNumber(jaStemmen)
    } else {
        radio.sendValue("ja", control.deviceSerialNumber())
        basic.showIcon(IconNames.Yes)
    }
})
input.onButtonPressed(Button.B, function () {
    if (teller) {
        basic.showNumber(neeStemmen)
    } else {
        radio.sendValue("nee", control.deviceSerialNumber())
        basic.showIcon(IconNames.Yes)
    }
})
```

## Meer nee dan ja?

Dupliceer ``||logic:jaStemmen > neeStemmen||`` en zet de kopie bij **anders als**. Wissel de twee om: **neeStemmen > jaStemmen**.

```blocks
let gestemd: number[] = []
let teller = false
let neeStemmen = 0
let jaStemmen = 0
radio.onReceivedValue(function (name, value) {
    if (gestemd.indexOf(value) < 0) {
        gestemd.push(value)
        if (name == "ja") {
            jaStemmen += 1
        } else {
            neeStemmen += 1
        }
    }
})
input.onLogoEvent(TouchButtonEvent.Pressed, function () {
    teller = true
    basic.showString("T")
})
input.onButtonPressed(Button.AB, function () {
    if (jaStemmen > neeStemmen) {
        basic.showString("JA")
    } else if (neeStemmen > jaStemmen) {
    } else {
    }
})
radio.setGroup(7)
gestemd = []
input.onButtonPressed(Button.A, function () {
    if (teller) {
        basic.showNumber(jaStemmen)
    } else {
        radio.sendValue("ja", control.deviceSerialNumber())
        basic.showIcon(IconNames.Yes)
    }
})
input.onButtonPressed(Button.B, function () {
    if (teller) {
        basic.showNumber(neeStemmen)
    } else {
        radio.sendValue("nee", control.deviceSerialNumber())
        basic.showIcon(IconNames.Yes)
    }
})
```

## NEE of GELIJK

Dupliceer ``||basic:toon tekens JA||`` twee keer. Zet er een bij **anders als** met **NEE**, en een bij **anders** met **GELIJK**.

```blocks
let gestemd: number[] = []
let teller = false
let neeStemmen = 0
let jaStemmen = 0
radio.onReceivedValue(function (name, value) {
    if (gestemd.indexOf(value) < 0) {
        gestemd.push(value)
        if (name == "ja") {
            jaStemmen += 1
        } else {
            neeStemmen += 1
        }
    }
})
input.onLogoEvent(TouchButtonEvent.Pressed, function () {
    teller = true
    basic.showString("T")
})
input.onButtonPressed(Button.AB, function () {
    if (jaStemmen > neeStemmen) {
        basic.showString("JA")
    } else if (neeStemmen > jaStemmen) {
        basic.showString("NEE")
    } else {
        basic.showString("GELIJK")
    }
})
radio.setGroup(7)
gestemd = []
input.onButtonPressed(Button.A, function () {
    if (teller) {
        basic.showNumber(jaStemmen)
    } else {
        radio.sendValue("ja", control.deviceSerialNumber())
        basic.showIcon(IconNames.Yes)
    }
})
input.onButtonPressed(Button.B, function () {
    if (teller) {
        basic.showNumber(neeStemmen)
    } else {
        radio.sendValue("nee", control.deviceSerialNumber())
        basic.showIcon(IconNames.Yes)
    }
})
```

**Waarom GELIJK bij anders?** Is ja niet meer, en nee ook niet meer? Dan zijn ze precies **even veel**.

## Probeer het

Raak bij de bovenste micro:bit het **logo** aan. Stem bij de onderste. Druk dan bij de teller op **A+B**. Klopt de winnaar? 🏆

## Op je echte micro:bits

Sluit elke micro:bit één voor één aan met de **USB-kabel** en klik op ``|Downloaden|``. Ze krijgen allemaal **hetzelfde** programma.

![De paarse knop Downloaden linksonder](https://uitvindlab.nl/microbit/img/downloaden.png)

## Kies de teller

Geef alle micro:bits stroom. Raak bij **één** micro:bit het **logo** aan. Zie je de **T**? Dat is de teller.

**Let op:** Het logo werkt op een micro:bit V2 (met het goudkleurige logo).

## Een echte stemming

Bedenk een vraag, bijvoorbeeld: _Zullen we vanavond pannenkoeken eten?_ Geef elke stemmer een micro:bit.

Iedereen stemt **A** (ja) of **B** (nee). Twijfel je of je stem is aangekomen? Druk gerust nog een keer: dubbel telt toch niet!

Druk op de teller op **A**, **B** en daarna **A+B**. Wie wint er? 🗳️

## Klaar! @showdialog

Hoera! Je hebt een **eerlijk stemkastje** gemaakt. Iedereen één stem, en niemand ziet wat je kiest. Zo werkt een echte verkiezing ook. 🌟

🔑 **Geheime code: STEMBUS**. Typ hem op de lessenpagina bij deze les. Dan krijgt de les een vinkje en verdien je badges!

**Uitdagingen:**

1. Laat de teller een **piepje** geven als er een nieuwe stem binnenkomt.
2. Laat de teller met ``||arrays:lengte van||`` zien hoeveel mensen er **in totaal** gestemd hebben.
3. Lastig: start een **nieuwe stemming** als je de teller **schudt**. Zet dan **jaStemmen** en **neeStemmen** op 0 en maak de lijst **gestemd** weer leeg.
