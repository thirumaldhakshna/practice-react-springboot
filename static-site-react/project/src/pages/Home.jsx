import ProductCard from '../components/ProductCard';

const PRODUCTS = [
  {
    id: 1,
    title: 'Wireless Noise-Canceling Headphones',
    description: 'Experience premium sound quality with industry-leading active noise cancellation and 30-hour battery life.',
    price: 14999,
    image: 'https://images.unsplash.com/photo-1618366712010-f4ae9c647dcb?auto=format&fit=crop&q=80&w=400&h=300'
  },
  {
    id: 2,
    title: 'Smart Fitness Watch Series 5',
    description: 'Track your health, workouts, and sleep with this sleek, water-resistant smartwatch featuring an always-on display.',
    price: 8999,
    image: 'https://images.unsplash.com/photo-1546868871-7041f2a55e12?auto=format&fit=crop&q=80&w=400&h=300'
  },
  {
    id: 3,
    title: 'Ultra-Slim Mechanical Keyboard',
    description: 'Boost your productivity with tactile feedback, customizable RGB backlighting, and a compact aluminum body.',
    price: 6500,
    image: 'https://images.unsplash.com/photo-1595225476474-87563907a212?auto=format&fit=crop&q=80&w=400&h=300'
  }
];

function Home({ onAddToCart }) {
  return (
    <div className="products-view">
      <h2 className="section-title">Featured Products</h2>
      <div className="products-grid">
        {PRODUCTS.map((product) => (
          <ProductCard key={product.id} product={product} onAddToCart={onAddToCart} />
        ))}
      </div>
    </div>
  );
}

export default Home;
