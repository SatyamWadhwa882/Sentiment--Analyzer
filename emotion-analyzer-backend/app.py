import os
os.environ["TRANSFORMERS_NO_TF"] = "1"

from flask import Flask, request, jsonify
from flask_cors import CORS
from transformers import pipeline

app = Flask(__name__)
CORS(app)

classifier = pipeline("text-classification", model="j-hartmann/emotion-english-distilroberta-base", return_all_scores=True)

@app.route('/analyze', methods=['POST'])
def analyze():
    data = request.get_json()
    text = data.get('text')
    if not text:
        return jsonify({'error': 'No text provided'}), 400

    results = classifier(text)[0]
    results = sorted(results, key=lambda x: x['score'], reverse=True)
    top_emotion = results[0]

    return jsonify({
        'emotion': top_emotion['label'],
        'confidence': round(top_emotion['score'], 4),
        'all_emotions': results
    })

if __name__ == '__main__':
    app.run(debug=True)