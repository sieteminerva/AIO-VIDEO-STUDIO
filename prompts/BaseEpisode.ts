export interface EpisodeScene {
  id: number;
  title: string;
  duration: number;
  start: number;
  end: number;
}

export interface EpisodeMetadata {
  id: number;
  title: string;
  totalDuration: number;
  scenes: EpisodeScene[];
}

export abstract class BaseEpisode {
  constructor (public readonly meta: EpisodeMetadata) { }

  abstract drawFrame(
    ctx: CanvasRenderingContext2D,
    width: number,
    height: number,
    time: number,
  ): EpisodeScene;

  getSceneAt(time: number): EpisodeScene | undefined {
    const scenes = this.meta.scenes;
    return scenes.find((scene) => time >= scene.start && time < scene.end)
      ?? scenes[scenes.length - 1];
  }
}