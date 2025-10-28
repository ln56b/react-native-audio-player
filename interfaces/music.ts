export interface MusicInfo {
    id: number,
    authorName: string,
    trackName: string,
    duration: number,
    coverUrl: string,
    musicUrl: string
  }
  
export interface PlayedMusicInfo extends MusicInfo {

}

export type PlaybackSpeed = 0.25 | 0.5 | 0.75 | 1 | 1.25 | 1.5 | 1.75 | 2;

export type BottomSheetType = "propertiesContainer" | "musicPreviewContainer";

export default PlayedMusicInfo;