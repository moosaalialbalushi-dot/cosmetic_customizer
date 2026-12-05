#!/usr/bin/env python3
"""
Cosmetic Customizer - Ingredient Image Generator
Generates professional ingredient images using Hugging Face (primary) and Leonardo (fallback)

Usage:
    python generate_all_ingredient_images.py
    
Requires:
    - HUGGINGFACE_TOKEN environment variable set
    - Internet connection
    - Python 3.7+ with requests library
"""

import os
import sys
import json
import requests
from pathlib import Path
from time import sleep
from datetime import datetime
import base64

# ============ CONFIGURATION ============
OUTPUT_DIR = Path('/home/hermes/cosmetic_customizer/client/public/images/ingredients')
OUTPUT_DIR.mkdir(parents=True, exist_ok=True)

# API Keys (read from environment)
HF_TOKEN = os.getenv('HUGGINGFACE_TOKEN')
LEONARDO_API_KEY = os.getenv('LEONARDO_API_KEY')

# Hugging Face settings
HF_MODEL = "stabilityai/stable-diffusion-xl-base-1.0"
HF_URL = f"https://api-inference.huggingface.co/models/{HF_MODEL}"

# Leonardo settings
LEONARDO_URL = "https://cloud.leonardo.ai/api/rest/v1/generations"
LEONARDO_MODEL = "sdxl"  # or "stable-diffusion-xl-base" 

# ============ INGREDIENT DATABASE ============
ingredients = [
    # (id, display_name, category, prompt)
    # OMANI FRAGRANCES (Premium - 6 items)
    ('saffron', 'Omani Saffron', 'fragrance', 'Premium golden saffron threads, deep crimson red, luxurious spice, soft studio lighting, product photography, isolated on clean white background, commercial cosmetic ingredient, 4k high detail'),
    ('frankincense', 'Omani Frankincense', 'fragrance', 'Frankincense resin tears, golden amber droplets, aromatic sacred incense, soft diffused lighting, luxury product photography, clean white background, premium cosmetic ingredient'),
    ('rose', 'Omani Rose', 'fragrance', 'Fresh pink damask rose petals with dew drops, soft romantic lighting, elegant botanical photography, isolated on white background, premium cosmetic ingredient, 4k quality'),
    ('oud', 'Omani Oud', 'fragrance', 'Dark oud wood chips, rich dark brown aromatic texture, luxurious incense material, moody soft lighting, premium product photography, clean white background'),
    ('musk', 'Omani Musk', 'fragrance', 'Natural musk botanical essence, soft ethereal powder texture, Arabian perfume ingredient, soft dreamy lighting, luxury cosmetic photography, white background'),
    ('rosemary', 'Omani Rosemary', 'fragrance', 'Fresh rosemary sprigs with vibrant green needle leaves, Mediterranean herb, bright natural lighting, crisp botanical photography, clean white background'),
    
    # BASE OILS (7 items)
    ('shea-butter', 'Shea Butter', 'base', 'Creamy golden ivory shea butter in organic form, rich moisturizing base, smooth texture, clean cosmetic photography, isolated on white background, studio lighting'),
    ('jojoba-oil', 'Jojoba Oil', 'base', 'Golden jojoba oil in elegant glass bottle, liquid gold color, lightweight cosmetic oil, bright product photography, clean white background, commercial quality'),
    ('coconut-oil', 'Coconut Oil', 'base', 'Crystal clear virgin coconut oil with fresh tropical coconut halves, fresh organic product photography, bright natural lighting, clean white background'),
    ('argan-oil', 'Argan Oil', 'base', 'Golden argan oil with Moroccan argan nuts, rich amber color, luxury cosmetic photography, warm soft lighting, isolated on white background, premium quality'),
    ('olive-oil', 'Olive Oil', 'base', 'Extra virgin olive oil with fresh green olives on branch, green-gold hue, Mediterranean product photography, bright natural lighting, clean white background'),
    ('castor-oil', 'Castor Oil', 'base', 'Clear pale yellow castor oil with castor beans and green leaves, botanical product photography, soft natural lighting, clean white background'),
    ('glycerin', 'Glycerin', 'base', 'Pure crystal clear glycerin liquid with beautiful drops, humectant beauty ingredient, clean minimalist photography, bright lighting, white background'),
    
    # ACTIVE BOTANICALS (8 items)
    ('rose-extract', 'Rose Extract', 'active', 'Pink rose petals with beautiful extraction essence dripping, floral botanical extract, elegant cosmetic ingredient photography, soft pink lighting, clean white background'),
    ('green-tea', 'Green Tea Extract', 'active', 'Fresh green tea leaves with matcha powder dusting, antioxidant botanical, bright fresh product photography, vivid green, clean white background'),
    ('aloe-vera', 'Aloe Vera', 'active', 'Fresh aloe vera gel oozing from green aloe leaf, soothing transparent gel texture, bright botanical photography, clean white background, natural lighting'),
    ('chamomile', 'Chamomile', 'active', 'White chamomile flowers with yellow centers, daisy-like calming blooms, soft gentle lighting, botanical product photography, clean white background'),
    ('hyaluronic-acid', 'Hyaluronic Acid', 'active', 'Clear hyaluronic acid serum drops with dew-like gel, hydration molecule visualization, clean cosmetic science photography, bright white background'),
    ('niacinamide', 'Niacinamide', 'active', 'White niacinamide powder crystals, vitamin B3 brightening ingredient, clean minimal product photography, bright studio lighting, white background'),
    ('keratin', 'Keratin', 'active', 'Keratin protein structure, hair strength formula, white pearl powder, cosmetic science photography, clean bright lighting, white background'),
    ('biotin', 'Biotin', 'active', 'Biotin vitamin B7 crystals, hair growth support supplement, white crystalline powder, clean nutritional photography, bright lighting, white background'),
    
    # VITAMINS (5 items)
    ('vitamin-a', 'Vitamin A', 'vitamin', 'Vitamin A retinol golden capsules, skin renewal ingredient, warm amber lighting, cosmetic product photography, clean white background'),
    ('vitamin-b3', 'Vitamin B3', 'vitamin', 'Vitamin B3 niacinamide white powder, skin barrier support, clean nutritional photography, bright white background, studio lighting'),
    ('vitamin-b5', 'Vitamin B5', 'vitamin', 'Panthenol pro-vitamin B5 clear liquid drops, moisturizing ingredient, clean cosmetic photography, bright lighting, white background'),
    ('vitamin-c', 'Vitamin C', 'vitamin', 'Vitamin C ascorbic acid bright white crystals, brightening antioxidant, vivid product photography, clean white background, studio lighting'),
    ('vitamin-e', 'Vitamin E', 'vitamin', 'Vitamin E tocopherol golden capsules, antioxidant beauty oil, warm golden lighting, cosmetic product photography, clean white background'),
    
    # MINERALS (3 items)
    ('zinc-oxide', 'Zinc Oxide', 'mineral', 'White zinc oxide powder, fine mineral sun protection ingredient, clean cosmetic mineral photography, bright lighting, white background'),
    ('magnesium', 'Magnesium', 'mineral', 'Magnesium mineral flakes and crystals, relaxing bath ingredient, clean wellness product photography, bright lighting, white background'),
    ('selenium', 'Selenium', 'mineral', 'Selenium trace element supplement, antioxidant mineral, clean product photography, bright lighting, white background'),
    
    # PHARMACEUTICAL (5 items)
    ('salicylic-acid', 'Salicylic Acid', 'pharmaceutical', 'Salicylic acid white crystalline powder, BHA exfoliant acne treatment, clean cosmetic science photography, white background'),
    ('glycolic-acid', 'Glycolic Acid', 'pharmaceutical', 'Glycolic acid AHA exfoliating crystals, skincare acid ingredient, clean product photography, bright lighting, white background'),
    ('lactic-acid', 'Lactic Acid', 'pharmaceutical', 'Lactic acid clear liquid in dropper, gentle exfoliator AHA, clean skincare ingredient photography, white background'),
    ('ceramides', 'Ceramides', 'pharmaceutical', 'Ceramide molecules and skin barrier lipid cream texture, advanced skincare ingredient, clean cosmetic photography, white background'),
    ('collagen', 'Hydrolyzed Collagen', 'pharmaceutical', 'Collagen peptides white powder, skin firming anti-aging ingredient, clean cosmetic product photography, white background'),
    
    # EXFOLIANTS (7 items)
    ('jojoba-beads', 'Jojoba Beads', 'exfoliant', 'Golden jojoba wax beads, biodegradable round exfoliating spheres, natural scrub ingredient, close-up product photography, white background'),
    ('rice-powder', 'Rice Powder', 'exfoliant', 'Fine white rice powder flour, gentle Asian beauty exfoliant, soft product photography, clean white background'),
    ('oatmeal-powder', 'Oatmeal Powder', 'exfoliant', 'Fine colloidal oatmeal powder, soothing beige exfoliant, gentle skincare ingredient, clean product photography, white background'),
    ('sugar-scrub', 'Sugar Crystals', 'exfoliant', 'Raw brown cane sugar crystals, natural organic exfoliant, sparkling product photography, clean white background'),
    ('salt-scrub', 'Sea Salt Crystals', 'exfoliant', 'Coarse white sea salt crystals, mineral-rich spa exfoliant, bright product photography, clean white background'),
    ('coffee-grounds', 'Coffee Grounds', 'exfoliant', 'Dark roasted coffee grounds, energizing antioxidant exfoliant, rich brown texture, close-up product photography, white background'),
    ('microbeads', 'Microbeads', 'exfoliant', 'Tiny blue synthetic microbeads, round exfoliating spheres, cosmetic ingredient close-up, clean product photography, white background'),
    
    # CLAYS (4 items)
    ('activated-charcoal', 'Activated Charcoal', 'clay', 'Deep black activated charcoal powder, pore cleansing detox powder, dramatic dark powder texture, clean product photography, white background'),
    ('bentonite-clay', 'Bentonite Clay', 'clay', 'Gray-green bentonite volcanic clay powder, deep cleansing spa ingredient, earthy tone product photography, white background'),
    ('kaolin-clay', 'Kaolin Clay', 'clay', 'Fine white kaolin clay powder, china clay gentle cleansing, soft white powder texture, clean product photography, white background'),
    ('dead-sea-mud', 'Dead Sea Mud', 'clay', 'Dark gray Dead Sea mineral mud, therapeutic spa ingredient, rich smooth texture, clean product photography, white background'),
    
    # SURFACTANTS (6 items)
    ('sls-alternative', 'Sodium Coco Sulfate', 'surfactant', 'White sodium coco sulfate granules, natural foaming surfactant, clean cleansing agent powder, product photography, white background'),
    ('cocamidopropyl', 'Cocamidopropyl Betaine', 'surfactant', 'Clear cocamidopropyl betaine liquid surfactant, mild cleansing agent, clean cosmetic ingredient, product photography, white background'),
    ('decyl-glucoside', 'Decyl Glucoside', 'surfactant', 'Clear decyl glucoside plant-derived surfactant, gentle natural cleanser, clean cosmetic photography, white background'),
    ('sodium-lauryl', 'Sodium Lauryl', 'surfactant', 'White sodium lauryl sulfoacetate powder, eco-friendly surfactant SLSA, clean cleansing powder, product photography, white background'),
    ('enzymes', 'Cleaning Enzymes', 'surfactant', 'White enzyme powder granules, stain removal cleaning enzymes, laundry active ingredient, clean product photography, white background'),
    ('citric-acid', 'Citric Acid', 'surfactant', 'White citric acid crystals, natural descaler and preservative, food grade ingredient, clean product photography, white background'),
    
    # INTERNATIONAL FRAGRANCES (11 items)
    ('lavender', 'French Lavender', 'fragrance', 'Purple French lavender flower stems, fragrant herbal blooms, soft Provence purple tones, botanical photography, clean white background'),
    ('jasmine', 'Egyptian Jasmine', 'fragrance', 'White Egyptian jasmine star-shaped flowers, exotic night-blooming fragrance, soft lighting, botanical product photography, white background'),
    ('sandalwood', 'Indian Sandalwood', 'fragrance', 'Red Indian sandalwood chips and heartwood pieces, aromatic sacred wood, warm lighting, botanical ingredient photography, white background'),
    ('vanilla', 'Madagascar Vanilla', 'fragrance', 'Madagascar vanilla pods and beans, brown aromatic spice, sweet fragrant ingredient, warm lighting, product photography, white background'),
    ('citrus', 'Italian Citrus', 'fragrance', 'Bright Italian oranges and lemons, Mediterranean citrus fruits, vibrant fresh yellow and orange, product photography, white background'),
    ('bergamot', 'Bergamot', 'fragrance', 'Yellow-green bergamot fruit, Italian citrus Earl Grey tea ingredient, fresh Mediterranean lighting, clean white background'),
    ('patchouli', 'Patchouli', 'fragrance', 'Dark green Indonesian patchouli leaves, earthy musky scented herb, exotic botanical photography, clean white background'),
    ('tea-tree', 'Tea Tree', 'fragrance', 'Australian tea tree leaves, Melaleuca alternifolia, medicinal green leaves, fresh natural lighting, botanical photography, white background'),
    ('eucalyptus', 'Eucalyptus', 'fragrance', 'Silver-green Australian eucalyptus leaves, blue gum tree, refreshing aromatic, natural botanical photography, white background'),
    ('mint', 'Moroccan Mint', 'fragrance', 'Fresh Moroccan mint leaves, spearmint and peppermint green herb, refreshing vibrant lighting, botanical photography, white background'),
    ('lemon', 'Fresh Lemon', 'fragrance', 'Bright yellow fresh lemons, Mediterranean citrus fruit, clean fresh scent, vibrant natural lighting, clean white background'),
]


# ============ GENERATION FUNCTIONS ============

def generate_hf_image(prompt, filename):
    """Generate image using Hugging Face Inference API"""
    if not HF_TOKEN:
        print("    ⚠️  HUGGINGFACE_TOKEN not set, skipping HF")
        return False
    
    headers = {
        "Authorization": f"Bearer {HF_TOKEN}",
        "Content-Type": "application/json"
    }
    
    payload = {
        "inputs": prompt,
        "parameters": {
            "width": 1024,
            "height": 1024,
            "num_inference_steps": 30,
            "guidance_scale": 7.5
        }
    }
    
    try:
        response = requests.post(HF_URL, headers=headers, json=payload, timeout=120)
        
        if response.status_code == 200 and len(response.content) > 100:
            filepath = OUTPUT_DIR / filename
            with open(filepath, 'wb') as f:
                f.write(response.content)
            return True
        else:
            print(f"    ⚠️  HF failed: {response.status_code}, size: {len(response.content)}")
            return False
            
    except Exception as e:
        print(f"    ⚠️  HF error: {str(e)[:60]}")
        return False


def generate_leonardo_image(prompt, filename):
    """Generate image using Leonardo AI API"""
    if not LEONARDO_API_KEY:
        print("    ⚠️  LEONARDO_API_KEY not set, skipping Leonardo")
        return False
    
    headers = {
        "Authorization": f"Bearer {LEONARDO_API_KEY}",
        "Content-Type": "application/json"
    }
    
    payload = {
        "prompt": prompt,
        "modelId": LEONARDO_MODEL,
        "width": 1024,
        "height": 1024,
        "num_images": 1,
        "guidance_scale": 7
    }
    
    try:
        response = requests.post(LEONARDO_URL, headers=headers, json=payload, timeout=120)
        
        if response.status_code == 200:
            data = response.json()
            # Leonardo returns a generation ID, need to poll for results
            generation_id = data.get('sdGenerationJob', {}).get('generationId')
            if not generation_id:
                return False
            
            # Poll for completed generation
            for attempt in range(30):  # 60 seconds max wait
                sleep(2)
                poll_url = f"https://cloud.leonardo.ai/api/rest/v1/generations/{generation_id}"
                poll_response = requests.get(poll_url, headers=headers, timeout=30)
                
                if poll_response.status_code == 200:
                    poll_data = poll_response.json()
                    images = poll_data.get('generations_by_pk', {}).get('generated_images', [])
                    if images:
                        # Download the first image
                        image_url = images[0].get('url')
                        if image_url:
                            img_response = requests.get(image_url, timeout=60)
                            if img_response.status_code == 200:
                                filepath = OUTPUT_DIR / filename
                                with open(filepath, 'wb') as f:
                                    f.write(img_response.content)
                                return True
                        break
            return False
        else:
            print(f"    ⚠️  Leonardo failed: {response.status_code}")
            return False
            
    except Exception as e:
        print(f"    ⚠️  Leonardo error: {str(e)[:60]}")
        return False


# ============ MAIN EXECUTION ============

def main():
    print("=" * 70)
    print("🎨 COSMETIC CUSTOMIZER - INGREDIENT IMAGE GENERATOR")
    print("=" * 70)
    print(f"\n📁 Output Directory: {OUTPUT_DIR}")
    print(f"🔑 Hugging Face Token: {'✅ Set' if HF_TOKEN else '❌ Not Set'}")
    print(f"🔑 Leonardo Key: {'✅ Set' if LEONARDO_API_KEY else '❌ Not Set'}")
    print(f"🧪 Total Ingredients: {len(ingredients)}")
    print()
    
    if not HF_TOKEN and not LEONARDO_API_KEY:
        print("⚠️  WARNING: No API keys set! Set HUGGINGFACE_TOKEN and/or LEONARDO_API_KEY")
        print("    Example: export HUGGINGFACE_TOKEN=hf_...")
        sys.exit(1)
    
    generated = 0
    failed = []
    skipped = 0
    
    for i, (id, name, category, prompt) in enumerate(ingredients):
        filename = f"{id}.jpg"
        filepath = OUTPUT_DIR / filename
        
        # Skip already generated
        if filepath.exists():
            print(f"⏭️  [{i+1}/{len(ingredients)}] SKIP (exists): {name}")
            skipped += 1
            continue
        
        print(f"\n🎨 [{i+1}/{len(ingredients)}] Generating: {name} ({category})")
        
        # Try Hugging Face first
        success = False
        if HF_TOKEN:
            print(f"    🔵 Trying Hugging Face...")
            success = generate_hf_image(prompt, filename)
            if success:
                print(f"    ✅ Hugging Face SUCCESS")
            else:
                print(f"    ❌ Hugging Face failed")
        
        # Fallback to Leonardo
        if not success and LEONARDO_API_KEY:
            print(f"    🟠 Trying Leonardo fallback...")
            success = generate_leonardo_image(prompt, filename)
            if success:
                print(f"    ✅ Leonardo SUCCESS")
            else:
                print(f"    ❌ Leonardo failed")
        
        if success:
            generated += 1
        else:
            failed.append((id, name, prompt))
            print(f"    ❌ FAILED: {name}")
        
        # Rate limiting
        sleep(1)
    
    # Summary
    print("\n" + "=" * 70)
    print("📊 GENERATION SUMMARY")
    print("=" * 70)
    print(f"  ✅ Generated:     {generated}")
    print(f"  ⏭️  Skipped:      {skipped}")
    print(f"  ❌ Failed:        {len(failed)}")
    print(f"  📦 Total:        {len(ingredients)}")
    
    if failed:
        print(f"\n📋 FAILED ITEMS ({len(failed)}):")
        for id, name, _ in failed:
            print(f"   - {name} ({id})")
        
        # Save failed list for retry
        failed_file = OUTPUT_DIR.parent / 'failed_ingredient_images.json'
        with open(failed_file, 'w') as f:
            json.dump([{'id': id, 'name': name, 'prompt': prompt} for id, name, prompt in failed], f, indent=2)
        print(f"\n💾 Saved failed list to: {failed_file}")
    
    print(f"\n🎯 Complete! Check: {OUTPUT_DIR}")


if __name__ == "__main__":
    main()
