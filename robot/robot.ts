enum RobotRichting {
    //% block="vooruit"
    Vooruit,
    //% block="achteruit"
    Achteruit,
    //% block="draai links"
    DraaiLinks,
    //% block="draai rechts"
    DraaiRechts,
    //% block="opzij naar links"
    OpzijLinks,
    //% block="opzij naar rechts"
    OpzijRechts
}

enum RobotKant {
    //% block="links"
    Links,
    //% block="midden"
    Midden,
    //% block="rechts"
    Rechts
}

enum RobotKleur {
    //% block="rood"
    Rood = 0x800000,
    //% block="groen"
    Groen = 0x008000,
    //% block="blauw"
    Blauw = 0x000080,
    //% block="geel"
    Geel = 0x806000,
    //% block="paars"
    Paars = 0x500080,
    //% block="wit"
    Wit = 0x808080,
    //% block="regenboog"
    Regenboog = -1,
    //% block="uit"
    Uit = 0
}

/**
 * Blocks for the Keyestudio 4WD mecanum robot car V2.
 */
//% color="#ff6800" icon="\uf1b9" block="Robot" weight=100
namespace robot {
    const CAR = 0x30

    function write(register: number, value: number) {
        let buf = pins.createBuffer(2)
        buf[0] = register
        buf[1] = value
        pins.i2cWriteBuffer(CAR, buf)
    }

    // speed -100 (full backward) .. 100 (full forward); each wheel has a forward and a backward register
    function wheel(forwardRegister: number, backRegister: number, speed: number) {
        let v = Math.round(Math.abs(Math.constrain(speed, -100, 100)) * 255 / 100)
        write(forwardRegister, speed > 0 ? v : 0)
        write(backRegister, speed < 0 ? v : 0)
    }

    // Mecanum wheels: forward, sideways (right positive) and turning (right positive) add up per wheel.
    function drive(forward: number, side: number, turn: number) {
        wheel(4, 3, forward + side + turn) // front left
        wheel(2, 1, forward - side - turn) // front right
        wheel(8, 7, forward - side + turn) // back left
        wheel(6, 5, forward + side - turn) // back right
    }

    /**
     * Laat de robot rijden tot je hem stopt.
     */
    //% block="rijd $richting met snelheid $snelheid"
    //% snelheid.min=0 snelheid.max=100 snelheid.defl=50
    //% weight=100
    export function rijd(richting: RobotRichting, snelheid: number) {
        let v = Math.constrain(snelheid, 0, 100)
        if (richting == RobotRichting.Vooruit) drive(v, 0, 0)
        else if (richting == RobotRichting.Achteruit) drive(-v, 0, 0)
        else if (richting == RobotRichting.DraaiLinks) drive(0, 0, -v)
        else if (richting == RobotRichting.DraaiRechts) drive(0, 0, v)
        else if (richting == RobotRichting.OpzijLinks) drive(0, -v, 0)
        else drive(0, v, 0)
    }

    /**
     * Zet alle wielen stil.
     */
    //% block="stop de robot"
    //% weight=90
    export function stop() {
        for (let r = 1; r <= 8; r++) write(r, 0)
    }

    /**
     * Hoe ver iets voor de robot staat, in centimeters. 999 als er niets is.
     */
    //% block="afstand (cm)"
    //% weight=80
    export function afstand(): number {
        pins.digitalWritePin(DigitalPin.P15, 0)
        control.waitMicros(2)
        pins.digitalWritePin(DigitalPin.P15, 1)
        control.waitMicros(10)
        pins.digitalWritePin(DigitalPin.P15, 0)
        let t = pins.pulseIn(DigitalPin.P16, PulseValue.High, 25000)
        return t == 0 ? 999 : Math.min(999, Math.round(t / 58))
    }

    /**
     * Waar als de lijnsensor onder de robot een zwarte lijn ziet.
     */
    //% block="lijnsensor $kant ziet zwart"
    //% weight=70
    export function zietZwart(kant: RobotKant): boolean {
        // P3, P4 and P10 are shared with the LED screen: the screen has to be off to read them
        led.enable(false)
        let pin = kant == RobotKant.Links ? DigitalPin.P3 : kant == RobotKant.Midden ? DigitalPin.P4 : DigitalPin.P10
        return pins.digitalReadPin(pin) == 1
    }

    /**
     * Geef de vier lampjes een kleur.
     */
    //% block="zet lampjes op $kleur"
    //% weight=60
    export function lampjes(kleur: RobotKleur) {
        const rainbow = [0x800000, 0x806000, 0x008000, 0x000080]
        let buf = pins.createBuffer(12)
        for (let i = 0; i < 4; i++) {
            let c = kleur == RobotKleur.Regenboog ? rainbow[i] : kleur
            // the lights take green, red, blue
            buf[i * 3] = (c >> 8) & 0xff
            buf[i * 3 + 1] = (c >> 16) & 0xff
            buf[i * 3 + 2] = c & 0xff
        }
        light.sendWS2812Buffer(buf, DigitalPin.P7)
    }
}
