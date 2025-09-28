import ollama
import json
import httpx
import os
from dotenv import load_dotenv

load_dotenv()

GATEWAY_URL = os.getenv("GATEWAY_URL", "http://localhost:8085/habitUnit/dispatch")
OLLAMA_MODEL = os.getenv("OLLAMA_MODEL", "llama3")

def prescription_to_json(transcription):
    prompt = f"""
Tu es un assistant médical. Voici une ordonnance dictée par un médecin : "{transcription}".
Analyse-la et retourne uniquement un JSON avec les champs suivants, en respectant exactement ces noms :

{{
  "patient": string,
  "diagnostic": string,
  "recommandations": string,
  "descriptionMedications": string,
  "nombreMedications": int,
  "dosageMedications": string,
  "frequenceParJour": int
}}

Si tu ne connais pas une valeur, mets une chaîne vide ("") pour les strings ou 0 pour les entiers.

Réponds uniquement avec ce JSON, sans texte supplémentaire.
"""
    try:
        response = ollama.chat(
            model=OLLAMA_MODEL,
            messages=[{"role": "user", "content": prompt}]
        )
        content = response['message']['content']
        print("🧠 Réponse Ollama:", content)
        return json.loads(content)

    except json.JSONDecodeError as e:
        print("❌ Erreur de parsing JSON :", e)
    except Exception as e:
        print("❌ Erreur lors de l'appel à Ollama :", e)

    return None

def send_to_gateway(json_structured):
    try:
        response = httpx.post(GATEWAY_URL, json=json_structured)
        print("📨 Réponse du Gateway:", response.status_code, response.text)
    except Exception as e:
        print("❌ Erreur lors de l'envoi vers le Gateway :", e)