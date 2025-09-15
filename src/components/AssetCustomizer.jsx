import React, { useState } from 'react';
import { Palette, Sliders, RotateCcw, Download } from 'lucide-react';
import { Viewer3D } from './Viewer3D.jsx';
import { ExportButton } from './ExportButton.jsx';

export function AssetCustomizer({ asset, onSave, onClose }) {
  const [customizations, setCustomizations] = useState({
    materialType: 'glass',
    colorScheme: 'blue',
    scale: 1.0,
    rotation: 0,
    lightingIntensity: 1.0
  });

  const handleCustomizationChange = (key, value) => {
    setCustomizations(prev => ({
      ...prev,
      [key]: value
    }));
  };

  const handleSave = () => {
    const updatedAsset = {
      ...asset,
      customizations,
      name: `${asset.name} (Customized)`
    };
    onSave(updatedAsset);
  };

  const handleReset = () => {
    setCustomizations({
      materialType: 'glass',
      colorScheme: 'blue',
      scale: 1.0,
      rotation: 0,
      lightingIntensity: 1.0
    });
  };

  return (
    <div className="fixed inset-0 bg-bg/80 flex items-center justify-center p-4 z-50">
      <div className="bg-surface rounded-lg border border-gray-600 max-w-4xl w-full max-h-[90vh] overflow-hidden">
        {/* Header */}
        <div className="flex items-center justify-between p-4 border-b border-gray-600">
          <h2 className="text-xl font-semibold text-text-primary">Customize Asset</h2>
          <button
            onClick={onClose}
            className="text-text-secondary hover:text-text-primary transition-colors duration-200"
          >
            ✕
          </button>
        </div>

        <div className="flex flex-col lg:flex-row h-[calc(90vh-120px)]">
          {/* 3D Preview */}
          <div className="flex-1 p-4">
            <div className="h-full min-h-[300px]">
              <Viewer3D asset={asset} withControls={true} />
            </div>
          </div>

          {/* Customization Panel */}
          <div className="w-full lg:w-80 p-4 border-t lg:border-t-0 lg:border-l border-gray-600 overflow-y-auto">
            <div className="space-y-6">
              {/* Material Type */}
              <div>
                <label className="flex items-center gap-2 text-sm font-medium text-text-primary mb-3">
                  <Palette className="w-4 h-4" />
                  Material Type
                </label>
                <select
                  value={customizations.materialType}
                  onChange={(e) => handleCustomizationChange('materialType', e.target.value)}
                  className="w-full px-3 py-2 bg-bg border border-gray-600 rounded-md text-text-primary focus:border-accent focus:outline-none transition-colors duration-200"
                >
                  <option value="glass">Glass</option>
                  <option value="concrete">Concrete</option>
                  <option value="brick">Brick</option>
                  <option value="steel">Steel</option>
                  <option value="wood">Wood</option>
                </select>
              </div>

              {/* Color Scheme */}
              <div>
                <label className="text-sm font-medium text-text-primary mb-3 block">
                  Color Scheme
                </label>
                <div className="grid grid-cols-3 gap-2">
                  {['blue', 'gray', 'brown', 'green', 'red', 'black'].map(color => (
                    <button
                      key={color}
                      onClick={() => handleCustomizationChange('colorScheme', color)}
                      className={`h-8 rounded-md border-2 transition-all duration-200 ${
                        customizations.colorScheme === color 
                          ? 'border-accent scale-95' 
                          : 'border-gray-600 hover:border-gray-500'
                      }`}
                      style={{ backgroundColor: color === 'gray' ? '#6b7280' : color }}
                    />
                  ))}
                </div>
              </div>

              {/* Scale */}
              <div>
                <label className="flex items-center gap-2 text-sm font-medium text-text-primary mb-3">
                  <Sliders className="w-4 h-4" />
                  Scale
                </label>
                <input
                  type="range"
                  min="0.5"
                  max="2.0"
                  step="0.1"
                  value={customizations.scale}
                  onChange={(e) => handleCustomizationChange('scale', parseFloat(e.target.value))}
                  className="w-full accent-accent"
                />
                <div className="text-xs text-text-secondary text-center mt-1">
                  {customizations.scale.toFixed(1)}x
                </div>
              </div>

              {/* Rotation */}
              <div>
                <label className="text-sm font-medium text-text-primary mb-3 block">
                  Rotation
                </label>
                <input
                  type="range"
                  min="0"
                  max="360"
                  step="15"
                  value={customizations.rotation}
                  onChange={(e) => handleCustomizationChange('rotation', parseInt(e.target.value))}
                  className="w-full accent-accent"
                />
                <div className="text-xs text-text-secondary text-center mt-1">
                  {customizations.rotation}°
                </div>
              </div>

              {/* Lighting Intensity */}
              <div>
                <label className="text-sm font-medium text-text-primary mb-3 block">
                  Lighting Intensity
                </label>
                <input
                  type="range"
                  min="0.2"
                  max="2.0"
                  step="0.1"
                  value={customizations.lightingIntensity}
                  onChange={(e) => handleCustomizationChange('lightingIntensity', parseFloat(e.target.value))}
                  className="w-full accent-accent"
                />
                <div className="text-xs text-text-secondary text-center mt-1">
                  {customizations.lightingIntensity.toFixed(1)}x
                </div>
              </div>

              {/* Actions */}
              <div className="space-y-3 pt-4 border-t border-gray-600">
                <button
                  onClick={handleReset}
                  className="w-full flex items-center justify-center gap-2 px-4 py-2 border border-gray-600 text-text-primary hover:bg-bg rounded-md transition-colors duration-200"
                >
                  <RotateCcw className="w-4 h-4" />
                  Reset
                </button>
                
                <ExportButton asset={asset} />
                
                <button
                  onClick={handleSave}
                  className="w-full px-4 py-2 bg-accent hover:bg-cyan-400 text-bg font-medium rounded-md transition-colors duration-200"
                >
                  Save Customizations
                </button>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}