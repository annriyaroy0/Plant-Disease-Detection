# 🔧 Teachable Machine Setup Guide

Complete step-by-step guide to create your plant disease detection model using Google Teachable Machine.

## Quick Access
- **Teachable Machine**: https://teachablemachine.withgoogle.com/
- **Plant Village Dataset**: https://github.com/spMohanty/PlantVillage-Dataset
- **Kaggle Datasets**: https://www.kaggle.com/

---

## Step 1: Download Training Data

### Option A: Plant Village Dataset (Recommended)
1. Visit: https://github.com/spMohanty/PlantVillage-Dataset
2. Download the dataset (ZIP file)
3. Extract to your computer
4. Navigate to: `PlantVillage-Dataset/raw/color/` 
5. You'll see folders for each crop with diseases

### Option B: Kaggle Dataset
1. Go to: https://www.kaggle.com/
2. Search "plant disease" or "plant pathology"
3. Download your preferred dataset
4. Extract the ZIP file

### Option C: Manual Collection (25+ images per class)
1. Open Google Images
2. Search terms to use:
   ```
   "healthy tomato leaf"
   "early blight tomato"
   "late blight potato"
   "powdery mildew"
   "leaf rust"
   etc.
   ```
3. Download 25-50 high-quality images per disease
4. Save in organized folders

---

## Step 2: Organize Your Dataset

Create a folder structure like this:

```
plant-disease-data/
├── Healthy/
│   ├── healthy_1.jpg
│   ├── healthy_2.jpg
│   ├── healthy_3.jpg
│   └── ... (50+ images)
├── Early Blight/
│   ├── blight_1.jpg
│   ├── blight_2.jpg
│   ├── blight_3.jpg
│   └── ... (50+ images)
├── Late Blight/
│   ├── late_blight_1.jpg
│   ├── late_blight_2.jpg
│   └── ... (50+ images)
├── Powdery Mildew/
│   ├── mildew_1.jpg
│   ├── mildew_2.jpg
│   └── ... (50+ images)
└── ... (more disease classes)
```

**Minimum requirements:**
- At least 2-3 classes
- At least 50 images per class
- 256x256 pixel images or larger
- JPEG or PNG format
- Clear, quality images

---

## Step 3: Create Teachable Machine Model

### 3.1 Go to Teachable Machine

1. Open https://teachablemachine.withgoogle.com/
2. Click **"Get Started"**
3. Choose **"Image Project"**
4. Select **"Standard Image Model"** (not "Pose")
5. Name your project: "Plant Disease Detection System"

### 3.2 Add Training Classes

**For each disease category:**

1. Rename default class to disease name:
   - Click "Class 1" → change to "Healthy"
   - Click "Class 2" → change to "Early Blight"
   - Click "Add Class" → add more diseases

2. Upload images for each class:
   - Click **"Upload"** button under class name
   - Select 50+ images from your `Healthy/` folder
   - Repeat for each disease class

### 3.3 Example Class Setup

```
Class 1: Healthy (50+ images)
Class 2: Early Blight (50+ images)
Class 3: Late Blight (50+ images)
Class 4: Powdery Mildew (50+ images)
Class 5: Leaf Spot (50+ images)
Class 6: Rust (50+ images)
```

---

## Step 4: Train Your Model

### 4.1 Start Training

1. Click the **"Train Model"** button
2. Wait for training to complete (2-5 minutes depending on data size)
3. Watch the accuracy metrics update in real-time

### 4.2 Training Parameters (Optional Advanced Settings)

If accuracy is low, adjust:
- **Epochs**: Increase to 100-200 (default 50)
- **Batch Size**: 16 or 32 (default 16)
- **Learning Rate**: 0.001 (default)

### 4.3 Monitor Training

Watch these metrics:
- **Accuracy**: Should be 85%+
- **Loss**: Should be decreasing
- **Validation**: Similar to training accuracy

If validation accuracy is much lower than training:
- Add more training images
- Remove low-quality images
- Increase epochs

---

## Step 5: Preview & Test Model

### 5.1 Test on Training Images

1. Go to **"Preview"** section
2. Click **"Upload"** to test on new images
3. The model should predict correctly
4. Check confidence scores (should be >80%)

### 5.2 Test on Real-World Images

1. Take photos with your phone
2. Upload to preview
3. Verify predictions are accurate
4. If not, go back and retrain with more data

---

## Step 6: Export Model for Web

### 6.1 Export Settings

1. Click **"Export Model"**
2. Choose **"TensorFlow.js"** tab
3. Select **"Upload my model"** option
4. Click **"Download"** (or upload to Google Cloud)

### 6.2 Get Your Model URL

After export, you'll see a URL like:
```
https://teachablemachine.withgoogle.com/models/XXXXXXXXX/
```

**This is your model URL!**

---

## Step 7: Update Your Application

### 7.1 Find the URL Line

In `index.html`, find line ~580:
```javascript
const URL = 'https://teachablemachine.withgoogle.com/models/[YOUR-MODEL-ID]/';
```

### 7.2 Replace with Your URL

Replace `[YOUR-MODEL-ID]` with your actual model ID:

**Before:**
```javascript
const URL = 'https://teachablemachine.withgoogle.com/models/[YOUR-MODEL-ID]/';
```

**After:**
```javascript
const URL = 'https://teachablemachine.withgoogle.com/models/abc123xyz789/';
```

### 7.3 Save File

Save `index.html` after making the change.

---

## Step 8: Test Your Application

### 8.1 Open in Browser

1. Navigate to your project folder
2. Right-click `index.html`
3. Select "Open with" → Choose your browser
4. Or simply double-click `index.html`

### 8.2 Test Features

1. ✅ Upload an image
2. ✅ Click "Analyze Image"
3. ✅ View predictions
4. ✅ Check disease information
5. ✅ Try camera capture feature

### 8.3 Troubleshooting

If model doesn't load:
- Check internet connection
- Verify URL is correct
- Clear browser cache (Ctrl+Shift+Del)
- Try different browser
- Check browser console (F12) for errors

---

## Advanced: Improve Model Accuracy

### Techniques to Increase Accuracy

#### 1. **Add More Training Images**
- Collect 100+ images per class (not just 50)
- Include varied lighting conditions
- Include different angles
- Include different plant varieties

#### 2. **Data Augmentation**
- Rotate images (0-360°)
- Flip images horizontally
- Adjust brightness/contrast
- Create variations of same image

#### 3. **Image Quality**
- Use high-resolution images
- Ensure clear visibility of disease
- Consistent background
- Remove blurry images

#### 4. **Class Balancing**
- Keep similar number of images per class
- Don't have one class with 1000 images and another with 50
- Balance helps model generalize better

#### 5. **Training Optimization**
- Increase epochs: 150-200
- Batch size: 32 or 64
- Lower learning rate: 0.0001-0.001

### Expected Accuracies

| Scenario | Accuracy |
|----------|----------|
| 50 images/class, basic setup | 75-85% |
| 100 images/class, optimized | 88-93% |
| 200+ images/class, tuned | 94-98% |

---

## Performance Tips

### Model Loading
- First load takes 10-30 seconds (caching model)
- Subsequent loads are instant (from browser cache)
- Works offline after first load

### Prediction Speed
- Prediction: 1-3 seconds per image
- Depends on device CPU
- Mobile devices: 2-5 seconds
- Desktop: 1-2 seconds

### Optimization
- Resize large images to 512x512 before upload
- Close unnecessary browser tabs
- Use modern browser (Chrome recommended)
- Disable extensions if slow

---

## Multiple Models Setup

You can create multiple models for:
- **Model 1**: Tomato diseases
- **Model 2**: Potato diseases  
- **Model 3**: Wheat diseases

Update the URL selector in HTML:
```javascript
// Change based on selected crop
function selectModel(cropType) {
    if (cropType === 'tomato') {
        URL = 'https://teachablemachine.withgoogle.com/models/tomato123/';
    } else if (cropType === 'potato') {
        URL = 'https://teachablemachine.withgoogle.com/models/potato456/';
    }
    loadTeachableMachineModel();
}
```

---

## Common Issues & Solutions

### Issue: Model gives wrong predictions
**Solution**: 
- Add more training data
- Include more diverse images
- Retrain with more epochs (100-200)
- Check for mislabeled images

### Issue: Model training fails
**Solution**:
- Ensure you're using JPG/PNG format
- Check image file sizes
- Try with fewer classes first
- Clear browser cache

### Issue: Very slow predictions
**Solution**:
- Use smaller images in training
- Reduce number of classes
- Try different browser
- Check internet speed

### Issue: Overfitting (high train, low test accuracy)
**Solution**:
- Add more diverse training images
- Add image augmentation
- Reduce model complexity
- Use regularization techniques

---

## Next Steps

1. ✅ Download and organize dataset
2. ✅ Create Teachable Machine project
3. ✅ Train model (achieve 90%+ accuracy)
4. ✅ Export model and get URL
5. ✅ Update `index.html` with your URL
6. ✅ Test application in browser
7. ✅ Deploy to GitHub Pages
8. ✅ Submit for assignment

---

## Resources

- [Teachable Machine Full Guide](https://support.google.com/teachablemachine)
- [Image Classification Best Practices](https://www.tensorflow.org/hub)
- [Plant Disease Datasets](https://www.kaggle.com/datasets?search=plant%20disease)
- [TensorFlow.js Documentation](https://www.tensorflow.org/js)

---

**Ready to build? Start downloading data now! 🚀**
