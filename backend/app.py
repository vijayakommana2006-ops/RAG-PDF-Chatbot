import os
from flask import Flask, request, jsonify
from flask_cors import CORS
import google.generativeai as genai
import pypdf

app = Flask(__name__)
# Enable CORS so frontend (port 3000) can talk to backend (port 5000)
CORS(app)

# PASTE YOUR COPIED GEMINI API KEY HERE
genai.configure(api_key="AQ.Ab8RN6ID0I1ueUKJZchj7LFSAQki7OJmrKkZ9V-YV8TBPI9dcg")

@app.route("/upload", methods=["POST"])
def upload_pdf():
    # 1. Check if both file and query exist in the request
    if 'file' not in request.files:
        return jsonify({"response": "No file uploaded"}), 400
        
    file = request.files['file']
    query = request.form.get('query', '')
    
    if file.filename == "":
        return jsonify({"response": "No file selected"}), 400

    try:
        # 2. Extract text from the uploaded PDF file
        text = ""
        reader = pypdf.PdfReader(file)
        for page in reader.pages:
            extracted_text = page.extract_text()
            if extracted_text:
                text += extracted_text + "\n"

        # 3. Send the PDF text and user question to Gemini AI
        model = genai.GenerativeModel('gemini-2.5-flash')
        prompt = (
            f"Context from PDF:\n{text}\n\n"
            f"Question: {query}\n\n"
            f"Answer the question accurately based ONLY on the context provided above."
        )
        
        response = model.generate_content(prompt)
        
        # 4. Return the smart AI answer back to React Frontend
        return jsonify({"response": response.text})

    except Exception as e:
        return jsonify({"response": f"Server Error: {str(e)}"}), 500

if __name__ == "__main__":
    # Runs the Flask server on port 5000
    app.run(port=5000, debug=True)