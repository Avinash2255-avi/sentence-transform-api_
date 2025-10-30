# Sentence Transform API

Simple Express API with a single endpoint:

- `POST /api/transform`
  - Input:
    
    { "sentence": "I love working with JavaScript and Node.js" }
    
  - Output:
    
    {
      "word_count": 7,
      "unique_words": ["i","love","working","with","javascript","and","node.js"],
      "reversed_sentence": "Node.js and JavaScript with working love I"
    }


## Run

1. Install Node.js 18+
2. Install deps:
   npm install
