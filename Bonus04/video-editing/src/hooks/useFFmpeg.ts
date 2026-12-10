import { useState, useEffect } from "react";
import { FFmpeg } from "@ffmpeg/ffmpeg";
import { getFFmpeg } from "@/lib/ffmpeg/loader";

interface UseFFmpegResult {
  ffmpeg: FFmpeg | null;
  ready: boolean;
  error: string | null;
}

export function useFFmpeg(): UseFFmpegResult {
  const [ffmpeg, setFFmpeg] = useState<FFmpeg | null>(null);
  const [ready, setReady] = useState(false);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    let cancelled = false;
    getFFmpeg()
      .then((f) => {
        if (!cancelled) {
          setFFmpeg(f);
          setReady(true);
        }
      })
      .catch((e) => {
        if (!cancelled) setError(String(e));
      });
    return () => { cancelled = true; };
  }, []);

  return { ffmpeg, ready, error };
}
