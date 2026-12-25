import React, { useContext } from "react";
import { useVideoConfig } from "remotion";

export const FullMovieContext = React.createContext(false);

export const useViewport = () => {
  const { width, height } = useVideoConfig();
  const isFullMovie = useContext(FullMovieContext);
  const isLandscape = width > height;
  return { width, height, isLandscape, isFullMovie } as const;
};
