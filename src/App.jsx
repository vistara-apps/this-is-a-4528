import React, { useState } from 'react';
import { Building2, Library, Settings, CreditCard, Menu, X } from 'lucide-react';
import { PromptInput } from './components/PromptInput.jsx';
import { Viewer3D } from './components/Viewer3D.jsx';
import { AssetLibrary } from './components/AssetLibrary.jsx';
import { AssetCustomizer } from './components/AssetCustomizer.jsx';
import { PricingPlan } from './components/PricingPlan.jsx';
import { useAssets } from './hooks/useAssets.js';

function App() {
  const [currentView, setCurrentView] = useState('generate'); // 'generate', 'library', 'pricing'
  const [currentAsset, setCurrentAsset] = useState(null);
  const [showCustomizer, setShowCustomizer] = useState(false);
  const [showMobileMenu, setShowMobileMenu] = useState(false);
  
  const { assets, isGenerating, generateAsset, deleteAsset } = useAssets();

  const handleGenerate = async (prompt) => {
    try {
      const newAsset = await generateAsset(prompt);
      setCurrentAsset(newAsset);
    } catch (error) {
      console.error('Generation failed:', error);
    }
  };

  const handleViewAsset = (asset) => {
    setCurrentAsset(asset);
    setCurrentView('generate');
  };

  const handleCustomizeAsset = (asset) => {
    setCurrentAsset(asset);
    setShowCustomizer(true);
  };

  const handleExportAsset = (asset, format) => {
    console.log(`Exporting ${asset.name} as ${format}`);
    // In a real app, this would trigger the actual export
  };

  const navigation = [
    { id: 'generate', label: 'Generate', icon: Building2 },
    { id: 'library', label: 'Library', icon: Library },
    { id: 'pricing', label: 'Pricing', icon: CreditCard },
  ];

  const renderCurrentView = () => {
    switch (currentView) {
      case 'library':
        return (
          <AssetLibrary
            assets={assets}
            onDeleteAsset={deleteAsset}
            onExportAsset={handleExportAsset}
            onViewAsset={handleViewAsset}
          />
        );
      
      case 'pricing':
        return (
          <div className="max-w-4xl mx-auto">
            <div className="text-center mb-12">
              <h1 className="text-4xl font-bold text-text-primary mb-4">
                Choose Your Plan
              </h1>
              <p className="text-xl text-text-secondary">
                Start creating amazing 3D buildings from text descriptions
              </p>
            </div>
            
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
              <PricingPlan variant="basic" />
              <PricingPlan variant="pro" isPopular={true} />
            </div>
            
            <div className="mt-12 text-center">
              <p className="text-text-secondary">
                All plans include secure payments and 30-day money-back guarantee
              </p>
            </div>
          </div>
        );
      
      default: // 'generate'
        return (
          <div className="max-w-6xl mx-auto">
            {/* Hero Section */}
            <div className="text-center mb-12">
              <h1 className="text-4xl md:text-5xl font-bold text-text-primary mb-4">
                PromptForge 3D
              </h1>
              <p className="text-xl text-text-secondary mb-8">
                Craft realistic 3D building models from your text prompts
              </p>
              
              <div className="max-w-2xl mx-auto">
                <PromptInput 
                  onGenerate={handleGenerate}
                  isGenerating={isGenerating}
                  variant="resizable"
                />
              </div>
            </div>

            {/* Main Content */}
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 mb-12">
              {/* 3D Viewer */}
              <div>
                <h2 className="text-2xl font-semibold text-text-primary mb-4">
                  3D Preview
                </h2>
                <Viewer3D asset={currentAsset} withControls={true} />
                
                {currentAsset && (
                  <div className="mt-4 flex flex-col sm:flex-row gap-3">
                    <button
                      onClick={() => handleCustomizeAsset(currentAsset)}
                      className="flex items-center justify-center gap-2 px-4 py-2 bg-surface border border-gray-600 text-text-primary hover:bg-bg rounded-md transition-colors duration-200"
                    >
                      <Settings className="w-4 h-4" />
                      Customize
                    </button>
                    
                    <button
                      onClick={() => handleExportAsset(currentAsset, 'gltf')}
                      className="flex items-center justify-center gap-2 px-4 py-2 bg-primary hover:bg-blue-600 text-white rounded-md transition-colors duration-200"
                    >
                      Export Model
                    </button>
                  </div>
                )}
              </div>

              {/* Asset Info */}
              <div>
                <h2 className="text-2xl font-semibold text-text-primary mb-4">
                  Asset Details
                </h2>
                
                {currentAsset ? (
                  <div className="bg-surface rounded-lg border border-gray-600 p-6">
                    <h3 className="text-lg font-medium text-text-primary mb-2">
                      {currentAsset.name}
                    </h3>
                    
                    <p className="text-text-secondary mb-4">
                      {currentAsset.prompt}
                    </p>
                    
                    <div className="space-y-3">
                      <div className="flex justify-between">
                        <span className="text-text-secondary">Status:</span>
                        <span className="text-green-500 font-medium">
                          {currentAsset.status}
                        </span>
                      </div>
                      
                      <div className="flex justify-between">
                        <span className="text-text-secondary">Created:</span>
                        <span className="text-text-primary">
                          {currentAsset.createdAt.toLocaleDateString()}
                        </span>
                      </div>
                      
                      <div className="flex flex-wrap gap-1 mt-3">
                        {currentAsset.tags.map(tag => (
                          <span
                            key={tag}
                            className="px-2 py-1 bg-bg text-xs text-accent rounded-sm"
                          >
                            {tag}
                          </span>
                        ))}
                      </div>
                    </div>
                  </div>
                ) : (
                  <div className="bg-surface rounded-lg border border-gray-600 p-6 text-center">
                    <Building2 className="w-12 h-12 text-text-secondary mx-auto mb-4" />
                    <p className="text-text-secondary">
                      Generate a 3D building model to see details here
                    </p>
                  </div>
                )}
              </div>
            </div>

            {/* Recent Assets */}
            {assets.length > 0 && (
              <div>
                <div className="flex items-center justify-between mb-6">
                  <h2 className="text-2xl font-semibold text-text-primary">
                    Recent Assets
                  </h2>
                  <button
                    onClick={() => setCurrentView('library')}
                    className="text-accent hover:text-cyan-400 transition-colors duration-200"
                  >
                    View All →
                  </button>
                </div>
                
                <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
                  {assets.slice(0, 3).map(asset => (
                    <div
                      key={asset.id}
                      onClick={() => handleViewAsset(asset)}
                      className="bg-surface rounded-lg border border-gray-600 p-4 cursor-pointer hover:border-accent transition-colors duration-200"
                    >
                      <h3 className="text-text-primary font-medium mb-2 truncate">
                        {asset.name}
                      </h3>
                      <p className="text-text-secondary text-sm mb-3 line-clamp-2">
                        {asset.prompt}
                      </p>
                      <div className="flex justify-between items-center">
                        <span className="text-xs text-text-secondary">
                          {asset.createdAt.toLocaleDateString()}
                        </span>
                        <div className="flex gap-1">
                          {asset.tags.slice(0, 2).map(tag => (
                            <span
                              key={tag}
                              className="px-1 py-0.5 bg-bg text-xs text-accent rounded-sm"
                            >
                              {tag}
                            </span>
                          ))}
                        </div>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            )}
          </div>
        );
    }
  };

  return (
    <div className="min-h-screen bg-bg text-text-primary">
      {/* Header */}
      <header className="bg-surface border-b border-gray-600 sticky top-0 z-40">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center justify-between h-16">
            {/* Logo */}
            <div className="flex items-center gap-2">
              <Building2 className="w-8 h-8 text-accent" />
              <span className="text-xl font-bold text-text-primary">
                PromptForge 3D
              </span>
            </div>

            {/* Desktop Navigation */}
            <nav className="hidden md:flex items-center gap-6">
              {navigation.map((item) => {
                const Icon = item.icon;
                return (
                  <button
                    key={item.id}
                    onClick={() => setCurrentView(item.id)}
                    className={`flex items-center gap-2 px-3 py-2 rounded-md transition-colors duration-200 ${
                      currentView === item.id
                        ? 'bg-primary text-white'
                        : 'text-text-secondary hover:text-text-primary hover:bg-bg'
                    }`}
                  >
                    <Icon className="w-4 h-4" />
                    {item.label}
                  </button>
                );
              })}
            </nav>

            {/* Mobile Menu Button */}
            <button
              onClick={() => setShowMobileMenu(!showMobileMenu)}
              className="md:hidden p-2 text-text-secondary hover:text-text-primary transition-colors duration-200"
            >
              {showMobileMenu ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
            </button>
          </div>

          {/* Mobile Navigation */}
          {showMobileMenu && (
            <div className="md:hidden border-t border-gray-600 py-4">
              {navigation.map((item) => {
                const Icon = item.icon;
                return (
                  <button
                    key={item.id}
                    onClick={() => {
                      setCurrentView(item.id);
                      setShowMobileMenu(false);
                    }}
                    className={`w-full flex items-center gap-3 px-3 py-3 rounded-md transition-colors duration-200 ${
                      currentView === item.id
                        ? 'bg-primary text-white'
                        : 'text-text-secondary hover:text-text-primary hover:bg-bg'
                    }`}
                  >
                    <Icon className="w-5 h-5" />
                    {item.label}
                  </button>
                );
              })}
            </div>
          )}
        </div>
      </header>

      {/* Main Content */}
      <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        {renderCurrentView()}
      </main>

      {/* Asset Customizer Modal */}
      {showCustomizer && currentAsset && (
        <AssetCustomizer
          asset={currentAsset}
          onSave={(updatedAsset) => {
            setCurrentAsset(updatedAsset);
            setShowCustomizer(false);
          }}
          onClose={() => setShowCustomizer(false)}
        />
      )}

      {/* Footer */}
      <footer className="bg-surface border-t border-gray-600 mt-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
          <div className="text-center text-text-secondary">
            <p>&copy; 2024 PromptForge 3D. Crafting the future of 3D generation.</p>
          </div>
        </div>
      </footer>
    </div>
  );
}

export default App;