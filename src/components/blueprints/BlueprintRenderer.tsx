import React from 'react';
import { WorkspaceDashboard } from './WorkspaceDashboard';
import { AnalyticsDashboard } from './AnalyticsDashboard';
import { StoryPresentation } from './StoryPresentation';
import { ScrollStory } from './ScrollStory';
import { LaunchPage } from './LaunchPage';
import { BentoFeatures } from './BentoFeatures';
import { RestaurantHome } from './RestaurantHome';
import { LawFirmHome } from './LawFirmHome';
import { SpatialLedShowcase } from './SpatialLedShowcase';
import { SublevelStudioShowcase } from './SublevelStudioShowcase';
import { AirformOneShowcase } from './AirformOneShowcase';
import { RuthHeasmanShowcase } from './RuthHeasmanShowcase';
import { ShaderFoundryShowcase } from './ShaderFoundryShowcase';
import { CinematicScrollFilmShowcase } from './CinematicScrollFilmShowcase';
import { Specimen } from '@/components/Specimen';

interface BlueprintRendererProps {
  blueprintId: string | null;
  compact?: boolean;
}

export const BlueprintRenderer: React.FC<BlueprintRendererProps> = ({
  blueprintId,
  compact = false,
}) => {
  switch (blueprintId) {
    case 'workspace-dashboard':
      return <WorkspaceDashboard compact={compact} />;
    case 'analytics-dashboard':
      return <AnalyticsDashboard compact={compact} />;
    case 'story-presentation':
      return <StoryPresentation compact={compact} />;
    case 'scroll-story':
      return <ScrollStory compact={compact} />;
    case 'launch-page':
      return <LaunchPage compact={compact} />;
    case 'bento-features':
      return <BentoFeatures compact={compact} />;
    case 'osteria-lume':
      return <RestaurantHome compact={compact} />;
    case 'law-firm':
      return <LawFirmHome compact={compact} />;
    case 'spatial-led-systems':
      return <SpatialLedShowcase compact={compact} />;
    case 'sublevel-studio':
      return <SublevelStudioShowcase compact={compact} />;
    case 'airform-one':
      return <AirformOneShowcase compact={compact} />;
    case 'ruth-heasman-bookshop':
      return <RuthHeasmanShowcase compact={compact} />;
    case 'vivid-shader-foundry':
      return <ShaderFoundryShowcase compact={compact} />;
    case 'cinematic-scroll-film':
      return <CinematicScrollFilmShowcase compact={compact} />;
    default:
      return <Specimen compact={compact} />;
  }
};

