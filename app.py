
from flask import Flask, request, jsonify, render_template
from PIL import Image
import tensorflow as tf
import numpy as np
import io

app = Flask(__name__)

# Maximum image size: 5 MB
MAX_FILE_SIZE = 5 * 1024 * 1024

# Load pretrained MobileNetV2 model
model = tf.keras.applications.MobileNetV2(
    weights="imagenet"
)

# Load ImageNet class labels
decode_predictions = tf.keras.applications.mobilenet_v2.decode_predictions


@app.route("/")
def home():
    return render_template("index.html")


@app.route("/api/classify", methods=["POST"])
def classify_image():

    # Check whether an image was uploaded
    if "image" not in request.files:
        return jsonify({
            "status": "error",
            "message": "No image uploaded"
        }), 400

    file = request.files["image"]

    if file.filename == "":
        return jsonify({
            "status": "error",
            "message": "Please select an image"
        }), 400

    # Read image data
    image_data = file.read()

    # Validate file size
    if len(image_data) > MAX_FILE_SIZE:
        return jsonify({
            "status": "error",
            "message": "Image size exceeds 5 MB"
        }), 413

    if len(image_data) == 0:
        return jsonify({
            "status": "error",
            "message": "Empty file uploaded"
        }), 400

    # Validate image format and content
    try:
        image = Image.open(io.BytesIO(image_data))

        if image.format not in ["JPEG", "PNG"]:
            return jsonify({
                "status": "error",
                "message": "Only JPG, JPEG and PNG images are allowed"
            }), 400

        image.verify()

        image = Image.open(io.BytesIO(image_data))
        image = image.convert("RGB")
        image = image.resize((224, 224))

    except Exception:
        return jsonify({
            "status": "error",
            "message": "Invalid image file"
        }), 400

    # Preprocess image
    image_array = np.array(image, dtype=np.float32)
    image_array = np.expand_dims(image_array, axis=0)
    image_array = tf.keras.applications.mobilenet_v2.preprocess_input(
        image_array
    )

    # Predict image category
    predictions = model.predict(image_array, verbose=0)
    results = decode_predictions(predictions, top=3)[0]

    predicted_class, confidence = results[0][1], results[0][2]

    return jsonify({
        "status": "success",
        "predicted_class": predicted_class,
        "confidence": round(float(confidence) * 100, 2),
        "top_predictions": [
            {
                "class": label,
                "confidence": round(float(score) * 100, 2)
            }
            for _, label, score in results
        ]
    })


if __name__ == "__main__":
    app.run(debug=True)
