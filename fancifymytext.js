alert("Hello, world!");
function Hello() {
    alert("Hello, world!");
}

function makeBigger() {
    var text = document.getElementById("text");
    text.style.fontSize = "24pt";
}

function update() {
    var text = document.getElementById("text");
    var fancyRadio = document.getElementById("fancy-radio");
    var boringRadio = document.getElementById("boring-radio");

    if (fancyRadio.checked) {
        text.style.fontWeight = "bold";
        text.style.color = "blue";
        text.style.textDecoration = "underline";
    }
    else if (boringRadio.checked) {
        text.style.fontWeight = "normal";
        text.style.color = "";
        text.style.textDecoration = "none";
    }
}

function mooText() {
    var text = document.getElementById("text");
    var textUpper = text.value.toUpperCase();
    var sentence = textUpper.split(".");

    for (var i = 0; i < sentence.length; i++) {
        var currSentence = sentence[i].trim();
        if (currSentence.length > 0) {
            var word = currSentence.split(" ");
            var last = word.length - 1;
            word[last] = word[last] + "-Moo";
            sentence[i] = word.join(" ");
        }
    }

    text.value = sentence.join(".");
}