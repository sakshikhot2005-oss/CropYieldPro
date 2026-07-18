from flask import Flask, request, jsonify, render_template
import pandas as pd
from sklearn.ensemble import RandomForestRegressor
import joblib
import os

app = Flask(__name__, static_folder='static', template_folder='templates')

@app.route('/static/<path:path>')
def serve_static(path):
    return send_from_directory('static', path)

@app.route('/farming-tips')
def farming_tips():
    rainfall = request.args.get('rainfall')
    # Process parameters and return a response.
    return render_template('farming_tips.html')

@app.route('/farming-info')
def farming_info():
    return render_template('farming_info.html')
# Get the directory where this script is located
basedir = os.path.abspath(os.path.dirname(__file__))

# Construct the path to your CSV file
csv_path = os.path.join(basedir, 'crop_yield_data.csv')

# Load or train model
model_path = os.path.join(basedir, 'crop_yield_model.pkl')

if os.path.exists(model_path):
    print("Loading existing model...")
    model = joblib.load(model_path)
else:
    print("Training new model...")
    try:
        # Load dataset
        data = pd.read_csv(csv_path)
        
        # Prepare data
        X = data[['rainfall_mm', 'soil_quality_index', 'farm_size_hectares', 'sunlight_hours', 'fertilizer_kg']]
        y = data['crop_yield']
        
        # Train model
        model = RandomForestRegressor(n_estimators=100, random_state=42)
        model.fit(X, y)
        
        # Save model
        joblib.dump(model, model_path)
        print("Model trained and saved successfully.")
    except Exception as e:
        print(f"Error during model training: {str(e)}")
        raise

@app.route('/')
def home():
    return render_template('index.html')

@app.route('/predict', methods=['POST'])
def predict():
    try:
        # Get data from request
        data = request.get_json()
        
        # Prepare features
        features = [
            data['rainfall'],
            data['soilQuality'],
            data['farmSize'],
            data['sunlight'],
            data['fertilizer']
        ]
        
        # Make prediction
        prediction = model.predict([features])[0]
        
        # Return result
        return jsonify({
            'success': True,
            'prediction': round(float(prediction), 2)
        })
    except Exception as e:
        return jsonify({
            'success': False,
            'error': str(e)
        })

if __name__ == '__main__':
    app.run(debug=True)