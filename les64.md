# Les 64: Besmettingsspel

## Welkom! @showdialog

Hoe gaat een verkoudheid van de ene persoon naar de andere? Dat ga je **naspelen** met een groep! 🤧

Iedereen krijgt een micro:bit. Eén ervan heeft in het geheim de **Kriebelhoest**: een verzonnen ziekte. Zijn micro:bit stuurt **hoestjes** via de radio. Sta je er dichtbij, dan kun je het ook krijgen. Na een tijdje zie je een verdrietig gezichtje.

**Wat heb je nodig?** Om te oefenen is één micro:bit genoeg: op het scherm komt vanzelf een tweede. Om echt te spelen heb je **4 of meer** micro:bits nodig, met elk een **batterijpakje**, en net zoveel spelers. Ze moeten **allemaal hetzelfde programma** en **dezelfde radiogroep** hebben.

## 💡 Wat is een simulatie? @showdialog

Een **simulatie** is iets **nadoen** om ervan te leren. Een piloot oefent eerst in een nep-vliegtuig. Dat is ook een simulatie. ✈️

Dokters en wetenschappers willen weten hoe een ziekte zich **verspreidt**. Ze kunnen niet zomaar mensen ziek maken! Daarom maken ze een simulatie op de computer.

Jullie doen dat met micro:bits. De Kriebelhoest bestaat niet en niemand wordt echt ziek. Maar je ontdekt wel hoe het werkt. En wat helpt om het te **stoppen**!

## 💡 Een radiogroep @showdialog

Micro:bits kunnen met elkaar praten via de **radio**: onzichtbare golven door de lucht, net als een walkietalkie. 📻

Alleen micro:bits in **dezelfde groep** horen elkaar. Een groep is een getal, zoals een geheim kanaal.

**Wat:** Je kiest de radiogroep en zet de radio **zachtjes**.

**Waarom:** Een hoestje moet alleen aankomen bij micro:bits die **dichtbij** zijn. Net als bij echt hoesten.

## Kies een radiogroep

Klik op ``||radio:Radio||`` en sleep ``||radio:Radio instellen groep 1||`` in ``||basic:bij opstarten||``. Typ **7**.

```blocks
radio.setGroup(7)
```

**Let op:** zet straks op **alle** micro:bits hetzelfde programma. Dan zitten ze allemaal in groep 7.

## 💡 Fluisteren of roepen @showdialog

Als je **roept**, hoort de hele straat je. Als je **fluistert**, hoort alleen iemand die vlak naast je staat je. 🤫

De radio van de micro:bit kan ook roepen of fluisteren. Dat heet de **uitzendkracht**: een getal van **0** (zacht fluisteren) tot **7** (keihard roepen).

Wij kiezen **1**: een zachte fluister. Dan komt een hoestje alleen aan bij micro:bits die **dichtbij** zijn.

## Zachtjes zenden

Klik op ``||radio:Radio||`` en dan op **...meer**. Sleep ``||radio:radio stel uitzendkracht in||`` onder de radiogroep. Typ **1**.

```blocks
radio.setGroup(7)
radio.setTransmitPower(1)
```

## 🧩 Nu: Ziek of gezond? @showdialog

**Wat:** Elke micro:bit onthoudt of hij ziek is: **waar** of **onwaar**. Met **A+B** maak je één micro:bit in het geheim ziek: **patiënt nul**.

**Waarom:** Bij elke ziekte is er een eerste zieke. Dat heet **patiënt nul**. Aan het eind mogen jullie raden wie het was!

## Maak een variabele

Klik op ``||variables:Variabelen||`` en dan op **Maak een variabele...** Noem hem **ziek**.

```blocks
let ziek = 0
radio.setGroup(7)
radio.setTransmitPower(1)
```

## Iedereen gezond

Sleep ``||variables:stel ziek in op 0||`` in ``||basic:bij opstarten||``. Sleep ``||logic:onwaar||`` uit ``||logic:Logisch||`` op de **0**.

```blocks
let ziek = false
radio.setGroup(7)
radio.setTransmitPower(1)
```

**Wat doet dit blokje?** Als de micro:bit aangaat, is hij **gezond**. Ziek = onwaar.

## Patiënt nul

Sleep ``||input:wanneer knop A wordt ingedrukt||`` naar het werkveld. Kies **A+B**.

```blocks
let ziek = false
radio.setGroup(7)
radio.setTransmitPower(1)
input.onButtonPressed(Button.AB, function () {
})
```

## In het geheim ziek

Klik met de **rechtermuisknop** op ``||variables:stel ziek in op onwaar||`` en kies **Dupliceren**. Sleep de kopie in het A+B-blok. Sleep ``||logic:waar||`` op **onwaar**.

```blocks
let ziek = false
radio.setGroup(7)
radio.setTransmitPower(1)
input.onButtonPressed(Button.AB, function () {
    ziek = true
})
```

**Waarom zie je niets?** Patiënt nul weet zelf ook nog niet dat hij ziek is. Het is een **geheim**! 🤫

## 🧩 Nu: Hoesten @showdialog

**Wat:** Een zieke micro:bit stuurt elke seconde het woord **hoest** de lucht in.

**Waarom:** Zo kan de ziekte naar andere micro:bits gaan, net als kleine druppeltjes bij echt hoesten.

## Ben ik ziek?

Klik op ``||logic:Logisch||`` en sleep ``||logic:als dan||`` in ``||basic:de hele tijd||``. Sleep ``||variables:ziek||`` op **waar**.

```blocks
let ziek = false
radio.setGroup(7)
radio.setTransmitPower(1)
input.onButtonPressed(Button.AB, function () {
    ziek = true
})
basic.forever(function () {
    if (ziek) {
    }
})
```

## Hoest!

Sleep ``||radio:Radio verzend zin||`` in het **als**-blok. Typ **hoest**.

```blocks
let ziek = false
radio.setGroup(7)
radio.setTransmitPower(1)
input.onButtonPressed(Button.AB, function () {
    ziek = true
})
basic.forever(function () {
    if (ziek) {
        radio.sendString("hoest")
    }
})
```

## Eén keer per seconde

Sleep ``||basic:pauzeer (ms)||`` **onder** het **als**-blok. Typ **1000**.

```blocks
let ziek = false
radio.setGroup(7)
radio.setTransmitPower(1)
input.onButtonPressed(Button.AB, function () {
    ziek = true
})
basic.forever(function () {
    if (ziek) {
        radio.sendString("hoest")
    }
    basic.pause(1000)
})
```

**Waarom?** Zonder pauze zou hij honderd keer per seconde hoesten. Dan is iedereen meteen ziek!

## 🧩 Nu: Hoe dichtbij is dichtbij? @showdialog

**Wat:** De andere micro:bit vangt het hoestje op en laat zien **hoe sterk** het binnenkomt.

**Waarom:** Hoe dichterbij, hoe sterker. Zo kies je straks vanaf welke afstand je ziek kunt worden.

## Radio luistert

Sleep ``||radio:wanneer de radio ontvangt ontvangenTekenreeks||`` uit ``||radio:Radio||`` naar het werkveld.

```blocks
let ziek = false
radio.setGroup(7)
radio.setTransmitPower(1)
input.onButtonPressed(Button.AB, function () {
    ziek = true
})
basic.forever(function () {
    if (ziek) {
        radio.sendString("hoest")
    }
    basic.pause(1000)
})
radio.onReceivedString(function (receivedString) {
})
```

## Test: laat het getal zien

Sleep ``||basic:toon nummer||`` in het radioblok.

```blocks
let ziek = false
radio.setGroup(7)
radio.setTransmitPower(1)
input.onButtonPressed(Button.AB, function () {
    ziek = true
})
basic.forever(function () {
    if (ziek) {
        radio.sendString("hoest")
    }
    basic.pause(1000)
})
radio.onReceivedString(function (receivedString) {
    basic.showNumber(0)
})
```

## Signaalsterkte

Klik op ``||radio:Radio||`` en sleep ``||radio:pakket ontvangen signaalsterkte||`` op de **0**.

```blocks
let ziek = false
radio.setGroup(7)
radio.setTransmitPower(1)
input.onButtonPressed(Button.AB, function () {
    ziek = true
})
basic.forever(function () {
    if (ziek) {
        radio.sendString("hoest")
    }
    basic.pause(1000)
})
radio.onReceivedString(function (receivedString) {
    basic.showNumber(radio.receivedPacket(RadioPacketProperty.SignalStrength))
})
```

**Wat doet dit blokje?** Het geeft aan hoe **sterk** het hoestje binnenkwam: een getal van ongeveer **-100** (ver weg, zwak) tot **-40** (vlakbij, sterk).

## Probeer het

Klik op **A+B** van de **eerste** micro:bit. Die is nu patiënt nul. Laat de **tweede** micro:bit nu steeds **-75** zien?

Klik op de **golfjes** rechtsboven op de **eerste** micro:bit. Meer naar **rechts** = sterker, alsof hij dichterbij staat. Verandert het getal? 📶

![Twee micro:bits op het scherm die met de radio praten](https://uitvindlab.nl/microbit/img/sim-twee-microbits.png)

## Meten met twee echte micro:bits

Zet het programma op **twee** micro:bits: klik op ``|Downloaden|`` en doe het één voor één. Sluit bij allebei een **batterijpakje** aan.

Druk op de ene op **A+B**. Die hoest nu. Leg hem op tafel.

![De paarse knop Downloaden linksonder](https://uitvindlab.nl/microbit/img/downloaden.png)

## Meet: dichtbij en ver weg

Houd de andere micro:bit **naast** de hoestende. Welk getal zie je? Schrijf het op.

Loop nu **3 grote stappen** weg. Welk getal zie je nu? Schrijf het ook op. Komt er niets meer binnen? Dan ben je buiten bereik. 📏

## 💡 Een drempel kiezen @showdialog

Stel: naast elkaar gaf **-55**, en 3 stappen weg gaf **-85**. Kies een getal **ertussenin**, bijvoorbeeld **-70**.

Sterker dan -70? Dan sta je **dichtbij** en kun je ziek worden. Zwakker? Dan ben je veilig.

Let op: **-60** is sterker dan **-70**. Het getal ligt dichter bij nul. Dus je wilt weten: is het getal **groter dan** de drempel?

Jouw getallen zijn vast anders. Elk huis en elke kamer is anders. Daarom meet je eerst zelf!

**Wat:** Je vervangt het testblok door een keuze: dichtbij genoeg?

## Het testblok weg

Sleep ``||basic:toon nummer||`` (met alles erin) naar de **prullenbak**.

```blocks
let ziek = false
radio.setGroup(7)
radio.setTransmitPower(1)
input.onButtonPressed(Button.AB, function () {
    ziek = true
})
basic.forever(function () {
    if (ziek) {
        radio.sendString("hoest")
    }
    basic.pause(1000)
})
radio.onReceivedString(function (receivedString) {
})
```

## Een keuze

Sleep ``||logic:als dan||`` in het radioblok.

```blocks
let ziek = false
radio.setGroup(7)
radio.setTransmitPower(1)
input.onButtonPressed(Button.AB, function () {
    ziek = true
})
basic.forever(function () {
    if (ziek) {
        radio.sendString("hoest")
    }
    basic.pause(1000)
})
radio.onReceivedString(function (receivedString) {
    if (true) {
    }
})
```

## Twee dingen tegelijk

Sleep ``||logic:en||`` op het woord **waar**.

```blocks
let ziek = false
radio.setGroup(7)
radio.setTransmitPower(1)
input.onButtonPressed(Button.AB, function () {
    ziek = true
})
basic.forever(function () {
    if (ziek) {
        radio.sendString("hoest")
    }
    basic.pause(1000)
})
radio.onReceivedString(function (receivedString) {
    if (false && false) {
    }
})
```

**Wat doet dit blokje?** Je wordt alleen ziek als je **dichtbij** bent **en** als je **pech** hebt. Het tweede stukje maak je zo.

## Dichtbij?

Sleep ``||logic:0 < 0||`` in het **linker** gat. Klik op **<** en kies **>**.

```blocks
let ziek = false
radio.setGroup(7)
radio.setTransmitPower(1)
input.onButtonPressed(Button.AB, function () {
    ziek = true
})
basic.forever(function () {
    if (ziek) {
        radio.sendString("hoest")
    }
    basic.pause(1000)
})
radio.onReceivedString(function (receivedString) {
    if (0 > 0 && false) {
    }
})
```

## Sterk genoeg?

Sleep ``||radio:pakket ontvangen signaalsterkte||`` op de **eerste 0**. Typ op de **tweede 0** jouw drempel, bijvoorbeeld **-70**.

```blocks
let ziek = false
radio.setGroup(7)
radio.setTransmitPower(1)
input.onButtonPressed(Button.AB, function () {
    ziek = true
})
basic.forever(function () {
    if (ziek) {
        radio.sendString("hoest")
    }
    basic.pause(1000)
})
radio.onReceivedString(function (receivedString) {
    if (radio.receivedPacket(RadioPacketProperty.SignalStrength) > -70 && false) {
    }
})
```

## 💡 Kans @showdialog

Sta je naast iemand die hoest, dan word je niet **altijd** ziek. Soms wel, soms niet. Dat heet **kans**. 🎲

De micro:bit kiest bij elk hoestje een getal van **1** tot **10**. Is het **3 of lager**? Pech: je wordt ziek. Dat is **3 kansen op 10**.

Sta je lang naast iemand die hoest? Dan hoor je veel hoestjes. Elke keer heb je weer kans. Dus: **hoe langer dichtbij, hoe groter de kans**.

**Wat:** Je maakt het tweede stukje: de pech-kans.

## Kleiner of gelijk

Sleep ``||logic:0 < 0||`` in het **rechter** gat. Klik op **<** en kies **≤**.

```blocks
let ziek = false
radio.setGroup(7)
radio.setTransmitPower(1)
input.onButtonPressed(Button.AB, function () {
    ziek = true
})
basic.forever(function () {
    if (ziek) {
        radio.sendString("hoest")
    }
    basic.pause(1000)
})
radio.onReceivedString(function (receivedString) {
    if (radio.receivedPacket(RadioPacketProperty.SignalStrength) > -70 && 0 <= 0) {
    }
})
```

## Dobbelsteen

Klik op ``||math:Rekenen||`` en sleep ``||math:kies willekeurig 0 tot 10||`` op de **eerste 0**. Typ **1** in plaats van 0.

```blocks
let ziek = false
radio.setGroup(7)
radio.setTransmitPower(1)
input.onButtonPressed(Button.AB, function () {
    ziek = true
})
basic.forever(function () {
    if (ziek) {
        radio.sendString("hoest")
    }
    basic.pause(1000)
})
radio.onReceivedString(function (receivedString) {
    if (radio.receivedPacket(RadioPacketProperty.SignalStrength) > -70 && randint(1, 10) <= 0) {
    }
})
```

## Drie op tien

Typ op de laatste **0** een **3**.

```blocks
let ziek = false
radio.setGroup(7)
radio.setTransmitPower(1)
input.onButtonPressed(Button.AB, function () {
    ziek = true
})
basic.forever(function () {
    if (ziek) {
        radio.sendString("hoest")
    }
    basic.pause(1000)
})
radio.onReceivedString(function (receivedString) {
    if (radio.receivedPacket(RadioPacketProperty.SignalStrength) > -70 && randint(1, 10) <= 3) {
    }
})
```

**Wat staat er nu?** _Als het hoestje sterk is **en** de dobbelsteen 3 of lager gooit..._ Dan ben je besmet.

## Besmet!

Klik met de **rechtermuisknop** op ``||variables:stel ziek in op waar||`` en kies **Dupliceren**. Sleep de kopie in het **als**-blok.

```blocks
let ziek = false
radio.setGroup(7)
radio.setTransmitPower(1)
input.onButtonPressed(Button.AB, function () {
    ziek = true
})
basic.forever(function () {
    if (ziek) {
        radio.sendString("hoest")
    }
    basic.pause(1000)
})
radio.onReceivedString(function (receivedString) {
    if (radio.receivedPacket(RadioPacketProperty.SignalStrength) > -70 && randint(1, 10) <= 3) {
        ziek = true
    }
})
```

**Wat gebeurt er nu?** Deze micro:bit is nu ook ziek. Dus gaat hij **zelf** ook hoesten! Zo verspreidt de ziekte zich.

## 💡 Je merkt het niet meteen @showdialog

Als je een verkoudheid oploopt, voel je dat niet meteen. Pas na een paar dagen ga je niezen en snotteren. 🤧

Maar in die tijd kun je anderen al **aansteken**, zonder dat je het weet! Dat maakt ziektes zo stiekem.

In ons spel duurt het **10 tot 20 seconden** voordat je het verdrietige gezichtje ziet. Maar je hoest al wel meteen.

**Wat:** Je laat de micro:bit eerst wachten, en dan pas het verdrietige gezichtje zien.

## Wachten

Sleep ``||basic:pauzeer (ms)||`` onder ``||variables:stel ziek in op waar||`` in het radioblok.

```blocks
let ziek = false
radio.setGroup(7)
radio.setTransmitPower(1)
input.onButtonPressed(Button.AB, function () {
    ziek = true
})
basic.forever(function () {
    if (ziek) {
        radio.sendString("hoest")
    }
    basic.pause(1000)
})
radio.onReceivedString(function (receivedString) {
    if (radio.receivedPacket(RadioPacketProperty.SignalStrength) > -70 && randint(1, 10) <= 3) {
        ziek = true
        basic.pause(100)
    }
})
```

## Hoe lang?

Sleep ``||math:kies willekeurig 0 tot 10||`` op de **100**. Typ **10000** en **20000**.

```blocks
let ziek = false
radio.setGroup(7)
radio.setTransmitPower(1)
input.onButtonPressed(Button.AB, function () {
    ziek = true
})
basic.forever(function () {
    if (ziek) {
        radio.sendString("hoest")
    }
    basic.pause(1000)
})
radio.onReceivedString(function (receivedString) {
    if (radio.receivedPacket(RadioPacketProperty.SignalStrength) > -70 && randint(1, 10) <= 3) {
        ziek = true
        basic.pause(randint(10000, 20000))
    }
})
```

**Wat doet dit blokje?** De micro:bit wacht ergens tussen de **10** en **20** seconden. Bij iedereen net iets anders, net als echt.

## Verdrietig

Sleep ``||basic:toon pictogram||`` onder de pauze. Kies het **verdrietige** gezichtje.

```blocks
let ziek = false
radio.setGroup(7)
radio.setTransmitPower(1)
input.onButtonPressed(Button.AB, function () {
    ziek = true
})
basic.forever(function () {
    if (ziek) {
        radio.sendString("hoest")
    }
    basic.pause(1000)
})
radio.onReceivedString(function (receivedString) {
    if (radio.receivedPacket(RadioPacketProperty.SignalStrength) > -70 && randint(1, 10) <= 3) {
        ziek = true
        basic.pause(randint(10000, 20000))
        basic.showIcon(IconNames.Sad)
    }
})
```

## Ook voor patiënt nul

Klik met de **rechtermuisknop** op de **pauze** met ``||math:kies willekeurig||`` en kies **Dupliceren**. Sleep de kopie in het A+B-blok. Doe hetzelfde met het **verdrietige** gezichtje.

```blocks
let ziek = false
radio.setGroup(7)
radio.setTransmitPower(1)
input.onButtonPressed(Button.AB, function () {
    ziek = true
    basic.pause(randint(10000, 20000))
    basic.showIcon(IconNames.Sad)
})
basic.forever(function () {
    if (ziek) {
        radio.sendString("hoest")
    }
    basic.pause(1000)
})
radio.onReceivedString(function (receivedString) {
    if (radio.receivedPacket(RadioPacketProperty.SignalStrength) > -70 && randint(1, 10) <= 3) {
        ziek = true
        basic.pause(randint(10000, 20000))
        basic.showIcon(IconNames.Sad)
    }
})
```

**Waarom?** Patiënt nul wordt ook na een tijdje verdrietig. Anders zou iedereen meteen zien wie het was!

## Probeer het

Klik op **A+B** van de **eerste** micro:bit. Klik daarna op de **golfjes** van de eerste micro:bit, helemaal **rechts**: heel dichtbij.

Wacht even. Wordt de **tweede** micro:bit na een tijdje verdrietig? Het kan wel **30 seconden** duren: het is kans! ⏳

## 🧩 Nu: Hoe gaat het met mij? @showdialog

**Wat:** Druk je op **A**, dan zie je hoe het met jou gaat: blij of verdrietig.

**Waarom:** Aan het eind van het spel drukt iedereen op A. Dan zie je wie **stiekem** al ziek was, maar het nog niet wist.

## Knop A

Sleep ``||input:wanneer knop A wordt ingedrukt||`` naar het werkveld.

```blocks
let ziek = false
radio.setGroup(7)
radio.setTransmitPower(1)
input.onButtonPressed(Button.AB, function () {
    ziek = true
    basic.pause(randint(10000, 20000))
    basic.showIcon(IconNames.Sad)
})
input.onButtonPressed(Button.A, function () {
})
basic.forever(function () {
    if (ziek) {
        radio.sendString("hoest")
    }
    basic.pause(1000)
})
radio.onReceivedString(function (receivedString) {
    if (radio.receivedPacket(RadioPacketProperty.SignalStrength) > -70 && randint(1, 10) <= 3) {
        ziek = true
        basic.pause(randint(10000, 20000))
        basic.showIcon(IconNames.Sad)
    }
})
```

## Ziek of niet?

Sleep ``||logic:als dan anders||`` in het knop-A-blok. Sleep ``||variables:ziek||`` op **waar**.

```blocks
let ziek = false
radio.setGroup(7)
radio.setTransmitPower(1)
input.onButtonPressed(Button.AB, function () {
    ziek = true
    basic.pause(randint(10000, 20000))
    basic.showIcon(IconNames.Sad)
})
input.onButtonPressed(Button.A, function () {
    if (ziek) {
    } else {
    }
})
basic.forever(function () {
    if (ziek) {
        radio.sendString("hoest")
    }
    basic.pause(1000)
})
radio.onReceivedString(function (receivedString) {
    if (radio.receivedPacket(RadioPacketProperty.SignalStrength) > -70 && randint(1, 10) <= 3) {
        ziek = true
        basic.pause(randint(10000, 20000))
        basic.showIcon(IconNames.Sad)
    }
})
```

## Verdrietig of blij

Sleep ``||basic:toon pictogram||`` in het **dan**-gat en kies **verdrietig**. Sleep er nog een in het **anders**-gat en kies **blij**.

```blocks
let ziek = false
radio.setGroup(7)
radio.setTransmitPower(1)
input.onButtonPressed(Button.AB, function () {
    ziek = true
    basic.pause(randint(10000, 20000))
    basic.showIcon(IconNames.Sad)
})
input.onButtonPressed(Button.A, function () {
    if (ziek) {
        basic.showIcon(IconNames.Sad)
    } else {
        basic.showIcon(IconNames.Happy)
    }
})
basic.forever(function () {
    if (ziek) {
        radio.sendString("hoest")
    }
    basic.pause(1000)
})
radio.onReceivedString(function (receivedString) {
    if (radio.receivedPacket(RadioPacketProperty.SignalStrength) > -70 && randint(1, 10) <= 3) {
        ziek = true
        basic.pause(randint(10000, 20000))
        basic.showIcon(IconNames.Sad)
    }
})
```

## Probeer het

Klik op **A** van de **tweede** micro:bit. Is hij al ziek? Dan zie je het verdrietige gezichtje, ook als de pauze nog niet voorbij is! 🕵️

## 🧩 Nu: Het grote spel @showdialog

**Wat:** Je zet het programma op alle micro:bits en speelt met een groep.

**Waarom:** Met veel spelers zie je echt hoe een ziekte rondgaat.

**Nodig:** **4 of meer** micro:bits met elk een **batterijpakje**, een zakje of doos, en evenveel spelers.

## Op alle micro:bits

Klik op ``|Downloaden|``. Zet het programma op **elke** micro:bit die meedoet. Zo zitten ze allemaal in **groep 7**. Sluit overal een **batterijpakje** aan.

**Let op:** heb je de drempel aangepast na het meten? Zet dan het **nieuwe** programma op alle micro:bits.

## Patiënt nul kiezen

Eén iemand is de **spelleider**. Die drukt in het geheim bij **één** micro:bit op **A+B**. Niemand mag kijken!

Doe alle micro:bits in een zakje en hussel ze. Iedereen pakt er één. Niemand weet wie patiënt nul is. 🎒

## Rondlopen

Loop **3 minuten** door de kamer of de tuin. Ga af en toe bij iemand staan en praat even: wat is je lievelingseten? Wat is je lievelingsdier?

Druk nog **niet** op A. Zie je een verdrietig gezichtje? Dan weet je dat je ziek bent. Blijf gewoon meedoen.

## Wie is er ziek?

Stop na 3 minuten. Iedereen drukt nu op **A**. Tel: hoeveel zijn er **verdrietig**? Hoeveel waren er al ziek zonder het te weten?

Raad samen: wie was **patiënt nul**? Bij wie zag je het eerst een verdrietig gezichtje? 🤔

## Nog een keer, met afstand

Druk op elke micro:bit op het **reset**-knopje op de achterkant. Kies een nieuwe patiënt nul en speel nog een keer.

Maar nu houdt iedereen **2 grote stappen afstand**, en je praat maar heel kort. Zijn er nu **minder** zieken? Dat is precies waarom afstand houden helpt! 📏

## Klaar! @showdialog

Super! Je hebt een echte **simulatie** gemaakt. Je weet nu hoe een ziekte zich verspreidt, en waarom afstand en kort contact helpen. 🔬

🔑 **Geheime code: KRIEBELHOEST**. Typ hem op de lessenpagina bij deze les. Dan krijgt de les een vinkje en verdien je badges!

**Uitdagingen:**

1. Maak de ziekte **besmettelijker**: verander **3** in **6**. Hoe snel is nu iedereen ziek?
2. Laat zieken weer **beter** worden: zet na het verdrietige gezichtje nog een lange pauze, en dan ``||variables:stel ziek in op onwaar||`` en een blij gezichtje.
3. Lastig: maak een **mondkapje**. Druk je op **B**, dan zet je micro:bit zijn uitzendkracht op **0**. Hoest hij dan minder ver? Speel een ronde waarin de helft een mondkapje op heeft.
