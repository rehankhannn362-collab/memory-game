var randomNumber;
var started = false;
var level = 1;

$(document).keypress(function (event) {
    if (started == false) {
        started = true;

        $("#level-title").html("Level " + level);
        gameclick();

    }
})
$(".btn").click(function () {
    var userinput = this.id;
    userPattern.push(userinput);
    animation(userPattern[userPattern.length - 1]);
    sound(userPattern[userPattern.length - 1]);
    var currentlevel = userPattern.length - 1;
    if (userPattern[currentlevel] == gamePattern[currentlevel]) {
        if (userPattern.length == gamePattern.length) {
            userPattern = [];
            level++;
            $("#level-title").html("Level " + level);
            setTimeout(() => {
                gameclick();
            }, 1000);
        }

    }
    else {
        gameover();
    }
})
function gameover(){
    $("#level-title").html("!!Game Over!! Press any key to start again");
    started = false;
    var wrong = new Audio("./sounds/wrong.mp3");
    wrong.play();
    $("body").addClass("game-over");
    setTimeout(() => {
        $("body").removeClass("game-over");
    }, 1500);
    gamePattern = [];
    userPattern = [];
    level = 1;

}
function gameclick() {
    randomNumber = nextSequence();
    gamePattern.push(clrButton[randomNumber]);
    $("#" + clrButton[randomNumber]).fadeOut(100).fadeIn(100);
    sound(clrButton[randomNumber]);
}
function animation(color) {
    $("#" + color).addClass("pressed");
    setTimeout(() => {
        $("#" + color).removeClass("pressed");
    }, 100);
}
function sound(color) {
    var audio = new Audio("./sounds/" + color + ".mp3");
    audio.play();
}
function nextSequence() {
    var random = Math.random();
    random = Math.floor(random * 4);
    return random;
}

var clrButton = ["green", "red", "yellow", "blue"];
var gamePattern = [];
var userPattern = [];
