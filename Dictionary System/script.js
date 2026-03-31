// Dictionary stored as array of objects

var dictionary = [
  { word: "apple",       frequency: 1 },
  { word: "apply",       frequency: 1 },
  { word: "application", frequency: 1 },
  { word: "banana",      frequency: 1 },
  { word: "ball",        frequency: 1 },
  { word: "cat",         frequency: 1 },
  { word: "car",         frequency: 1 },
  { word: "dog",         frequency: 1 },
  { word: "data",        frequency: 1 }
];

//  1. Search Word

function searchWord() {
  var word = document.getElementById("searchInput").value.toLowerCase().trim();

  if (word == "") {
    document.getElementById("searchResult").textContent = "Please enter a word!";
    return;
  }

  // Loop through dictionary to find the word
  for (var i = 0; i < dictionary.length; i++) {
    if (dictionary[i].word == word) {
      dictionary[i].frequency++;   
      document.getElementById("searchResult").textContent = " FOUND! Frequency: " + dictionary[i].frequency;
      document.getElementById("searchResult").style.color = "green";
      refreshTable();
      document.getElementById("searchInput").value = "";
      return;
    }
  }

  //  word not found
  document.getElementById("searchResult").textContent = " NOT FOUND";
  document.getElementById("searchResult").style.color = "red";
  document.getElementById("searchInput").value = "";
}

//  2. Add Word

function addWord() {
  var word = document.getElementById("addInput").value.toLowerCase().trim();

  if (word == "") {
    document.getElementById("addResult").textContent = "Please enter a word!";
    return;
  }

  // Check if word already exists
  for (var i = 0; i < dictionary.length; i++) {
    if (dictionary[i].word == word) {
      document.getElementById("addResult").textContent = " Already exists!";
      document.getElementById("addResult").style.color = "orange";
      document.getElementById("addInput").value = "";
      return;
    }
  }

  // Word not found, so add it
  dictionary.push({ word: word, frequency: 1 });
  document.getElementById("addResult").textContent = " Word added successfully!";
  document.getElementById("addResult").style.color = "green";
  refreshTable();
  document.getElementById("addInput").value = "";
}


//  3. SUGGEST WORDS BY PREFIX

function suggestwords() {
  var prefix = document.getElementById("prefixInput").value.toLowerCase().trim();
  var k = parseInt(document.getElementById("kInput").value);

  if (prefix == "") {
    document.getElementById("suggestResult").textContent = "Please enter a prefix!";
    return;
  }

  // A: Find all words that start with the prefix
  var matches = [];
  for (var i = 0; i < dictionary.length; i++) {
    if (dictionary[i].word.startsWith(prefix)) {
      matches.push(dictionary[i]);
    }
  }

  // B: No matches found
  if (matches.length == 0) {
    document.getElementById("suggestResult").textContent = " No words found for prefix: " + prefix;
    document.getElementById("suggestResult").style.color = "red";
    return;
  }

  // C: Sort - higher frequency first, then alphabetically
  matches.sort(function(a, b) {
    if (b.frequency != a.frequency) {
      return b.frequency - a.frequency;
    }
    return a.word.localeCompare(b.word);
  });

  // D: Take only top k results
  var topK = matches.slice(0, k);

  // E: Show result
  var wordList = [];
  for (var i = 0; i < topK.length; i++) {
    wordList.push(topK[i].word);
  }

  document.getElementById("suggestResult").textContent = " Suggestions: " + wordList.join(", ");
  document.getElementById("suggestResult").style.color = "blue";
}


//  SHOW ALL WORDS IN TABLE

function refreshTable() {
  var tbody = document.getElementById("tableBody");
  tbody.innerHTML = "";  // clear old rows

  // Sort by frequency
  var sorted = dictionary.slice().sort(function(a, b) {
    return b.frequency - a.frequency;
  });

  for (var i = 0; i < sorted.length; i++) {
    var row = "<tr><td>" + (i+1) + "</td><td>" + sorted[i].word + "</td><td>" + sorted[i].frequency + "</td></tr>";
    tbody.innerHTML += row;
  }
}

// Load table on page open
refreshTable();
