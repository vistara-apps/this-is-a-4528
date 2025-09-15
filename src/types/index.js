// Data model types for the application

export const AssetStatus = {
  GENERATING: 'generating',
  COMPLETED: 'completed',
  FAILED: 'failed'
};

export const ExportFormat = {
  OBJ: 'obj',
  FBX: 'fbx',
  GLTF: 'gltf'
};

// Mock data for development
export const mockBuildings = [
  {
    id: '1',
    name: 'Modern Glass Office Tower',
    prompt: 'A sleek 40-story glass office building with curved corners and LED lighting',
    status: AssetStatus.COMPLETED,
    createdAt: new Date('2024-01-15'),
    tags: ['office', 'modern', 'glass', 'skyscraper'],
    thumbnailUrl: '/api/placeholder/300/200',
    modelUrl: '/models/building1.gltf',
    textureUrls: ['/textures/glass.jpg', '/textures/metal.jpg']
  },
  {
    id: '2',
    name: 'Victorian Mansion',
    prompt: 'A grand Victorian mansion with ornate details, multiple turrets, and wraparound porch',
    status: AssetStatus.COMPLETED,
    createdAt: new Date('2024-01-14'),
    tags: ['victorian', 'mansion', 'residential', 'ornate'],
    thumbnailUrl: '/api/placeholder/300/200',
    modelUrl: '/models/building2.gltf',
    textureUrls: ['/textures/brick.jpg', '/textures/wood.jpg']
  },
  {
    id: '3',
    name: 'Futuristic Research Lab',
    prompt: 'A cutting-edge research facility with bio-organic curved walls and solar panels',
    status: AssetStatus.GENERATING,
    createdAt: new Date('2024-01-16'),
    tags: ['futuristic', 'laboratory', 'organic', 'sustainable'],
    thumbnailUrl: '/api/placeholder/300/200',
    modelUrl: null,
    textureUrls: []
  }
];