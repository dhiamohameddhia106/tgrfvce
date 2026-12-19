input.onButtonPressed(Button.A, function () {
	
})
basic.forever(function () {
    for (let index = 0; index < 1000; index++) {
        music.play(music.stringPlayable("C5 A B G A F G E ", 169), music.PlaybackMode.UntilDone)
        pins.digitalWritePin(DigitalPin.P0, randint(0, 1))
        pins.digitalWritePin(DigitalPin.P1, randint(0, 1))
        pins.digitalWritePin(DigitalPin.P2, randint(0, 1))
    }
})
