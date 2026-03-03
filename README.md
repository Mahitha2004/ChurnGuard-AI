# ChurnGuard-AI 🛡️

**AI-Powered Customer Churn Prediction System for Telecom**

ChurnGuard-AI is an intelligent machine learning solution that identifies customers at high risk of churning before they disengage. Using advanced analytics and real customer data, it provides actionable insights and personalized retention strategies to improve customer loyalty and reduce churn in the telecom industry.

---

## 🎯 Features

✨ **Core Capabilities:**
- **Accurate Churn Prediction** - 97.6% accuracy with 87% recall on held-out test set
- **Single Customer Prediction** - Real-time predictions for individual customer profiles
- **Batch Processing** - Upload CSV files to predict churn for thousands of customers at once
- **Feature Importance Analysis** - Understand which factors drive churn decisions
- **Personalized Recommendations** - Get AI-generated retention strategies for each customer
- **Interactive Dashboard** - Beautiful, real-time visualization of model performance metrics
- **RESTful API** - Easy-to-use FastAPI backend for seamless integration

📊 **Model Performance:**
- **Accuracy:** 97.6%
- **Recall:** 87.0% (catches churners effectively)
- **Precision:** 95.0% (minimizes false alerts)
- **F1 Score:** 91.0% (balanced performance)

---

## 📁 Project Structure

```
ChurnGuard-AI/
├── backend/                    # Python FastAPI server
│   ├── main.py                # FastAPI app with endpoints
│   ├── model.py               # ML model loader & prediction logic
│   ├── requirements.txt        # Backend dependencies
│   └── __pycache__/
├── frontend/                   # React + TypeScript web app
│   ├── src/
│   │   ├── components/        # React components
│   │   │   ├── Dashboard.tsx  # Model metrics & insights
│   │   │   ├── PredictionForm.tsx    # Single customer form
│   │   │   ├── BatchPrediction.tsx   # CSV batch upload
│   │   │   ├── PredictionResult.tsx  # Results display
│   │   │   └── Layout.tsx            # App layout
│   │   ├── api/
│   │   │   └── client.ts      # API communication
│   │   ├── types/
│   │   │   └── index.ts       # TypeScript interfaces
│   │   └── App.tsx            # Root component
│   ├── package.json           # Frontend dependencies
│   ├── vite.config.ts         # Vite bundler config
│   └── tsconfig.json          # TypeScript config
├── api/                       # Vercel deployment entry
│   ├── index.py               # ASGI app wrapper
│   └── requirements.txt        # API dependencies
├── main.ipynb                 # Jupyter notebook (training & analysis)
├── final_model.pkl            # Trained ML model (serialized)
├── churn-bigml-80.csv         # 80% training dataset
├── churn-bigml-20.csv         # 20% test dataset
├── requirement.txt            # Root dependencies (all libraries)
├── vercel.json                # Vercel deployment config
└── README.md                  # This file
```

---

## 🛠️ Technology Stack

**Backend:**
- **Framework:** FastAPI (Python web framework)
- **Server:** Uvicorn (ASGI server)
- **ML Libraries:** scikit-learn, XGBoost, Imbalanced-learn
- **Data:** Pandas, NumPy
- **Model Storage:** Joblib

**Frontend:**
- **Framework:** React 19 with TypeScript
- **Build Tool:** Vite
- **Styling:** Tailwind CSS
- **UI Components:** Radix UI
- **Charts:** Recharts
- **Icons:** Lucide React

**Data & Analysis:**
- **Jupyter Notebook** - Model training & exploration
- **Visualization:** Plotly, Matplotlib, Seaborn
- **Feature Engineering:** Category Encoders

**Deployment:**
- **Backend:** Vercel's Python runtime
- **Frontend:** Vercel static hosting
- **Version Control:** Git

---

## 📋 Prerequisites

- **Python 3.10+** (for backend and data science)
- **Node.js 20.19+** (for frontend)
- **npm or yarn** (package manager)
- **Git** (version control)
- **Virtual Environment** (venv or Conda)

---

## ⚙️ Installation

### 1. **Clone the Repository**

```bash
git clone https://github.com/yourusername/ChurnGuard-AI.git
cd ChurnGuard-AI
```

### 2. **Backend Setup**

#### Create Virtual Environment
```bash
python -m venv venv

# On Windows:
venv\Scripts\activate

# On macOS/Linux:
source venv/bin/activate
```

#### Install Dependencies
```bash
pip install -r requirement.txt
```

This installs:
- FastAPI & Uvicorn
- scikit-learn, XGBoost, Imbalanced-learn
- Pandas, NumPy, Joblib
- Jupyter, Plotly, Matplotlib
- And all other required libraries

### 3. **Frontend Setup**

```bash
cd frontend
npm install
```

---

## 🚀 Running Locally

### **Option 1: Run Backend Only**

```bash
cd backend
python main.py
```

**Backend runs at:** `http://localhost:8000`

**Interactive API Docs:** `http://localhost:8000/docs`

### **Option 2: Run Frontend Only**

```bash
cd frontend
npm run dev
```

**Frontend runs at:** `http://localhost:5173`

### **Option 3: Run Both (Recommended for Development)**

**Terminal 1 - Backend:**
```bash
cd backend
python main.py
```

**Terminal 2 - Frontend:**
```bash
cd frontend
npm run dev
```

Then open: **`http://localhost:5173`** in your browser

---

## 📡 API Endpoints

### **Base URL:** `http://localhost:8000`

All endpoints return JSON responses. The frontend automatically handles communication.

#### **1. Get Model Statistics**
```
GET /api/model-stats
```

**Response:**
```json
{
  "accuracy": 0.976,
  "recall": 0.87,
  "precision": 0.95,
  "f1": 0.91,
  "feature_importances": [
    {"name": "total_charge", "importance": 0.2345},
    {"name": "customer_service_calls", "importance": 0.1867}
  ],
  "class_distribution": {
    "churned": 388,
    "not_churned": 2278
  }
}
```

#### **2. Predict Single Customer** ⭐
```
POST /api/predict
Content-Type: application/json

{
  "account_length": 100,
  "international_plan": 0,
  "voice_mail_plan": 1,
  "number_vmail_messages": 25,
  "total_night_charge": 9.5,
  "total_intl_calls": 4,
  "total_intl_charge": 2.7,
  "customer_service_calls": 2,
  "total_charge": 50.0
}
```

**Response:**
```json
{
  "prediction": 0,
  "probability": 0.1234,
  "recommendations": [
    "Bundle free voicemail as value-add to improve satisfaction",
    "Offer discounted international bundle or 3-month roaming waiver"
  ]
}
```

**Where:**
- `prediction`: 0 = Customer will stay, 1 = Customer will churn
- `probability`: Confidence score (0-1) for churn prediction
- `recommendations`: AI-generated retention strategies

#### **3. Batch Predictions**
```
POST /api/predict-batch
Content-Type: multipart/form-data

file: <CSV_FILE>
```

**CSV Format Requirements:**
Must include these columns (case-sensitive):
```
Account length,International plan,Voice mail plan,Number vmail messages,
Total night charge,Total intl calls,Total intl charge,Customer service calls,Total day charge,Total eve charge
```

**Response:** Array of predictions with original data + `prediction` and `probability` columns

---

## 💡 Usage Guide

### **Dashboard Tab**
View:
- Overall model performance metrics
- Key insights and value propositions
- Feature importance rankings
- Training data distribution

### **Predict Tab**
Single customer prediction workflow:
1. Fill in customer details (account length, plans, charges, etc.)
2. Click "Predict Churn"
3. View churn probability & personalized recommendations
4. Make data-driven retention decisions

### **Batch Tab**
Process multiple customers:
1. Prepare CSV file matching required format
2. Drag & drop or click to upload
3. Click "Predict All"
4. Download results as CSV for further analysis
5. View predictions table with color-coded risk levels

---

## 📊 Input Features Explained

The model uses these 10 customer features for prediction:

| Feature | Type | Range | Description |
|---------|------|-------|-------------|
| `account_length` | Integer | 1-243 | Months customer has been with company |
| `international_plan` | Binary | 0/1 | Has international calling plan |
| `voice_mail_plan` | Binary | 0/1 | Has voicemail service |
| `number_vmail_messages` | Integer | 0-51 | Voicemail messages in current billing cycle |
| `total_night_charge` | Float | $0-18.5 | Total charges for night calls |
| `total_intl_calls` | Integer | 0-20 | Number of international calls |
| `total_intl_charge` | Float | $0-5.4 | International calling charges |
| `customer_service_calls` | Integer | 0-9 | Number of customer service calls made |
| `total_charge` | Float | $10-85 | Sum of all charges in billing cycle |
| `high_service_calls` | Binary | 0/1 | Whether customer service calls > 3 |

---

## 🔧 Building for Production

### **Build Frontend**
```bash
cd frontend
npm run build
```
Creates optimized production build in `frontend/dist/`

### **Deploy to Vercel**
```bash
npm install -g vercel
vercel
```

The project is pre-configured for Vercel with `vercel.json`

---

## 📈 Model Details

**Training Data:**
- 2,666 telecom customers (80/20 split)
- Balanced using SMOTE-Tomek to handle class imbalance
- 388 churned customers, 2,278 retained

**Model Architecture:**
- Random Forest Classifier (ensemble learning)
- Scikit-learn Pipeline with preprocessing
- RobustScaler for numerical features
- Label encoding for categorical features

**Training Process:**
See `main.ipynb` for complete training pipeline:
- Data exploration & visualization
- Feature engineering
- Model selection & hyperparameter tuning
- Cross-validation evaluation
- Model serialization

---

## 🌐 Environment Variables

### **Frontend** (`.env.local`)
```
VITE_API_URL=http://localhost:8000
```

For production:
```
VITE_API_URL=https://your-deployed-api.vercel.app
```

### **Backend** (Optional)
```
ALLOWED_ORIGINS=http://localhost:5173,https://yourdomain.com
```

---

## 📝 Dataset Information

**Provided Datasets:**
- `churn-bigml-80.csv` - 2,133 customers (training set)
- `churn-bigml-20.csv` - 533 customers (test set)

**Data Source:** BigML Telecom Churn Dataset

**Target Variable:** `Churn` (Yes/No) - whether customer left the company

---

## 🐛 Troubleshooting

**Backend won't start:**
```bash
# Clear cache and reinstall
rm -rf venv/
python -m venv venv
venv\Scripts\activate  # Windows
source venv/bin/activate  # macOS/Linux
pip install -r requirement.txt
```

**Frontend connection issues:**
- Ensure backend is running on port 8000
- Check `.env.local` has correct `VITE_API_URL`
- Clear browser cache (Ctrl+Shift+Delete)

**CORS errors:**
- Backend CORS is configured for `http://localhost:5173` by default
- Modify `ALLOWED_ORIGINS` in `backend/main.py` if needed

**Model not found:**
- Ensure `final_model.pkl` exists in project root
- Check file permissions (should be readable)

---

## 📚 Documentation

- **API Docs:** Automatically generated at `http://localhost:8000/docs` (Swagger UI)
- **Training Notebook:** See `main.ipynb` for model development details
- **Model Code:** Check `backend/model.py` for prediction logic
- **Frontend Components:** Browse `frontend/src/components/` for UI code

---

## 🤝 Contributing

Contributions are welcome! To contribute:

1. Fork the repository
2. Create a feature branch (`git checkout -b feature/amazing-feature`)
3. Commit changes (`git commit -m 'Add amazing feature'`)
4. Push to branch (`git push origin feature/amazing-feature`)
5. Open a Pull Request

---

## 📄 License

This project is licensed under the MIT License - see LICENSE file for details.

---

## 📞 Support & Contact

- **Issues:** Open GitHub issues for bugs and feature requests
- **Email:** support@churnguard-ai.com
- **Documentation:** Check inline code comments and docstrings

---

## 🎓 Learning Resources

- **FastAPI:** https://fastapi.tiangolo.com/
- **React:** https://react.dev/
- **scikit-learn:** https://scikit-learn.org/
- **Tailwind CSS:** https://tailwindcss.com/

---

## ✅ Project Checklist

- [x] Backend API with FastAPI
- [x] ML Model with 97.6% accuracy
- [x] React TypeScript frontend
- [x] Single & batch predictions
- [x] Interactive dashboard
- [x] Vercel deployment ready
- [x] API documentation
- [x] CSV export functionality

---

**Made with ❤️ for better customer retention**

*Last Updated: March 2026*
