from PIL import Image, ImageDraw
import os

def create_image():
    # letters dict for ECLIPSE
    # 5x5 grid font
    letters = {
        'E': ['11111', '10000', '11110', '10000', '11111'],
        'C': ['01110', '10000', '10000', '10000', '01110'],
        'L': ['10000', '10000', '10000', '10000', '11111'],
        'I': ['01110', '00100', '00100', '00100', '01110'],
        'P': ['11110', '10001', '11110', '10000', '10000'],
        'S': ['01111', '10000', '01110', '00001', '11110']
    }
    
    code = "ECLIPSE"
    
    width = 850
    height = 300
    # Very dark gray background
    bg_color = (2, 2, 2)
    # Text color slightly lighter
    text_color = (6, 6, 6)
    
    img = Image.new('RGB', (width, height), color=bg_color)
    d = ImageDraw.Draw(img)
    
    start_x = 50
    start_y = 100
    block_size = 15
    spacing = 3
    
    for i, char in enumerate(code):
        if char not in letters: continue
        grid = letters[char]
        
        for row in range(5):
            for col in range(5):
                if grid[row][col] == '1':
                    x1 = start_x + (i * (6 * block_size + 6 * spacing)) + col * (block_size + spacing)
                    y1 = start_y + row * (block_size + spacing)
                    x2 = x1 + block_size
                    y2 = y1 + block_size
                    d.rectangle([x1, y1, x2, y2], fill=text_color)
    
    # Let's add noise over the whole image to make it harder just locally?
    # No, brightness text relies on difference.
    
    output_path = os.path.join(os.path.dirname(__file__), '..', 'public', 'level1.png')
    img.save(output_path)
    print("Wrote Level 1 Image to", output_path)

if __name__ == '__main__':
    create_image()
