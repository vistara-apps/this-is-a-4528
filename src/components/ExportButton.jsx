import React, { useState } from 'react';
import { Download, FileText, Package, Layers } from 'lucide-react';
import { ExportFormat } from '../types/index.js';

const formatIcons = {
  [ExportFormat.OBJ]: FileText,
  [ExportFormat.FBX]: Package,
  [ExportFormat.GLTF]: Layers,
};

const formatLabels = {
  [ExportFormat.OBJ]: 'OBJ',
  [ExportFormat.FBX]: 'FBX',
  [ExportFormat.GLTF]: 'GLTF',
};

export function ExportButton({ asset, variant = ExportFormat.OBJ, onExport }) {
  const [isExporting, setIsExporting] = useState(false);
  const [showDropdown, setShowDropdown] = useState(false);

  const handleExport = async (format) => {
    setIsExporting(true);
    setShowDropdown(false);
    
    try {
      // Simulate export process
      await new Promise(resolve => setTimeout(resolve, 1500));
      
      // Create a mock download
      const link = document.createElement('a');
      link.download = `${asset.name.replace(/\s+/g, '_')}.${format}`;
      link.href = '#'; // In real app, this would be the file URL
      link.click();
      
      onExport?.(asset, format);
    } catch (error) {
      console.error('Export failed:', error);
    } finally {
      setIsExporting(false);
    }
  };

  const Icon = formatIcons[variant];

  if (variant && !showDropdown) {
    // Single format button
    return (
      <button
        onClick={() => handleExport(variant)}
        disabled={isExporting}
        className="flex items-center gap-2 px-3 py-2 bg-primary hover:bg-blue-600 disabled:bg-gray-600 text-white rounded-md transition-colors duration-200 text-sm"
      >
        <Icon className="w-4 h-4" />
        {isExporting ? 'Exporting...' : `Export ${formatLabels[variant]}`}
      </button>
    );
  }

  // Multi-format dropdown
  return (
    <div className="relative">
      <button
        onClick={() => setShowDropdown(!showDropdown)}
        disabled={isExporting}
        className="flex items-center gap-2 px-3 py-2 bg-primary hover:bg-blue-600 disabled:bg-gray-600 text-white rounded-md transition-colors duration-200 text-sm"
      >
        <Download className="w-4 h-4" />
        {isExporting ? 'Exporting...' : 'Export'}
      </button>

      {showDropdown && (
        <div className="absolute top-full mt-1 right-0 bg-surface border border-gray-600 rounded-md shadow-lg z-10 min-w-[120px]">
          {Object.values(ExportFormat).map((format) => {
            const FormatIcon = formatIcons[format];
            return (
              <button
                key={format}
                onClick={() => handleExport(format)}
                className="w-full flex items-center gap-2 px-3 py-2 text-sm text-text-primary hover:bg-bg transition-colors duration-200 first:rounded-t-md last:rounded-b-md"
              >
                <FormatIcon className="w-4 h-4" />
                {formatLabels[format]}
              </button>
            );
          })}
        </div>
      )}
    </div>
  );
}