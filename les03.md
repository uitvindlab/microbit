# Les 3: Dobbelsteen

## Welkom! @showdialog

Wil je een spelletje doen, maar is de dobbelsteen kwijt? Geen probleem!

In deze les maak je van je micro:bit een **dobbelsteen**. 🎲

Je schudt hem, hij gooit een getal van **1 tot 6** en maakt een grappig geluidje.

## 💡 Hoe voelt de micro:bit dat je schudt? @showdialog

In de micro:bit zit een **bewegingssensor**. Een **sensor** is een soort zintuig van de computer.

Jij voelt in je buik als je in een achtbaan zit. Zo **voelt** de micro:bit of je hem kantelt, laat vallen of **schudt**.

Schudden is een **gebeurtenis**, net als een knop indrukken in les 2. De micro:bit wacht tot het gebeurt.

**Wat:** Nu laat je de micro:bit een getal zien als je hem schudt.

**Waarom:** Dat is het begin van je dobbelsteen.

## Schudden

Klik op ``||input:Invoer||`` en sleep ``||input:bij schudden||`` naar het werkveld.

```blocks
input.onGesture(Gesture.Shake, function () {
})
```

**Wat doet dit blokje?** Het wacht tot je de micro:bit schudt. Pas dan doet hij wat erin staat.

## Een getal laten zien

Klik op ``||basic:Basis||`` en sleep ``||basic:toon nummer||`` **in** het blok ``||input:bij schudden||``.

```blocks
input.onGesture(Gesture.Shake, function () {
    basic.showNumber(0)
})
```

**Wat doet dit blokje?** ``||basic:toon tekens||`` is voor letters, ``||basic:toon nummer||`` is voor **getallen**. Nu laat hij nog steeds een **0** zien.

## Probeer het

Klik op de micro:bit op het scherm op de knop **SHAKE**. Zo doe je alsof je hem schudt.

Zie je een **0**? Elke keer weer een 0... dat is een saaie dobbelsteen! 😴

![De knop SHAKE op de micro:bit op het scherm](https://uitvindlab.nl/microbit/img/sim-schudden.png)

## 💡 Wat is willekeurig? @showdialog

Als je een echte dobbelsteen gooit, weet **niemand** wat eruit komt. Dat heet **toeval**.

Een computer doet altijd precies wat je zegt. Maar je kunt hem ook laten **kiezen**: zomaar een getal, en jij weet niet welk. Dat heet **willekeurig**.

Het is net als een briefje uit een hoed trekken. 🎩

**Wat:** Nu laat je de micro:bit zelf een getal van 1 tot 6 kiezen.

**Waarom:** Een dobbelsteen die altijd 0 gooit, is geen dobbelsteen.

## Het toeval

Klik op ``||math:Rekenen||`` en sleep ``||math:kies willekeurig 0 tot 10||`` op de **0** in ``||basic:toon nummer||``.

```blocks
input.onGesture(Gesture.Shake, function () {
    basic.showNumber(randint(0, 10))
})
```

**Wat doet dit blokje?** Het is een **rond** blokje: het geeft een getal. Elke keer kiest het een nieuw getal van 0 tot en met 10.

## Geen nul

Een dobbelsteen heeft geen 0. Klik op de **0** in ``||math:kies willekeurig||`` en maak er een **1** van.

```blocks
input.onGesture(Gesture.Shake, function () {
    basic.showNumber(randint(1, 10))
})
```

**Wat doet dit?** Nu is **1** het kleinste getal dat hij kan kiezen.

## Tot zes

Een dobbelsteen gaat maar tot 6. Verander de **10** in een **6**.

```blocks
input.onGesture(Gesture.Shake, function () {
    basic.showNumber(randint(1, 6))
})
```

**Wat doet dit?** Nu kiest de micro:bit 1, 2, 3, 4, 5 of 6. Net een echte dobbelsteen!

## Gooi maar!

Klik een paar keer op **SHAKE**. Welke getallen gooi je? 🎲

Krijg je soms twee keer achter elkaar hetzelfde getal? Dat hoort zo: dat is toeval. Met een echte dobbelsteen gebeurt dat ook.

## 🧩 Nu: een grappig geluidje @showdialog

**Wat:** Je dobbelsteen giechelt als je hem schudt.

**Waarom:** Met geluid is gooien nog leuker.

## Een geluidje

Klik op ``||music:Muziek||`` en sleep ``||music:speel giechelen tot het klaar is||`` **boven** ``||basic:toon nummer||``, in ``||input:bij schudden||``.

```blocks
input.onGesture(Gesture.Shake, function () {
    music.play(music.builtinPlayableSoundEffect(soundExpression.giggle), music.PlaybackMode.UntilDone)
    basic.showNumber(randint(1, 6))
})
```

**Wat doet dit blokje?** Het speelt een geluidje. Geluid hoor je op een micro:bit **V2** (met luidsprekertje). Op het scherm hoor je het via je computer.

## Op de achtergrond

Klik in het muziekblok op **tot het klaar is** en kies **op de achtergrond**.

```blocks
input.onGesture(Gesture.Shake, function () {
    music.play(music.builtinPlayableSoundEffect(soundExpression.giggle), music.PlaybackMode.InBackground)
    basic.showNumber(randint(1, 6))
})
```

**Waarom?** Bij **tot het klaar is** wacht de micro:bit tot het geluidje klaar is. **Op de achtergrond** speelt het geluid, terwijl het getal **meteen** komt. Net als muziek luisteren terwijl je tekent. 🎧

## Probeer het

Zet het geluid van je computer aan en klik op **SHAKE**.

Hoor je het giechelen, en zie je meteen een getal? 🔊

## 🧩 Nu: gooien met je echte micro:bit @showdialog

**Wat:** Je zet je dobbelsteen op je echte micro:bit.

**Waarom:** Een echte dobbelsteen schud je in je hand.

**Nodig:** Je micro:bit met de USB-kabel, en een batterijhouder als je die hebt.

## Op je echte micro:bit

Sluit je micro:bit met de **USB-kabel** aan op de computer en klik op de paarse knop ``|Downloaden|``.

![De paarse knop Downloaden linksonder](https://uitvindlab.nl/microbit/img/downloaden.png)

## Schud je dobbelsteen

Schud je echte micro:bit. Werkt je dobbelsteen? 🎉

**Tip:** heb je een batterijhouder? Dan kun je de USB-kabel eruit halen en schud je makkelijker. Houd hem wel goed vast!

## Klaar! @showdialog

Knap gedaan! Je hebt de micro:bit leren **schudden** en **kiezen**. 🌟

🔑 **Geheime code: GELUKSWORP**. Typ hem op de lessenpagina bij deze les. Dan krijgt de les een vinkje en verdien je badges!

**Uitdagingen:**

1. Klik op het pijltje bij **giechelen** en kies een ander geluid, bijvoorbeeld **mysterieus**.
2. Maak een **reuzendobbelsteen** die van 1 tot 100 gooit.
3. Maak een **kop of munt** bij knop A: laat ``||math:kies willekeurig||`` 1 of 2 kiezen. Laat met ``||logic:als … dan||`` en ``||logic:anders||`` bij een 1 een **ja** zien, en anders een **nee**.
