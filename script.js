let words = JSON.parse(localStorage.getItem("words")) || [];

function displayWords() {
    const wordList = document.getElementById("wordList");

    wordList.innerHTML = "";

    words.forEach(function(item, index) {
        wordList.innerHTML += `
            <div class="word-item">
                <strong>${item.word}</strong>
                <p>${item.meaning}</p>
                <button onclick="deleteWord(${index})">
                    Delete
                </button>
            </div>
        `;
    });
}

function addWord() {
    const wordInput = document.getElementById("wordInput");
    const meaningInput = document.getElementById("meaningInput");

    const word = wordInput.value.trim();
    const meaning = meaningInput.value.trim();

    if (word === "" || meaning === "") {
        alert("Please enter both word and meaning!");
        return;
    }

    words.push({
        word: word,
        meaning: meaning
    });

    localStorage.setItem("words", JSON.stringify(words));

    wordInput.value = "";
    meaningInput.value = "";

    displayWords();
}

function deleteWord(index) {
    words.splice(index, 1);

    localStorage.setItem("words", JSON.stringify(words));

    displayWords();
}

displayWords();