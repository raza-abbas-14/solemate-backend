import { useState } from 'react';
import { 
  MousePointer, 
  Sparkles, 
  ShoppingBag, 
  Truck, 
  Check,
  ArrowRight,
  Palette,
  Cpu,
  Handshake
} from 'lucide-react';
import { Card, CardContent } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';

const customerSteps = [
  {
    icon: MousePointer,
    title: 'Select Your Style',
    description: 'Choose from traditional Khussas, elegant heels, classic loafers, and more. Pick your base silhouette to begin.',
    color: 'from-blue-500 to-blue-600',
    bgColor: 'bg-blue-50',
  },
  {
    icon: Palette,
    title: 'Customize Every Detail',
    description: 'Select materials, colors, patterns, and hardware. Mix and match to create your unique design.',
    color: 'from-purple-500 to-purple-600',
    bgColor: 'bg-purple-50',
  },
  {
    icon: Sparkles,
    title: 'AI Generates Preview',
    description: 'Our AI creates a photorealistic image of your custom shoe. See exactly what you\'ll get before ordering.',
    color: 'from-amber-500 to-orange-600',
    bgColor: 'bg-amber-50',
  },
  {
    icon: ShoppingBag,
    title: 'Place Your Order',
    description: 'Review your design, select size and quantity, and complete your order with secure payment.',
    color: 'from-green-500 to-green-600',
    bgColor: 'bg-green-50',
  },
  {
    icon: Handshake,
    title: 'Artisan Crafting',
    description: 'Your design is sent to skilled local shoemakers who bring your vision to life with expert craftsmanship.',
    color: 'from-rose-500 to-rose-600',
    bgColor: 'bg-rose-50',
  },
  {
    icon: Truck,
    title: 'Delivery to Doorstep',
    description: 'Receive your custom-made shoes at your doorstep. Track your order status throughout the process.',
    color: 'from-indigo-500 to-indigo-600',
    bgColor: 'bg-indigo-50',
  },
];

const vendorSteps = [
  {
    icon: Check,
    title: 'Receive Order',
    description: 'Get detailed order information including AI-generated design preview and exact specifications.',
    color: 'from-blue-500 to-blue-600',
    bgColor: 'bg-blue-50',
  },
  {
    icon: Cpu,
    title: 'View Design Blueprint',
    description: 'Access the complete design recipe with material requirements, measurements, and visual reference.',
    color: 'from-purple-500 to-purple-600',
    bgColor: 'bg-purple-50',
  },
  {
    icon: Palette,
    title: 'Craft with Precision',
    description: 'Use the detailed specifications to create the exact design requested by the customer.',
    color: 'from-amber-500 to-orange-600',
    bgColor: 'bg-amber-50',
  },
  {
    icon: ArrowRight,
    title: 'Update Status',
    description: 'Keep customers informed by updating order status: In Production, Quality Check, Shipped.',
    color: 'from-green-500 to-green-600',
    bgColor: 'bg-green-50',
  },
];

export function HowItWorks() {
  const [activeView, setActiveView] = useState<'customer' | 'vendor'>('customer');
  const steps = activeView === 'customer' ? customerSteps : vendorSteps;

  return (
    <div className="py-20 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="text-center mb-12">
          <Badge className="mb-4 bg-slate-100 text-slate-700 hover:bg-slate-100">
            Simple Process
          </Badge>
          <h2 className="text-3xl sm:text-4xl font-bold text-slate-900 mb-4">
            How SoleMate AI Works
          </h2>
          <p className="text-lg text-slate-600 max-w-2xl mx-auto mb-8">
            From design to delivery, experience a seamless journey creating your perfect pair of shoes.
          </p>

          {/* View Toggle */}
          <div className="inline-flex p-1 bg-slate-100 rounded-xl">
            <button
              onClick={() => setActiveView('customer')}
              className={`px-6 py-2.5 rounded-lg font-medium transition-all ${
                activeView === 'customer'
                  ? 'bg-white text-amber-600 shadow-sm'
                  : 'text-slate-600 hover:text-slate-900'
              }`}
            >
              For Customers
            </button>
            <button
              onClick={() => setActiveView('vendor')}
              className={`px-6 py-2.5 rounded-lg font-medium transition-all ${
                activeView === 'vendor'
                  ? 'bg-white text-amber-600 shadow-sm'
                  : 'text-slate-600 hover:text-slate-900'
              }`}
            >
              For Vendors
            </button>
          </div>
        </div>

        {/* Steps Grid */}
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
          {steps.map((step, index) => (
            <Card 
              key={index} 
              className="group border-slate-200 hover:border-amber-300 transition-all duration-300 card-hover overflow-hidden"
            >
              <CardContent className="p-6">
                {/* Step Number & Icon */}
                <div className="flex items-start justify-between mb-4">
                  <div className={`w-14 h-14 rounded-xl ${step.bgColor} flex items-center justify-center`}>
                    <step.icon className={`w-7 h-7 bg-gradient-to-br ${step.color} bg-clip-text text-transparent`} 
                      style={{ color: step.color.includes('blue') ? '#3b82f6' : 
                               step.color.includes('purple') ? '#a855f7' :
                               step.color.includes('amber') ? '#f59e0b' :
                               step.color.includes('green') ? '#22c55e' :
                               step.color.includes('rose') ? '#f43f5e' :
                               step.color.includes('indigo') ? '#6366f1' : '#f59e0b' }}
                    />
                  </div>
                  <span className="text-4xl font-bold text-slate-100 group-hover:text-amber-100 transition-colors">
                    {String(index + 1).padStart(2, '0')}
                  </span>
                </div>

                {/* Content */}
                <h3 className="text-xl font-semibold text-slate-900 mb-2">
                  {step.title}
                </h3>
                <p className="text-slate-600 leading-relaxed">
                  {step.description}
                </p>
              </CardContent>
            </Card>
          ))}
        </div>

        {/* CTA */}
        <div className="mt-12 text-center">
          {activeView === 'customer' ? (
            <Button
              size="lg"
              onClick={() => document.getElementById('design-studio')?.scrollIntoView({ behavior: 'smooth' })}
              className="bg-gradient-to-r from-amber-500 to-orange-600 hover:from-amber-600 hover:to-orange-700 text-white"
            >
              <Sparkles className="w-5 h-5 mr-2" />
              Start Designing Now
              <ArrowRight className="w-5 h-5 ml-2" />
            </Button>
          ) : (
            <Button
              size="lg"
              variant="outline"
              onClick={() => document.querySelector('nav')?.scrollIntoView({ behavior: 'smooth' })}
              className="border-slate-300 hover:border-amber-500 hover:text-amber-600"
            >
              <Handshake className="w-5 h-5 mr-2" />
              Become a Vendor Partner
            </Button>
          )}
        </div>
      </div>
    </div>
  );
}
