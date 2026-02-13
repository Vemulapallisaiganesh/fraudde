# **App Name**: FraudFence

## Core Features:

- Data Ingestion & Preprocessing: Ingest transaction data from the PaySim dataset (or Kaggle Credit Card Fraud dataset), handling class imbalance, data cleaning, normalization, and feature engineering including time-based and behavioral features.
- Anomaly Detection Model Training: Train anomaly detection models including Isolation Forest, Autoencoder (TensorFlow/PyTorch), and One-Class SVM on historical transaction data. Save trained models.
- Real-Time Transaction Simulation: Simulate live transaction streaming using a Python generator, passing transactions through the trained models, generating fraud risk scores, and flagging transactions above a threshold.
- Fraud Risk Scoring: Generate a risk score for each transaction based on the models' outputs.
- Streamlit Dashboard: Develop a Streamlit dashboard displaying live transactions, fraud flags, risk scores, and relevant graphs (fraud trends, anomaly counts). Implement filters and real-time updates.
- Alerting System: Generate alerts for transactions exceeding a risk threshold.

## Style Guidelines:

- Primary color: Deep Blue (#1E3A8A) to convey trust and security.
- Background color: Light Gray (#F7F7F7) for a clean and neutral backdrop.
- Accent color: Vibrant Red (#E53935) to highlight fraud flags and critical alerts.
- Body and headline font: 'Inter' (sans-serif) for a modern, readable interface.
- Use minimalist, sharp icons to represent transaction types, fraud flags, and data categories.
- Design a clear and intuitive dashboard layout with a focus on real-time data visualization and key performance indicators.
- Subtle animations for data updates and fraud alerts to draw attention without being disruptive.