import React, { useState, useMemo } from 'react';
import { Search, Grid3x3, List, Filter } from 'lucide-react';
import { AssetCard } from './AssetCard.jsx';

export function AssetLibrary({ assets, onDeleteAsset, onExportAsset, onViewAsset }) {
  const [searchQuery, setSearchQuery] = useState('');
  const [viewMode, setViewMode] = useState('grid'); // 'grid' or 'list'
  const [selectedTag, setSelectedTag] = useState('all');

  const allTags = useMemo(() => {
    const tagSet = new Set();
    assets.forEach(asset => {
      asset.tags.forEach(tag => tagSet.add(tag));
    });
    return ['all', ...Array.from(tagSet).sort()];
  }, [assets]);

  const filteredAssets = useMemo(() => {
    let filtered = assets;

    // Filter by search query
    if (searchQuery.trim()) {
      const query = searchQuery.toLowerCase();
      filtered = filtered.filter(asset =>
        asset.name.toLowerCase().includes(query) ||
        asset.prompt.toLowerCase().includes(query) ||
        asset.tags.some(tag => tag.toLowerCase().includes(query))
      );
    }

    // Filter by tag
    if (selectedTag !== 'all') {
      filtered = filtered.filter(asset => asset.tags.includes(selectedTag));
    }

    return filtered;
  }, [assets, searchQuery, selectedTag]);

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
        <h2 className="text-2xl font-semibold text-text-primary">My Assets</h2>
        <div className="text-sm text-text-secondary">
          {filteredAssets.length} of {assets.length} assets
        </div>
      </div>

      {/* Search and Filters */}
      <div className="flex flex-col lg:flex-row gap-4">
        {/* Search */}
        <div className="relative flex-1">
          <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-text-secondary" />
          <input
            type="text"
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            placeholder="Search assets..."
            className="w-full pl-10 pr-4 py-2 bg-surface border border-gray-600 rounded-md text-text-primary placeholder-text-secondary focus:border-accent focus:outline-none transition-colors duration-200"
          />
        </div>

        {/* Tag Filter */}
        <div className="flex items-center gap-2">
          <Filter className="w-4 h-4 text-text-secondary" />
          <select
            value={selectedTag}
            onChange={(e) => setSelectedTag(e.target.value)}
            className="px-3 py-2 bg-surface border border-gray-600 rounded-md text-text-primary focus:border-accent focus:outline-none transition-colors duration-200"
          >
            {allTags.map(tag => (
              <option key={tag} value={tag}>
                {tag === 'all' ? 'All Tags' : tag}
              </option>
            ))}
          </select>
        </div>

        {/* View Mode Toggle */}
        <div className="flex items-center bg-surface border border-gray-600 rounded-md">
          <button
            onClick={() => setViewMode('grid')}
            className={`p-2 rounded-l-md transition-colors duration-200 ${
              viewMode === 'grid' ? 'bg-primary text-white' : 'text-text-secondary hover:text-text-primary'
            }`}
          >
            <Grid3x3 className="w-4 h-4" />
          </button>
          <button
            onClick={() => setViewMode('list')}
            className={`p-2 rounded-r-md transition-colors duration-200 ${
              viewMode === 'list' ? 'bg-primary text-white' : 'text-text-secondary hover:text-text-primary'
            }`}
          >
            <List className="w-4 h-4" />
          </button>
        </div>
      </div>

      {/* Assets Grid/List */}
      {filteredAssets.length === 0 ? (
        <div className="text-center py-12">
          <div className="text-text-secondary mb-2">
            {searchQuery || selectedTag !== 'all' ? 'No assets match your filters' : 'No assets generated yet'}
          </div>
          {!searchQuery && selectedTag === 'all' && (
            <div className="text-sm text-text-secondary">
              Generate your first 3D building model to get started!
            </div>
          )}
        </div>
      ) : (
        <div className={
          viewMode === 'grid'
            ? 'grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6'
            : 'space-y-4'
        }>
          {filteredAssets.map((asset) => (
            <AssetCard
              key={asset.id}
              asset={asset}
              variant={viewMode === 'grid' ? 'preview' : 'libraryItem'}
              onDelete={onDeleteAsset}
              onExport={onExportAsset}
              onView={onViewAsset}
            />
          ))}
        </div>
      )}
    </div>
  );
}