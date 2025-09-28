import speech_recognition as sr
import threading

recognizer = sr.Recognizer()
microphone = sr.Microphone()
stop_listening = None
lock = threading.Lock()
is_recording = False

# Callback à définir dans main.py
on_transcription_callback = None

def callback(recognizer, audio):
    global is_recording
    if not is_recording:
        return

    try:
        text = recognizer.recognize_google(audio, language="fr-FR")
        print("✅ Transcription continue :", text)
        if on_transcription_callback:
            on_transcription_callback(text)
    except sr.UnknownValueError:
        print("❌ Impossible de reconnaître la voix.")
    except Exception as e:
        print(f"❌ Erreur reconnaissance : {e}")

def calibrate_microphone():
    with microphone as source:
        print("Calibrage bruit ambiant...")
        recognizer.adjust_for_ambient_noise(source)

def open_microphone():
    global is_recording, stop_listening
    with lock:
        if is_recording:
            print("🎤 Microphone déjà ouvert.")
            return
        is_recording = True

    calibrate_microphone()  # Calibrage avant d'écouter

    stop_listening = recognizer.listen_in_background(microphone, callback)
    print("🎤 Microphone ouvert et écoute continue démarrée.")

def close_microphone():
    global is_recording, stop_listening
    with lock:
        if not is_recording:
            print("🎤 Microphone déjà fermé.")
            return
        is_recording = False
    if stop_listening:
        stop_listening(wait_for_stop=False)
        stop_listening = None
    print("🎤 Microphone fermé et écoute arrêtée.")