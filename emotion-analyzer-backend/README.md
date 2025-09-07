# Emotion Analyzer Backend

This project is a Flask backend application that analyzes emotions in text using a pre-trained emotion detection model. It provides an API endpoint to receive text and return the detected emotion along with its confidence score.

## Features

- Analyzes emotions in text using a state-of-the-art transformer model.
- Provides a RESTful API endpoint for easy integration with front-end applications.
- Supports Cross-Origin Resource Sharing (CORS) for seamless interaction with web clients.

## Installation

1. Clone the repository:

   ```
   git clone <repository-url>
   cd emotion-analyzer-backend
   ```

2. Create a virtual environment (optional but recommended):

   ```
   python -m venv venv
   source venv/bin/activate  # On Windows use `venv\Scripts\activate`
   ```

3. Install the required packages:

   ```
   pip install -r requirements.txt
   ```

## Usage

1. Run the Flask application:

   ```
   python app.py
   ```

2. The application will start on `http://127.0.0.1:5000/`.

3. To analyze emotions, send a POST request to the `/analyze` endpoint with a JSON body containing the text. For example:

   ```
   POST http://127.0.0.1:5000/analyze
   Content-Type: application/json

   {
       "text": "I am so happy today!"
   }
   ```

4. The response will include the detected emotion, confidence score, and all emotions detected:

   ```json
   {
       "emotion": "joy",
       "confidence": 0.9876,
       "all_emotions": [
           {"label": "joy", "score": 0.9876},
           {"label": "surprise", "score": 0.0124}
       ]
   }
   ```

## License

This project is licensed under the MIT License. See the LICENSE file for details.