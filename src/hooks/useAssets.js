import { useState, useCallback } from 'react';
import { v4 as uuidv4 } from 'uuid';
import { mockBuildings, AssetStatus } from '../types/index.js';

export function useAssets() {
  const [assets, setAssets] = useState(mockBuildings);
  const [isGenerating, setIsGenerating] = useState(false);

  const generateAsset = useCallback(async (prompt) => {
    if (!prompt.trim()) return;
    
    setIsGenerating(true);
    
    const newAsset = {
      id: uuidv4(),
      name: `Building from: ${prompt.substring(0, 30)}...`,
      prompt,
      status: AssetStatus.GENERATING,
      createdAt: new Date(),
      tags: extractTags(prompt),
      thumbnailUrl: '/api/placeholder/300/200',
      modelUrl: null,
      textureUrls: []
    };

    setAssets(prev => [newAsset, ...prev]);

    // Simulate API call
    try {
      await new Promise(resolve => setTimeout(resolve, 3000));
      
      // Update asset with completed status
      const completedAsset = {
        ...newAsset,
        status: AssetStatus.COMPLETED,
        modelUrl: `/models/generated-${newAsset.id}.gltf`,
        textureUrls: ['/textures/generated.jpg']
      };

      setAssets(prev => prev.map(asset => 
        asset.id === newAsset.id ? completedAsset : asset
      ));

      return completedAsset;
    } catch (error) {
      setAssets(prev => prev.map(asset => 
        asset.id === newAsset.id 
          ? { ...asset, status: AssetStatus.FAILED }
          : asset
      ));
      throw error;
    } finally {
      setIsGenerating(false);
    }
  }, []);

  const deleteAsset = useCallback((assetId) => {
    setAssets(prev => prev.filter(asset => asset.id !== assetId));
  }, []);

  const searchAssets = useCallback((query) => {
    if (!query.trim()) return assets;
    
    const lowercaseQuery = query.toLowerCase();
    return assets.filter(asset => 
      asset.name.toLowerCase().includes(lowercaseQuery) ||
      asset.prompt.toLowerCase().includes(lowercaseQuery) ||
      asset.tags.some(tag => tag.toLowerCase().includes(lowercaseQuery))
    );
  }, [assets]);

  return {
    assets,
    isGenerating,
    generateAsset,
    deleteAsset,
    searchAssets
  };
}

function extractTags(prompt) {
  const commonTags = [
    'modern', 'classic', 'futuristic', 'industrial', 'residential', 'commercial',
    'glass', 'brick', 'concrete', 'steel', 'wood', 'stone',
    'skyscraper', 'house', 'office', 'tower', 'mansion', 'apartment'
  ];
  
  const promptLower = prompt.toLowerCase();
  return commonTags.filter(tag => promptLower.includes(tag));
}