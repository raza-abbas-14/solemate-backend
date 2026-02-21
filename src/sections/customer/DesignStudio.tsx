import { useState } from 'react';
import { 
  Sparkles, 
  RefreshCw, 
  Save, 
  ShoppingBag, 
  Check,
  ChevronRight,
  Loader2,
  Wand2
} from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Card, CardContent } from '@/components/ui/card';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { Dialog, DialogContent, DialogHeader, DialogTitle } from '@/components/ui/dialog';
import { Label } from '@/components/ui/label';
import { Input } from '@/components/ui/input';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { Separator } from '@/components/ui/separator';
import { Badge } from '@/components/ui/badge';
import { useToast } from '@/hooks/use-toast';
import type { 
  ShoeDesign, 
  ShoeSilhouette, 
  Material, 
  ColorOption, 
  Pattern, 
  Hardware,
  Customer
} from '@/types';
import {
  SILHOUETTE_OPTIONS,
  MATERIAL_OPTIONS,
  COLOR_OPTIONS,
  PATTERN_OPTIONS,
  HARDWARE_OPTIONS,
  SHOE_SIZES,
} from '@/types';

interface DesignStore {
  currentDesign: ShoeDesign;
  isGenerating: boolean;
  generatedImage: string | null;
  updateSilhouette: (s: ShoeSilhouette) => void;
  updateMaterial: (m: Material) => void;
  updateBaseColor: (c: ColorOption) => void;
  updateTrimColor: (c: ColorOption) => void;
  updatePattern: (p: Pattern) => void;
  updateHardware: (h: Hardware) => void;
  generateDesign: () => Promise<string | undefined>;
  saveDesign: () => void;
  createOrder: (customer: Customer, size: number, quantity: number, price: number) => void;
  resetDesign: () => void;
}

interface DesignStudioProps {
  designStore: DesignStore;
}

export function DesignStudio({ designStore }: DesignStudioProps) {
  const { toast } = useToast();
  const [activeTab, setActiveTab] = useState('silhouette');
  const [showCheckout, setShowCheckout] = useState(false);
  const [showSuccess, setShowSuccess] = useState(false);
  const [customerInfo, setCustomerInfo] = useState({
    name: '',
    email: '',
    phone: '',
    address: '',
  });
  const [size, setSize] = useState(38);
  const [quantity, setQuantity] = useState(1);

  const calculatePrice = () => {
    const materialPrice = MATERIAL_OPTIONS.find(m => m.value === designStore.currentDesign.material)?.price || 0;
    const patternPrice = PATTERN_OPTIONS.find(p => p.value === designStore.currentDesign.pattern)?.price || 0;
    const hardwarePrice = HARDWARE_OPTIONS.find(h => h.value === designStore.currentDesign.hardware)?.price || 0;
    return (materialPrice + patternPrice + hardwarePrice) * quantity;
  };

  const handleGenerate = async () => {
    await designStore.generateDesign();
    toast({
      title: "Design Generated!",
      description: "Your custom shoe design has been created by our AI.",
    });
  };

  const handleSave = () => {
    designStore.saveDesign();
    toast({
      title: "Design Saved!",
      description: "Your design has been saved to your collection.",
    });
  };

  const handleCheckout = () => {
    if (!customerInfo.name || !customerInfo.email || !customerInfo.phone) {
      toast({
        title: "Missing Information",
        description: "Please fill in all required fields.",
        variant: "destructive",
      });
      return;
    }

    const customer: Customer = {
      id: Math.random().toString(36).substring(2, 9),
      ...customerInfo,
    };

    designStore.createOrder(customer, size, quantity, calculatePrice());
    setShowCheckout(false);
    setShowSuccess(true);
  };

  const getSilhouetteImage = (silhouette: ShoeSilhouette) => {
    const images: Record<string, string> = {
      'khussa': '/images/generated/khussa-black-gold.jpg',
      'loafer': '/images/generated/loafer-brown-gold.jpg',
      'block-heel': '/images/generated/block-heel-red-gold.jpg',
      'stiletto': '/images/generated/stiletto-black-silver.jpg',
      'pump': '/images/generated/pump-navy-gold.jpg',
      'sandal': '/images/generated/sandal-beige-gold.jpg',
    };
    return images[silhouette] || images['khussa'];
  };

  return (
    <div className="py-20 bg-gradient-to-b from-white to-slate-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="text-center mb-12">
          <Badge className="mb-4 bg-amber-100 text-amber-700 hover:bg-amber-100">
            <Wand2 className="w-3 h-3 mr-1" />
            AI Design Studio
          </Badge>
          <h2 className="text-3xl sm:text-4xl font-bold text-slate-900 mb-4">
            Create Your Custom Design
          </h2>
          <p className="text-lg text-slate-600 max-w-2xl mx-auto">
            Select every detail of your perfect shoe and watch our AI bring it to life in real-time.
          </p>
        </div>

        <div className="grid lg:grid-cols-12 gap-8">
          {/* Left Panel - Customization Options */}
          <div className="lg:col-span-5 space-y-6">
            <Card className="border-slate-200 shadow-lg">
              <CardContent className="p-6">
                <Tabs value={activeTab} onValueChange={setActiveTab}>
                  <TabsList className="grid grid-cols-3 mb-6">
                    <TabsTrigger value="silhouette">Style</TabsTrigger>
                    <TabsTrigger value="material">Material</TabsTrigger>
                    <TabsTrigger value="details">Details</TabsTrigger>
                  </TabsList>

                  {/* Silhouette Selection */}
                  <TabsContent value="silhouette" className="space-y-4">
                    <Label className="text-base font-semibold">Choose Your Silhouette</Label>
                    <div className="grid grid-cols-2 gap-3">
                      {SILHOUETTE_OPTIONS.map((option) => (
                        <button
                          key={option.value}
                          onClick={() => designStore.updateSilhouette(option.value)}
                          className={`p-4 rounded-xl border-2 transition-all text-left ${
                            designStore.currentDesign.silhouette === option.value
                              ? 'border-amber-500 bg-amber-50'
                              : 'border-slate-200 hover:border-amber-300'
                          }`}
                        >
                          <div className="aspect-square rounded-lg bg-slate-100 mb-2 overflow-hidden">
                            <img 
                              src={getSilhouetteImage(option.value)}
                              alt={option.label}
                              className="w-full h-full object-cover"
                            />
                          </div>
                          <p className="font-medium text-sm">{option.label}</p>
                        </button>
                      ))}
                    </div>
                  </TabsContent>

                  {/* Material Selection */}
                  <TabsContent value="material" className="space-y-4">
                    <Label className="text-base font-semibold">Select Material</Label>
                    <div className="space-y-2">
                      {MATERIAL_OPTIONS.map((option) => (
                        <button
                          key={option.value}
                          onClick={() => designStore.updateMaterial(option.value)}
                          className={`w-full p-4 rounded-xl border-2 transition-all flex items-center justify-between ${
                            designStore.currentDesign.material === option.value
                              ? 'border-amber-500 bg-amber-50'
                              : 'border-slate-200 hover:border-amber-300'
                          }`}
                        >
                          <div className="flex items-center gap-3">
                            <div className={`w-10 h-10 rounded-lg ${
                              option.value === 'premium-leather' ? 'bg-amber-800' :
                              option.value === 'suede' ? 'bg-amber-600' :
                              option.value === 'velvet' ? 'bg-purple-700' :
                              option.value === 'patent-leather' ? 'bg-black' :
                              option.value === 'synthetic' ? 'bg-slate-400' :
                              'bg-stone-300'
                            }`} />
                            <div className="text-left">
                              <p className="font-medium">{option.label}</p>
                              <p className="text-sm text-slate-500">PKR {option.price.toLocaleString()}</p>
                            </div>
                          </div>
                          {designStore.currentDesign.material === option.value && (
                            <Check className="w-5 h-5 text-amber-600" />
                          )}
                        </button>
                      ))}
                    </div>
                  </TabsContent>

                  {/* Details Selection */}
                  <TabsContent value="details" className="space-y-6">
                    {/* Base Color */}
                    <div className="space-y-3">
                      <Label className="text-base font-semibold">Base Color</Label>
                      <div className="flex flex-wrap gap-2">
                        {COLOR_OPTIONS.map((color) => (
                          <button
                            key={color.value}
                            onClick={() => designStore.updateBaseColor(color.value)}
                            className={`w-10 h-10 rounded-full border-2 transition-all color-swatch ${
                              designStore.currentDesign.baseColor === color.value
                                ? 'border-amber-500 scale-110'
                                : 'border-slate-200'
                            }`}
                            style={{ backgroundColor: color.hex }}
                            title={color.label}
                          />
                        ))}
                      </div>
                      <p className="text-sm text-slate-500">
                        {COLOR_OPTIONS.find(c => c.value === designStore.currentDesign.baseColor)?.label}
                      </p>
                    </div>

                    <Separator />

                    {/* Trim Color */}
                    <div className="space-y-3">
                      <Label className="text-base font-semibold">Trim/Accent Color</Label>
                      <div className="flex flex-wrap gap-2">
                        {COLOR_OPTIONS.map((color) => (
                          <button
                            key={color.value}
                            onClick={() => designStore.updateTrimColor(color.value)}
                            className={`w-10 h-10 rounded-full border-2 transition-all color-swatch ${
                              designStore.currentDesign.trimColor === color.value
                                ? 'border-amber-500 scale-110'
                                : 'border-slate-200'
                            }`}
                            style={{ backgroundColor: color.hex }}
                            title={color.label}
                          />
                        ))}
                      </div>
                      <p className="text-sm text-slate-500">
                        {COLOR_OPTIONS.find(c => c.value === designStore.currentDesign.trimColor)?.label}
                      </p>
                    </div>

                    <Separator />

                    {/* Pattern */}
                    <div className="space-y-3">
                      <Label className="text-base font-semibold">Pattern/Embroidery</Label>
                      <div className="grid grid-cols-2 gap-2">
                        {PATTERN_OPTIONS.map((option) => (
                          <button
                            key={option.value}
                            onClick={() => designStore.updatePattern(option.value)}
                            className={`p-3 rounded-lg border-2 transition-all text-sm ${
                              designStore.currentDesign.pattern === option.value
                                ? 'border-amber-500 bg-amber-50'
                                : 'border-slate-200 hover:border-amber-300'
                            }`}
                          >
                            <p className="font-medium">{option.label}</p>
                            {option.price > 0 && (
                              <p className="text-xs text-slate-500">+PKR {option.price.toLocaleString()}</p>
                            )}
                          </button>
                        ))}
                      </div>
                    </div>

                    <Separator />

                    {/* Hardware */}
                    <div className="space-y-3">
                      <Label className="text-base font-semibold">Hardware/Embellishments</Label>
                      <div className="grid grid-cols-2 gap-2">
                        {HARDWARE_OPTIONS.map((option) => (
                          <button
                            key={option.value}
                            onClick={() => designStore.updateHardware(option.value)}
                            className={`p-3 rounded-lg border-2 transition-all text-sm ${
                              designStore.currentDesign.hardware === option.value
                                ? 'border-amber-500 bg-amber-50'
                                : 'border-slate-200 hover:border-amber-300'
                            }`}
                          >
                            <p className="font-medium">{option.label}</p>
                            {option.price > 0 && (
                              <p className="text-xs text-slate-500">+PKR {option.price.toLocaleString()}</p>
                            )}
                          </button>
                        ))}
                      </div>
                    </div>
                  </TabsContent>
                </Tabs>
              </CardContent>
            </Card>

            {/* Price Summary */}
            <Card className="border-slate-200">
              <CardContent className="p-6">
                <div className="flex items-center justify-between mb-4">
                  <span className="text-slate-600">Material</span>
                  <span className="font-medium">
                    PKR {MATERIAL_OPTIONS.find(m => m.value === designStore.currentDesign.material)?.price.toLocaleString()}
                  </span>
                </div>
                <div className="flex items-center justify-between mb-4">
                  <span className="text-slate-600">Pattern</span>
                  <span className="font-medium">
                    PKR {PATTERN_OPTIONS.find(p => p.value === designStore.currentDesign.pattern)?.price.toLocaleString()}
                  </span>
                </div>
                <div className="flex items-center justify-between mb-4">
                  <span className="text-slate-600">Hardware</span>
                  <span className="font-medium">
                    PKR {HARDWARE_OPTIONS.find(h => h.value === designStore.currentDesign.hardware)?.price.toLocaleString()}
                  </span>
                </div>
                <Separator className="my-4" />
                <div className="flex items-center justify-between">
                  <span className="text-lg font-semibold">Total Price</span>
                  <span className="text-2xl font-bold text-amber-600">
                    PKR {calculatePrice().toLocaleString()}
                  </span>
                </div>
              </CardContent>
            </Card>
          </div>

          {/* Right Panel - Preview & Actions */}
          <div className="lg:col-span-7 space-y-6">
            {/* Preview Card */}
            <Card className="border-slate-200 shadow-xl overflow-hidden">
              <CardContent className="p-0">
                <div className="aspect-square bg-gradient-to-br from-slate-100 to-slate-200 relative">
                  {designStore.isGenerating ? (
                    <div className="absolute inset-0 flex flex-col items-center justify-center">
                      <Loader2 className="w-16 h-16 text-amber-500 animate-spin mb-4" />
                      <p className="text-lg font-medium text-slate-600">AI is generating your design...</p>
                      <p className="text-sm text-slate-500">This may take a few seconds</p>
                    </div>
                  ) : designStore.generatedImage ? (
                    <img 
                      src={designStore.generatedImage}
                      alt="AI Generated Design"
                      className="w-full h-full object-cover"
                    />
                  ) : (
                    <div className="absolute inset-0 flex flex-col items-center justify-center p-8">
                      <div className="w-32 h-32 rounded-2xl bg-amber-100 flex items-center justify-center mb-6">
                        <Sparkles className="w-16 h-16 text-amber-500" />
                      </div>
                      <h3 className="text-2xl font-bold text-slate-900 mb-2">Ready to Generate</h3>
                      <p className="text-center text-slate-600 max-w-md mb-6">
                        Your design selections are complete. Click the button below to generate a photorealistic preview of your custom shoe.
                      </p>
                      <div className="flex flex-wrap justify-center gap-2">
                        <Badge variant="outline" className="capitalize">
                          {SILHOUETTE_OPTIONS.find(s => s.value === designStore.currentDesign.silhouette)?.label}
                        </Badge>
                        <Badge variant="outline" className="capitalize">
                          {MATERIAL_OPTIONS.find(m => m.value === designStore.currentDesign.material)?.label}
                        </Badge>
                        <Badge variant="outline">
                          {COLOR_OPTIONS.find(c => c.value === designStore.currentDesign.baseColor)?.label}
                        </Badge>
                      </div>
                    </div>
                  )}

                  {/* Design Badge */}
                  {designStore.generatedImage && (
                    <div className="absolute top-4 left-4">
                      <Badge className="bg-amber-500 text-white">
                        <Sparkles className="w-3 h-3 mr-1" />
                        AI Generated
                      </Badge>
                    </div>
                  )}
                </div>

                {/* Action Buttons */}
                <div className="p-6 bg-white">
                  <div className="flex flex-wrap gap-3">
                    <Button
                      size="lg"
                      onClick={handleGenerate}
                      disabled={designStore.isGenerating}
                      className="flex-1 bg-gradient-to-r from-amber-500 to-orange-600 hover:from-amber-600 hover:to-orange-700 text-white"
                    >
                      {designStore.isGenerating ? (
                        <>
                          <Loader2 className="w-5 h-5 mr-2 animate-spin" />
                          Generating...
                        </>
                      ) : (
                        <>
                          <Sparkles className="w-5 h-5 mr-2" />
                          {designStore.generatedImage ? 'Regenerate Design' : 'Generate My Design'}
                        </>
                      )}
                    </Button>
                    
                    {designStore.generatedImage && (
                      <>
                        <Button
                          size="lg"
                          variant="outline"
                          onClick={handleSave}
                          className="border-slate-300"
                        >
                          <Save className="w-5 h-5 mr-2" />
                          Save
                        </Button>
                        <Button
                          size="lg"
                          onClick={() => setShowCheckout(true)}
                          className="bg-slate-900 hover:bg-slate-800 text-white"
                        >
                          <ShoppingBag className="w-5 h-5 mr-2" />
                          Order Now
                        </Button>
                      </>
                    )}
                  </div>
                </div>
              </CardContent>
            </Card>

            {/* Design Recipe */}
            {designStore.generatedImage && (
              <Card className="border-slate-200">
                <CardContent className="p-6">
                  <h4 className="font-semibold mb-4 flex items-center gap-2">
                    <RefreshCw className="w-4 h-4" />
                    Design Recipe
                  </h4>
                  <div className="grid grid-cols-2 sm:grid-cols-3 gap-4">
                    <div>
                      <p className="text-xs text-slate-500 uppercase">Silhouette</p>
                      <p className="font-medium capitalize">{designStore.currentDesign.silhouette.replace('-', ' ')}</p>
                    </div>
                    <div>
                      <p className="text-xs text-slate-500 uppercase">Material</p>
                      <p className="font-medium capitalize">{designStore.currentDesign.material.replace('-', ' ')}</p>
                    </div>
                    <div>
                      <p className="text-xs text-slate-500 uppercase">Base Color</p>
                      <p className="font-medium capitalize">{designStore.currentDesign.baseColor}</p>
                    </div>
                    <div>
                      <p className="text-xs text-slate-500 uppercase">Trim Color</p>
                      <p className="font-medium capitalize">{designStore.currentDesign.trimColor}</p>
                    </div>
                    <div>
                      <p className="text-xs text-slate-500 uppercase">Pattern</p>
                      <p className="font-medium capitalize">{designStore.currentDesign.pattern}</p>
                    </div>
                    <div>
                      <p className="text-xs text-slate-500 uppercase">Hardware</p>
                      <p className="font-medium capitalize">{designStore.currentDesign.hardware.replace('-', ' ')}</p>
                    </div>
                  </div>
                </CardContent>
              </Card>
            )}
          </div>
        </div>
      </div>

      {/* Checkout Dialog */}
      <Dialog open={showCheckout} onOpenChange={setShowCheckout}>
        <DialogContent className="max-w-lg max-h-[90vh] overflow-y-auto">
          <DialogHeader>
            <DialogTitle className="text-2xl">Complete Your Order</DialogTitle>
          </DialogHeader>
          
          <div className="space-y-6 py-4">
            {/* Order Summary */}
            <div className="bg-slate-50 rounded-xl p-4">
              <h4 className="font-semibold mb-3">Order Summary</h4>
              <div className="flex gap-4">
                {designStore.generatedImage && (
                  <img 
                    src={designStore.generatedImage}
                    alt="Your Design"
                    className="w-24 h-24 object-cover rounded-lg"
                  />
                )}
                <div className="flex-1">
                  <p className="font-medium capitalize">
                    {SILHOUETTE_OPTIONS.find(s => s.value === designStore.currentDesign.silhouette)?.label}
                  </p>
                  <p className="text-sm text-slate-500">
                    {MATERIAL_OPTIONS.find(m => m.value === designStore.currentDesign.material)?.label}
                  </p>
                  <p className="text-lg font-bold text-amber-600 mt-1">
                    PKR {calculatePrice().toLocaleString()}
                  </p>
                </div>
              </div>
            </div>

            {/* Size & Quantity */}
            <div className="grid grid-cols-2 gap-4">
              <div className="space-y-2">
                <Label>Size (EU)</Label>
                <Select value={size.toString()} onValueChange={(v) => setSize(parseInt(v))}>
                  <SelectTrigger>
                    <SelectValue />
                  </SelectTrigger>
                  <SelectContent>
                    {SHOE_SIZES.map((s) => (
                      <SelectItem key={s} value={s.toString()}>{s}</SelectItem>
                    ))}
                  </SelectContent>
                </Select>
              </div>
              <div className="space-y-2">
                <Label>Quantity</Label>
                <Select value={quantity.toString()} onValueChange={(v) => setQuantity(parseInt(v))}>
                  <SelectTrigger>
                    <SelectValue />
                  </SelectTrigger>
                  <SelectContent>
                    {[1, 2, 3, 4, 5].map((q) => (
                      <SelectItem key={q} value={q.toString()}>{q}</SelectItem>
                    ))}
                  </SelectContent>
                </Select>
              </div>
            </div>

            {/* Customer Info */}
            <div className="space-y-4">
              <div className="space-y-2">
                <Label>Full Name *</Label>
                <Input 
                  value={customerInfo.name}
                  onChange={(e) => setCustomerInfo({...customerInfo, name: e.target.value})}
                  placeholder="Enter your full name"
                />
              </div>
              <div className="space-y-2">
                <Label>Email *</Label>
                <Input 
                  type="email"
                  value={customerInfo.email}
                  onChange={(e) => setCustomerInfo({...customerInfo, email: e.target.value})}
                  placeholder="your@email.com"
                />
              </div>
              <div className="space-y-2">
                <Label>Phone *</Label>
                <Input 
                  value={customerInfo.phone}
                  onChange={(e) => setCustomerInfo({...customerInfo, phone: e.target.value})}
                  placeholder="+92 300 1234567"
                />
              </div>
              <div className="space-y-2">
                <Label>Delivery Address</Label>
                <Input 
                  value={customerInfo.address}
                  onChange={(e) => setCustomerInfo({...customerInfo, address: e.target.value})}
                  placeholder="Your complete address"
                />
              </div>
            </div>

            {/* Total */}
            <div className="border-t pt-4">
              <div className="flex items-center justify-between text-lg">
                <span className="font-semibold">Total Amount</span>
                <span className="font-bold text-amber-600 text-xl">
                  PKR {calculatePrice().toLocaleString()}
                </span>
              </div>
            </div>

            {/* Submit Button */}
            <Button 
              onClick={handleCheckout}
              className="w-full bg-gradient-to-r from-amber-500 to-orange-600 hover:from-amber-600 hover:to-orange-700 text-white py-6"
            >
              <ShoppingBag className="w-5 h-5 mr-2" />
              Place Order
              <ChevronRight className="w-5 h-5 ml-2" />
            </Button>
          </div>
        </DialogContent>
      </Dialog>

      {/* Success Dialog */}
      <Dialog open={showSuccess} onOpenChange={setShowSuccess}>
        <DialogContent className="max-w-md text-center">
          <div className="py-8">
            <div className="w-20 h-20 rounded-full bg-green-100 flex items-center justify-center mx-auto mb-6">
              <Check className="w-10 h-10 text-green-600" />
            </div>
            <h3 className="text-2xl font-bold text-slate-900 mb-2">Order Placed Successfully!</h3>
            <p className="text-slate-600 mb-6">
              Thank you for your order. We've sent a confirmation email and will connect you with a skilled artisan soon.
            </p>
            <div className="flex gap-3 justify-center">
              <Button 
                onClick={() => {
                  setShowSuccess(false);
                  designStore.resetDesign();
                }}
                variant="outline"
              >
                Design Another
              </Button>
              <Button 
                onClick={() => setShowSuccess(false)}
                className="bg-amber-500 hover:bg-amber-600 text-white"
              >
                View My Orders
              </Button>
            </div>
          </div>
        </DialogContent>
      </Dialog>
    </div>
  );
}
