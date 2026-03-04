import Header from '../components/Header';
import Footer from '../components/Footer';
import { Card } from '../components/ui/card';
import { Badge } from '../components/ui/badge';
import { Calendar, TrendingUp, Star } from 'lucide-react';
import { ImageWithFallback } from '../components/figma/ImageWithFallback';

const news = [
  {
    id: 1,
    title: 'Tata Nexon EV Gets Major Update with Enhanced Range',
    category: 'Launch',
    date: 'March 1, 2026',
    image: 'https://images.unsplash.com/photo-1609661753389-7ce5596ca82f?w=1080',
    excerpt: 'Tata Motors announces significant improvements to their popular electric SUV.'
  },
  {
    id: 2,
    title: 'Hyundai Creta 2026: First Drive Review',
    category: 'Review',
    date: 'February 28, 2026',
    image: 'https://images.unsplash.com/photo-1758411898312-8592bb81e30d?w=1080',
    excerpt: 'We drive the updated Creta and share our detailed impressions.'
  },
  {
    id: 3,
    title: 'Electric Vehicle Sales Surge 45% in Q1 2026',
    category: 'News',
    date: 'February 25, 2026',
    image: 'https://images.unsplash.com/photo-1652904863459-54e8b5a65b25?w=1080',
    excerpt: 'Market analysis shows unprecedented growth in EV adoption across India.'
  },
];

const reviews = [
  {
    id: 1,
    car: 'Mahindra XUV700',
    rating: 4.5,
    pros: ['Loaded with features', 'Spacious cabin', 'ADAS Level 2'],
    cons: ['Higher price', 'Fuel efficiency could be better'],
    image: 'https://images.unsplash.com/photo-1612705166546-641e59cef326?w=1080'
  },
  {
    id: 2,
    car: 'Maruti Suzuki Swift',
    rating: 4.3,
    pros: ['Excellent mileage', 'Affordable price', 'Reliable'],
    cons: ['Basic features', 'Limited boot space'],
    image: 'https://images.unsplash.com/photo-1753803932015-b8f45c1a6043?w=1080'
  },
];

export default function ReviewsNews() {
  return (
    <div className="min-h-screen bg-gray-50">
      <Header />

      <div className="bg-gradient-to-r from-purple-500 via-pink-500 to-red-500 py-16">
        <div className="max-w-7xl mx-auto px-4 text-center">
          <h1 className="text-5xl font-bold text-white mb-4">Reviews & News</h1>
          <p className="text-xl text-white/90">
            Stay updated with latest reviews, news, and automotive insights
          </p>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-4 py-12">
        {/* Latest News */}
        <section className="mb-16">
          <h2 className="text-3xl font-bold mb-6 flex items-center gap-2">
            <TrendingUp className="w-8 h-8 text-purple-600" />
            Latest News
          </h2>
          <div className="grid md:grid-cols-3 gap-6">
            {news.map(article => (
              <Card key={article.id} className="overflow-hidden hover:shadow-xl transition-shadow cursor-pointer">
                <div className="h-48 overflow-hidden">
                  <ImageWithFallback
                    src={article.image}
                    alt={article.title}
                    className="w-full h-full object-cover hover:scale-110 transition-transform"
                  />
                </div>
                <div className="p-5">
                  <Badge className="mb-3 bg-purple-100 text-purple-700">{article.category}</Badge>
                  <h3 className="text-xl font-bold mb-2">{article.title}</h3>
                  <p className="text-gray-600 text-sm mb-3">{article.excerpt}</p>
                  <div className="flex items-center gap-2 text-sm text-gray-500">
                    <Calendar className="w-4 h-4" />
                    {article.date}
                  </div>
                </div>
              </Card>
            ))}
          </div>
        </section>

        {/* Car Reviews */}
        <section>
          <h2 className="text-3xl font-bold mb-6 flex items-center gap-2">
            <Star className="w-8 h-8 text-orange-600" />
            Expert Reviews
          </h2>
          <div className="grid md:grid-cols-2 gap-6">
            {reviews.map(review => (
              <Card key={review.id} className="p-6">
                <div className="flex gap-6">
                  <div className="w-48 h-32 rounded-lg overflow-hidden flex-shrink-0">
                    <ImageWithFallback
                      src={review.image}
                      alt={review.car}
                      className="w-full h-full object-cover"
                    />
                  </div>
                  <div className="flex-1">
                    <h3 className="text-2xl font-bold mb-2">{review.car}</h3>
                    <div className="flex items-center gap-2 mb-4">
                      <div className="flex">
                        {[...Array(5)].map((_, i) => (
                          <Star
                            key={i}
                            className={`w-5 h-5 ${
                              i < review.rating ? 'fill-yellow-400 text-yellow-400' : 'text-gray-300'
                            }`}
                          />
                        ))}
                      </div>
                      <span className="text-lg font-semibold">{review.rating}/5</span>
                    </div>
                    <div className="space-y-3">
                      <div>
                        <p className="text-sm font-semibold text-green-600 mb-1">Pros:</p>
                        <ul className="text-sm space-y-1">
                          {review.pros.map((pro, i) => (
                            <li key={i} className="text-gray-700">✓ {pro}</li>
                          ))}
                        </ul>
                      </div>
                      <div>
                        <p className="text-sm font-semibold text-red-600 mb-1">Cons:</p>
                        <ul className="text-sm space-y-1">
                          {review.cons.map((con, i) => (
                            <li key={i} className="text-gray-700">✗ {con}</li>
                          ))}
                        </ul>
                      </div>
                    </div>
                  </div>
                </div>
              </Card>
            ))}
          </div>
        </section>
      </div>

      <Footer />
    </div>
  );
}
