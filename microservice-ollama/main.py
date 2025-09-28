import tkinter as tk
import utils
import ollama_service

def handle_transcription(text):
    json_structured = ollama_service.prescription_to_json(text)
    if json_structured:
        ollama_service.send_to_gateway(json_structured)

def start_pipeline():
    print("Bouton Ouvrir Microphone cliqué")
    utils.on_transcription_callback = handle_transcription
    utils.open_microphone()

def stop_pipeline():
    print("Bouton Fermer Microphone cliqué")
    utils.close_microphone()

if __name__ == "__main__":
    root = tk.Tk()
    root.title("Contrôle du Microphone")

    start_button = tk.Button(root, text="🎤 Ouvrir Microphone", command=start_pipeline, bg="green", fg="white")
    start_button.pack(pady=10)

    stop_button = tk.Button(root, text="❌ Fermer Microphone", command=stop_pipeline, bg="red", fg="white")
    stop_button.pack(pady=10)

    root.mainloop()