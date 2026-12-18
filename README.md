# Image Classification API Using Deep Learning

## 1. Project Overview

The Image Classification API is a web-based application that identifies objects and predicts the category of an uploaded image using Deep Learning.

The project uses a pre-trained **MobileNetV2** model with Flask to classify images into different categories. Users can upload an image through a simple web interface and receive the predicted class along with confidence scores.

## 2. Features

- Upload images in JPG, JPEG and PNG formats.
- Image preview before classification.
- Automatic image preprocessing.
- Image classification using MobileNetV2.
- Displays the top 3 predicted categories.
- Shows confidence percentages for predictions.
- Maximum image upload size of 5 MB.
- REST API integration using Flask.
- Simple and user-friendly web interface.

## 3. Technologies Used

| Technology | Purpose |
|---|---|
| Python | Backend programming |
| Flask | Web application and REST API |
| TensorFlow | Deep Learning framework |
| MobileNetV2 | Pre-trained image classification model |
| Pillow | Image processing |
| NumPy | Numerical operations |
| HTML | Webpage structure |
| CSS | Webpage styling |
| JavaScript | Frontend interaction |

## 4. System Requirements

- Python 3.12
- VS Code or any Python-supported IDE
- Required Python libraries
- Internet connection for the initial model-weight download

## 5. Project Structure

```text
Image_Classification_API/
│
├── app.py
├── requirements.txt
├── README.md
├── .gitignore
│
├── templates/
│   └── index.html
│
├── static/
│   ├── style.css
│   └── script.js
│
└── results/
    ├── home-page.png
    ├── image-upload.png
    ├── classification-result.png
    └── terminal-output.png
```

## 6. Installation and Execution

### Step 1: Clone the Repository

```bash
git clone (https://github.com/spoorthishiremath962/Image-Classification-API.git)
```

### Step 2: Open the Project Folder

```bash
cd Image_Classification_API
```

### Step 3: Create a Virtual Environment

```bash
python -m venv venv
```

### Step 4: Activate the Virtual Environment

For Windows PowerShell:

```powershell
.\venv\Scripts\Activate.ps1
```

### Step 5: Install Dependencies

```bash
pip install -r requirements.txt
```

### Step 6: Run the Application

```bash
python app.py
```

### Step 7: Open the Application

Open the following URL in your browser:

http://127.0.0.1:5000

## 7. API Endpoint

**Endpoint:** `/api/classify`

**Method:** POST

**Input:** An image file uploaded using the form-data field named `image`.

**Supported formats:** JPG, JPEG and PNG.

**Maximum file size:** 5 MB.

The API processes the uploaded image and returns a JSON response containing the predicted class, confidence score and top 3 predictions.

### Sample JSON Response

```json
{
  "status": "success",
  "predicted_class": "golden_retriever",
  "confidence": 92.45,
  "top_predictions": [
    {
      "class": "golden_retriever",
      "confidence": 92.45
    },
    {
      "class": "Labrador_retriever",
      "confidence": 5.21
    },
    {
      "class": "cocker_spaniel",
      "confidence": 1.34
    }
  ]
}
```

*Note: This is an illustrative example of the API response.*

## 8. Deep Learning Model

This project uses **MobileNetV2**, a pre-trained convolutional neural network (CNN) available in TensorFlow/Keras.

The model is trained on the ImageNet dataset, which contains 1,000 image categories.

The uploaded image is resized to 224 × 224 pixels and preprocessed before being passed to the model for prediction.

## 9. Results

The application successfully accepts image uploads, processes the images and displays the predicted categories with their confidence scores.

Screenshots of the application and classification results are available in the `results` folder.

## 10. Future Enhancements

- Display top 5 predictions.
- Add classification history.
- Compare multiple classification models.
- Deploy the application online.
- Integrate object detection functionality.
- Improve the user interface.

## 11. Conclusion

The Image Classification API demonstrates the practical implementation of Deep Learning in a web-based application. By integrating Flask with TensorFlow and MobileNetV2, the system provides an interface for uploading images and identifying their categories through automated predictions.

## 12. Project Type

Academic Project – Image Classification using Deep Learning and Flask REST API.
