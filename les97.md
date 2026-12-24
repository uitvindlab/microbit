# Les 97: Fluisterketting

## Welkom! @showdialog

Ken je het **fluisterspel**? Je fluistert een woord in het oor van de volgende. Die fluistert het door, en zo verder. Komt het woord goed aan bij de laatste? 🤫

Dat doe je nu met micro:bits. Ze **fluisteren** via de radio: heel zacht, zodat alleen de **buren** het horen. Elke micro:bit geeft het bericht door aan de volgende. En hij telt mee: **hoeveel stappen** heeft het bericht al gemaakt?

Zo gaat het op het **internet** ook. Een bericht springt van kastje naar kastje, tot het er is.

**Wat heb je nodig?** Twee micro:bits om te oefenen. Een echte ketting maak je met **drie of meer**, met voor elk een **batterijpakje**. En ruimte: een lange gang, een paar kamers of het schoolplein.

![Vier kinderen staan op een rij, elk met een micro:bit. Het bericht TAART springt van de ene naar de volgende, en de teller gaat van 1 naar 2 naar 3](https://uitvindlab.nl/microbit/img/fluisterketting.png)

## 💡 Zo werkt het internet @showdialog

Stuur jij een berichtje naar oma, dan gaat het **niet** met één lange draad naar haar huis. Het springt van **doorgeefkastje** naar doorgeefkastje. Zo'n kastje heet een **router**. Er zit er ook een bij jou thuis, voor de wifi. 📶

Elke router kijkt: _waar moet dit heen?_ En hij geeft het door aan de volgende. Een bericht maakt vaak wel **tien** of **twintig** sprongen. Dat gaat in een fractie van een seconde.

Jouw micro:bits worden ook zulke doorgevers. Elke sprong heet een **hop**.

## 💡 Fluisteren @showdialog

Normaal **roept** de micro:bit. Dan hoort iedereen in het huis hem. Maar in een fluisterketting mag alleen je **buurman** je horen.

De radio heeft een **uitzendkracht**: van **0** (zacht fluisteren) tot **7** (keihard roepen). Wij kiezen **0**. Ken je dat nog van les 64?

**Wat:** Je kiest een radiogroep en zet de radio op fluisteren.

## Kies een radiogroep

Klik op ``||radio:Radio||`` en sleep ``||radio:Radio instellen groep 1||`` in ``||basic:bij opstarten||``. Typ **22**.

```blocks
radio.setGroup(22)
```

**In de klas?** Spreek af dat elk groepje een **eigen** getal kiest, bijvoorbeeld 22, 32, 42. Anders lopen jullie kettingen door elkaar.

## Zacht zenden

Klik bij ``||radio:Radio||`` op **...meer**. Sleep ``||radio:radio stel uitzendkracht in||`` onder het radioblok. Typ **0**.

```blocks
radio.setGroup(22)
radio.setTransmitPower(0)
```

## Al gehad?

Maak een variabele **gehad**. Sleep ``||variables:stel gehad in op 0||`` onder de radioblokken. Sleep ``||logic:onwaar||`` op de **0**.

```blocks
radio.setGroup(22)
radio.setTransmitPower(0)
let gehad = false
```

**Waarom?** **gehad** is een vlaggetje. Het gaat op **waar** zodra deze micro:bit het bericht heeft gehad. Waarom dat zo belangrijk is, zie je straks.

## 🧩 Nu: Het bericht starten @showdialog

**Wat:** Druk je op **A**, dan start jouw micro:bit de ketting. Hij fluistert het woord **TAART** met het getal **1**.

**Waarom de 1?** Het getal telt de sprongen. Wie het bericht van de starter krijgt, ziet een **1**: het heeft **één** sprong gemaakt.

## Knop A

Sleep ``||input:wanneer knop A wordt ingedrukt||`` naar het werkveld. Sleep ``||variables:stel gehad in op 0||`` erin, met ``||logic:waar||`` erop.

```blocks
radio.setGroup(22)
radio.setTransmitPower(0)
let gehad = false
input.onButtonPressed(Button.A, function () {
    gehad = true
})
```

**Waarom waar?** De starter heeft het bericht natuurlijk al. Hij hoeft het niet nog een keer te krijgen.

## Een ruitje

Sleep ``||basic:toon pictogram||`` eronder. Kies het **ruitje**.

```blocks
radio.setGroup(22)
radio.setTransmitPower(0)
let gehad = false
input.onButtonPressed(Button.A, function () {
    gehad = true
    basic.showIcon(IconNames.Diamond)
})
```

## Fluister TAART

Sleep ``||radio:Radio verzend waarde||`` eronder. Typ in het eerste vakje **TAART**. Typ bij het getal **1**.

```blocks
radio.setGroup(22)
radio.setTransmitPower(0)
let gehad = false
input.onButtonPressed(Button.A, function () {
    gehad = true
    basic.showIcon(IconNames.Diamond)
    radio.sendValue("TAART", 1)
})
```

## 💡 Een pakketje met een kaartje @showdialog

Het blok ``||radio:Radio verzend waarde||`` stuurt **twee** dingen tegelijk. Denk aan een pakketje met een kaartje erop:

- Het **woord** is de inhoud: **TAART**. Die blijft de hele ketting hetzelfde.
- Het **getal** staat op het kaartje: hoeveel sprongen het al maakte. Elke doorgever schrijft er **1 bij**.

Echte internetberichten hebben ook zo'n kaartje, met het **adres** en een **teller**. Zo'n berichtje heet een **pakketje**. 📦

**Let op:** het woord mag hoogstens **8 letters** zijn. Anders valt de rest eraf.

**Wat:** Nu maak je de doorgever. Hij luistert, laat het bericht zien en fluistert het door, met 1 erbij.

## Luisteren

Sleep ``||radio:wanneer de radio ontvangt naam waarde||`` naar het werkveld.

```blocks
radio.setGroup(22)
radio.setTransmitPower(0)
let gehad = false
input.onButtonPressed(Button.A, function () {
    gehad = true
    basic.showIcon(IconNames.Diamond)
    radio.sendValue("TAART", 1)
})
radio.onReceivedValue(function (name, value) {
})
```

**Wat zit erin?** In **naam** zit het woord. In **waarde** zit het getal: hoeveel sprongen.

## Nog niet gehad?

Sleep ``||logic:als dan||`` in het radioblok. Klik op ``||logic:Logisch||`` en sleep ``||logic:niet||`` op **waar**. Sleep het rondje ``||variables:gehad||`` in ``||logic:niet||``.

```blocks
radio.setGroup(22)
radio.setTransmitPower(0)
let gehad = false
input.onButtonPressed(Button.A, function () {
    gehad = true
    basic.showIcon(IconNames.Diamond)
    radio.sendValue("TAART", 1)
})
radio.onReceivedValue(function (name, value) {
    if (!(gehad)) {
    }
})
```

**Wat staat er nu?** _Als ik het bericht nog **niet** gehad heb..._

## Nu wel gehad

Sleep ``||variables:stel gehad in op 0||`` in het **dan**-gat, met ``||logic:waar||`` erop.

```blocks
radio.setGroup(22)
radio.setTransmitPower(0)
let gehad = false
input.onButtonPressed(Button.A, function () {
    gehad = true
    basic.showIcon(IconNames.Diamond)
    radio.sendValue("TAART", 1)
})
radio.onReceivedValue(function (name, value) {
    if (!(gehad)) {
        gehad = true
    }
})
```

## Het woord

Sleep ``||basic:toon tekens||`` eronder. Sleep **naam** uit de bovenkant van het radioblok erop.

```blocks
radio.setGroup(22)
radio.setTransmitPower(0)
let gehad = false
input.onButtonPressed(Button.A, function () {
    gehad = true
    basic.showIcon(IconNames.Diamond)
    radio.sendValue("TAART", 1)
})
radio.onReceivedValue(function (name, value) {
    if (!(gehad)) {
        gehad = true
        basic.showString(name)
    }
})
```

## Hoeveel sprongen?

Sleep ``||basic:toon nummer||`` eronder. Sleep **waarde** uit de bovenkant van het radioblok erop.

```blocks
radio.setGroup(22)
radio.setTransmitPower(0)
let gehad = false
input.onButtonPressed(Button.A, function () {
    gehad = true
    basic.showIcon(IconNames.Diamond)
    radio.sendValue("TAART", 1)
})
radio.onReceivedValue(function (name, value) {
    if (!(gehad)) {
        gehad = true
        basic.showString(name)
        basic.showNumber(value)
    }
})
```

## Geef het door

Sleep ``||radio:Radio verzend waarde||`` eronder. Sleep **naam** op het woord **name**. Klik op ``||math:Rekenen||`` en sleep ``||math:0 + 0||`` op het getal. Sleep **waarde** in het eerste gat en typ **1** in het tweede.

```blocks
radio.setGroup(22)
radio.setTransmitPower(0)
let gehad = false
input.onButtonPressed(Button.A, function () {
    gehad = true
    basic.showIcon(IconNames.Diamond)
    radio.sendValue("TAART", 1)
})
radio.onReceivedValue(function (name, value) {
    if (!(gehad)) {
        gehad = true
        basic.showString(name)
        basic.showNumber(value)
        radio.sendValue(name, value + 1)
    }
})
```

**Wat doet dit?** Hetzelfde woord gaat verder, maar het getal wordt **1 hoger**. Kreeg jij een 2? Dan fluister jij een 3.

## Probeer het

Links zie je nu **twee** micro:bits. Klik bij de **bovenste** op **A**. Zie je het ruitje?

Kijk naar de **onderste**. Rolt **TAART** voorbij, en dan een **1**? Het bericht maakte één sprong. 🎉

![Twee micro:bits in de simulator](https://uitvindlab.nl/microbit/img/sim-twee-microbits.png)

## 💡 Waarom het vlaggetje gehad? @showdialog

De onderste fluistert **TAART 2** door. Maar wie hoort dat? Ook de **bovenste**, want die staat ernaast! 👂

Zonder het vlaggetje gaat het mis. De bovenste zou TAART 2 weer doorgeven, als 3. Dan geeft de onderste een 4 door, en de bovenste een 5... Het bericht blijft **eeuwig** heen en weer stuiteren!

Met het vlaggetje gebeurt dat niet. Heb je het al gehad? Dan doe je er niks mee. Netwerken doen precies hetzelfde. Ze onthouden welke berichten ze al hebben doorgegeven.

**Wat:** Met knop **B** zet je het vlaggetje weer uit. Dan is je micro:bit klaar voor een nieuwe ronde.

## Knop B

Sleep nog een ``||input:wanneer knop A wordt ingedrukt||`` naar het werkveld en kies **B**. Sleep ``||variables:stel gehad in op 0||`` erin, met ``||logic:onwaar||`` erop.

```blocks
radio.setGroup(22)
radio.setTransmitPower(0)
let gehad = false
input.onButtonPressed(Button.A, function () {
    gehad = true
    basic.showIcon(IconNames.Diamond)
    radio.sendValue("TAART", 1)
})
radio.onReceivedValue(function (name, value) {
    if (!(gehad)) {
        gehad = true
        basic.showString(name)
        basic.showNumber(value)
        radio.sendValue(name, value + 1)
    }
})
input.onButtonPressed(Button.B, function () {
    gehad = false
})
```

## Scherm leeg

Sleep ``||basic:Wis scherm||`` eronder.

```blocks
radio.setGroup(22)
radio.setTransmitPower(0)
let gehad = false
input.onButtonPressed(Button.A, function () {
    gehad = true
    basic.showIcon(IconNames.Diamond)
    radio.sendValue("TAART", 1)
})
radio.onReceivedValue(function (name, value) {
    if (!(gehad)) {
        gehad = true
        basic.showString(name)
        basic.showNumber(value)
        radio.sendValue(name, value + 1)
    }
})
input.onButtonPressed(Button.B, function () {
    gehad = false
    basic.clearScreen()
})
```

## 💡 Niet eindeloos doorgeven @showdialog

Stel dat er iets misgaat, en een bericht blijft maar rondgaan. Daarom heeft een echt internetpakketje een **grens**: na een bepaald aantal sprongen gooit de router het weg. Meestal is dat **64** sprongen.

Jouw ketting krijgt ook een grens: bij **9** sprongen stopt het. Een 9 laat hij nog zien, maar hij geeft hem niet meer door.

## Een grens

Sleep ``||logic:als dan||`` in het radioblok, onder ``||basic:toon nummer||``. Zet ``||radio:Radio verzend waarde||`` **in** het nieuwe **dan**-gat. Sleep ``||logic:0 < 0||`` op **waar**. Zet **waarde** links en typ **9** rechts.

```blocks
radio.setGroup(22)
radio.setTransmitPower(0)
let gehad = false
input.onButtonPressed(Button.A, function () {
    gehad = true
    basic.showIcon(IconNames.Diamond)
    radio.sendValue("TAART", 1)
})
radio.onReceivedValue(function (name, value) {
    if (!(gehad)) {
        gehad = true
        basic.showString(name)
        basic.showNumber(value)
        if (value < 9) {
            radio.sendValue(name, value + 1)
        }
    }
})
input.onButtonPressed(Button.B, function () {
    gehad = false
    basic.clearScreen()
})
```

**Wat staat er nu?** _Is het getal kleiner dan 9? Geef het dan door._

## 💡 Kwijtgeraakt? @showdialog

Een radiobericht kan **kwijtraken**. Er loopt iemand langs, er staat een muur tussen, of twee berichten botsen. Dan breekt je ketting! 😟

Een slimme oplossing: fluister alles **twee keer**, met een kleine pauze ertussen. Raakt de eerste kwijt, dan komt de tweede misschien wel aan.

En komen ze **allebei** aan? Geen probleem. Door het vlaggetje **gehad** doet je buurman niks met de tweede.

**Wat:** Je laat zowel de starter als de doorgever alles twee keer versturen.

## Twee keer doorgeven

Sleep ``||basic:pauzeer (ms)||`` onder het radioblok in het **dan**-gat van de grens. Typ **200**. Klik met de **rechtermuisknop** op ``||radio:Radio verzend waarde||`` en kies **Dupliceren**. Zet de kopie onder de pauze.

```blocks
radio.setGroup(22)
radio.setTransmitPower(0)
let gehad = false
input.onButtonPressed(Button.A, function () {
    gehad = true
    basic.showIcon(IconNames.Diamond)
    radio.sendValue("TAART", 1)
})
radio.onReceivedValue(function (name, value) {
    if (!(gehad)) {
        gehad = true
        basic.showString(name)
        basic.showNumber(value)
        if (value < 9) {
            radio.sendValue(name, value + 1)
            basic.pause(200)
            radio.sendValue(name, value + 1)
        }
    }
})
input.onButtonPressed(Button.B, function () {
    gehad = false
    basic.clearScreen()
})
```

## Twee keer starten

Doe hetzelfde bij knop **A**: een ``||basic:pauzeer (ms)||`` van **200**, en dan nog een keer ``||radio:Radio verzend waarde||`` met **TAART** en **1**.

```blocks
radio.setGroup(22)
radio.setTransmitPower(0)
let gehad = false
input.onButtonPressed(Button.A, function () {
    gehad = true
    basic.showIcon(IconNames.Diamond)
    radio.sendValue("TAART", 1)
    basic.pause(200)
    radio.sendValue("TAART", 1)
})
radio.onReceivedValue(function (name, value) {
    if (!(gehad)) {
        gehad = true
        basic.showString(name)
        basic.showNumber(value)
        if (value < 9) {
            radio.sendValue(name, value + 1)
            basic.pause(200)
            radio.sendValue(name, value + 1)
        }
    }
})
input.onButtonPressed(Button.B, function () {
    gehad = false
    basic.clearScreen()
})
```

## Probeer het

Klik bij **allebei** op **B**. Klik dan bij de **bovenste** op **A**. Krijgt de onderste weer **TAART** en een **1**? Rolt het woord maar **één keer** voorbij, ook al kwam het twee keer?

Klik nog eens bij allebei op B. Start nu de **onderste** met A. Werkt het ook andersom?

## 🧩 Nu: Een echte ketting @showdialog

**Wat:** Je zet het programma op alle micro:bits. Eerst meet je hoe ver een fluistering komt. Daarna maak je een ketting.

**Nodig:** Twee of meer micro:bits met een batterijpakje, en voor elke micro:bit iemand die hem vasthoudt.

## Op je echte micro:bits

Sluit de micro:bits één voor één aan met de **USB-kabel** en klik op ``|Downloaden|``. Ze krijgen allemaal **hetzelfde** programma. Sluit daarna bij elke micro:bit een **batterijpakje** aan.

![De paarse knop Downloaden linksonder](https://uitvindlab.nl/microbit/img/downloaden.png)

## Hoe ver komt een fluistering?

Neem twee micro:bits. Druk bij allebei op **B**. Blijf staan met de ene en druk op **A**. Krijgt de andere TAART?

Doe een grote stap achteruit. Druk weer bij allebei op **B**, en dan op **A**. Doe dat steeds opnieuw, tot er **niks** meer aankomt. Hoeveel stappen was dat? Schrijf het op. 📏

**Komt hij heel ver?** Dat kan: zelfs een fluistering gaat soms door een hele kamer. Probeer dan een gang, de tuin, of zet een **deur** of muur tussen de micro:bits.

## De ketting

Ga op een rij staan. Tussen elke twee kinderen zit **net zo veel ruimte** als jullie net gemeten hebben. Iedereen drukt op **B**.

De eerste in de rij drukt op **A**. Kijk wat er gebeurt. Elke micro:bit laat het woord en een getal zien. Wat ziet de **laatste**? 🔗

## 💡 Wat zie je? @showdialog

Bij een goede ketting zie je een **ruitje** bij de starter, en dan **1, 2, 3, ...**: bij elke buurman een sprong verder.

- **Zie je verderop ook een 1?** Dan hoorde die micro:bit de starter **zelf**, rechtstreeks. Hij kreeg het bericht dus langs een **kortere weg**. Het internet kiest ook graag de kortste weg.
- **Stopt de ketting?** Dan raakte het bericht kwijt, of staat iemand te ver weg. Ga iets dichterbij staan en probeer het opnieuw.
- **Wil je een bocht?** Een ketting kan ook om een hoek gaan, of door de deur naar een andere kamer. Daar komt een fluistering niet rechtstreeks, maar via een doorgever wel!

## Klaar! @showdialog

Knap gedaan! Jouw micro:bits vormen een echt **netwerk** dat berichten doorgeeft. Je weet nu wat een **hop** is, waarom een pakketje een **teller** heeft, en waarom een netwerk onthoudt wat het al heeft gehad. 🌟

🔑 **Geheime code: DOORGEVER**. Typ hem op de lessenpagina bij deze les. Dan krijgt de les een vinkje en verdien je badges!

**Uitdagingen:**

1. Verander **TAART** in een ander woord van hoogstens 8 letters. Komt het goed aan?
2. Laat de **laatste** in de ketting een melodie spelen als hij het bericht krijgt. Tip: welk getal krijgt hij?
3. Lastig: laat elke micro:bit na **10 seconden** zelf zijn vlaggetje weer uitzetten. Dan hoeft niemand meer op B te drukken.
