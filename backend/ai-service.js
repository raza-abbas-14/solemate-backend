/**
 * SoleMate AI - Real AI Image Generation Service
 * 
 * This module integrates with Stability AI API to generate
 * unique shoe images based on design specifications.
 * 
 * To use:
 * 1. Sign up at https://platform.stability.ai
 * 2. Get your API key
 * 3. Add to .env: STABILITY_API_KEY=your_key_here
 * 4. Call generateImage() with your design
 */

const fs = require('fs');
const path = require('path');

// Configuration
const STABILITY_API_KEY = process.env.STABILITY_API_KEY;
const STABILITY_API_URL = 'https://api.stability.ai/v1/generation/stable-diffusion-xl-1024-v1-0/text-to-image';

/**
 * Generate a unique shoe image using Stability AI
 * 
 * @param {Object} design - The design specifications
 * @param {string} design.silhouette - e.g., 'khussa', 'loafer'
 * @param {string} design.material - e.g., 'premium-leather', 'suede'
 * @param {string} design.baseColor - e.g., 'black', 'red'
 * @param {string} design.trimColor - e.g., 'gold', 'silver'
 * @param {string} design.pattern - e.g., 'floral', 'geometric'
 * @param {string} design.hardware - e.g., 'gold-buckle', 'pearl'
 * @returns {Promise<string>} - URL of the generated image
 */
async function generateImage(design) {
  // Check if API key is configured
  if (!STABILITY_API_KEY) {
    console.error('❌ STABILITY_API_KEY not found in environment variables');
    console.error('   Please add it to your .env file');
    throw new Error('AI service not configured');
  }

  // Build the prompt from design specifications
  const prompt = buildPrompt(design);
  console.log('🎨 Generating image with prompt:', prompt);

  try {
    // Call Stability AI API
    const response = await fetch(STABILITY_API_URL, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        'Authorization': `Bearer ${STABILITY_API_KEY}`,
        'Accept': 'application/json'
      },
      body: JSON.stringify({
        text_prompts: [
          {
            text: prompt,
            weight: 1.0  // Main prompt weight
          },
          {
            text: 'blurry, low quality, distorted, ugly, deformed',  // Negative prompt
            weight: -1.0  // Negative weight = avoid these
          }
        ],
        cfg_scale: 7,        // How closely to follow prompt (7-9 is good)
        samples: 1,          // Number of images to generate
        steps: 30,           // Quality steps (30-50 is good)
        width: 1024,         // Image width
        height: 1024,        // Image height
        seed: Math.floor(Math.random() * 1000000),  // Random seed for uniqueness
        style_preset: 'photographic'  // Style: photographic, digital-art, etc.
      })
    });

    if (!response.ok) {
      const errorData = await response.json();
      console.error('❌ Stability AI API error:', errorData);
      throw new Error(`API error: ${errorData.message || response.statusText}`);
    }

    const data = await response.json();
    
    // Extract the generated image
    if (data.artifacts && data.artifacts.length > 0) {
      const imageBase64 = data.artifacts[0].base64;
      
      // Save to file (in production, upload to S3)
      const imageUrl = await saveImage(imageBase64, design);
      
      console.log('✅ Image generated successfully:', imageUrl);
      return imageUrl;
    } else {
      throw new Error('No image generated');
    }

  } catch (error) {
    console.error('❌ Error generating image:', error);
    
    // Fallback to pre-generated images if AI fails
    console.log('⚠️  Falling back to pre-generated image');
    return getFallbackImage(design);
  }
}

/**
 * Build a detailed prompt from design specifications
 * This is the KEY to getting good results!
 */
function buildPrompt(design) {
  // Detailed descriptions for each option
  const silhouettes = {
    'khussa': 'traditional Pakistani khussa shoe with pointed toe and intricate embroidery',
    'loafer': 'elegant women\'s loafer with slip-on design',
    'block-heel': 'stylish block heel pump with comfortable height',
    'stiletto': 'sleek stiletto high heel with pointed toe',
    'pump': 'classic women\'s court pump with rounded toe',
    'sandal': 'open-toe summer sandal with straps'
  };

  const materials = {
    'premium-leather': 'genuine premium leather with natural grain texture',
    'suede': 'soft luxurious suede with velvety texture',
    'velvet': 'rich velvet fabric with plush texture',
    'synthetic': 'high-quality synthetic material with leather-like finish',
    'patent-leather': 'shiny patent leather with glossy mirror finish',
    'canvas': 'durable canvas fabric with woven texture'
  };

  const colors = {
    'black': 'midnight black',
    'brown': 'rich chocolate brown',
    'tan': 'warm tan',
    'white': 'pure white',
    'red': 'passion red',
    'blue': 'royal blue',
    'green': 'emerald green',
    'purple': 'royal purple',
    'gold': 'metallic gold',
    'silver': 'metallic silver',
    'pink': 'blush pink',
    'maroon': 'deep maroon',
    'navy': 'navy blue',
    'beige': 'soft beige',
    'cream': 'ivory cream'
  };

  const patterns = {
    'solid': 'solid color',
    'floral': 'intricate floral embroidery with delicate threadwork',
    'geometric': 'geometric pattern with clean lines',
    'paisley': 'traditional paisley design',
    'embroidered': 'custom hand embroidery with detailed stitching',
    'none': 'minimal clean design'
  };

  const hardware = {
    'none': '',
    'gold-buckle': 'featuring an elegant gold-tone metal buckle',
    'silver-buckle': 'featuring a sleek silver-tone metal buckle',
    'gold-chain': 'adorned with a decorative gold-tone chain accent',
    'silver-chain': 'adorned with a decorative silver-tone chain accent',
    'pearl': 'decorated with beautiful pearl accents',
    'crystal': 'embellished with sparkling crystal details',
    'tassel': 'featuring decorative tassels'
  };

  // Build the prompt
  const silhouette = silhouettes[design.silhouette] || design.silhouette;
  const material = materials[design.material] || design.material;
  const baseColor = colors[design.baseColor] || design.baseColor;
  const trimColor = colors[design.trimColor] || design.trimColor;
  const pattern = patterns[design.pattern] || design.pattern;
  const hardwareDesc = hardware[design.hardware] || '';

  // The magic prompt formula
  const prompt = `Professional product photography of a women's ${silhouette} ` +
    `made of ${material} in ${baseColor} color ` +
    `with ${trimColor} trim accents, ` +
    `featuring ${pattern} ${hardwareDesc}. ` +
    `Studio lighting, pure white background, high-end fashion catalog style, ` +
    `sharp focus, 4K quality, photorealistic, commercial product shot`;

  return prompt;
}

/**
 * Save the generated image
 * In production, upload to AWS S3 or similar
 */
async function saveImage(base64Data, design) {
  // Generate unique filename
  const timestamp = Date.now();
  const randomStr = Math.random().toString(36).substring(2, 8);
  const filename = `generated_${design.silhouette}_${timestamp}_${randomStr}.png`;
  
  // Local storage path (for development)
  const outputDir = path.join(__dirname, '../public/images/generated');
  const filepath = path.join(outputDir, filename);
  
  // Ensure directory exists
  if (!fs.existsSync(outputDir)) {
    fs.mkdirSync(outputDir, { recursive: true });
  }
  
  // Save file
  const buffer = Buffer.from(base64Data, 'base64');
  fs.writeFileSync(filepath, buffer);
  
  // Return URL
  return `/images/generated/${filename}`;
}

/**
 * Fallback to pre-generated images if AI fails
 */
function getFallbackImage(design) {
  const imageMap = {
    'khussa-black': '/images/generated/khussa-black-gold.jpg',
    'khussa-red': '/images/generated/khussa-red-gold.jpg',
    'khussa-green': '/images/generated/khussa-green-gold.jpg',
    'loafer-brown': '/images/generated/loafer-brown-gold.jpg',
    'loafer-black': '/images/generated/loafer-black-gold.jpg',
    'loafer-pink': '/images/generated/loafer-pink-gold.jpg',
    'block-heel-red': '/images/generated/block-heel-red-gold.jpg',
    'block-heel-navy': '/images/generated/block-heel-navy-silver.jpg',
    'block-heel-purple': '/images/generated/block-heel-purple-silver.jpg',
    'stiletto-black': '/images/generated/stiletto-black-silver.jpg',
    'stiletto-maroon': '/images/generated/stiletto-maroon-gold.jpg',
    'stiletto-white': '/images/generated/stiletto-white-gold.jpg',
    'pump-navy': '/images/generated/pump-navy-gold.jpg',
    'pump-green': '/images/generated/pump-green-gold.jpg',
    'sandal-beige': '/images/generated/sandal-beige-gold.jpg',
    'sandal-tan': '/images/generated/sandal-tan-gold.jpg',
    'sandal-white': '/images/generated/sandal-white-silver.jpg'
  };

  const key = `${design.silhouette}-${design.baseColor}`;
  return imageMap[key] || `/images/generated/${design.silhouette}-default.jpg`;
}

/**
 * Test the AI generation
 */
async function testGeneration() {
  const testDesign = {
    silhouette: 'khussa',
    material: 'premium-leather',
    baseColor: 'purple',
    trimColor: 'gold',
    pattern: 'floral',
    hardware: 'pearl'
  };

  console.log('🧪 Testing AI generation...');
  console.log('Design:', testDesign);
  
  try {
    const imageUrl = await generateImage(testDesign);
    console.log('✅ Success! Image URL:', imageUrl);
  } catch (error) {
    console.error('❌ Test failed:', error.message);
  }
}

// Export functions
module.exports = {
  generateImage,
  buildPrompt,
  testGeneration
};

// If run directly, test
if (require.main === module) {
  testGeneration();
}
