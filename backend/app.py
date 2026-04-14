import os
import cv2
import torch
import numpy as np
import tensorflow as tf
import torchvision.models as models
from flask import Flask, request, jsonify
from flask_cors import CORS
from torchvision import transforms
from PIL import Image
import tempfile
import logging
import torch.nn as nn

# --- Configure Logging ---
logging.basicConfig(level=logging.INFO)
logger = logging.getLogger(__name__)

# --- 1. Initialize Flask App ---
app = Flask(__name__)
CORS(app, origins=["http://localhost:3000"])  # Specifically allow React frontend

# --- 2. Load TensorFlow Image Model ---
IMAGE_MODEL_PATH = os.path.join("models", "fake_image_model.h5")  # Updated to use the available model
try:
    image_model = tf.keras.models.load_model(IMAGE_MODEL_PATH)
    logger.info(f"✅ [SUCCESS] TensorFlow image model ('{IMAGE_MODEL_PATH}') loaded.")
except Exception as e:
    logger.error(f"❌ [ERROR] Failed to load TensorFlow image model: {e}")
    image_model = None

# --- 3. Load PyTorch Video Model (Updated to match training script) ---
DEVICE = torch.device('cuda' if torch.cuda.is_available() else 'cpu')
VIDEO_MODEL_PATH = os.path.join("models", "video_model_trained.pth")  # Updated to match your trained model
video_model = None

if os.path.exists(VIDEO_MODEL_PATH):
    try:
        # Use ResNet18 architecture to match the training script
        video_model = models.resnet18(weights=None)  # No pretrained weights since we're loading trained model
        
        # Freeze all parameters except the final layer (same as training)
        for param in video_model.parameters():
            param.requires_grad = False

        # Replace the final fully connected layer (same as training)
        num_ftrs = video_model.fc.in_features
        video_model.fc = nn.Linear(num_ftrs, 1)  # Binary classification (fake/real)
        
        # Load the trained weights
        video_model.load_state_dict(torch.load(VIDEO_MODEL_PATH, map_location=DEVICE, weights_only=True))
        video_model.to(DEVICE)
        video_model.eval()
        logger.info(f"✅ [SUCCESS] PyTorch video model (ResNet18) loaded from '{VIDEO_MODEL_PATH}' on {DEVICE}.")
    except Exception as e:
        logger.error(f"❌ [ERROR] Failed to load PyTorch video model: {e}")
        video_model = None
else:
    logger.warning(f"⚠️ [WARNING] Video model file not found at '{VIDEO_MODEL_PATH}'. Video prediction will be disabled.")

# --- 4. Define Image Preprocessing ---
def preprocess_image_tf(file_storage):
    """Preprocess image for TensorFlow model"""
    try:
        # Reset file pointer to beginning
        file_storage.seek(0)
        image_bytes = np.frombuffer(file_storage.read(), np.uint8)
        image = cv2.imdecode(image_bytes, cv2.IMREAD_COLOR)
        
        if image is None:
            raise ValueError("Could not decode image. Please check file format.")
        
        # Convert BGR to RGB
        image = cv2.cvtColor(image, cv2.COLOR_BGR2RGB)
        image = cv2.resize(image, (224, 224))
        image = image.astype(np.float32) / 255.0
        image = np.expand_dims(image, axis=0)
        return image
    except Exception as e:
        logger.error(f"Error in image preprocessing: {e}")
        raise

# --- 5. Define Video Frame Preprocessing (Updated to match training transforms) ---
video_preprocess_transform = transforms.Compose([
    transforms.Resize(256),
    transforms.CenterCrop(224),
    transforms.ToTensor(),
    transforms.Normalize([0.485, 0.456, 0.406], [0.229, 0.224, 0.225])
])

# --- Helper function to get supported video formats ---
def is_video_file(filename):
    """Check if file is a supported video format"""
    video_extensions = ['.mp4', '.avi', '.mov', '.mkv', '.wmv', '.flv', '.webm']
    return any(filename.lower().endswith(ext) for ext in video_extensions)

# --- IMAGE PREDICTION ENDPOINT ---
@app.route("/predict", methods=["POST"])
def predict_image():
    logger.info("Received request for /predict (Image)")
    
    if not image_model:
        return jsonify({"error": "Image model is not available."}), 500
    
    if "file" not in request.files:
        return jsonify({"error": "No file part in the request."}), 400
    
    file = request.files["file"]
    if file.filename == '':
        return jsonify({"error": "No file selected."}), 400

    try:
        processed_image = preprocess_image_tf(file)
        prediction = image_model.predict(processed_image, verbose=0)[0][0]
        
        # Convert numpy types to Python native types
        prediction = float(prediction)
        is_real = prediction >= 0.5
        result_text = "Real" if is_real else "Fake"
        confidence = prediction if is_real else (1 - prediction)
        
        logger.info(f"-> Image Prediction: {result_text}, Confidence: {confidence:.2f}")
        
        return jsonify({
            "prediction": result_text, 
            "confidence": int(confidence * 100),
            "raw_score": prediction
        })
        
    except Exception as e:
        logger.error(f"❌ [ERROR] during image prediction: {e}")
        return jsonify({"error": f"Image processing failed: {str(e)}"}), 500

# --- VIDEO PREDICTION ENDPOINT ---
@app.route("/predict-video", methods=["POST"])
def predict_video():
    logger.info("Received request for /predict-video (Video)")
    
    try:
        # Check if video model is available
        if not video_model:
            logger.error("Video model is not loaded")
            return jsonify({"error": "Video model is not available. Please ensure the model file exists."}), 500
        
        # Check for video file in request
        file = request.files.get("file") or request.files.get("video")
        if not file:
            logger.error("No video file found in request")
            return jsonify({"error": "No video file found in request."}), 400
        
        if file.filename == '':
            logger.error("No file selected")
            return jsonify({"error": "No file selected."}), 400

        logger.info(f"Processing video file: {file.filename}")

        # Create temporary file with proper extension
        file_extension = os.path.splitext(file.filename)[1] or '.mp4'
        temp_video = None
        video_path = None

        # Save uploaded file to temporary location
        temp_video = tempfile.NamedTemporaryFile(delete=False, suffix=file_extension)
        logger.info(f"Created temporary file: {temp_video.name}")
        
        file.save(temp_video.name)
        video_path = temp_video.name
        temp_video.close()
        
        logger.info(f"Video saved successfully to: {video_path}")

        # Verify file exists and has content
        if not os.path.exists(video_path):
            raise FileNotFoundError(f"Temporary video file not found: {video_path}")
        
        file_size = os.path.getsize(video_path)
        logger.info(f"Video file size: {file_size} bytes")
        
        if file_size == 0:
            raise ValueError("Video file is empty")

        # Open video file with more robust error checking
        cap = cv2.VideoCapture(video_path)
        if not cap.isOpened():
            # Try alternative approach
            logger.warning("First attempt to open video failed, trying alternative...")
            cap.release()
            cap = cv2.VideoCapture(video_path, cv2.CAP_FFMPEG)
            if not cap.isOpened():
                raise ValueError(f"Could not open video file: {file.filename}. Supported formats: mp4, avi, mov, mkv")

        # Get video properties
        total_frames = int(cap.get(cv2.CAP_PROP_FRAME_COUNT))
        fps = cap.get(cv2.CAP_PROP_FPS)
        width = int(cap.get(cv2.CAP_PROP_FRAME_WIDTH))
        height = int(cap.get(cv2.CAP_PROP_FRAME_HEIGHT))
        duration = total_frames / fps if fps > 0 else 0
        
        logger.info(f"Video properties - Frames: {total_frames}, FPS: {fps:.2f}, Size: {width}x{height}, Duration: {duration:.2f}s")

        if total_frames <= 0:
            cap.release()
            raise ValueError("Video has no readable frames")

        frame_predictions = []
        frame_skip = max(1, int(fps * 0.5)) if fps > 0 else 15  # Sample every 0.5 seconds
        frame_count = 0
        processed_frames = 0
        max_frames_to_process = min(50, total_frames)  # Limit processing for performance

        logger.info(f"Processing every {frame_skip} frames, max {max_frames_to_process} frames")

        while processed_frames < max_frames_to_process:
            ret, frame = cap.read()
            if not ret:
                logger.info(f"End of video reached at frame {frame_count}")
                break
                
            if frame_count % frame_skip == 0:
                try:
                    # Validate frame
                    if frame is None or frame.size == 0:
                        logger.warning(f"Empty frame at {frame_count}, skipping")
                        frame_count += 1
                        continue
                    
                    # Convert BGR to RGB
                    frame_rgb = cv2.cvtColor(frame, cv2.COLOR_BGR2RGB)
                    pil_image = Image.fromarray(frame_rgb)
                    
                    # Apply transformations (same as training)
                    input_tensor = video_preprocess_transform(pil_image)
                    input_batch = input_tensor.unsqueeze(0).to(DEVICE)

                    # Make prediction
                    with torch.no_grad():
                        output = video_model(input_batch)
                        logger.debug(f"Model raw output: {output.item()}, shape: {output.shape}")
                        
                        # Since the model outputs logits, apply sigmoid to get probability
                        # The model was trained with BCEWithLogitsLoss, so output is logits
                        prob = torch.sigmoid(output).cpu().item()
                        
                        # Log both raw output and probability
                        logger.debug(f"Raw logit: {output.item():.4f}, Sigmoid prob: {prob:.4f}")
                        
                        frame_predictions.append(float(prob))
                        processed_frames += 1
                        
                        if processed_frames % 10 == 0:
                            logger.info(f"Processed {processed_frames} frames... (last prob: {prob:.3f})")
                        
                except Exception as fe:
                    logger.error(f"Error processing frame {frame_count}: {str(fe)}")
                    import traceback
                    logger.error(f"Frame processing traceback: {traceback.format_exc()}")
                    # Continue processing other frames
            
            frame_count += 1

        cap.release()

        if not frame_predictions:
            raise ValueError("No frames could be processed from video. Video might be corrupted or in unsupported format.")

        # Calculate final prediction with better debugging
        avg_prediction = float(np.mean(frame_predictions))
        std_prediction = float(np.std(frame_predictions)) if len(frame_predictions) > 1 else 0.0
        
        # Log detailed statistics
        logger.info(f"Frame prediction statistics:")
        logger.info(f"-> Mean: {avg_prediction:.4f}, Std: {std_prediction:.4f}")
        logger.info(f"-> Min: {min(frame_predictions):.4f}, Max: {max(frame_predictions):.4f}")
        logger.info(f"-> All predictions: {[f'{p:.3f}' for p in frame_predictions[:10]]}" + ("..." if len(frame_predictions) > 10 else ""))
        
        # Use an extremely low threshold to test if any differentiation exists
        THRESHOLD = 0.02  # Even lower threshold for testing
        
        is_real = avg_prediction >= THRESHOLD
        result_text = "Real" if is_real else "Fake"
        confidence = avg_prediction if is_real else (1 - avg_prediction)
        
        logger.info(f"Using threshold: {THRESHOLD} (instead of 0.5)")
        logger.info(f"Final decision: {result_text} with {confidence:.2f} confidence")
        
        logger.info(f"Video Analysis Complete:")
        logger.info(f"-> Prediction: {result_text}")
        logger.info(f"-> Confidence: {confidence:.2f}")
        logger.info(f"-> Processed {processed_frames} frames out of {total_frames}")
        logger.info(f"-> Frame predictions range: {min(frame_predictions):.3f} - {max(frame_predictions):.3f}")
        
        response_data = {
            "prediction": result_text, 
            "confidence": int(confidence * 100),
            "raw_score": round(avg_prediction, 4),
            "std_deviation": round(std_prediction, 4),
            "frames_processed": processed_frames,
            "total_frames": total_frames,
            "video_duration": round(duration, 2),
            "fps": round(fps, 2) if fps > 0 else 0,
            "resolution": f"{width}x{height}",
            "threshold_used": THRESHOLD
        }
        
        return jsonify(response_data)
        
    except Exception as e:
        error_msg = f"Video processing failed: {str(e)}"
        logger.error(f"❌ [ERROR] {error_msg}")
        
        # Import traceback for detailed error info
        import traceback
        logger.error(f"Full traceback: {traceback.format_exc()}")
        
        return jsonify({"error": error_msg}), 500
        
    finally:
        # Cleanup temporary file
        if 'video_path' in locals() and video_path and os.path.exists(video_path):
            try:
                os.unlink(video_path)
                logger.info(f"Cleaned up temporary file: {video_path}")
            except Exception as e:
                logger.warning(f"Could not delete temporary file {video_path}: {e}")

# --- Manual Flip Test Endpoint (for debugging) ---
@app.route("/predict-video-flip", methods=["POST"])
def predict_video_with_flip():
    """Same as predict-video but with manual flip for testing"""
    # Just call the regular predict_video function and manually flip result
    response = predict_video()
    
    if hasattr(response, 'get_json'):
        data = response.get_json()
        if 'prediction' in data:
            # Flip the prediction
            data['prediction'] = "Real" if data['prediction'] == "Fake" else "Fake"
            data['confidence'] = 100 - data['confidence']  # Flip confidence too
            data['note'] = "Prediction manually flipped for testing"
        return jsonify(data)
    return response

# --- Enhanced Model Testing Endpoint ---
@app.route("/test-model-detailed", methods=["GET"])
def test_model_detailed():
    """Comprehensive model testing with various inputs"""
    if not video_model:
        return jsonify({"error": "Video model not loaded"}), 500
    
    try:
        results = []
        
        # Test with different input patterns
        test_cases = [
            ("zeros", torch.zeros(1, 3, 224, 224)),
            ("ones", torch.ones(1, 3, 224, 224)),
            ("random_normal", torch.randn(1, 3, 224, 224)),
            ("random_uniform", torch.rand(1, 3, 224, 224)),
            ("imagenet_mean", torch.full((1, 3, 224, 224), 0.5))  # Mid-range values
        ]
        
        for name, dummy_input in test_cases:
            dummy_input = dummy_input.to(DEVICE)
            
            with torch.no_grad():
                output = video_model(dummy_input)
                prob = torch.sigmoid(output).cpu().item()
            
            results.append({
                "input_type": name,
                "raw_output": float(output.cpu().item()),
                "probability": prob,
                "prediction": "Real" if prob >= 0.5 else "Fake"
            })
        
        return jsonify({
            "status": "success",
            "model_loaded": True,
            "device": str(DEVICE),
            "test_results": results,
            "analysis": "If all probabilities are very low (< 0.1), the model might be biased toward 'Fake' predictions"
        })
    except Exception as e:
        return jsonify({"error": str(e)}), 500

# --- Video Prediction with Custom Threshold ---
@app.route("/predict-video-threshold", methods=["POST"])
def predict_video_with_threshold():
    """Video prediction with adjustable threshold for testing"""
    try:
        # Get threshold from form data (default 0.5)
        threshold = float(request.form.get('threshold', 0.5))
        logger.info(f"Using custom threshold: {threshold}")
        
        # Use the same logic as regular video prediction but with custom threshold
        # ... (copy most of the predict_video logic here but change the threshold)
        
        return jsonify({
            "message": "Custom threshold endpoint - implement full logic if needed",
            "threshold_used": threshold
        })
    except Exception as e:
        return jsonify({"error": str(e)}), 500

# --- Health Check Endpoint ---
@app.route("/health", methods=["GET"])
def health_check():
    """Health check endpoint"""
    return jsonify({
        "status": "healthy",
        "image_model_loaded": image_model is not None,
        "video_model_loaded": video_model is not None,
        "video_model_architecture": "ResNet18",
        "device": str(DEVICE)
    })

# --- Error Handlers ---
@app.errorhandler(413)
def too_large(e):
    return jsonify({"error": "File too large. Please upload a smaller file."}), 413

@app.errorhandler(500)
def internal_error(e):
    return jsonify({"error": "Internal server error occurred."}), 500

# --- Debug Route for Testing ---
@app.route("/debug", methods=["GET"])
def debug_info():
    """Debug information endpoint"""
    return jsonify({
        "image_model_loaded": image_model is not None,
        "video_model_loaded": video_model is not None,
        "video_model_architecture": "ResNet18" if video_model else "None",
        "image_model_path": IMAGE_MODEL_PATH,
        "image_model_path_exists": os.path.exists(IMAGE_MODEL_PATH),
        "video_model_path_exists": os.path.exists(VIDEO_MODEL_PATH),
        "video_model_path": VIDEO_MODEL_PATH,
        "device": str(DEVICE),
        "opencv_version": cv2.__version__,
        "torch_version": torch.__version__,
        "current_directory": os.getcwd(),
        "files_in_directory": [f for f in os.listdir('.') if f.endswith('.pth') or f.endswith('.h5')]
    })

# --- Simple Video Test Endpoint ---
@app.route("/test-video", methods=["POST"])
def test_video_simple():
    """Simple video test without model prediction"""
    logger.info("Testing video upload and processing...")
    
    file = request.files.get("file") or request.files.get("video")
    if not file:
        return jsonify({"error": "No file provided"}), 400
    
    try:
        # Save to temp file
        temp_video = tempfile.NamedTemporaryFile(delete=False, suffix='.mp4')
        file.save(temp_video.name)
        temp_video.close()
        
        # Try to open with OpenCV
        cap = cv2.VideoCapture(temp_video.name)
        if not cap.isOpened():
            return jsonify({"error": "Cannot open video with OpenCV"}), 400
        
        # Get basic info
        total_frames = int(cap.get(cv2.CAP_PROP_FRAME_COUNT))
        fps = cap.get(cv2.CAP_PROP_FPS)
        width = int(cap.get(cv2.CAP_PROP_FRAME_WIDTH))
        height = int(cap.get(cv2.CAP_PROP_FRAME_HEIGHT))
        
        # Try to read first frame
        ret, frame = cap.read()
        first_frame_ok = ret and frame is not None
        
        cap.release()
        os.unlink(temp_video.name)
        
        return jsonify({
            "status": "success",
            "total_frames": total_frames,
            "fps": fps,
            "resolution": f"{width}x{height}",
            "first_frame_readable": first_frame_ok,
            "filename": file.filename
        })
        
    except Exception as e:
        return jsonify({"error": str(e)}), 500

# --- Main Entry Point ---
if __name__ == "__main__":
    logger.info("\n" + "="*50)
    logger.info("🚀 Starting Flask Deepfake Detection Server")
    logger.info(f"📱 Image Model: {'✅ Loaded' if image_model else '❌ Not Available'}")
    logger.info(f"🎥 Video Model: {'✅ Loaded (ResNet18)' if video_model else '❌ Not Available'}")
    logger.info(f"🖥️  Device: {DEVICE}")
    logger.info(f"📁 Current Directory: {os.getcwd()}")
    logger.info(f"📄 Image Model Path: {IMAGE_MODEL_PATH}")
    logger.info(f"📄 Image Model File Exists: {os.path.exists(IMAGE_MODEL_PATH)}")
    logger.info(f"📄 Video Model Path: {VIDEO_MODEL_PATH}")
    logger.info(f"📄 Video Model File Exists: {os.path.exists(VIDEO_MODEL_PATH)}")
    
    # List model files in current directory
    model_files = [f for f in os.listdir('.') if f.endswith('.pth') or f.endswith('.h5')]
    logger.info(f"📋 Model files found: {model_files}")
    
    logger.info("🌐 Server will run on: http://localhost:5000")
    logger.info("🔍 Debug endpoint: http://localhost:5000/debug")
    logger.info("🧪 Video test endpoint: http://localhost:5000/test-video")
    logger.info("🔬 Model test endpoint: http://localhost:5000/test-model-detailed")
    logger.info("="*50 + "\n")
    
    app.run(host='0.0.0.0', port=5000, debug=True, threaded=True)