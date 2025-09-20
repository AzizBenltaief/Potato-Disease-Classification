# 🥔 Potato Disease Classification with AI 🌿🤖

Une application web qui permet aux utilisateurs de téléverser des images de feuilles de pomme de terre et de les classer en **Healthy**, **Early Blight** ou **Late Blight** à l'aide d'un **modèle CNN de deep learning**.

---

## 📖 Overview

- Entraîne un réseau de neurones convolutif (CNN) sur le dataset [PlantVillage](https://www.kaggle.com/emmarex/plantdisease).
- Classifie les images de feuilles de pomme de terre en trois catégories :
  1. **Potato___Healthy**
  2. **Potato___Early_blight**
  3. **Potato___Late_blight**
- Fournit une interface **React** pour téléverser des images et obtenir des prédictions en temps réel.

---

## ⚡ Features

- 🗂 Chargement et prétraitement des images de feuilles.
- 🔢 Conversion des images en tableaux normalisés pour le deep learning.
- 🧠 Entraînement d'un modèle CNN avec **data augmentation**.
- 🎯 Prédiction sur des images téléversées par l’utilisateur.
- 🌐 Interface React intuitive.
- 💾 Sauvegarde et chargement des modèles pour l’inférence.

---

## 🛠 Requirements

### Backend
bash
Python 3.8+
pip install tensorflow matplotlib numpy pillow fastapi uvicorn
