import { 
  Sparkles, 
  Palette, 
  Shield, 
  Zap, 
  Heart, 
  Globe,
  Award,
  Clock,
  Leaf
} from 'lucide-react';
import { Card, CardContent } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';

const features = [
  {
    icon: Sparkles,
    title: 'AI-Powered Visualization',
    description: 'See exactly what your custom shoe will look like before placing an order. Our advanced AI generates photorealistic previews in seconds.',
    color: 'from-amber-500 to-orange-600',
    bgColor: 'bg-amber-50',
  },
  {
    icon: Palette,
    title: 'Unlimited Customization',
    description: 'Choose from thousands of combinations. Mix silhouettes, materials, colors, patterns, and hardware to create truly unique designs.',
    color: 'from-purple-500 to-pink-600',
    bgColor: 'bg-purple-50',
  },
  {
    icon: Shield,
    title: 'Quality Guarantee',
    description: 'Every pair is crafted by verified skilled artisans. We ensure premium materials and expert craftsmanship on every order.',
    color: 'from-blue-500 to-cyan-600',
    bgColor: 'bg-blue-50',
  },
  {
    icon: Zap,
    title: 'Lightning Fast Process',
    description: 'From design to delivery in days, not weeks. Our streamlined platform connects you directly with artisans for quick turnaround.',
    color: 'from-yellow-500 to-amber-600',
    bgColor: 'bg-yellow-50',
  },
  {
    icon: Heart,
    title: 'Support Local Artisans',
    description: 'Every purchase directly supports Pakistani shoemakers and leather crafters, preserving traditional craftsmanship.',
    color: 'from-rose-500 to-red-600',
    bgColor: 'bg-rose-50',
  },
  {
    icon: Globe,
    title: 'Nationwide Delivery',
    description: 'We deliver across Pakistan. Track your order status in real-time from production to your doorstep.',
    color: 'from-green-500 to-emerald-600',
    bgColor: 'bg-green-50',
  },
  {
    icon: Award,
    title: 'Premium Materials',
    description: 'Choose from genuine leather, soft suede, luxurious velvet, and more. Only the finest materials for your custom shoes.',
    color: 'from-indigo-500 to-violet-600',
    bgColor: 'bg-indigo-50',
  },
  {
    icon: Clock,
    title: 'Save Your Designs',
    description: 'Create an account to save your favorite designs, track orders, and reorder with a single click.',
    color: 'from-cyan-500 to-blue-600',
    bgColor: 'bg-cyan-50',
  },
  {
    icon: Leaf,
    title: 'Sustainable Choice',
    description: 'Made-to-order means less waste. Support sustainable fashion by ordering exactly what you want, when you want it.',
    color: 'from-emerald-500 to-green-600',
    bgColor: 'bg-emerald-50',
  },
];

const stats = [
  { value: '1000+', label: 'Design Combinations' },
  { value: '500+', label: 'Happy Customers' },
  { value: '50+', label: 'Artisan Partners' },
  { value: '98%', label: 'Satisfaction Rate' },
];

export function Features() {
  return (
    <div className="py-20 bg-gradient-to-b from-slate-50 to-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="text-center mb-16">
          <Badge className="mb-4 bg-amber-100 text-amber-700 hover:bg-amber-100">
            Why Choose Us
          </Badge>
          <h2 className="text-3xl sm:text-4xl font-bold text-slate-900 mb-4">
            Features That Set Us Apart
          </h2>
          <p className="text-lg text-slate-600 max-w-2xl mx-auto">
            SoleMate AI combines cutting-edge technology with traditional craftsmanship to deliver an unparalleled shoe customization experience.
          </p>
        </div>

        {/* Stats */}
        <div className="grid grid-cols-2 md:grid-cols-4 gap-6 mb-16">
          {stats.map((stat, index) => (
            <Card key={index} className="border-slate-200 text-center">
              <CardContent className="p-6">
                <p className="text-3xl sm:text-4xl font-bold bg-gradient-to-r from-amber-500 to-orange-600 bg-clip-text text-transparent mb-1">
                  {stat.value}
                </p>
                <p className="text-slate-600 text-sm">{stat.label}</p>
              </CardContent>
            </Card>
          ))}
        </div>

        {/* Features Grid */}
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
          {features.map((feature, index) => (
            <Card 
              key={index} 
              className="group border-slate-200 hover:border-amber-300 transition-all duration-300 card-hover"
            >
              <CardContent className="p-6">
                {/* Icon */}
                <div className={`w-14 h-14 rounded-xl ${feature.bgColor} flex items-center justify-center mb-4 group-hover:scale-110 transition-transform`}>
                  <feature.icon 
                    className="w-7 h-7" 
                    style={{ 
                      color: feature.color.includes('amber') ? '#f59e0b' : 
                             feature.color.includes('purple') ? '#a855f7' :
                             feature.color.includes('blue') ? '#3b82f6' :
                             feature.color.includes('yellow') ? '#eab308' :
                             feature.color.includes('rose') ? '#f43f5e' :
                             feature.color.includes('green') ? '#22c55e' :
                             feature.color.includes('indigo') ? '#6366f1' :
                             feature.color.includes('cyan') ? '#06b6d4' :
                             feature.color.includes('emerald') ? '#10b981' : '#f59e0b'
                    }}
                  />
                </div>

                {/* Content */}
                <h3 className="text-lg font-semibold text-slate-900 mb-2">
                  {feature.title}
                </h3>
                <p className="text-slate-600 text-sm leading-relaxed">
                  {feature.description}
                </p>
              </CardContent>
            </Card>
          ))}
        </div>

        {/* Bottom CTA */}
        <div className="mt-16 text-center">
          <div className="inline-flex items-center gap-2 px-6 py-3 rounded-full bg-gradient-to-r from-amber-500 to-orange-600 text-white shadow-lg shadow-amber-500/25">
            <Sparkles className="w-5 h-5" />
            <span className="font-medium">Ready to create your perfect pair?</span>
          </div>
        </div>
      </div>
    </div>
  );
}
