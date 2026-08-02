from PIL import Image
import os

def remove_bg(input_path, output_path):
    try:
        img = Image.open(input_path).convert("RGBA")
        datas = img.getdata()
        
        new_data = []
        for item in datas:
            # Check if the pixel is near white (R,G,B > 220)
            if item[0] > 220 and item[1] > 220 and item[2] > 220:
                # To counter white fringing around edges, make near-whites partially transparent too possibly.
                # However, a hard cut is simpler. A gentle threshold.
                if item[0] > 245 and item[1] > 245 and item[2] > 245:
                    new_data.append((255, 255, 255, 0))
                else:
                    # Semi transparent border
                    alpha = int((255 - item[0]) * 3) # approximation
                    new_data.append((item[0], item[1], item[2], min(alpha, 255)))
            else:
                new_data.append(item)
                
        img.putdata(new_data)
        img.save(output_path, "PNG")
        print("Background removed.")
    except Exception as e:
        print(f"Error: {e}")

if __name__ == "__main__":
    logo_path = r"E:\موقع OJI\assets\images\logo.png"
    if os.path.exists(logo_path):
        remove_bg(logo_path, logo_path)
    else:
        print("Logo not found.")
