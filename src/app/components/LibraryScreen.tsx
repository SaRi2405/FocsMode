import { useState } from 'react';
import { Search, Grid3x3, List, Filter, Clock, Heart, Bookmark } from 'lucide-react';
import { Input } from './ui/input';
import { Tabs, TabsContent, TabsList, TabsTrigger } from './ui/tabs';
import { motion } from 'motion/react';

interface LibraryItem {
  id: string;
  title: string;
  topic: string;
  thumbnail: string;
  backgroundColor: string;
  focsCount: number;
  totalDuration: string;
  lastViewed?: string;
  isLiked?: boolean;
  isSaved?: boolean;
}

const mockLibraryItems: LibraryItem[] = [
  {
    id: '1',
    title: 'Mathematics Fundamentals',
    topic: 'Mathematics',
    thumbnail: '📐',
    backgroundColor: '#FF6B6B',
    focsCount: 12,
    totalDuration: '8m 30s',
    lastViewed: '2 hours ago',
    isSaved: true
  },
  {
    id: '2',
    title: 'Biology Basics',
    topic: 'Biology',
    thumbnail: '🧬',
    backgroundColor: '#4ECDC4',
    focsCount: 8,
    totalDuration: '6m 15s',
    lastViewed: 'Yesterday',
    isLiked: true
  },
  {
    id: '3',
    title: 'Physics Laws',
    topic: 'Physics',
    thumbnail: '⚡',
    backgroundColor: '#95E1D3',
    focsCount: 15,
    totalDuration: '12m 45s',
    isSaved: true
  },
  {
    id: '4',
    title: 'World History',
    topic: 'History',
    thumbnail: '🌍',
    backgroundColor: '#F38181',
    focsCount: 20,
    totalDuration: '18m 20s',
    lastViewed: '3 days ago',
    isLiked: true,
    isSaved: true
  },
  {
    id: '5',
    title: 'Chemistry Reactions',
    topic: 'Chemistry',
    thumbnail: '🧪',
    backgroundColor: '#A8E6CF',
    focsCount: 10,
    totalDuration: '9m 10s'
  },
  {
    id: '6',
    title: 'English Literature',
    topic: 'Literature',
    thumbnail: '📚',
    backgroundColor: '#FFD3B6',
    focsCount: 18,
    totalDuration: '15m 30s',
    isLiked: true
  }
];

interface LibraryScreenProps {
  onNavigate: (screen: string) => void;
}

export function LibraryScreen({ onNavigate }: LibraryScreenProps) {
  const [searchQuery, setSearchQuery] = useState('');
  const [viewMode, setViewMode] = useState<'grid' | 'list'>('grid');

  const filteredItems = mockLibraryItems.filter((item) =>
    item.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
    item.topic.toLowerCase().includes(searchQuery.toLowerCase())
  );

  const LibraryCard = ({ item }: { item: LibraryItem }) => {
    if (viewMode === 'list') {
      return (
        <motion.button
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="w-full bg-white border border-gray-200 rounded-xl p-4 flex items-center gap-4 hover:border-accent transition-all"
          onClick={() => onNavigate('feed')}
        >
          <div
            className="w-16 h-16 rounded-lg flex items-center justify-center text-2xl flex-shrink-0"
            style={{ backgroundColor: item.backgroundColor }}
          >
            {item.thumbnail}
          </div>
          <div className="flex-1 text-left">
            <h3 className="text-primary mb-1">{item.title}</h3>
            <p className="text-sm text-muted-foreground">
              {item.focsCount} Focs • {item.totalDuration}
            </p>
            {item.lastViewed && (
              <p className="text-xs text-accent mt-1">
                <Clock className="inline h-3 w-3 mr-1" />
                {item.lastViewed}
              </p>
            )}
          </div>
          <div className="flex gap-2">
            {item.isLiked && (
              <div className="w-8 h-8 rounded-full bg-red-100 flex items-center justify-center">
                <Heart className="h-4 w-4 text-red-500" fill="currentColor" />
              </div>
            )}
            {item.isSaved && (
              <div className="w-8 h-8 rounded-full bg-accent/20 flex items-center justify-center">
                <Bookmark className="h-4 w-4 text-accent" fill="currentColor" />
              </div>
            )}
          </div>
        </motion.button>
      );
    }

    return (
      <motion.button
        initial={{ opacity: 0, scale: 0.9 }}
        animate={{ opacity: 1, scale: 1 }}
        className="w-full"
        onClick={() => onNavigate('feed')}
      >
        <div
          className="w-full aspect-square rounded-2xl flex items-center justify-center text-5xl mb-3 relative overflow-hidden"
          style={{ backgroundColor: item.backgroundColor }}
        >
          {item.thumbnail}
          <div className="absolute top-2 right-2 flex gap-1">
            {item.isLiked && (
              <div className="w-7 h-7 rounded-full bg-white/90 flex items-center justify-center">
                <Heart className="h-4 w-4 text-red-500" fill="currentColor" />
              </div>
            )}
            {item.isSaved && (
              <div className="w-7 h-7 rounded-full bg-white/90 flex items-center justify-center">
                <Bookmark className="h-4 w-4 text-accent" fill="currentColor" />
              </div>
            )}
          </div>
        </div>
        <h3 className="text-primary mb-1 text-left">{item.title}</h3>
        <p className="text-sm text-muted-foreground text-left">
          {item.focsCount} Focs • {item.totalDuration}
        </p>
        {item.lastViewed && (
          <p className="text-xs text-accent mt-1 text-left">
            <Clock className="inline h-3 w-3 mr-1" />
            {item.lastViewed}
          </p>
        )}
      </motion.button>
    );
  };

  return (
    <div className="min-h-screen bg-white pb-24">
      {/* Header */}
      <div className="sticky top-0 bg-white border-b border-gray-200 px-4 py-4 z-10">
        <h1 className="text-2xl mb-4 text-primary">My Library</h1>
        
        {/* Search */}
        <div className="relative mb-4">
          <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-5 w-5 text-muted-foreground" />
          <Input
            type="search"
            placeholder="Search your library..."
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            className="pl-10 h-12 bg-input-background border-0"
          />
        </div>

        {/* View Toggle */}
        <div className="flex items-center justify-between">
          <Tabs defaultValue="all" className="w-auto">
            <TabsList className="bg-muted/30">
              <TabsTrigger value="all">All</TabsTrigger>
              <TabsTrigger value="recent">Recent</TabsTrigger>
              <TabsTrigger value="saved">Saved</TabsTrigger>
            </TabsList>
          </Tabs>

          <div className="flex gap-2">
            <button
              onClick={() => setViewMode('grid')}
              className={`p-2 rounded-lg ${
                viewMode === 'grid'
                  ? 'bg-accent text-white'
                  : 'bg-input-background text-muted-foreground'
              }`}
            >
              <Grid3x3 className="h-5 w-5" />
            </button>
            <button
              onClick={() => setViewMode('list')}
              className={`p-2 rounded-lg ${
                viewMode === 'list'
                  ? 'bg-accent text-white'
                  : 'bg-input-background text-muted-foreground'
              }`}
            >
              <List className="h-5 w-5" />
            </button>
          </div>
        </div>
      </div>

      {/* Content */}
      <div className="px-4 py-6">
        {filteredItems.length === 0 ? (
          <div className="text-center py-12">
            <p className="text-muted-foreground mb-4">No items found</p>
          </div>
        ) : (
          <div className={viewMode === 'grid' ? 'grid grid-cols-2 gap-4' : 'space-y-3'}>
            {filteredItems.map((item) => (
              <LibraryCard key={item.id} item={item} />
            ))}
          </div>
        )}
      </div>
    </div>
  );
}
