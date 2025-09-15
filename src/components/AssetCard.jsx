import React from 'react';
import { Download, Trash2, Eye, Clock, CheckCircle, XCircle } from 'lucide-react';
import { AssetStatus } from '../types/index.js';
import { Viewer3D } from './Viewer3D.jsx';

export function AssetCard({ asset, variant = 'preview', onDelete, onExport, onView }) {
  const getStatusIcon = () => {
    switch (asset.status) {
      case AssetStatus.GENERATING:
        return <Clock className="w-4 h-4 text-yellow-500" />;
      case AssetStatus.COMPLETED:
        return <CheckCircle className="w-4 h-4 text-green-500" />;
      case AssetStatus.FAILED:
        return <XCircle className="w-4 h-4 text-red-500" />;
      default:
        return null;
    }
  };

  const getStatusText = () => {
    switch (asset.status) {
      case AssetStatus.GENERATING:
        return 'Generating...';
      case AssetStatus.COMPLETED:
        return 'Ready';
      case AssetStatus.FAILED:
        return 'Failed';
      default:
        return '';
    }
  };

  if (variant === 'preview') {
    return (
      <div className="bg-surface rounded-lg border border-gray-600 overflow-hidden shadow-card">
        <Viewer3D asset={asset} withControls={true} />
        
        <div className="p-4">
          <div className="flex items-start justify-between mb-2">
            <h3 className="text-lg font-semibold text-text-primary truncate">
              {asset.name}
            </h3>
            <div className="flex items-center gap-1 ml-2">
              {getStatusIcon()}
              <span className="text-sm text-text-secondary">{getStatusText()}</span>
            </div>
          </div>
          
          <p className="text-sm text-text-secondary mb-3 line-clamp-2">
            {asset.prompt}
          </p>
          
          <div className="flex flex-wrap gap-1 mb-3">
            {asset.tags.slice(0, 3).map((tag) => (
              <span
                key={tag}
                className="px-2 py-1 bg-bg text-xs text-accent rounded-sm"
              >
                {tag}
              </span>
            ))}
            {asset.tags.length > 3 && (
              <span className="px-2 py-1 bg-bg text-xs text-text-secondary rounded-sm">
                +{asset.tags.length - 3}
              </span>
            )}
          </div>
          
          <div className="flex items-center justify-between">
            <span className="text-xs text-text-secondary">
              {asset.createdAt.toLocaleDateString()}
            </span>
            
            <div className="flex items-center gap-2">
              {asset.status === AssetStatus.COMPLETED && (
                <>
                  <button
                    onClick={() => onView?.(asset)}
                    className="p-2 text-text-secondary hover:text-accent transition-colors duration-200"
                    title="View Details"
                  >
                    <Eye className="w-4 h-4" />
                  </button>
                  <button
                    onClick={() => onExport?.(asset)}
                    className="p-2 text-text-secondary hover:text-accent transition-colors duration-200"
                    title="Export Model"
                  >
                    <Download className="w-4 h-4" />
                  </button>
                </>
              )}
              <button
                onClick={() => onDelete?.(asset.id)}
                className="p-2 text-text-secondary hover:text-red-400 transition-colors duration-200"
                title="Delete Asset"
              >
                <Trash2 className="w-4 h-4" />
              </button>
            </div>
          </div>
        </div>
      </div>
    );
  }

  // Library item variant
  return (
    <div className="bg-surface rounded-lg border border-gray-600 overflow-hidden shadow-card hover:border-accent transition-colors duration-200 cursor-pointer"
         onClick={() => onView?.(asset)}>
      <div className="aspect-video bg-bg flex items-center justify-center">
        <img 
          src={asset.thumbnailUrl} 
          alt={asset.name}
          className="w-full h-full object-cover"
          onError={(e) => {
            e.target.style.display = 'none';
            e.target.nextSibling.style.display = 'flex';
          }}
        />
        <div className="hidden items-center justify-center w-full h-full text-text-secondary">
          <Eye className="w-8 h-8" />
        </div>
      </div>
      
      <div className="p-3">
        <div className="flex items-start justify-between mb-1">
          <h4 className="text-sm font-medium text-text-primary truncate">
            {asset.name}
          </h4>
          {getStatusIcon()}
        </div>
        
        <p className="text-xs text-text-secondary mb-2 line-clamp-1">
          {asset.prompt}
        </p>
        
        <div className="flex items-center justify-between">
          <span className="text-xs text-text-secondary">
            {asset.createdAt.toLocaleDateString()}
          </span>
          <div className="flex gap-1">
            {asset.tags.slice(0, 2).map((tag) => (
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
    </div>
  );
}