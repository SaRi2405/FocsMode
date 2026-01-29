import { useState } from 'react';
import { Button } from './ui/button';
import { Upload, FileText, BookOpen, FileAudio, Link2, X, Sparkles } from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';
import { Textarea } from './ui/textarea';
import { Input } from './ui/input';
import { Label } from './ui/label';

interface UploadScreenProps {
  onNavigate: (screen: string) => void;
  onUploadComplete: () => void;
  videosCreated?: number;
}

export function UploadScreen({ onNavigate, onUploadComplete, videosCreated = 0 }: UploadScreenProps) {
  const [selectedType, setSelectedType] = useState<string | null>(null);
  const [uploadedFile, setUploadedFile] = useState<File | null>(null);
  const [textContent, setTextContent] = useState('');
  const [urlContent, setUrlContent] = useState('');

  const uploadTypes = [
    { 
      id: 'file', 
      icon: FileText, 
      label: 'Document', 
      description: 'PDF, DOCX, TXT',
      gradient: 'from-blue-500/10 to-cyan-500/10',
      iconColor: 'text-blue-500'
    },
    { 
      id: 'book', 
      icon: BookOpen, 
      label: 'Text Content', 
      description: 'Paste any text',
      gradient: 'from-purple-500/10 to-pink-500/10',
      iconColor: 'text-purple-500'
    },
    { 
      id: 'audio', 
      icon: FileAudio, 
      label: 'Audio/Lecture', 
      description: 'MP3, WAV, M4A',
      gradient: 'from-orange-500/10 to-red-500/10',
      iconColor: 'text-orange-500'
    },
    { 
      id: 'url', 
      icon: Link2, 
      label: 'Web Link', 
      description: 'Article or video URL',
      gradient: 'from-green-500/10 to-emerald-500/10',
      iconColor: 'text-green-500'
    }
  ];

  const handleFileUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) {
      setUploadedFile(file);
    }
  };

  const handleNext = () => {
    if (uploadedFile || textContent || urlContent) {
      onUploadComplete();
    }
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-gray-50 to-white">
      {/* Header */}
      <div className="sticky top-0 bg-white/80 backdrop-blur-lg border-b border-gray-200/50 px-4 py-4 z-10">
        <div className="flex items-center justify-between mb-3">
          <button onClick={() => onNavigate('home')} className="p-2 hover:bg-gray-100 rounded-full transition-colors">
            <X className="h-6 w-6 text-primary" />
          </button>
          <h1 className="text-primary">Create New Foc</h1>
          <div className="w-10" />
        </div>
        
        {/* Usage Counter */}
        {videosCreated < 50 && (
          <motion.div
            initial={{ opacity: 0, y: -10 }}
            animate={{ opacity: 1, y: 0 }}
            className="flex items-center justify-center gap-2 py-2 px-4 bg-gradient-to-r from-accent/10 to-primary/10 rounded-full mx-auto w-fit"
          >
            <span className="text-sm font-medium text-primary">
              {videosCreated} / 50 free videos used
            </span>
            <div className="w-1 h-1 bg-accent rounded-full" />
            <span className="text-xs text-muted-foreground">
              {50 - videosCreated} remaining
            </span>
          </motion.div>
        )}
      </div>

      <div className="px-6 py-8 max-w-2xl mx-auto">
        {/* Step 1: Select Type */}
        {!selectedType && (
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
          >
            {/* Hero Section */}
            <div className="text-center mb-8">
              <motion.div
                initial={{ scale: 0.9, opacity: 0 }}
                animate={{ scale: 1, opacity: 1 }}
                className="w-20 h-20 bg-gradient-to-br from-accent to-primary rounded-3xl flex items-center justify-center mx-auto mb-4 shadow-lg shadow-accent/20"
              >
                <Sparkles className="h-10 w-10 text-white" />
              </motion.div>
              <h2 className="text-2xl text-primary mb-2">What do you want to learn?</h2>
              <p className="text-muted-foreground">
                Choose your source and let AI create bite-sized lessons
              </p>
            </div>

            {/* Upload Type Cards */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              {uploadTypes.map((type, index) => (
                <motion.button
                  key={type.id}
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: index * 0.1 }}
                  onClick={() => setSelectedType(type.id)}
                  className={`bg-gradient-to-br ${type.gradient} border-2 border-gray-200/50 hover:border-accent/50 rounded-3xl p-6 text-left transition-all duration-300 hover:shadow-lg hover:-translate-y-1 group`}
                >
                  <div className={`w-14 h-14 bg-white rounded-2xl flex items-center justify-center mb-4 ${type.iconColor} group-hover:scale-110 transition-transform duration-300 shadow-sm`}>
                    <type.icon className="h-7 w-7" />
                  </div>
                  <h3 className="text-primary mb-1">{type.label}</h3>
                  <p className="text-sm text-muted-foreground">{type.description}</p>
                </motion.button>
              ))}
            </div>

            {/* Info Card */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.4 }}
              className="mt-8 bg-gradient-to-br from-primary/5 to-accent/5 rounded-2xl p-5 border border-primary/10"
            >
              <div className="flex gap-3">
                <div className="flex-shrink-0 text-2xl">✨</div>
                <div>
                  <h4 className="text-primary mb-1">AI-Powered Learning</h4>
                  <p className="text-sm text-muted-foreground">
                    Our AI will analyze your content and create engaging, short-form educational videos automatically.
                  </p>
                </div>
              </div>
            </motion.div>
          </motion.div>
        )}

        {/* Step 2: Upload Content */}
        <AnimatePresence mode="wait">
          {selectedType && (
            <motion.div
              initial={{ opacity: 0, x: 20 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: -20 }}
            >
              <button
                onClick={() => {
                  setSelectedType(null);
                  setUploadedFile(null);
                  setTextContent('');
                  setUrlContent('');
                }}
                className="mb-6 text-accent flex items-center gap-2 hover:gap-3 transition-all"
              >
                ← Back to options
              </button>

              <div className="mb-8 text-center">
                <div className={`w-16 h-16 bg-gradient-to-br ${uploadTypes.find(t => t.id === selectedType)?.gradient} rounded-2xl flex items-center justify-center mx-auto mb-4`}>
                  {uploadTypes.find(t => t.id === selectedType)?.icon && 
                    <div className={uploadTypes.find(t => t.id === selectedType)?.iconColor}>
                      {(() => {
                        const Icon = uploadTypes.find(t => t.id === selectedType)?.icon;
                        return Icon ? <Icon className="h-8 w-8" /> : null;
                      })()}
                    </div>
                  }
                </div>
                <h2 className="text-2xl text-primary mb-2">
                  {uploadTypes.find(t => t.id === selectedType)?.label}
                </h2>
                <p className="text-muted-foreground">
                  Upload your learning material
                </p>
              </div>

              {/* File Upload */}
              {(selectedType === 'file' || selectedType === 'audio') && (
                <div className="space-y-6">
                  <div className="border-2 border-dashed border-gray-300 hover:border-accent rounded-3xl p-12 text-center bg-gradient-to-br from-gray-50 to-white transition-all duration-300 hover:shadow-lg">
                    <input
                      type="file"
                      onChange={handleFileUpload}
                      className="hidden"
                      id="file-upload"
                      accept={selectedType === 'audio' ? 'audio/*' : '.pdf,.docx,.txt'}
                    />
                    <label
                      htmlFor="file-upload"
                      className="cursor-pointer flex flex-col items-center"
                    >
                      {uploadedFile ? (
                        <motion.div
                          initial={{ scale: 0 }}
                          animate={{ scale: 1 }}
                          className="mb-4"
                        >
                          <div className="w-16 h-16 bg-green-100 rounded-full flex items-center justify-center">
                            <span className="text-3xl">✓</span>
                          </div>
                        </motion.div>
                      ) : (
                        <Upload className="h-16 w-16 text-accent mb-4" />
                      )}
                      <p className="text-primary mb-2">
                        {uploadedFile ? uploadedFile.name : 'Tap to browse files'}
                      </p>
                      <p className="text-sm text-muted-foreground">
                        {uploadTypes.find(t => t.id === selectedType)?.description}
                      </p>
                    </label>
                  </div>
                </div>
              )}

              {/* Text Input */}
              {selectedType === 'book' && (
                <div className="space-y-4">
                  <div>
                    <Label htmlFor="text-content" className="text-primary mb-2 block">Paste your content</Label>
                    <Textarea
                      id="text-content"
                      placeholder="Paste your book text, article, notes, or any learning material here..."
                      value={textContent}
                      onChange={(e) => setTextContent(e.target.value)}
                      className="min-h-[300px] bg-white border-2 border-gray-200 focus:border-accent rounded-2xl resize-none"
                    />
                  </div>
                </div>
              )}

              {/* URL Input */}
              {selectedType === 'url' && (
                <div className="space-y-4">
                  <div>
                    <Label htmlFor="url-content" className="text-primary mb-2 block">Enter URL</Label>
                    <Input
                      id="url-content"
                      type="url"
                      placeholder="https://example.com/article"
                      value={urlContent}
                      onChange={(e) => setUrlContent(e.target.value)}
                      className="h-14 bg-white border-2 border-gray-200 focus:border-accent rounded-2xl"
                    />
                    <p className="text-sm text-muted-foreground mt-2">
                      We'll extract the content and create Focs for you
                    </p>
                  </div>
                </div>
              )}

              {/* Next Button */}
              {(uploadedFile || textContent || urlContent) && (
                <motion.div
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  className="mt-8"
                >
                  <Button
                    onClick={handleNext}
                    className="w-full h-14 bg-gradient-to-r from-accent to-primary hover:shadow-lg hover:shadow-accent/30 transition-all duration-300"
                  >
                    <Sparkles className="h-5 w-5 mr-2" />
                    Continue to Customization
                  </Button>
                </motion.div>
              )}
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </div>
  );
}