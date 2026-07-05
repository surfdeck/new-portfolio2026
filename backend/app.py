import os
from flask import Flask, request, Response, stream_with_context
from flask_cors import CORS
from dotenv import load_dotenv
from google import genai

load_dotenv()

app = Flask(__name__)
# High-contrast/flexible CORS
CORS(app, resources={r"/*": {"origins": "*"}})

client = genai.Client(api_key=os.getenv("GOOGLE_API_KEY"))


@app.route('/generate', methods=['POST'])
def generate():
    data = request.get_json()
    prompt = data.get('prompt')

    def generate_stream():
        response = client.models.generate_content_stream(
            model='gemini-3.5-flash',
            contents=prompt
        )
        for chunk in response:
            if chunk.text:
                yield chunk.text

    return Response(stream_with_context(generate_stream()), mimetype='text/plain')


if __name__ == '__main__':
    app.run(port=5328, debug=True)
