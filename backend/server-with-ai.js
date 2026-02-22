/**
 * SoleMate AI - Backend Server with REAL AI Integration
 * 
 * This is the PRODUCTION version that uses Stability AI API
 * to generate unique shoe images for each design.
 * 
 * SETUP INSTRUCTIONS:
 * 1. Sign up at https://platform.stability.ai
 * 2. Get your API key from the dashboard
 * 3. Create .env file with: STABILITY_API_KEY=your_key_here
 * 4. Run: npm install
 * 5. Run: node server-with-ai.js
 */
// Fixing the server file
const express = require('express');
const cors = require('cors');
const bodyParser = require('body-parser');
const fs = require('fs').promises;
const path = require('path');

// Import AI service
const { generateImage } = require('./ai-service');

const app = express();
const PORT = process.env.PORT || 3001;

// Middleware
app.use(cors());
app.use(bodyParser.json({ limit: '10mb' }));
app.use('/images', express.static(path.join(__dirname, '../public/images')));

// Data storage
const DATA_DIR = path.join(__dirname, 'data');
const ORDERS_FILE = path.join(DATA_DIR, 'orders.json');
const DESIGNS_FILE = path.join(DATA_DIR, 'designs.json');

async function ensureDataDir() {
  try {
    await fs.mkdir(DATA_DIR, { recursive: true });
  } catch (err) {
    console.error('Error creating data directory:', err);
  }
}

async function readJsonFile(filePath) {
  try {
    const data = await fs.readFile(filePath, 'utf8');
    return JSON.parse(data);
  } catch (err) {
    return [];
  }
}

async function writeJsonFile(filePath, data) {
  await fs.writeFile(filePath, JSON.stringify(data, null, 2));
}

// ============================================
// AI IMAGE GENERATION ENDPOINT (REAL!)
// ============================================

/**
 * POST /api/designs/generate
 * 
 * This endpoint calls the REAL Stability AI API to generate
 * a unique shoe image based on design specifications.
 * 
 * Each call creates a NEW, unique image!
 */
app.post('/api/designs/generate', async (req, res) => {
  const startTime = Date.now();
  
  try {
    const design = req.body;
    
    console.log('━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━');
    console.log('🎨 NEW DESIGN REQUEST');
    console.log('━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━');
    console.log('Silhouette:', design.silhouette);
    console.log('Material:', design.material);
    console.log('Base Color:', design.baseColor);
    console.log('Trim Color:', design.trimColor);
    console.log('Pattern:', design.pattern);
    console.log('Hardware:', design.hardware);
    console.log('━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━');

    // Generate unique design ID
    const designId = `design_${Date.now()}_${Math.random().toString(36).substr(2, 9)}`;
    
    // 🚀 CALL REAL AI API HERE!
    console.log('⏳ Calling Stability AI API...');
    const imageUrl = await generateImage(design);
    const generationTime = Date.now() - startTime;
    
    console.log('✅ Image generated in', generationTime, 'ms');
    console.log('📸 Image URL:', imageUrl);

    // Save design to database
    const designs = await readJsonFile(DESIGNS_FILE);
    designs.push({
      id: designId,
      ...design,
      imageUrl,
      createdAt: new Date().toISOString()
    });
    await writeJsonFile(DESIGNS_FILE, designs);

    res.json({
      success: true,
      designId,
      imageUrl,
      generationTime: `${generationTime}ms`,
      message: 'Image generated successfully with AI'
    });

  } catch (error) {
    console.error('❌ Error generating design:', error);
    res.status(500).json({
      success: false,
      error: error.message,
      fallback: true,
      message: 'AI generation failed, using fallback image'
    });
  }
});

// ============================================
// ORDER MANAGEMENT ENDPOINTS
// ============================================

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
    
    res.json({ success: true, orderId, order });
  } catch (error) {
    res.status(500).json({ success: false, error: 'Failed to create order' });
  }
});

app.get('/api/orders', async (req, res) => {
  try {
    const orders = await readJsonFile(ORDERS_FILE);
    res.json({ success: true, orders });
  } catch (error) {
    res.status(500).json({ success: false, error: 'Failed to fetch orders' });
  }
});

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
    
    res.json({ success: true, order: orders[orderIndex] });
  } catch (error) {
    res.status(500).json({ success: false, error: 'Failed to update status' });
  }
});

// ============================================
// VENDOR AUTHENTICATION
// ============================================

app.post('/api/vendor/login', async (req, res) => {
  try {
    const { email, password } = req.body;
    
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
      res.status(401).json({ success: false, error: 'Invalid credentials' });
    }
  } catch (error) {
    res.status(500).json({ success: false, error: 'Login failed' });
  }
});

// ============================================
// HEALTH CHECK
// ============================================

app.get('/api/health', (req, res) => {
  res.json({
    status: 'healthy',
    ai_service: process.env.STABILITY_API_KEY ? 'configured' : 'not configured',
    timestamp: new Date().toISOString(),
    version: '2.0.0-with-ai'
  });
});

// ============================================
// START SERVER
// ============================================

ensureDataDir().then(() => {
  app.listen(PORT, () => {
    console.log(`
╔══════════════════════════════════════════════════════════════════╗
║                                                                  ║
║              🚀 SoleMate AI Server with REAL AI!                 ║
║                                                                  ║
║   Server running on: http://localhost:${PORT}                     ║
║                                                                  ║
║   AI Status: ${process.env.STABILITY_API_KEY ? '✅ CONFIGURED' : '⚠️  NOT CONFIGURED'}
║                                                                  ║
║   Endpoints:                                                     ║
║   • POST /api/designs/generate  ← REAL AI IMAGE GENERATION!      ║
║   • POST /api/orders                                               ║
║   • GET  /api/orders                                               ║
║   • PATCH /api/orders/:id/status                                   ║
║   • POST /api/vendor/login                                         ║
║   • GET  /api/health                                               ║
║                                                                  ║
╚══════════════════════════════════════════════════════════════════╝

📝 To enable AI generation:
   1. Sign up at https://platform.stability.ai
   2. Get your API key
   3. Create .env file with: STABILITY_API_KEY=your_key
   4. Restart the server

💰 Cost: ~$0.02-0.05 per image generated
    `);
  });
});
