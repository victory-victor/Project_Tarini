from flask import Flask, request, jsonify
from flask_cors import CORS
from deepface import DeepFace
import os

app = Flask(__name__)
CORS(app, supports_credentials=True, origins=["http://localhost:5173"])

UPLOAD_FOLDER = 'uploads'
os.makedirs(UPLOAD_FOLDER, exist_ok=True)

@app.route('/api/verify-driver', methods=['POST'])
def verify_driver():
    if 'passportPhoto' not in request.files or 'liveSelfie' not in request.files:
        return jsonify({"error": "Missing files"}), 400

    passport_photo = request.files['passportPhoto']
    live_selfie = request.files['liveSelfie']

    passport_path = os.path.join(UPLOAD_FOLDER, passport_photo.filename)
    selfie_path = os.path.join(UPLOAD_FOLDER, live_selfie.filename)

    passport_photo.save(passport_path)
    live_selfie.save(selfie_path)

    try:
        result = DeepFace.verify(
            passport_path,
            selfie_path,
            model_name='Facenet',
            distance_metric='cosine',
            enforce_detection=True
        )

        distance = result["distance"]
        threshold = 0.4  # Stricter match
        verified = distance < threshold

        # Cleanup
        os.remove(passport_path)
        os.remove(selfie_path)

        return jsonify({
            "verified": verified,
            "distance": round(distance, 4)
        })

    except Exception as e:
        return jsonify({"error": str(e)}), 500

if __name__ == '__main__':
    app.run(port=5000)
