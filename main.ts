let Valor_aleatorio = 0
function Muevete (num: number) {
    // Adelante
    if (num == 0) {
        basic.showArrow(ArrowNames.North)
        maqueenPlusV2.controlMotor(maqueenPlusV2.MyEnumMotor.AllMotor, maqueenPlusV2.MyEnumDir.Forward, 255)
    }
    // Atrás
    if (num == 1) {
        basic.showArrow(ArrowNames.South)
        maqueenPlusV2.controlMotor(maqueenPlusV2.MyEnumMotor.AllMotor, maqueenPlusV2.MyEnumDir.Backward, 255)
    }
    // Detener
    if (num == 2) {
        basic.showArrow(ArrowNames.East)
        maqueenPlusV2.controlMotorStop(maqueenPlusV2.MyEnumMotor.AllMotor)
        maqueenPlusV2.controlMotor(maqueenPlusV2.MyEnumMotor.LeftMotor, maqueenPlusV2.MyEnumDir.Backward, 255)
    }
    // Giro izda
    if (num == 3) {
        basic.showArrow(ArrowNames.West)
        maqueenPlusV2.controlMotorStop(maqueenPlusV2.MyEnumMotor.AllMotor)
        maqueenPlusV2.controlMotor(maqueenPlusV2.MyEnumMotor.RightMotor, maqueenPlusV2.MyEnumDir.Backward, 255)
    }
}
basic.forever(function () {
    Valor_aleatorio = randint(0, 3)
    Muevete(Valor_aleatorio)
    basic.pause(500)
})
