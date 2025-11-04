import { useState, useEffect } from "react";
import { motion } from "framer-motion";
import { Link } from "react-router-dom";
import { 
  Megaphone, 
  Search, 
  Filter, 
  MapPin, 
  Calendar,
  Eye,
  Phone,
  Mail,
  ExternalLink,
  TrendingUp
} from "lucide-react";
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";
import NewsSidebar from "@/components/NewsSidebar";

const API_URL = import.meta.env.VITE_API_URL || 'http://localhost:4001/api';
const API_BASE = API_URL.replace('/api', '');

interface Advertisement {
  id: number;
  title: string;
  fullDescription: string;
  company: string;
  category: string;
  imageUrl?: string;
  location: string;
  deadline?: string;
  views: number;
  applicants: number;
  contactPhone?: string;
  contactEmail?: string;
  contactWebsite?: string;
  contactAddress?: string;
  isFeatured?: boolean;
  createdAt: string;
}

const AllAdvertisementsPage = () => {
  const [searchQuery, setSearchQuery] = useState("");
  const [selectedCategory, setSelectedCategory] = useState("all");
  const [advertisements, setAdvertisements] = useState<Advertisement[]>([]);
  const [loading, setLoading] = useState(true);

  // Fetch advertisements from database
  useEffect(() => {
    const fetchAdvertisements = async () => {
      try {
        setLoading(true);
        const response = await fetch(`${API_URL}/advertisements?limit=100`);
        const data = await response.json();
        
        if (data.success && data.data) {
          setAdvertisements(data.data);
        }
      } catch (error) {
        console.error('Failed to fetch advertisements:', error);
      } finally {
        setLoading(false);
      }
    };

    fetchAdvertisements();
  }, []);

  // Get image URL helper
  const getImageUrl = (imageUrl?: string) => {
    if (!imageUrl) {
      return 'https://images.unsplash.com/photo-1586281380349-632531db7ed4?w=600&h=400&fit=crop';
    }
    if (imageUrl.startsWith('http')) {
      return imageUrl;
    }
    return `${API_BASE}${imageUrl}`;
  };

  // Extract unique categories from advertisements
  const categories = ["all", ...Array.from(new Set(advertisements.map(ad => ad.category)))];

  const filteredAds = advertisements.filter((ad) => {
    const matchesSearch = ad.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
                         ad.fullDescription.toLowerCase().includes(searchQuery.toLowerCase()) ||
                         ad.company.toLowerCase().includes(searchQuery.toLowerCase());
    const matchesCategory = selectedCategory === "all" || ad.category === selectedCategory;
    return matchesSearch && matchesCategory;
  });

  if (loading) {
    return (
      <div className="min-h-screen bg-gray-50 flex items-center justify-center">
        <div className="text-center">
          <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-orange-600 mx-auto mb-4"></div>
          <p className="text-gray-600">Loading advertisements...</p>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Hero Section */}
      <div className="bg-gradient-to-r from-orange-600 to-orange-500 text-white py-16 px-4">
        <div className="container mx-auto">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="text-center"
          >
            <div className="flex items-center justify-center gap-3 mb-4">
              <Megaphone className="w-12 h-12" />
              <h1 className="text-5xl font-bold">Amatangazo Yose</h1>
            </div>
            <p className="text-xl text-white/90 mb-8">
              Reba amatangazo yose y'akazi, uburezi, ubucuruzi n'ayandi
            </p>

            {/* Search Bar */}
            <div className="max-w-2xl mx-auto">
              <div className="relative">
                <Search className="absolute left-4 top-1/2 transform -translate-y-1/2 text-gray-400 w-5 h-5" />
                <Input
                  type="text"
                  placeholder="Shakisha amatangazo..."
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  className="pl-12 pr-4 py-6 text-lg rounded-full border-2 border-white/20 bg-white/10 text-white placeholder:text-white/60 focus:bg-white focus:text-gray-900 transition-all"
                />
              </div>
            </div>

            {/* Stats */}
            <div className="grid grid-cols-2 md:grid-cols-3 gap-6 mt-12 max-w-3xl mx-auto">
              <div className="glass p-6 rounded-xl">
                <Megaphone className="w-8 h-8 mx-auto mb-2" />
                <div className="text-3xl font-bold">{advertisements.length}</div>
                <div className="text-sm text-white/80">Amatangazo</div>
              </div>
              <div className="glass p-6 rounded-xl">
                <TrendingUp className="w-8 h-8 mx-auto mb-2" />
                <div className="text-3xl font-bold">98%</div>
                <div className="text-sm text-white/80">Yemewe</div>
              </div>
              <div className="glass p-6 rounded-xl">
                <Eye className="w-8 h-8 mx-auto mb-2" />
                <div className="text-3xl font-bold">45K</div>
                <div className="text-sm text-white/80">Abantu Barabye</div>
              </div>
            </div>
          </motion.div>
        </div>
      </div>

      {/* Main Content */}
      <div className="container mx-auto px-4 py-12">
        <div className="grid grid-cols-1 lg:grid-cols-4 gap-8">
          {/* Main Content Area */}
          <div className="lg:col-span-3">
        {/* Categories Filter */}
        <div className="mb-8">
          <div className="flex items-center gap-2 mb-4">
            <Filter className="w-5 h-5 text-gray-600" />
            <h2 className="text-xl font-bold">Hitamo Icyiciro</h2>
          </div>
          <div className="flex flex-wrap gap-3">
            {categories.map((category) => (
              <button
                key={category}
                onClick={() => setSelectedCategory(category)}
                className={`px-6 py-3 rounded-full font-semibold transition-all ${
                  selectedCategory === category
                    ? "bg-gradient-to-r from-orange-600 to-orange-500 text-white shadow-lg scale-105"
                    : "bg-white text-gray-700 hover:bg-gray-100"
                }`}
              >
                {category === "all" ? "Byose" : category}
              </button>
            ))}
          </div>
        </div>

        {/* Results Count */}
        <div className="mb-6 text-gray-600">
          Byose hamwe: <span className="font-semibold text-orange-600">{filteredAds.length}</span> amatangazo
        </div>

        {/* Featured Ads */}
        {filteredAds.some(ad => ad.featured) && (
          <div className="mb-12">
            <h2 className="text-3xl font-bold mb-6 flex items-center gap-3">
              <TrendingUp className="w-8 h-8 text-orange-500" />
              Amatangazo Akomeye
            </h2>
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              {filteredAds
                .filter(ad => ad.featured)
                .map((ad, index) => (
                  <Link to={`/advertisement/${ad.id}`} key={ad.id}>
                    <motion.div
                      initial={{ opacity: 0, y: 20 }}
                      animate={{ opacity: 1, y: 0 }}
                      transition={{ delay: index * 0.1 }}
                      className="modern-card card-hover"
                    >
                      <div className="image-zoom relative">
                        <img
                          src={getImageUrl(ad.imageUrl)}
                          alt={ad.title}
                          className="w-full h-56 object-cover"
                          onError={(e) => {
                            e.currentTarget.src = 'https://images.unsplash.com/photo-1586281380349-632531db7ed4?w=600&h=400&fit=crop';
                          }}
                        />
                        <div className="absolute top-4 left-4">
                          <span className="badge badge-glow">
                            {ad.category}
                          </span>
                        </div>
                      </div>

                      <div className="p-6">
                        <h3 className="text-xl font-bold mb-2 line-clamp-2 hover:text-orange-600 transition-colors">
                          {ad.title}
                        </h3>
                        <p className="text-sm text-gray-500 mb-2">{ad.company}</p>
                        <p className="text-gray-600 text-sm mb-4 line-clamp-3">
                          {ad.fullDescription.replace(/<[^>]*>/g, '')}
                        </p>

                        <div className="space-y-2 mb-4">
                          <div className="flex items-center gap-2 text-sm text-gray-600">
                            <MapPin className="w-4 h-4" />
                            {ad.location}
                          </div>
                          <div className="flex items-center gap-2 text-sm text-gray-600">
                            <Calendar className="w-4 h-4" />
                            {new Date(ad.createdAt).toLocaleDateString()}
                          </div>
                          <div className="flex items-center gap-2 text-sm text-gray-600">
                            <Eye className="w-4 h-4" />
                            {ad.views} abantu barabye
                          </div>
                        </div>

                        <div className="border-t pt-4 space-y-2">
                          {ad.contactPhone && (
                            <div className="flex items-center gap-2 text-sm">
                              <Phone className="w-4 h-4 text-orange-600" />
                              <a href={`tel:${ad.contactPhone}`} className="hover:text-orange-600">
                                {ad.contactPhone}
                              </a>
                            </div>
                          )}
                          {ad.contactEmail && (
                            <div className="flex items-center gap-2 text-sm">
                              <Mail className="w-4 h-4 text-orange-600" />
                              <a href={`mailto:${ad.contactEmail}`} className="hover:text-orange-600">
                                {ad.contactEmail}
                              </a>
                            </div>
                          )}
                          {ad.contactWebsite && (
                            <div className="flex items-center gap-2 text-sm">
                              <ExternalLink className="w-4 h-4 text-orange-600" />
                              <a href={`https://${ad.contactWebsite}`} target="_blank" rel="noopener noreferrer" className="hover:text-orange-600">
                                {ad.contactWebsite}
                              </a>
                            </div>
                          )}
                        </div>

                        <Button className="w-full mt-4 bg-orange-600 hover:bg-orange-700 text-white">
                          Menya Byinshi
                        </Button>
                      </div>
                    </motion.div>
                  </Link>
                ))}
            </div>
          </div>
        )}

        {/* All Ads */}
        <div>
          <h2 className="text-3xl font-bold mb-6">Amatangazo Yose</h2>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {filteredAds.map((ad, index) => (
              <Link to={`/advertisement/${ad.id}`} key={ad.id}>
                <motion.div
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: index * 0.05 }}
                  className="modern-card card-hover"
                >
                <div className="image-zoom relative">
                  <img
                    src={getImageUrl(ad.imageUrl)}
                    alt={ad.title}
                    className="w-full h-48 object-cover"
                    onError={(e) => {
                      e.currentTarget.src = 'https://images.unsplash.com/photo-1586281380349-632531db7ed4?w=600&h=400&fit=crop';
                    }}
                  />
                  <div className="absolute top-3 left-3">
                    <span className="badge badge-outline bg-white text-orange-600">
                      {ad.category}
                    </span>
                  </div>
                </div>

                <div className="p-5">
                  <h3 className="text-lg font-bold mb-2 line-clamp-2 hover:text-orange-600 transition-colors cursor-pointer">
                    {ad.title}
                  </h3>
                  <p className="text-xs text-gray-500 mb-2">{ad.company}</p>
                  <p className="text-gray-600 text-sm mb-3 line-clamp-2">
                    {ad.fullDescription.replace(/<[^>]*>/g, '')}
                  </p>

                  <div className="space-y-1 mb-3 text-xs text-gray-600">
                    <div className="flex items-center gap-1">
                      <MapPin className="w-3 h-3" />
                      {ad.location}
                    </div>
                    <div className="flex items-center gap-1">
                      <Calendar className="w-3 h-3" />
                      {new Date(ad.createdAt).toLocaleDateString()}
                    </div>
                  </div>

                  <Button className="w-full bg-orange-600 hover:bg-orange-700 text-white text-sm">
                    Menya Byinshi
                  </Button>
                </div>
                </motion.div>
              </Link>
            ))}
          </div>
        </div>

            {/* No Results */}
            {filteredAds.length === 0 && (
              <div className="text-center py-12">
                <Megaphone className="w-16 h-16 mx-auto text-gray-300 mb-4" />
                <p className="text-gray-500 text-lg">Nta matangazo yabonetse</p>
              </div>
            )}
          </div>

          {/* Sidebar */}
          <aside className="lg:col-span-1">
            <div className="sticky top-4">
              <NewsSidebar />
            </div>
          </aside>
        </div>
      </div>
    </div>
  );
};

export default AllAdvertisementsPage;
