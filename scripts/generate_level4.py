import numpy as np
import scipy.io.wavfile as wav
import os

def generate_spectrogram_audio():
    sample_rate = 44100
    duration = 3.0
    t = np.linspace(0, duration, int(sample_rate * duration))
    
    # Base white noise
    signal = np.random.normal(0, 0.1, len(t))
    
    # 5x5 grid font
    letters = {
        'F': ['11111', '10000', '11110', '10000', '10000'],
        'R': ['11110', '10001', '11110', '10100', '10011'],
        'E': ['11111', '10000', '11110', '10000', '11111'],
        'Q': ['01110', '10001', '10101', '10010', '01101'],
        'U': ['10001', '10001', '10001', '10001', '01110'],
        'N': ['10001', '11001', '10101', '10011', '10001'],
        'C': ['01110', '10000', '10000', '10000', '01110'],
        'Y': ['10001', '10001', '01110', '00100', '00100']
    }
    
    code = "FREQUENCY"
    freqs = [5000, 4000, 3000, 2000, 1000] # Top to bottom rows
    
    def add_tone(start_t, end_t, freq, amp=0.15):
        s_idx = int(start_t * sample_rate)
        e_idx = int(end_t * sample_rate)
        # Add tiny fade in/out to avoid clicks
        window = np.ones(e_idx - s_idx)
        fade_len = int(0.01 * sample_rate)
        if len(window) > 2*fade_len:
            window[:fade_len] = np.linspace(0, 1, fade_len)
            window[-fade_len:] = np.linspace(1, 0, fade_len)
        
        signal[s_idx:e_idx] += amp * window * np.sin(2 * np.pi * freq * t[s_idx:e_idx])

    # Squeezed Time configuration
    start_time = 0.2
    letter_width = 0.1  # much smaller width
    col_duration = 0.015 # extremely fast!
    
    for i, char in enumerate(code):
        if char not in letters: continue
        grid = letters[char]
        
        for col in range(5):
            tone_start = start_time + i * letter_width + col * col_duration
            tone_end = tone_start + col_duration
            for row in range(5):
                if grid[row][col] == '1':
                    add_tone(tone_start, tone_end, freqs[row], 0.15)
                    
    # Normalize signal to 16-bit PCM integer range
    signal = signal / np.max(np.abs(signal))
    signal = np.int16(signal * 32767)
    
    output_path = os.path.join(os.path.dirname(__file__), '..', 'public', 'level4.wav')
    wav.write(output_path, sample_rate, signal)
    print("Wrote Level 4 Audio to", output_path)

if __name__ == '__main__':
    generate_spectrogram_audio()
