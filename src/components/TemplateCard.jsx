import React from 'react';
import { Star, Copy, ExternalLink, TrendingUp, Award } from 'lucide-react';

const TemplateCard = ({ template, onRemix, variant = 'grid' }) => {
  const difficultyColors = {
    beginner: 'text-accent bg-accent/10',
    intermediate: 'text-warning bg-warning/10',
    advanced: 'text-error bg-error/10'
  };

  const categoryIcons = {
    defi: '💰',
    nft: '🎨',
    social: '👥',
    gaming: '🎮',
    other: '⚡'
  };

  if (variant === 'list') {
    return (
      <div className="bg-surface rounded-lg border border-border p-4 hover:border-primary/30 transition-all duration-200 hover:shadow-subtle">
        <div className="flex justify-between items-start mb-3">
          <div className="flex items-center space-x-2">
            <span className="text-lg">{categoryIcons[template.category] || '⚡'}</span>
            <h3 className="font-semibold text-text">{template.name}</h3>
            <span className={`px-2 py-1 rounded-full text-xs font-medium ${difficultyColors[template.difficulty]}`}>
              {template.difficulty}
            </span>
          </div>
          <div className="flex items-center space-x-3 text-xs text-textMuted">
            <div className="flex items-center space-x-1">
              <Copy size={12} />
              <span>{template.remixCount}</span>
            </div>
            <div className="flex items-center space-x-1">
              <TrendingUp size={12} />
              <span>{template.totalRevenueGenerated} $V</span>
            </div>
          </div>
        </div>
        
        <p className="text-sm text-textMuted mb-4 line-clamp-2">{template.description}</p>
        
        <div className="flex justify-between items-center">
          <div className="flex items-center space-x-2 text-xs text-textMuted">
            <Award size={12} />
            <span>by {template.creatorName}</span>
          </div>
          <button
            onClick={() => onRemix(template.id)}
            className="px-4 py-2 bg-primary text-white rounded-lg text-sm font-medium hover:bg-primaryDark transition-colors"
          >
            Remix
          </button>
        </div>
      </div>
    );
  }

  return (
    <div className="bg-surface rounded-lg border border-border overflow-hidden hover:border-primary/30 transition-all duration-200 hover:shadow-subtle group">
      <div className="p-4">
        <div className="flex items-start justify-between mb-3">
          <div className="flex items-center space-x-2">
            <span className="text-lg">{categoryIcons[template.category] || '⚡'}</span>
            <div>
              <h3 className="font-semibold text-text text-sm">{template.name}</h3>
              <span className={`inline-block px-2 py-1 rounded-full text-xs font-medium mt-1 ${difficultyColors[template.difficulty]}`}>
                {template.difficulty}
              </span>
            </div>
          </div>
        </div>
        
        <p className="text-xs text-textMuted mb-4 line-clamp-3 h-12">{template.description}</p>
        
        <div className="flex justify-between items-center text-xs text-textMuted mb-4">
          <div className="flex items-center space-x-3">
            <div className="flex items-center space-x-1">
              <Copy size={12} />
              <span>{template.remixCount}</span>
            </div>
            <div className="flex items-center space-x-1">
              <TrendingUp size={12} />
              <span>{template.totalRevenueGenerated} $V</span>
            </div>
          </div>
        </div>
        
        <div className="space-y-2">
          <button
            onClick={() => onRemix(template.id)}
            className="w-full px-3 py-2 bg-primary text-white rounded-lg text-sm font-medium hover:bg-primaryDark transition-colors group-hover:shadow-glow"
          >
            Remix This
          </button>
          <div className="flex space-x-2">
            <button className="flex-1 px-3 py-1 border border-border text-textMuted rounded text-xs hover:bg-surfaceHover transition-colors flex items-center justify-center space-x-1">
              <ExternalLink size={10} />
              <span>View Code</span>
            </button>
            <button className="flex-1 px-3 py-1 border border-border text-textMuted rounded text-xs hover:bg-surfaceHover transition-colors flex items-center justify-center space-x-1">
              <Star size={10} />
              <span>Star</span>
            </button>
          </div>
        </div>
        
        <div className="flex items-center justify-between mt-3 pt-3 border-t border-border">
          <div className="flex items-center space-x-1 text-xs text-textMuted">
            <Award size={10} />
            <span>by {template.creatorName}</span>
          </div>
          <div className="text-xs text-textMuted">
            {template.tags.slice(0, 2).map(tag => (
              <span key={tag} className="inline-block bg-border px-2 py-1 rounded text-xs mr-1">
                {tag}
              </span>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
};

export default TemplateCard;