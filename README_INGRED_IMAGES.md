# Cosmetic Customizer - Ingredient Image Generation Complete Package

## 📦 WHAT'S INCLUDED

This package contains everything you need to generate professional images for all 62+ cosmetic ingredients in your Formulation Builder.

## 🚀 QUICK START

1. **Clone repository** (if not already done):
   ```bash
   git clone https://github.com/moosaalialbalushi-dot/cosmetic_customizer.git
   cd cosmetic_customizer
   ```

2. **Set API key** (get free key from huggingface.co):
   ```bash
   export HUGGINGFACE_TOKEN="your_hf_token_here"
   # OR get key from leonardo.ai
   export LEONARDO_API_KEY="your_leo_key_here"
   ```

3. **Install requirements:**
   ```bash
   pip install requests
   ```

4. **Run generator:**
   ```bash
   python generate_ingredient_images_final.py
   ```

## 🎨 WHAT WILL BE GENERATED

**62 Ingredient Images** organized by category:

### 🌿 OMANI FRAGRANCES (Premium - 6)
- saffron.jpg - Omani Saffron (golden threads)
- frankincense.jpg - Omani Frankincense (resin tears)
- rose.jpg - Omani Rose (pink petals)
- oud.jpg - Omani Oud (dark wood chips)
- musk.jpg - Omani Musk (ethereal essence)
- rosemary.jpg - Omani Rosemary (fresh sprigs)

### 💧 BASE OILS (7)
- shea-butter.jpg - Shea Butter (creamy ivory)
- jojoba-oil.jpg - Jojoba Oil (liquid gold)
- coconut-oil.jpg - Coconut Oil (clear tropical)
- argan-oil.jpg - Argan Oil (Moroccan gold)
- olive-oil.jpg - Olive Oil (green-gold)
- castor-oil.jpg - Castor Oil (pale yellow)
- glycerin.jpg - Glycerin (clear drops)

### 🌱 ACTIVE BOTANICALS (8)
- rose-extract.jpg - Rose Extract (pink petals)
- green-tea.jpg - Green Tea Extract (matcha leaves)
- aloe-vera.jpg - Aloe Vera (soothing gel)
- chamomile.jpg - Chamomile (white flowers)
- hyaluronic-acid.jpg - Hyaluronic Acid (clear serum)
- niacinamide.jpg - Niacinamide (white powder)
- keratin.jpg - Keratin (hair protein)
- biotin.jpg - Biotin (hair growth vitamin)

### 💊 VITAMINS (5)
- vitamin-a.jpg - Vitamin A (golden capsules)
- vitamin-b3.jpg - Vitamin B3 (niacin powder)
- vitamin-b5.jpg - Vitamin B5 (panthenol liquid)
- vitamin-c.jpg - Vitamin C (bright crystals)
- vitamin-e.jpg - Vitamin E (golden capsules)

### ⚗️ MINERALS (3)
- zinc-oxide.jpg - Zinc Oxide (white powder)
- magnesium.jpg - Magnesium (mineral flakes)
- selenium.jpg - Selenium (trace element)

### 💊 PHARMACEUTICAL (5)
- salicylic-acid.jpg - Salicylic Acid (BHA crystals)
- glycolic-acid.jpg - Glycolic Acid (AHA exfoliant)
- lactic-acid.jpg - Lactic Acid (gentle AHA)
- ceramides.jpg - Ceramides (barrier lipids)
- collagen.jpg - Hydrolyzed Collagen (peptides)

### 🧼 EXFOLIANTS (7)
- jojoba-beads.jpg - Jojoba Beads (biodegradable spheres)
- rice-powder.jpg - Rice Powder (fine white flour)
- oatmeal-powder.jpg - Oatmeal Powder (soothing beige)
- sugar-scrub.jpg - Sugar Crystals (raw cane sugar)
- salt-scrub.jpg - Sea Salt Crystals (mineral-rich)
- coffee-grounds.jpg - Coffee Grounds (dark roasted)
- microbeads.jpg - Microbeads (synthetic blue spheres)

### 🏺 CLAYS (4)
- activated-charcoal.jpg - Activated Charcoal (deep black powder)
- bentonite-clay.jpg - Bentonite Clay (gray-green volcanic)
- kaolin-clay.jpg - Kaolin Clay (white china clay)
- dead-sea-mud.jpg - Dead Sea Mud (dark gray therapeutic)

### 🧪 SURFACTANTS (6)
- sls-alternative.jpg - Sodium Coco Sulfate (white granules)
- cocamidopropyl.jpg - Cocamidopropyl Betaine (clear liquid)
- decyl-glucoside.jpg - Decyl Glucoside (plant-derived clear)
- sodium-lauryl.jpg - Sodium Lauryl Sulfoacetate (eco-friendly)
- enzymes.jpg - Cleaning Enzymes (white powder granules)
- citric-acid.jpg - Citric Acid (white crystals)

### 🌍 INTERNATIONAL FRAGRANCES (11)
- lavender.jpg - French Lavender (purple blooms)
- jasmine.jpg - Egyptian Jasmine (white star flowers)
- sandalwood.jpg - Indian Sandalwood (red heartwood)
- vanilla.jpg - Madagascar Vanilla (brown pods)
- citrus.jpg - Italian Citrus (bright oranges/lemons)
- bergamot.jpg - Bergamot (yellow-green fruit)
- patchouli.jpg - Indonesian Patchouli (dark green leaves)
- tea-tree.jpg - Tea Tree (Australian medicinal leaves)
- eucalyptus.jpg - Eucalyptus (Australian silver-green leaves)
- mint.jpg - Moroccan Mint (fresh green leaves)
- lemon.jpg - Fresh Lemon (bright yellow fruit)

## 📁 OUTPUT LOCATION

All images saved to: `client/public/images/ingredients/`
Named consistently with ingredient IDs from your FormulationBuilder.tsx

## 🔄 RE-RUNNING

Safe to re-run the script at any time - it will:
- Skip already-generated images
- Retry failed ones
- Update any that need regeneration

## 💡 TIPS FOR BEST RESULTS

1. **Hugging Face is FREE** - sign up at huggingface.co for an API key
2. **Leonardo gives more control** - but requires paid credits
3. **First run takes longest** (~2-3 seconds per image)
4. **Images are 1024x1024px** - perfect for web use
5. **White background** - clean isolation for UI consistency

## ❓ TROUBLESHOOTING

- **No internet?** Run this on your local machine (not this server)
- **API limits?** Wait a minute between batches, the script has built-in delays
- **Failed images?** Check `failed_images.json` in the ingredients folder
- **Wrong images?** Adjust prompts in the script and re-run specific ingredients

## 📞 NEED HELP?

The script includes detailed logging and error messages. For specific ingredient issues, you can:
1. Look at the failed_images.json
2. Run individual prompts manually in Hugging Face playground
3. Adjust the prompt wording for better results

---

**Generated on:** $(date)
**Total ingredients:** 62
**Ready to run:** Yes - just set your API key and execute!