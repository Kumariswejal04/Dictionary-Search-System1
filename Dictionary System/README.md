# Dictionary Search & Auto-Suggestion System

# How to Run
1. Open index.html in any browser 

# Data Structure Used: TRIE

A Trie is a tree where each node represents one letter.
Example: "apple" is stored as:
  root → a → p → p → l → e (isEnd = true, frequency = 1)

Each node stores:
- children  : next letter nodes
- isEnd     : true if a word ends here
- frequency : how many times the word was searched

---

# Files
 File     -->   Purpose                     
 index.html  --> Page structure (HTML)          
 style.css   --> Visual styling                 
 script.js  -->  All dictionary logic           

---

# Features

 1. Word Search
- Type a word → click Search
- Returns FOUND or NOT FOUND
- If FOUND → frequency increases by 1

 2. Add Word
- Type a new word → click Add Word
- If word already exists → shows warning
- New word is added with frequency = 1

 3. Prefix Suggestion
- Type a prefix (e.g. "app") + max results (k)
- Returns top k matching words
- Sorted by: frequency (high→low), then A-Z

## Logic Overview (script.js)


addWord(word)
  → loop through letters
  → create node if missing
  → set isEnd=true, frequency=1

searchWord()
  → loop through letters
  → if letter missing → NOT FOUND
  → if isEnd=true → FOUND, frequency++

suggestWords()
  → navigate to end of prefix
  → DFS to collect all words below
  → sort by frequency desc, then A-Z
  → return top k results


# Assumptions
- All words are stored in lowercase
- No external libraries used — pure HTML/CSS/JS
- In-memory storage (resets on page refresh)
