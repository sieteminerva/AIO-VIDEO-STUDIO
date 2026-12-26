import { Episode1 } from '../../storyboards/Episode1/output/episode1';
import type { BaseEpisode } from '../../prompts/BaseEpisode';

export interface EpisodeRegistration {
  title: string;
  episode: BaseEpisode;
}

export function loadRegisteredEpisodes(): EpisodeRegistration[] {
  const episode = new Episode1();
  return [{ title: episode.meta.title, episode }];
}