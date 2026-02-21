/**
 * SoleMate AI - Backend API Server
 * 
 * This server handles:
 * - AI image generation via Stability AI API
 * - Order management
 * - Vendor authentication
 * - Database operations (simulated with JSON files for demo)
 * 
 * To run: node server.js
 * Port: 3001
 */

const express = require('express');
const cors = require('cors');
const bodyParser = require('body-parser');
const fs = require('fs').promises;
const path = require('path');

const app = express();
const PORT = process.env.PORT || 3001;

// Middleware
app.use(cors());
app.use(bodyParser.json());
app.use('/images', express.static(path.join(__dirname, '../public/images')));

// Data storage paths
const DATA_DIR = path.join(__dirname, 'data');
const ORDERS_FILE = path.join(DATA_DIR, 'orders.json');
const DESIGNS_FILE = path.join(DATA_DIR, 'designs.json');
const VENDORS_FILE = path.join(DATA_DIR, 'vendors.json');

// Ensure data directory exists
async function ensureDataDir() {
  try {
    await fs.mkdir(DATA_DIR, { recursive: true });
  } catch (err) {
    console.error('Error creating data directory:', err);
  }
}

// Read JSON file
async function readJsonFile(filePath) {
  try {
    const data = await fs.readFile(filePath, 'utf8');
    return JSON.parse(data);
  } catch (err) {
    return [];
  }
}

// Write JSON file
async function writeJsonFile(filePath, data) {
  await fs.writeFile(filePath, JSON.stringify(data, null, 2));
}

// ============================================
// AI IMAGE GENERATION ENDPOINT
// ============================================

/**
 * POST /api/designs/generate
 * Generates an AI image based on design specifications
 * 
 * Body: {
 *   silhouette: string,
 *   material: string,
 *   baseColor: string,
 *   trimColor: string,
 *   pattern: string,
 *   hardware: string
 * }
 * 
 * Response: {
 *   success: boolean,
 *   imageUrl: string,
 *   prompt: string,
 *   designId: string
 * }
 */
app.post('/api/designs/generate', async (req, res) => {
  try {
    const design = req.body;
    
    // Generate unique design ID
    const designId = `design_${Date.now()}_${Math.random().toString(36).substr(2, 9)}`;
    
    // Build the prompt
    const prompt = buildPrompt(design);
    
    // For demo: Return a pre-generated image based on silhouette + color combo
    // In production, this would call Stability AI API
    const imageUrl = await generateAIImage(design, designId);
    
    // Save design to database
    const designs = await readJsonFile(DESIGNS_FILE);
    designs.push({
      id: designId,
      ...design,
      prompt,
      imageUrl,
      createdAt: new Date().toISOString()
    });
    await writeJsonFile(DESIGNS_FILE, designs);
    
    res.json({
      success: true,
      imageUrl,
      prompt,
      designId
    });
    
  } catch (error) {
    console.error('Error generating design:', error);
    res.status(500).json({
      success: false,
      error: 'Failed to generate design'
    });
  }
});

// Build AI prompt from design specifications
function buildPrompt(design) {
  const silhouetteNames = {
    'khussa': 'traditional Pakistani khussa shoe with pointed toe',
    'loafer': 'classic elegant women\'s loafer',
    'block-heel': 'elegant block heel pump shoe',
    'stiletto': 'sleek stiletto high heel',
    'pump': 'classic women\'s court pump',
    'sandal': 'stylish open-toe sandal'
  };

  const materialNames = {
    'premium-leather': 'genuine premium leather',
    'suede': 'soft luxurious suede',
    'velvet': 'rich velvet fabric',
    'synthetic': 'high-quality synthetic material',
    'patent-leather': 'shiny patent leather',
    'canvas': 'durable canvas'
  };

  const colorNames = {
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

  const patternNames = {
    'solid': 'solid color design',
    'floral': 'intricate floral embroidery pattern',
    'geometric': 'geometric pattern design',
    'paisley': 'traditional paisley design',
    'embroidered': 'custom hand embroidery',
    'none': 'minimal clean design'
  };

  const hardwareNames = {
    'none': '',
    'gold-buckle': 'featuring an elegant gold buckle',
    'silver-buckle': 'featuring a sleek silver buckle',
    'gold-chain': 'adorned with a decorative gold chain',
    'silver-chain': 'adorned with a decorative silver chain',
    'pearl': 'decorated with beautiful pearl accents',
    'crystal': 'embellished with sparkling crystal details',
    'tassel': 'featuring decorative tassels'
  };

  const silhouette = silhouetteNames[design.silhouette] || design.silhouette;
  const material = materialNames[design.material] || design.material;
  const baseColor = colorNames[design.baseColor] || design.baseColor;
  const trimColor = colorNames[design.trimColor] || design.trimColor;
  const pattern = patternNames[design.pattern] || design.pattern;
  const hardware = hardwareNames[design.hardware] || '';

  return `Professional product photography of a women's ${silhouette} made of ${material} in ${baseColor} color with ${trimColor} trim accents, featuring ${pattern} ${hardware}. Studio lighting, pure white background, high-end fashion catalog style, sharp focus, 4K quality, photorealistic.`;
}

// Generate AI image (simulated for demo)
async function generateAIImage(design, designId) {
  // Pre-generated image mapping based on silhouette + color combinations
  const imageMap = {
    'khussa-black': '/images/generated/khussa-black-gold.jpg',
    'khussa-red': '/images/generated/khussa-red-gold.jpg',
    'khussa-green': '/images/generated/khussa-green-gold.jpg',
    'khussa-gold': '/images/generated/khussa-red-gold.jpg',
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

// ============================================
// ORDER MANAGEMENT ENDPOINTS
// ============================================

// Create new order
app.post('/api/orders', async (req, res) => {
  try {
    const orderData = req.body;
    const orderId = `ORD-${Date.now()}`;
    
    const order = {
      id: orderId,
      ...orderData,
      status: 'pending',
      createdAt: new Date().toISOString(),
      updatedAt: new Date().toISOString()
    };
    
    const orders = await readJsonFile(ORDERS_FILE);
    orders.push(order);
    await writeJsonFile(ORDERS_FILE, orders);
    
    res.json({
      success: true,
      orderId,
      order
    });
    
  } catch (error) {
    console.error('Error creating order:', error);
    res.status(500).json({ success: false, error: 'Failed to create order' });
  }
});

// Get all orders
app.get('/api/orders', async (req, res) => {
  try {
    const orders = await readJsonFile(ORDERS_FILE);
    res.json({ success: true, orders });
  } catch (error) {
    res.status(500).json({ success: false, error: 'Failed to fetch orders' });
  }
});

// Get order by ID
app.get('/api/orders/:id', async (req, res) => {
  try {
    const orders = await readJsonFile(ORDERS_FILE);
    const order = orders.find(o => o.id === req.params.id);
    
    if (!order) {
      return res.status(404).json({ success: false, error: 'Order not found' });
    }
    
    res.json({ success: true, order });
  } catch (error) {
    res.status(500).json({ success: false, error: 'Failed to fetch order' });
  }
});

// Update order status
app.patch('/api/orders/:id/status', async (req, res) => {
  try {
    const { status } = req.body;
    const orders = await readJsonFile(ORDERS_FILE);
    
    const orderIndex = orders.findIndex(o => o.id === req.params.id);
    if (orderIndex === -1) {
      return res.status(404).json({ success: false, error: 'Order not found' });
    }
    
    orders[orderIndex].status = status;
    orders[orderIndex].updatedAt = new Date().toISOString();
    
    await writeJsonFile(ORDERS_FILE, orders);
    
    res.json({
      success: true,
      order: orders[orderIndex]
    });
    
  } catch (error) {
    res.status(500).json({ success: false, error: 'Failed to update status' });
  }
});

// ============================================
// VENDOR AUTHENTICATION ENDPOINTS
// ============================================

// Vendor login
app.post('/api/vendor/login', async (req, res) => {
  try {
    const { email, password } = req.body;
    
    // Demo authentication
    if (email === 'vendor@solemate.ai' && password === 'password') {
      res.json({
        success: true,
        token: 'demo_token_' + Date.now(),
        vendor: {
          id: 'v001',
          name: 'Ahmed Hassan',
          businessName: 'Hassan Traditional Footwear',
          email: 'ahmed@hassanfootwear.pk',
          phone: '+92 300 1234567',
          rating: 4.8,
          completedOrders: 156
        }
      });
    } else {
      res.status(401).json({
        success: false,
        error: 'Invalid credentials'
      });
    }
    
  } catch (error) {
    res.status(500).json({ success: false, error: 'Login failed' });
  }
});

// Get vendor stats
app.get('/api/vendor/stats', async (req, res) => {
  try {
    const orders = await readJsonFile(ORDERS_FILE);
    
    const stats = {
      total: orders.length,
      pending: orders.filter(o => o.status === 'pending').length,
      inProduction: orders.filter(o => o.status === 'in-production').length,
      qualityCheck: orders.filter(o => o.status === 'quality-check').length,
      shipped: orders.filter(o => o.status === 'shipped').length,
      delivered: orders.filter(o => o.status === 'delivered').length,
      revenue: orders.reduce((sum, o) => sum + (o.price || 0), 0)
    };
    
    res.json({ success: true, stats });
  } catch (error) {
    res.status(500).json({ success: false, error: 'Failed to fetch stats' });
  }
});

// ============================================
// HEALTH CHECK
// ============================================

app.get('/api/health', (req, res) => {
  res.json({
    status: 'healthy',
    timestamp: new Date().toISOString(),
    version: '1.0.0'
  });
});

// ============================================
// START SERVER
// ============================================

ensureDataDir().then(() => {
  app.listen(PORT, () => {
    console.log(`
╔════════════════════════════════════════════════════════════╗
║                                                            ║
║           🚀 SoleMate AI Backend Server                    ║
║                                                            ║
║   Server running on: http://localhost:${PORT}              ║
║                                                            ║
║   Available endpoints:                                     ║
║   • POST /api/designs/generate    - Generate AI image      ║
║   • POST /api/orders              - Create order           ║
║   • GET  /api/orders              - List orders            ║
║   • GET  /api/orders/:id          - Get order details      ║
║   • PATCH /api/orders/:id/status  - Update order status    ║
║   • POST /api/vendor/login        - Vendor login           ║
║   • GET  /api/vendor/stats        - Vendor statistics      ║
║   • GET  /api/health              - Health check           ║
║                                                            ║
╚════════════════════════════════════════════════════════════╝
    `);
  });
});
