import os
import math
from PIL import Image, ImageDraw, ImageFont, ImageFilter

def create_hd_rules():
    # 4K target asset size: 1668 x 2508 (high resolution 6x of 278x418)
    W, H = 1668, 2508
    img = Image.new('RGBA', (W, H), (0, 0, 0, 0))
    
    # Fonts
    cinzel_path = 'Cinzel.ttf' if os.path.exists('Cinzel.ttf') else 'C:/Windows/Fonts/georgiab.ttf'
    rajdhani_bold_path = 'Rajdhani-Bold.ttf' if os.path.exists('Rajdhani-Bold.ttf') else 'C:/Windows/Fonts/arialbd.ttf'
    rajdhani_semi_path = 'Rajdhani-SemiBold.ttf' if os.path.exists('Rajdhani-SemiBold.ttf') else 'C:/Windows/Fonts/arial.ttf'
    
    font_title_top = ImageFont.truetype(cinzel_path, 68)
    font_title_main = ImageFont.truetype(cinzel_path, 88)
    font_how_to = ImageFont.truetype(cinzel_path, 64)
    font_step_num = ImageFont.truetype(cinzel_path, 54)
    font_step_text = ImageFont.truetype(rajdhani_bold_path, 56)
    font_step_sub = ImageFont.truetype(rajdhani_semi_path, 48)
    font_footer = ImageFont.truetype(cinzel_path, 48)
    
    # 1. Background Panel with subtle ornate dark gradient and border
    pad = 32
    panel_draw = ImageDraw.Draw(img)
    
    # Base rounded rect background
    # Gradient background
    bg = Image.new('RGBA', (W, H), (0, 0, 0, 0))
    bg_draw = ImageDraw.Draw(bg)
    for y in range(pad, H - pad):
        factor = (y - pad) / (H - 2 * pad)
        # dark temple charcoal obsidian with faint teal tint in middle and deep red-ember at bottom
        r = int(10 + factor * 8)
        g = int(14 + (1 - factor) * 8)
        b = int(22 + (1 - factor) * 14)
        bg_draw.line([(pad, y), (W - pad, y)], fill=(r, g, b, 250))
    
    # Mask to rounded rectangle
    mask = Image.new('L', (W, H), 0)
    mask_draw = ImageDraw.Draw(mask)
    mask_draw.rounded_rectangle([pad, pad, W - pad, H - pad], radius=48, fill=255)
    img.paste(bg, (0, 0), mask)
    
    draw = ImageDraw.Draw(img)
    
    # 2. Outer Ornate Golden Borders
    # Outer gold border
    draw.rounded_rectangle([pad, pad, W - pad, H - pad], radius=48, outline=(190, 150, 70, 220), width=6)
    # Inner gold filigree line
    draw.rounded_rectangle([pad + 16, pad + 16, W - pad - 16, H - pad - 16], radius=38, outline=(120, 95, 45, 160), width=2)
    # Highlight corner accents
    corner_size = 60
    for cx, cy in [(pad+16, pad+16), (W-pad-16, pad+16), (pad+16, H-pad-16), (W-pad-16, H-pad-16)]:
        draw.rectangle([cx - 4, cy - 4, cx + 4, cy + 4], fill=(240, 200, 100, 255))
    
    # 3. Header Section (Header Banner)
    header_h = 360
    # Header backdrop
    header_bg = Image.new('RGBA', (W - 2*pad - 32, header_h), (16, 24, 36, 230))
    img.paste(header_bg, (pad + 16, pad + 16))
    
    # Divider line under header
    draw.line([(pad + 40, pad + 16 + header_h), (W - pad - 40, pad + 16 + header_h)], fill=(190, 150, 70, 220), width=3)
    draw.line([(pad + 60, pad + 16 + header_h + 4), (W - pad - 60, pad + 16 + header_h + 4)], fill=(100, 80, 40, 120), width=1)
    
    # Top banner text
    text_lost_astras = "THE LOST ASTRAS"
    bbox_top = font_title_top.getbbox(text_lost_astras)
    tw_top = bbox_top[2] - bbox_top[0]
    draw.text(((W - tw_top) / 2, pad + 60), text_lost_astras, font=font_title_top, fill=(212, 180, 110, 255))
    
    text_glass_bridge = "GLASS BRIDGE CHALLENGE"
    bbox_main = font_title_main.getbbox(text_glass_bridge)
    tw_main = bbox_main[2] - bbox_main[0]
    # Gold glowing shadow
    draw.text(((W - tw_main) / 2 + 2, pad + 160 + 2), text_glass_bridge, font=font_title_main, fill=(0, 0, 0, 220))
    draw.text(((W - tw_main) / 2, pad + 160), text_glass_bridge, font=font_title_main, fill=(255, 235, 175, 255))
    
    text_how_to = "✦ HOW TO PLAY ✦"
    bbox_how = font_how_to.getbbox(text_how_to)
    tw_how = bbox_how[2] - bbox_how[0]
    draw.text(((W - tw_how) / 2, pad + 270), text_how_to, font=font_how_to, fill=(0, 240, 255, 255))
    
    # 4. Helper function to draw 3D perspective glass tile
    def draw_3d_glass_tile(d, cx, cy, w, h, is_safe):
        # 3D isometric/perspective glass slab
        top_pts = [
            (cx - w//2, cy - h//4),
            (cx, cy - h//2),
            (cx + w//2, cy - h//4),
            (cx, cy)
        ]
        front_left = [
            (cx - w//2, cy - h//4),
            (cx, cy),
            (cx, cy + h//3),
            (cx - w//2, cy + h//3 - h//4)
        ]
        front_right = [
            (cx, cy),
            (cx + w//2, cy - h//4),
            (cx + w//2, cy + h//3 - h//4),
            (cx, cy + h//3)
        ]
        
        if is_safe:
            top_fill = (0, 180, 230, 220)
            edge_col = (0, 245, 255, 255)
            glow_col = (0, 220, 255, 90)
            fl_fill = (0, 110, 170, 230)
            fr_fill = (0, 140, 200, 230)
        else:
            top_fill = (220, 40, 60, 220)
            edge_col = (255, 70, 90, 255)
            glow_col = (255, 50, 70, 90)
            fl_fill = (150, 20, 40, 230)
            fr_fill = (180, 30, 50, 230)
        
        # Subtle glow
        d.polygon(top_pts, fill=top_fill)
        d.polygon(front_left, fill=fl_fill)
        d.polygon(front_right, fill=fr_fill)
        
        # Crisp neon glowing borders
        d.line(top_pts + [top_pts[0]], fill=edge_col, width=4)
        d.line(front_left + [front_left[0]], fill=edge_col, width=3)
        d.line(front_right + [front_right[0]], fill=edge_col, width=3)
        
        # Highlight gloss across top facet
        gloss = [
            (cx - w//4, cy - h//4),
            (cx, cy - h//2 + 6),
            (cx + w//8, cy - h//3),
            (cx - w//8, cy - h//6)
        ]
        d.polygon(gloss, fill=(255, 255, 255, 80))

    # Helper function to draw circular step badge with number
    def draw_step_badge(d, cx, cy, num_str):
        r = 38
        d.ellipse([cx - r, cy - r, cx + r, cy + r], fill=(16, 24, 38, 255), outline=(190, 150, 70, 255), width=4)
        bbox = font_step_num.getbbox(num_str)
        bw = bbox[2] - bbox[0]
        bh = bbox[3] - bbox[1]
        d.text((cx - bw / 2, cy - bh / 2 - 6), num_str, font=font_step_num, fill=(240, 210, 130, 255))

    # Helper function for section box
    def draw_section_card(d, x, y, w, h):
        card_bg = Image.new('RGBA', (w, h), (12, 18, 28, 190))
        img.paste(card_bg, (x, y))
        d.rounded_rectangle([x, y, x + w, y + h], radius=24, outline=(70, 85, 110, 140), width=2)
        d.rounded_rectangle([x + 4, y + 4, x + w - 4, y + h - 4], radius=20, outline=(190, 150, 70, 70), width=1)

    # ═══════════ STEP 1: OBSERVE THE PATTERN ═══════════
    card_w = W - 2*pad - 64
    s1_y = pad + header_h + 36
    s1_h = 440
    draw_section_card(draw, pad + 32, s1_y, card_w, s1_h)
    draw_step_badge(draw, pad + 100, s1_y + 80, "1")
    
    draw.text((pad + 170, s1_y + 55), "Look carefully at the pattern.", font=font_step_text, fill=(255, 255, 255, 255))
    draw.text((pad + 170, s1_y + 125), "Each row has only ONE safe tempered glass tile.", font=font_step_sub, fill=(160, 185, 210, 240))
    
    # 4 tiles in a row preview: [Safe Blue, Dangerous Red, Safe Blue, Dangerous Red] with glowing indicators
    t_y = s1_y + 290
    spacing = card_w // 5
    for idx, (is_safe, lbl) in enumerate([(False, "Trap"), (True, "Safe Tile"), (False, "Trap"), (False, "Trap")]):
        tx = pad + 32 + (idx + 1) * spacing
        draw_3d_glass_tile(draw, tx, t_y, 160, 95, is_safe)
        
        # Label below tile
        font_sub_t = font_step_sub
        col = (0, 240, 255, 255) if is_safe else (255, 80, 100, 200)
        t_box = font_sub_t.getbbox(lbl)
        tw = t_box[2] - t_box[0]
        draw.text((tx - tw / 2, t_y + 48), lbl, font=font_sub_t, fill=col)

    # ═══════════ STEP 2: SAFE JUMP MECHANISM ═══════════
    s2_y = s1_y + s1_h + 30
    s2_h = 450
    draw_section_card(draw, pad + 32, s2_y, card_w, s2_h)
    draw_step_badge(draw, pad + 100, s2_y + 80, "2")
    
    draw.text((pad + 170, s2_y + 55), "Jump on the correct glass tile.", font=font_step_text, fill=(255, 255, 255, 255))
    draw.text((pad + 170, s2_y + 125), "Tempered blue tiles hold your weight firmly.", font=font_step_sub, fill=(160, 185, 210, 240))
    draw.text((pad + 170, s2_y + 185), "✦ Resonant blue glow confirms a safe landing.", font=font_step_sub, fill=(0, 230, 255, 255))
    
    # Large glowing safe tile graphic with checkmark
    tile_s2_x = W // 2
    tile_s2_y = s2_y + 315
    draw_3d_glass_tile(draw, tile_s2_x, tile_s2_y, 280, 140, is_safe=True)
    # Checkmark badge
    draw.text((tile_s2_x - 30, tile_s2_y - 120), "✓", font=font_how_to, fill=(0, 255, 180, 255))

    # ═══════════ STEP 3: TRAP TILE WARNING ═══════════
    s3_y = s2_y + s2_h + 30
    s3_h = 470
    draw_section_card(draw, pad + 32, s3_y, card_w, s3_h)
    draw_step_badge(draw, pad + 100, s3_y + 80, "3")
    
    draw.text((pad + 170, s3_y + 55), "If you choose the wrong tile...", font=font_step_text, fill=(255, 110, 125, 255))
    draw.text((pad + 170, s3_y + 125), "Fragile red glass shatters instantly upon contact!", font=font_step_sub, fill=(255, 180, 190, 240))
    draw.text((pad + 170, s3_y + 185), "⚠ You will plummet straight into the molten lava abyss.", font=font_step_sub, fill=(255, 90, 110, 255))
    
    # Large dangerous red fractured glass tile
    tile_s3_x = W // 2
    tile_s3_y = s3_y + 330
    draw_3d_glass_tile(draw, tile_s3_x, tile_s3_y, 280, 140, is_safe=False)
    # Fracture lines across red tile
    draw.line([(tile_s3_x - 70, tile_s3_y - 30), (tile_s3_x + 10, tile_s3_y), (tile_s3_x + 60, tile_s3_y + 35)], fill=(255, 255, 255, 230), width=4)
    draw.line([(tile_s3_x + 10, tile_s3_y), (tile_s3_x + 40, tile_s3_y - 45)], fill=(255, 255, 255, 200), width=3)
    draw.line([(tile_s3_x + 10, tile_s3_y), (tile_s3_x - 30, tile_s3_y + 40)], fill=(255, 255, 255, 200), width=3)
    # Cross mark
    draw.text((tile_s3_x - 26, tile_s3_y - 120), "✕", font=font_how_to, fill=(255, 70, 90, 255))

    # ═══════════ STEP 4 / FOOTER: THE BRIDGE PATTERN IS CONSTANT ═══════════
    s4_y = s3_y + s3_h + 30
    s4_h = 240
    draw_section_card(draw, pad + 32, s4_y, card_w, s4_h)
    
    footer_text1 = "STAY FOCUSED — ONE WRONG STEP ENDS IT!"
    bbox_f1 = font_footer.getbbox(footer_text1)
    tw_f1 = bbox_f1[2] - bbox_f1[0]
    draw.text(((W - tw_f1) / 2, s4_y + 45), footer_text1, font=font_footer, fill=(255, 220, 120, 255))
    
    footer_text2 = "The safe bridge path NEVER changes across attempts. Record and remember!"
    bbox_f2 = font_step_sub.getbbox(footer_text2)
    tw_f2 = bbox_f2[2] - bbox_f2[0]
    draw.text(((W - tw_f2) / 2, s4_y + 130), footer_text2, font=font_step_sub, fill=(180, 205, 230, 240))
    
    # Save the generated asset
    output_path = 'assets/instruction_box.png'
    img.save(output_path, 'PNG', optimize=True)
    print(f"High-resolution rules asset saved to {output_path} ({W}x{H})")

if __name__ == '__main__':
    create_hd_rules()

