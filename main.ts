let face7 = 0
let face6 = 0
let face5 = 0
let face4 = 0
let face3 = 0
let face2 = 0
let 表情值 = 0
let face1 = 0
music.setVolume(190)
huskylens2.I2CInit()
// huskylens2.switchAlgorithm(huskylens2.Algorithm.ALGORITHM_EMOTION_RECOGNITION)
ESP8266ThingSpeak.connectWifi(
SerialPin.P1,
SerialPin.P2,
BaudRate.BaudRate115200,
"tswmc_esp",
"student123"
)
basic.showIcon(IconNames.Yes)
basic.pause(100)
music.play(music.builtinPlayableSoundEffect(soundExpression.twinkle), music.PlaybackMode.UntilDone)
basic.pause(100)
basic.showString("Hello")
basic.forever(function () {
    huskylens2.getResultEmotionRecognition()
    if (huskylens2.availableEmotionRecognition()) {
        if (huskylens2.emotionIdExists(1)) {
            face1 += 1
            // Fixed: sets current mood instead of adding infinitely
            表情值 = -1
            basic.showLeds(`
                # . . . #
                . # . # .
                . . . . .
                . # # # .
                # . . . #
                `)
        } else if (huskylens2.emotionIdExists(2)) {
            face2 += 1
            表情值 = -2
            basic.showLeds(`
                . # . # .
                . . . . .
                . . # # .
                . # . . #
                # . . . .
                `)
        } else if (huskylens2.emotionIdExists(3)) {
            face3 += 1
            表情值 = -2
            basic.showLeds(`
                . # . # .
                # # . # #
                . . . . .
                . # # # .
                # . . . #
                `)
        } else if (huskylens2.emotionIdExists(4)) {
            face4 += 1
            表情值 = 2
            basic.showIcon(IconNames.Happy)
        } else if (huskylens2.emotionIdExists(5)) {
            face5 += 1
            表情值 = 0
            basic.showLeds(`
                . . . . .
                . # . # .
                . . . . .
                # # # # #
                . . . . .
                `)
        } else if (huskylens2.emotionIdExists(6)) {
            face6 += 1
            表情值 = -1
            basic.showIcon(IconNames.Sad)
        } else if (huskylens2.emotionIdExists(7)) {
            face7 += 1
            表情值 = 2
            basic.showLeds(`
                . # . # .
                . . . . .
                . # # # .
                . # . # .
                . # # # .
                `)
            // A quick flashing arrow to indicate internet data transmission is happening
            // basic.showIcon(IconNames.North)
            ESP8266ThingSpeak.connectThingSpeak(
            "api.thingspeak.com",
            "G5CLE06MDZJC7A3N",
            表情值,
            face1,
            face2,
            face3,
            face4,
            face5,
            face6,
            face7
            )
        }
    } else {
        basic.showIcon(IconNames.Square)
        basic.pause(500)
        music.play(music.createSoundExpression(WaveShape.Sine, 5000, 0, 255, 0, 500, SoundExpressionEffect.None, InterpolationCurve.Linear), music.PlaybackMode.UntilDone)
        basic.showIcon(IconNames.SmallSquare)
        basic.pause(500)
        basic.showLeds(`
            . . . . .
            . . . . .
            . . # . .
            . . . . .
            . . . . .
            `)
        basic.pause(500)
        music.play(music.createSoundExpression(WaveShape.Sine, 5000, 0, 255, 0, 500, SoundExpressionEffect.None, InterpolationCurve.Linear), music.PlaybackMode.UntilDone)
        basic.showIcon(IconNames.SmallSquare)
        basic.pause(200)
    }
})
