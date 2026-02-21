import { useState, useCallback } from 'react';
import type { 
  ShoeDesign, 
  ShoeSilhouette, 
  Material, 
  ColorOption, 
  Pattern, 
  Hardware,
  Order,
  Customer
} from '@/types';

const generateId = () => Math.random().toString(36).substring(2, 9);

// API Base URL - Change this for production
const API_BASE_URL = import.meta.env.VITE_API_URL || 'http://localhost:3001/api';

const initialDesign: ShoeDesign = {
  id: generateId(),
  silhouette: 'khussa',
  material: 'premium-leather',
  baseColor: 'black',
  trimColor: 'gold',
  pattern: 'solid',
  hardware: 'gold-buckle',
};

export function useDesignStore() {
  const [currentDesign, setCurrentDesign] = useState<ShoeDesign>(initialDesign);
  const [isGenerating, setIsGenerating] = useState(false);
  const [generatedImage, setGeneratedImage] = useState<string | null>(null);
  const [savedDesigns, setSavedDesigns] = useState<ShoeDesign[]>([]);
  const [orders, setOrders] = useState<Order[]>([]);
  const [currentOrder, setCurrentOrder] = useState<Order | null>(null);
  const [generationError, setGenerationError] = useState<string | null>(null);

  const updateSilhouette = useCallback((silhouette: ShoeSilhouette) => {
    setCurrentDesign(prev => ({ ...prev, silhouette }));
    setGeneratedImage(null);
    setGenerationError(null);
  }, []);

  const updateMaterial = useCallback((material: Material) => {
    setCurrentDesign(prev => ({ ...prev, material }));
    setGeneratedImage(null);
    setGenerationError(null);
  }, []);

  const updateBaseColor = useCallback((baseColor: ColorOption) => {
    setCurrentDesign(prev => ({ ...prev, baseColor }));
    setGeneratedImage(null);
    setGenerationError(null);
  }, []);

  const updateTrimColor = useCallback((trimColor: ColorOption) => {
    setCurrentDesign(prev => ({ ...prev, trimColor }));
    setGeneratedImage(null);
    setGenerationError(null);
  }, []);

  const updatePattern = useCallback((pattern: Pattern) => {
    setCurrentDesign(prev => ({ ...prev, pattern }));
    setGeneratedImage(null);
    setGenerationError(null);
  }, []);

  const updateHardware = useCallback((hardware: Hardware) => {
    setCurrentDesign(prev => ({ ...prev, hardware }));
    setGeneratedImage(null);
    setGenerationError(null);
  }, []);

  /**
   * ACTUAL AI IMAGE GENERATION
   * This function calls the backend API to generate a unique image
   * based on the user's design selections
   */
  const generateDesign = useCallback(async () => {
    setIsGenerating(true);
    setGenerationError(null);
    
    try {
      // Call the backend API
      const response = await fetch(`${API_BASE_URL}/designs/generate`, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify(currentDesign),
      });
      
      if (!response.ok) {
        throw new Error('Failed to generate design');
      }
      
      const data = await response.json();
      
      if (data.success) {
        setGeneratedImage(data.imageUrl);
        const prompt = generatePrompt(currentDesign);
        setCurrentDesign(prev => ({ 
          ...prev, 
          generatedImage: data.imageUrl, 
          prompt: prompt 
        }));
        return data.imageUrl;
      } else {
        throw new Error(data.error || 'Generation failed');
      }
      
    } catch (error) {
      console.error('Error generating design:', error);
      setGenerationError('Failed to generate image. Please try again.');
      
      // Fallback: Use pre-generated images if API fails
      const fallbackImage = getFallbackImage(currentDesign);
      setGeneratedImage(fallbackImage);
      return fallbackImage;
    } finally {
      setIsGenerating(false);
    }
  }, [currentDesign]);

  const saveDesign = useCallback(() => {
    setSavedDesigns(prev => [...prev, { ...currentDesign, id: generateId() }]);
  }, [currentDesign]);

  const createOrder = useCallback(async (customer: Customer, size: number, quantity: number, price: number) => {
    const order: Order = {
      id: generateId(),
      design: { ...currentDesign, generatedImage: generatedImage || undefined },
      customer,
      size,
      quantity,
      price,
      status: 'pending',
      createdAt: new Date(),
      updatedAt: new Date(),
    };
    
    // Also save to backend
    try {
      await fetch(`${API_BASE_URL}/orders`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(order),
      });
    } catch (error) {
      console.error('Error saving order to backend:', error);
    }
    
    setOrders(prev => [order, ...prev]);
    setCurrentOrder(order);
    return order;
  }, [currentDesign, generatedImage]);

  const updateOrderStatus = useCallback(async (orderId: string, status: Order['status']) => {
    // Update backend
    try {
      await fetch(`${API_BASE_URL}/orders/${orderId}/status`, {
        method: 'PATCH',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ status }),
      });
    } catch (error) {
      console.error('Error updating order status:', error);
    }
    
    setOrders(prev => prev.map(order => 
      order.id === orderId 
        ? { ...order, status, updatedAt: new Date() }
        : order
    ));
  }, []);

  const resetDesign = useCallback(() => {
    setCurrentDesign(initialDesign);
    setGeneratedImage(null);
    setGenerationError(null);
  }, []);

  return {
    currentDesign,
    isGenerating,
    generatedImage,
    generationError,
    savedDesigns,
    orders,
    currentOrder,
    updateSilhouette,
    updateMaterial,
    updateBaseColor,
    updateTrimColor,
    updatePattern,
    updateHardware,
    generateDesign,
    saveDesign,
    createOrder,
    updateOrderStatus,
    resetDesign,
  };
}

// Generate AI prompt from design
function generatePrompt(design: ShoeDesign): string {
  const silhouetteNames: Record<ShoeSilhouette, string> = {
    'khussa': 'traditional Pakistani khussa shoe with pointed toe',
    'loafer': 'classic elegant women\'s loafer',
    'block-heel': 'elegant block heel pump shoe',
    'stiletto': 'sleek stiletto high heel',
    'pump': 'classic women\'s court pump',
    'sandal': 'stylish open-toe sandal'
  };

  const materialNames: Record<Material, string> = {
    'premium-leather': 'genuine premium leather',
    'suede': 'soft luxurious suede',
    'velvet': 'rich velvet fabric',
    'synthetic': 'high-quality synthetic material',
    'patent-leather': 'shiny patent leather',
    'canvas': 'durable canvas'
  };

  const colorNames: Record<ColorOption, string> = {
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

  const patternNames: Record<Pattern, string> = {
    'solid': 'solid color design',
    'floral': 'intricate floral embroidery pattern',
    'geometric': 'geometric pattern design',
    'paisley': 'traditional paisley design',
    'embroidered': 'custom hand embroidery',
    'none': 'minimal clean design'
  };

  const hardwareNames: Record<Hardware, string> = {
    'none': '',
    'gold-buckle': 'featuring an elegant gold buckle',
    'silver-buckle': 'featuring a sleek silver buckle',
    'gold-chain': 'adorned with a decorative gold chain',
    'silver-chain': 'adorned with a decorative silver chain',
    'pearl': 'decorated with beautiful pearl accents',
    'crystal': 'embellished with sparkling crystal details',
    'tassel': 'featuring decorative tassels'
  };

  const silhouette = silhouetteNames[design.silhouette];
  const material = materialNames[design.material];
  const baseColor = colorNames[design.baseColor];
  const trimColor = colorNames[design.trimColor];
  const pattern = patternNames[design.pattern];
  const hardware = hardwareNames[design.hardware];

  return `Professional product photography of a women's ${silhouette} made of ${material} in ${baseColor} color with ${trimColor} trim accents, featuring ${pattern} ${hardware}. Studio lighting, pure white background, high-end fashion catalog style, sharp focus, 4K quality, photorealistic.`;
}

// Fallback image if API fails
function getFallbackImage(design: ShoeDesign): string {
  const imageMap: Record<string, string> = {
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
