import os

os.makedirs('public', exist_ok=True)
polyglot_path = 'public/level7_polyglot.png'
base_png_path = 'public/cyber_room.png'

print("Generating textual polyglot PNG...")
with open(polyglot_path, 'wb') as outfile:
    if os.path.exists(base_png_path):
        with open(base_png_path, 'rb') as png:
            outfile.write(png.read())
    else:
        print(f"Base PNG {base_png_path} not found. Using a minimal 1x1 PNG.")
        outfile.write(b'\x89PNG\r\n\x1a\n\x00\x00\x00\rIHDR\x00\x00\x00\x01\x00\x00\x00\x01\x08\x06\x00\x00\x00\x1f\x15\xc4\x89\x00\x00\x00\nIDATx\x9cc\x00\x01\x00\x00\x05\x00\x01\r\n-\xb4\x00\x00\x00\x00IEND\xaeB`\x82')
        
    secret_message = b"\n\n--- VOID SYSTEM MESSAGE ---\nThe password for Phase 7 is: CH1M3R4\n---------------------------\n"
    outfile.write(secret_message)

print(f"Polyglot successfully generated at {polyglot_path}")
