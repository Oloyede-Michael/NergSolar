import React, { useState, useEffect } from "react";
import {
  ShoppingCart,
  Star,
  Clock,
  ArrowRight,
  Zap,
  Shield,
  Truck,
} from "lucide-react";
import AnimatedSection from "./AnimatedSection";

const SalesPage = () => {
  const [products, setProducts] = useState([]);
  const [loading, setLoading] = useState(true);

  const [timeLeft, setTimeLeft] = useState({
    hours: 0,
    minutes: 0,
    seconds: 0,
  });
  const [saleEndDate, setSaleEndDate] = useState(null);

  // Simulate fetching sale configuration (e.g. from an API or Admin panel)
  useEffect(() => {
    const fetchSaleConfig = async () => {
      // In a real application, fetch from /api/sale-config
      const config = {
        endDate: new Date(
          Date.now() + 48 * 60 * 60 * 1000 + 15 * 60 * 1000 + 22 * 1000,
        ).toISOString(),
      };
      setSaleEndDate(new Date(config.endDate));
    };
    fetchSaleConfig();
  }, []);

  // Timer Countdown Logic
  useEffect(() => {
    if (!saleEndDate) return;

    const interval = setInterval(() => {
      const now = new Date();
      const difference = saleEndDate - now;

      if (difference <= 0) {
        clearInterval(interval);
        setTimeLeft({ hours: 0, minutes: 0, seconds: 0 });
      } else {
        const hours = Math.floor(difference / (1000 * 60 * 60));
        const minutes = Math.floor((difference / 1000 / 60) % 60);
        const seconds = Math.floor((difference / 1000) % 60);
        setTimeLeft({ hours, minutes, seconds });
      }
    }, 1000);

    return () => clearInterval(interval);
  }, [saleEndDate]);

  // Simulating an API call to fetch sales products
  useEffect(() => {
    const fetchSalesProducts = async () => {
      // In a real application, this would be a fetch() call to your backend
      // e.g., const response = await fetch('/api/sales-products');
      // const data = await response.json();

      const mockApiData = [
        {
          id: "sp-1",
          title: "Premium Monocrystalline Solar Panel 400W",
          description:
            "High-efficiency 400W solar panel perfect for residential and commercial roofs. Engineered for maximum durability and energy output even in low-light conditions.",
          image: "/images/solar-power-panel.jpg",
          originalPrice: 120000,
          salePrice: 85000,
          discountPercentage: 29,
          rating: 4.8,
          reviews: 124,
          stock: 45,
          badge: "Flash Sale",
        },
        {
          id: "sp-2",
          title: "Off-Grid Complete Solar Kit 5kW",
          description:
            "Everything you need to go off-grid. Includes 5kW inverter, 4x 400W panels, 5kWh LiFePO4 battery, and all necessary mounting hardware and cables.",
          image: "/images/solar_panels.jpg",
          originalPrice: 2500000,
          salePrice: 1950000,
          discountPercentage: 22,
          rating: 4.9,
          reviews: 89,
          stock: 12,
          badge: "Bundle Deal",
        },
        {
          id: "sp-3",
          title: "Smart MPPT Solar Charge Controller 60A",
          description:
            "Advanced maximum power point tracking technology with built-in Bluetooth monitoring via smartphone app. Protects batteries from overcharging.",
          image: "/images/power_pack.jpg",
          originalPrice: 95000,
          salePrice: 70000,
          discountPercentage: 26,
          rating: 4.6,
          reviews: 210,
          stock: 80,
          badge: "Top Seller",
        },
        {
          id: "sp-4",
          title: "LiFePO4 Deep Cycle Battery 12V 200Ah",
          description:
            "Long-lasting lithium iron phosphate battery with 6000+ cycles. Built-in BMS for protection and optimum performance. Perfect for solar storage.",
          image: "/images/solar_fan.jpg",
          originalPrice: 450000,
          salePrice: 380000,
          discountPercentage: 15,
          rating: 4.7,
          reviews: 156,
          stock: 25,
          badge: "Limited Stock",
        },
        {
          id: "sp-5",
          title: "Hybrid Solar Inverter 3kVA/24V",
          description:
            "Pure sine wave inverter with built-in MPPT charge controller. Seamlessly switches between solar, battery, and grid power.",
          image: "/images/solar_watch.png",
          originalPrice: 280000,
          salePrice: 210000,
          discountPercentage: 25,
          rating: 4.5,
          reviews: 67,
          stock: 30,
          badge: "Clearance",
        },
        {
          id: "sp-6",
          title: "Portable Solar Power Station 1000Wh",
          description:
            "Take solar power anywhere. Features AC, DC, and USB outlets. Recharges via solar panels, wall outlet, or car port.",
          image: "/images/solar_watch2.png",
          originalPrice: 350000,
          salePrice: 299000,
          discountPercentage: 14,
          rating: 4.9,
          reviews: 342,
          stock: 150,
          badge: "Hot Deal",
        },
      ];

      // Simulate network delay
      setTimeout(() => {
        setProducts(mockApiData);
        setLoading(false);
      }, 800);
    };

    fetchSalesProducts();
  }, []);

  const formatPrice = (price) => {
    return new Intl.NumberFormat("en-NG", {
      style: "currency",
      currency: "NGN",
      minimumFractionDigits: 0,
    }).format(price);
  };

  const handleAddToCart = (productName) => {
    const toast = document.createElement("div");
    toast.className =
      "fixed bottom-4 right-4 bg-gray-900 text-white px-6 py-3 rounded-lg shadow-2xl z-50 animate-in fade-in slide-in-from-bottom-5 duration-300";
    toast.innerHTML = `<span class="font-bold">Added:</span> ${productName}`;
    document.body.appendChild(toast);

    setTimeout(() => {
      toast.classList.add("fade-out", "slide-out-to-bottom-5");
      setTimeout(() => document.body.removeChild(toast), 300);
    }, 3000);
  };

  return (
    <div className="w-full bg-gray-50 min-h-screen pb-16">
      {/* Sales Hero Banner */}
      <div className="relative w-full overflow-hidden bg-gray-900 min-h-[500px] flex items-center">
        {/* Background Image */}
        <div
          className="absolute inset-0 z-0 bg-cover bg-center bg-no-repeat opacity-40 mix-blend-overlay"
          style={{ backgroundImage: "url('/images/solar_panels.jpg')" }}
        ></div>

        {/* Glowing Sun Effects */}
        <div className="absolute top-10 right-10 md:top-20 md:right-20 w-32 h-32 md:w-64 md:h-64 bg-yellow-400 rounded-full blur-2xl opacity-30 z-0"></div>
        <div className="absolute bottom-0 left-1/4 w-96 h-96 bg-cyan-500 rounded-full blur-[60px] opacity-20 z-0"></div>

        <div className="container mx-auto px-6 py-16 relative z-10">
          <div className="max-w-3xl bg-white/10 backdrop-blur-md border border-white/20 p-8 md:p-12 rounded-3xl shadow-lg">
            {/* Dynamic Timer */}
            <div className="inline-flex items-center gap-3 px-4 py-2 bg-linear-to-r from-yellow-400 to-orange-500 rounded-full text-gray-900 font-bold mb-8 shadow-md">
              <Clock size={18} className="animate-pulse" />
              <span>Sale Ends In:</span>
              <div className="flex gap-1 items-center bg-white/20 px-2 py-1 rounded-md backdrop-blur-sm">
                <div>
                  <span className="w-6 text-center">
                    {timeLeft.hours.toString().padStart(2, "0")}
                  </span>
                  h
                </div>{" "}
                :
                <div>
                  <span className="w-6 text-center">
                    {timeLeft.minutes.toString().padStart(2, "0")}
                  </span>
                  m
                </div>{" "}
                :
                <div>
                  <span className="w-6 text-center">
                    {timeLeft.seconds.toString().padStart(2, "0")}
                  </span>
                  s
                </div>
              </div>
            </div>

            <h1 className="text-5xl md:text-7xl font-extrabold mb-6 text-transparent bg-clip-text bg-linear-to-r from-white via-yellow-200 to-cyan-200 drop-shadow-sm leading-tight">
              Solar Power
              <br />
              Super Sale
            </h1>

            <p className="text-xl md:text-2xl mb-10 text-gray-200 font-medium leading-relaxed max-w-2xl">
              Harness the sun and save up to{" "}
              <span className="text-yellow-400 font-bold text-3xl">40%</span> on
              premium panels, batteries, and complete solar kits. Limited time
              offer!
            </p>

            <button
              onClick={() =>
                document
                  .getElementById("sales-cards-section")
                  ?.scrollIntoView({ behavior: "smooth" })
              }
              className="bg-linear-to-r from-cyan-500 to-blue-600 text-white px-10 py-4 rounded-full font-bold text-lg hover:from-cyan-400 hover:to-blue-500 transition-all shadow-md hover:shadow-lg flex items-center gap-3 group transform hover:-translate-y-1"
            >
              Shop The Sale
              <ArrowRight
                size={22}
                className="group-hover:translate-x-2 transition-transform"
              />
            </button>
          </div>
        </div>
      </div>

      {/* Trust Badges */}
      <div className="bg-white border-b border-gray-200">
        <div className="container mx-auto px-6 py-6">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6 text-center divide-y md:divide-y-0 md:divide-x divide-gray-200">
            <div className="flex items-center justify-center gap-3 py-2">
              <Shield className="text-cyan-500" size={28} />
              <div className="text-left">
                <p className="font-bold text-gray-900">Extended Warranty</p>
                <p className="text-sm text-gray-500">
                  Up to 25 years on panels
                </p>
              </div>
            </div>
            <div className="flex items-center justify-center gap-3 py-2">
              <Zap className="text-cyan-500" size={28} />
              <div className="text-left">
                <p className="font-bold text-gray-900">High Efficiency</p>
                <p className="text-sm text-gray-500">
                  Premium Tier 1 Equipment
                </p>
              </div>
            </div>
            <div className="flex items-center justify-center gap-3 py-2">
              <Truck className="text-cyan-500" size={28} />
              <div className="text-left">
                <p className="font-bold text-gray-900">
                  Free Nationwide Delivery
                </p>
                <p className="text-sm text-gray-500">On orders over ₦500,000</p>
              </div>
            </div>
          </div>
        </div>
      </div>

      <div id="sales-cards-section" className="container mx-auto px-6 mt-12">
        <AnimatedSection>
          <div className="flex justify-between items-end mb-8 border-b border-gray-300 pb-4">
            <div>
              <h2 className="text-3xl md:text-4xl font-bold text-gray-900">
                Exclusive Deals
              </h2>
              <p className="text-gray-600 mt-2">
                Top tier solar equipment at unbeatable prices.
              </p>
            </div>
            <div className="hidden sm:block text-sm font-medium text-cyan-600 bg-cyan-50 px-3 py-1 rounded-full">
              {products.length} Items on Sale
            </div>
          </div>
        </AnimatedSection>

        {loading ? (
          <div className="flex justify-center items-center py-20">
            <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-cyan-500"></div>
          </div>
        ) : (
          <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-5 gap-6">
            {products.map((product, index) => (
              <AnimatedSection key={product.id} delay={index * 100}>
                <div className="bg-white rounded-lg overflow-hidden hover:shadow-lg transition-shadow border border-gray-100 group flex flex-col h-full">
                  {/* Product Image Area */}
                  <div className="relative aspect-square bg-gray-100 p-4 flex items-center justify-center overflow-hidden">
                    {/* Badges */}
                    <div className="absolute top-3 left-3 flex flex-col gap-2 z-10">
                      <span className="bg-cyan-600 text-white text-xs font-bold px-3 py-1 rounded-full shadow-sm">
                        {product.discountPercentage}% OFF
                      </span>
                      {product.badge && (
                        <span className="bg-cyan-500 text-white text-xs font-bold px-3 py-1 rounded-full shadow-sm w-max">
                          {product.badge}
                        </span>
                      )}
                    </div>

                    <img
                      src={product.image}
                      alt={product.title}
                      className="w-full h-full object-contain mix-blend-multiply group-hover:scale-105 transition-transform duration-500"
                    />
                  </div>

                  {/* Product Info */}
                  <div className="p-4 flex flex-col grow">
                    <div className="flex items-center gap-1 mb-2">
                      <Star
                        className="fill-yellow-400 text-yellow-400"
                        size={16}
                      />
                      <span className="text-sm font-bold text-gray-700">
                        {product.rating}
                      </span>
                      <span className="text-sm text-gray-400">
                        ({product.reviews})
                      </span>
                    </div>

                    <h3 className="text-lg font-bold text-gray-900 mb-2 line-clamp-2 hover:text-cyan-600 cursor-pointer transition-colors">
                      {product.title}
                    </h3>

                    <p className="text-sm text-gray-600 mb-6 line-clamp-3 grow">
                      {product.description}
                    </p>

                    <div className="mt-auto">
                      <div className="flex flex-col mb-4">
                        <span className="text-sm text-gray-400 line-through mb-1">
                          {formatPrice(product.originalPrice)}
                        </span>
                        <div className="flex items-baseline gap-2">
                          <span className="text-2xl font-bold text-cyan-600">
                            {formatPrice(product.salePrice)}
                          </span>
                        </div>
                      </div>

                      {/* Stock Progress */}
                      <div className="mb-4">
                        <div className="flex justify-between text-xs text-gray-500 mb-1">
                          <span>Available: {product.stock}</span>
                          <span className="text-cyan-600 font-semibold">
                            Almost Sold Out
                          </span>
                        </div>
                        <div className="w-full bg-gray-200 rounded-full h-1.5">
                          <div
                            className="bg-cyan-500 h-1.5 rounded-full"
                            style={{
                              width: `${Math.max(10, Math.min(100, (product.stock / 200) * 100))}%`,
                            }}
                          ></div>
                        </div>
                      </div>

                      <button
                        onClick={() => handleAddToCart(product.title)}
                        className="w-full bg-cyan-500 hover:bg-cyan-600 text-white font-semibold py-4 px-8 rounded-lg transition-colors flex items-center justify-center gap-2 group"
                      >
                        <ShoppingCart
                          size={18}
                          className="group-hover:animate-bounce"
                        />
                        Add to Cart
                      </button>
                    </div>
                  </div>
                </div>
              </AnimatedSection>
            ))}
          </div>
        )}
      </div>
    </div>
  );
};

export default SalesPage;
