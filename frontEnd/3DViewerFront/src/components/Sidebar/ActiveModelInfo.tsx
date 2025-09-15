import React from 'react';
import type { ModelInfo } from '../../types/ModelInfo';
import { ModelInfoRow } from './ModelInfoRow';

const ActiveModelInfo: React.FC<{ modelInfo: ModelInfo }> = ({ modelInfo }) => {
  return (
    <div className="sidebar-section">
      <details open>
        <summary className="sidebar-section-title cursor-pointer">Active Model Info</summary>
        {modelInfo.vertices > 0 ? (
          <div className="mt-2 space-y-1 text-sm">
            <ModelInfoRow label="Title" value={modelInfo.title} />
            <ModelInfoRow label="Author" value={modelInfo.author} />
            <ModelInfoRow
              label="Source"
              value={modelInfo.sourceUrl}
              link={true}
              onLinkClick={() => window.open(modelInfo.sourceUrl, '_blank')}
            />
            <ModelInfoRow label="Geometries" value={modelInfo.geometries} />
            <ModelInfoRow label="Textures" value={modelInfo.textures} />
            <ModelInfoRow label="Animations" value={modelInfo.animations} />
            <ModelInfoRow label="Materials" value={modelInfo.materials} />
            <ModelInfoRow label="Images" value={modelInfo.images} />
            <ModelInfoRow label="Vertices" value={modelInfo.vertices} />
          </div>
        ) : (
          <div className="mt-2 sidebar-empty-message">No model loaded</div>
        )}
      </details>
    </div>
  );
};

export { ActiveModelInfo };
