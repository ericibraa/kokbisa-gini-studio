import base64
import json
import os
from dotenv import load_dotenv
from google import genai

ROOT_DIR = os.path.abspath(os.path.join(os.path.dirname(__file__), ".."))
VOICES_PATH = os.path.join(ROOT_DIR, "src", "episodes", "kar-voices.json")


def main() -> None:
    load_dotenv(os.path.join(ROOT_DIR, ".env"))
    assert os.environ.get("GEMINI_API_KEY"), "GEMINI_API_KEY missing in .env"

    client = genai.Client(http_options={"api_version": "v1beta"})

    voices_map: dict[str, str] = {
        "Narator": "id-id-podcaster-1",
        "Lole": "id-id-assistant-1",
    }
    if os.path.isfile(VOICES_PATH):
        with open(VOICES_PATH, "r", encoding="utf-8") as f:
            voices_map = json.load(f)

    specs = [
        (
            "Pak Hendra",
            "KAR Pak Hendra Boss",
            "A mature Indonesian male manager in his late 30s with a natural Jakarta accent. Deep, smooth, warm baritone voice that sounds polished, friendly, and subtly persuasive.",
            "id-id-podcaster-3",
        ),
        (
            "Ijal",
            "KAR Ijal Mascot",
            "A youthful Indonesian male office employee in his early 20s with a casual Jakarta accent. Bright, friendly, light tenor pitch, earnest and enthusiastic.",
            "id-id-podcaster-1",
        ),
        (
            "Raka",
            "KAR Raka Friendly Newbie",
            "A polite, upbeat Indonesian male new team lead in his mid-20s with a natural Jakarta accent. Smooth, welcoming, warm tenor pitch that sounds genuinely cheerful and respectful.",
            "id-id-podcaster-1",
        ),
        (
            "Direktur",
            "KAR Direktur Executive",
            "An authoritative, mature Indonesian male corporate director in his late 40s with a natural Jakarta accent. Calm, firm, commanding baritone voice that sounds composed and untouchable.",
            "id-id-podcaster-3",
        ),
        (
            "Klien",
            "KAR Klien PT Nusantara",
            "A sharp, stern, assertive Indonesian male corporate client executive in his 40s with a clear Jakarta accent. Crisp, loud, urgent executive tone expressing strict dissatisfaction in a business meeting.",
            "id-id-podcaster-3",
        ),
    ]

    for role, display_name, prompt_desc, fallback_id in specs:
        if role in voices_map and voices_map[role]:
            print(f"[KEEP] {role} -> {voices_map[role]}")
            continue
        try:
            created = client.voices.create(
                store=True,
                voice={
                    "model": "gemini-3.8-flash-tts",
                    "type": "prompted",
                    "display_name": display_name,
                    "gender": "male",
                    "language_code": "id-ID",
                    "prompted": {"input": prompt_desc},
                },
            )
            voices_map[role] = created.id
            print(f"[CREATED] {role} -> {created.id}")

            # Test Indonesian line via flash-lite-tts so zero flash-tts RPD quota is spent on smoke testing
            test = client.interactions.create(
                model="gemini-3.8-flash-lite-tts",
                input=[
                    {
                        "type": "user_input",
                        "content": [
                            {
                                "type": "text",
                                "text": "Ya udah, gak usah saling salahin. Kita kan satu keluarga.",
                                "annotations": [
                                    {"type": "speech_metadata", "style": "Calm, firm, authoritative Indonesian corporate director"}
                                ],
                            }
                        ],
                    }
                ],
                response_format={"type": "audio"},
                generation_config={"speech_config": [{"voice": created.id}]},
            )
            prev_path = os.path.join(ROOT_DIR, "branding", f"{role.lower().replace(' ', '_')}_test.wav")
            with open(prev_path, "wb") as tf:
                tf.write(base64.b64decode(test.output_audio.data))
            print(f"[TEST SAVED] {prev_path}")
        except Exception as exc:
            print(f"[FALLBACK] Could not create custom voice for {role} ({exc}); using {fallback_id}")
            voices_map[role] = fallback_id

    os.makedirs(os.path.dirname(VOICES_PATH), exist_ok=True)
    with open(VOICES_PATH, "w", encoding="utf-8") as f:
        json.dump(voices_map, f, indent=2, ensure_ascii=False)
    print(f"Saved KAR voice lineup to {VOICES_PATH}: {voices_map}")


if __name__ == "__main__":
    main()
