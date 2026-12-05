#!/usr/bin/env python3
"""Generate ingredient images for cosmetic customizer using Hugging Face and Leonardo"""

import os
import sys
import requests
from pathlib import Path
from time import sleep

# Ingredients to generate (id, name, prompt description)
ingredients = [
    # Omani Fragrances (Premium)
    ('saffron', 'Omani Saffron', 'premium saffron threads, golden crimson color, soft lighting, luxury product photography, white background, 4k high quality'),
    ('frankincense', 'Omani Frankincense', 'frankincense resin tears, golden amber droplets, aromatic smoke wisps, luxury product photography, white background'),
    ('rose', 'Omani Rose', 'pink damask rose petals, fresh dew drops, soft elegant lighting, luxury botanical photography, white background'),
    ('oud', 'Omani Oud', 'dark oud wood chips, rich aromatic texture, luxury incense material, product photography, white background'),
    ('musk', 'Omani Musk', 'musk botanical essence, soft powdery texture, Arabian perfume ingredient, luxury product photography'),
    ('rosemary', 'Omani Rosemary', 'fresh rosemary sprigs, vibrant green needles, Mediterranean herb, botanical photography, white background'),
    
    # Base Oils
    ('shea-butter', 'Shea Butter', 'creamy shea butter, golden ivory color, natural moisturizing cream, product photography, white background'),
    ('jojoba-oil', 'Jojoba Oil', 'golden jojoba oil in glass bottle, liquid gold color, cosmetic oil photography, white background'),
    ('coconut-oil', 'Coconut Oil', 'virgin coconut oil, crystal clear white, tropical coconut halves, fresh product photography'),
    ('argan-oil', 'Argan Oil', 'golden argan oil, Moroccan argan nuts, rich amber color, luxury cosmetic photography, white background'),
    ('olive-oil', 'Olive Oil', 'extra virgin olive oil, green-gold hue, fresh olives branch, Mediterranean product photography'),
    ('castor-oil', 'Castor Oil', 'castor oil, castor beans plant, clear pale yellow liquid, botanical product photography'),
    ('glycerin', 'Glycerin', 'pure glycerin liquid, crystal clear drops, humectant beauty ingredient, clean product photography'),
    
    # Active Botanicals
    ('rose-extract', 'Rose Extract', 'rose petals with extraction essence, pink botanical extract, floral cosmetic ingredient, white background'),
    ('green-tea', 'Green Tea Extract', 'green tea leaves, matcha powder, antioxidant botanical, fresh product photography, white background'),
    ('aloe-vera', 'Aloe Vera', 'fresh aloe vera gel, green aloe leaves, soothing gel texture, botanical product photography'),
    ('chamomile', 'Chamomile', 'white chamomile flowers, daisy-like blooms, calming herbal ingredient, botanical photography, white background'),
    ('hyaluronic-acid', 'Hyaluronic Acid', 'hyaluronic acid serum, clear gel drops, hydration molecule, cosmetic science photography'),
    ('niacinamide', 'Niacinamide', 'niacinamide powder, vitamin B3 crystals, brightening cosmetic ingredient, product photography'),
    ('keratin', 'Keratin', 'keratin protein structure, hair strength formula, white powder, cosmetic science photography'),
    ('biotin', 'Biotin', 'biotin vitamin B7, hair growth support, white crystalline powder, supplement photography'),
    
    # Vitamins
    ('vitamin-a', 'Vitamin A', 'vitamin A retinol, golden capsules, skin renewal ingredient, cosmetic product photography'),
    ('vitamin-b3', 'Vitamin B3 Niacin', 'vitamin B3 niacinamide, skin barrier support, white powder, nutritional supplement photography'),
    ('vitamin-b5', 'Vitamin B5 Panthenol', 'panthenol pro-vitamin B5, moisturizing ingredient, clear liquid, cosmetic product photography'),
    ('vitamin-c', 'Vitamin C', 'vitamin C ascorbic acid, brightening crystals, white powder, antioxidant photography, white background'),
    ('vitamin-e', 'Vitamin E', 'vitamin E tocopherol, golden capsules, antioxidant oil, cosmetic product photography, white background'),
    
    # Minerals
    ('zinc-oxide', 'Zinc Oxide', 'zinc oxide powder, white mineral powder, sun protection ingredient, cosmetic mineral photography'),
    ('magnesium', 'Magnesium', 'magnesium flakes, mineral crystals, relaxing bath ingredient, wellness product photography'),
    ('selenium', 'Selenium', 'selenium mineral, trace element supplement, antioxidant mineral, product photography'),
    
    # Pharmaceutical
    ('salicylic-acid', 'Salicylic Acid', 'salicylic acid crystals, BHA exfoliant, white crystalline powder, acne treatment ingredient'),
    ('glycolic-acid', 'Glycolic Acid', 'glycolic acid AHA, exfoliating crystals, skincare acid, cosmetic science photography'),
    ('lactic-acid', 'Lactic Acid', 'lactic acid, gentle exfoliator, clear liquid, AHA skincare ingredient, product photography'),
    ('ceramides', 'Ceramides', 'ceramide molecules, skin barrier lipids, cream texture, advanced skincare ingredient'),
    ('collagen', 'Hydrolyzed Collagen', 'collagen peptides, skin firming powder, anti-aging ingredient, cosmetic product photography'),
    
    # Exfoliants
    ('jojoba-beads', 'Jojoba Beads', 'jojoba wax beads, biodegradable exfoliant, golden round spheres, natural scrub ingredient'),
    ('rice-powder', 'Rice Powder', 'rice powder flour, fine white powder, gentle exfoliant, Asian beauty ingredient'),
    ('oatmeal-powder', 'Colloidal Oatmeal', 'colloidal oatmeal powder, soothing exfoliant, fine beige powder, skincare ingredient'),
    ('sugar-scrub', 'Sugar Crystals', 'raw sugar crystals, natural exfoliant, brown cane sugar, organic scrub ingredient'),
    ('salt-scrub', 'Sea Salt Crystals', 'coarse sea salt crystals, mineral exfoliant, white mineral salt, spa ingredient'),
    ('coffee-grounds', 'Coffee Grounds', 'fresh coffee grounds, dark brown granules, energizing exfoliant, natural scrub ingredient'),
    ('microbeads', 'Polyethylene Microbeads', 'blue microbeads, synthetic exfoliant beads, round plastic spheres, cosmetic ingredient'),
    
    # Clays
    ('activated-charcoal', 'Activated Charcoal', 'activated charcoal powder, deep black powder, pore cleansing ingredient, detox skincare'),
    ('bentonite-clay', 'Bentonite Clay', 'bentonite clay powder, gray-green volcanic clay, deep cleansing ingredient, spa product'),
    ('kaolin-clay', 'Kaolin Clay', 'white kaolin clay powder, china clay, gentle cleansing ingredient, cosmetic photography'),
    ('dead-sea-mud', 'Dead Sea Mud', 'dead sea mud, dark gray mineral mud, therapeutic spa ingredient, natural skincare'),
    
    # Surfactants
    ('sls-alternative', 'Sodium Coco Sulfate', 'sodium coco sulfate, natural surfactant granules, white cleansing agent, cosmetic ingredient'),
    ('cocamidopropyl', 'Cocamidopropyl Betaine', 'cocamidopropyl betaine, mild surfactant liquid, clear cleansing agent, cosmetic ingredient'),
    ('decyl-glucoside', 'Decyl Glucoside', 'decyl glucoside, plant-derived surfactant, clear gentle cleanser, natural cosmetic ingredient'),
    ('sodium-lauryl', 'Sodium Lauryl Sulfoacetate', 'sodium lauryl sulfoacetate SLSA, eco-friendly surfactant, white powder, cleansing agent'),
    ('enzymes', 'Cleaning Enzymes', 'enzyme cleaning powder, white granules, stain removal protease, laundry ingredient'),
    ('citric-acid', 'Citric Acid', 'citric acid crystals, white crystalline powder, natural descaler, food grade ingredient'),
    
    # International Fragrances
    ('lavender', 'French Lavender', 'French lavender flowers,yman purple blooms, fragrant herbal, Provence botanical photography'),
    ('jasmine', 'Egyptian Jasmine', 'Egyptian jasmine flowers, white star blooms, exotic floral, night blooming botanical'),
    ('sandalwood', 'Indian Sandalwood', 'sandalwood chips, red heartwood, aromatic Indian wood, incense ingredient, luxury botanical'),
    ('vanilla', 'Madagascar Vanilla', 'Madagascar vanilla pods, brown aromatic beans, sweet spice ingredient, product photography'),
    ('citrus', 'Italian Citrus', 'Italian citrus fruits, fresh oranges and lemons, bright Mediterranean, vibrant product photography'),
    ('bergamot', 'Calabrian Bergamot', 'bergamot fruit, yellow green citrus, Earl Grey tea ingredient, Italian botanical photography'),
    ('patchouli', 'Indonesian Patchouli', 'patchouli leaves, dark green herb, earthy musky scent, exotic botanical ingredient'),
    ('tea-tree', 'Australian Tea Tree', 'tea tree leaves, Melaleuca alternifolia, medicinal green leaves, Australian botanical'),
    ('eucalyptus', 'Australian Eucalyptus', 'eucalyptus leaves, blue gum tree, refreshing aromatic, Australian botanical photography'),
    ('mint', 'Moroccan Mint', 'fresh mint leaves, spearmint and peppermint, green herb, Moroccan botanical photography'),
    ('lemon', 'Fresh Lemon', 'fresh lemons, bright yellow citrus fruit, clean fresh scent, Mediterranean product photography'),
]

OUTPUT_DIR = Path('/home/hermes/cosmetic_customizer/client/public/images/ingredients')
OUTPUT_DIR.mkdir(parents=True, exist_ok=True)

# Hugging Face API
HF_TOKEN = os.getenv('HUGGINGFACE_TOKEN')
HF_MODEL = "stabilityai/stable-diffusion-xl-base-1.0"
HF_URL = f"https://api-inference.huggingface.co/models/{HF_MODEL}"

def generate_hf_image(prompt, filename):
    """Generate image using Hugging Face"""
    if not HF_TOKEN:
        print(f"ERROR: HUGGINGFACE_TOKEN not set")
        return False
    
    headers = {
        "Authorization": f"Bearer {HF_TOKEN}",
        "Content-Type": "application/json"
    }
    
    payload = {
        "inputs": f"{prompt}, professional product photography, clean composition, isolated on white background, studio lighting, high quality, 4k",
        "parameters": {
            "width": 1024,
            "height": 1024,
            "num_inference_steps": 30,
            "guidance_scale": 7.5
        }
    }
    
    try:
        response = requests.post(HF_URL, headers=headers, json=payload, timeout=120)
        
        if response.status_code == 200:
            if len(response.content) > 100:
                filepath = OUTPUT_DIR / filename
                with open(filepath, 'wb') as f:
                    f.write(response.content)
                print(f"✅ Generated: {filename}")
                return True
            else:
                print(f"⚠️ Response too small for {filename}")
                return False
        else:
            print(f"❌ HF Error {response.status_code} for {filename}")
            return False
            
    except Exception as e:
        print(f"❌ HF Exception for {filename}: {e}")
        return False

def main():
    print(f"Generating {len(ingredients)} ingredient images...")
    print(f"Output directory: {OUTPUT_DIR}")
    print("-" * 60)
    
    if not HF_TOKEN:
        print("ERROR: HUGGINGFACE_TOKEN environment variable not set!")
        print("Please set it with: export HUGGINGFACE_TOKEN=hf_...")
        sys.exit(1)
    
    generated = 0
    failed = []
    
    for i, (id, name, prompt) in enumerate(ingredients):
        filename = f"{id}.jpg"
        filepath = OUTPUT_DIR / filename
        
        # Skip if already exists
        if filepath.exists():
            print(f"⏭️  Skip (exists): {filename}")
            generated += 1
            continue
        
        print(f"🎨 [{i+1}/{len(ingredients)}] Generating: {name}...")
        
        success = generate_hf_image(prompt, filename)
        
        if success:
            generated += 1
        else:
            failed.append((id, name, prompt))
        
        # Rate limiting
        sleep(2)
    
    print("-" * 60)
    print(f"✅ Complete! Generated: {generated}/{len(ingredients)}")
    
    if failed:
        print(f"❌ Failed: {len(failed)} items")
        print("Failed items (will retry with Leonardo):")
        for id, name, _ in failed:
            print(f"  - {name} ({id})")
    
    # Save failed list for Leonardo retry
    if failed:
        failed_file = OUTPUT_DIR / 'failed.txt'
        with open(failed_file, 'w') as f:
            for id, name, prompt in failed:
                f.write(f"{id}|{name}|{prompt}\n")
        print(f"Saved failed list to {failed_file}")

if __name__ == "__main__":
    main()
