import { useState, useCallback, useEffect } from "react";

export interface ModelState {
  url: string | null;
  fileName: string | null;
  fileSize: number | null;
}

export function useModelLoader() {
  const [model, setModel] = useState<ModelState>({
    url: null,
    fileName: null,
    fileSize: null,
  });

  // Revoke the previous object URL to avoid memory leaks
  const loadModel = useCallback((file: File) => {
    setModel((prev) => {
      if (prev.url) URL.revokeObjectURL(prev.url);
      const url = URL.createObjectURL(file);
      return { url, fileName: file.name, fileSize: file.size };
    });
  }, []);

  const resetModel = useCallback(() => {
    setModel((prev) => {
      if (prev.url) URL.revokeObjectURL(prev.url);
      return { url: null, fileName: null, fileSize: null };
    });
  }, []);

  // Cleanup on unmount
  useEffect(() => {
    return () => {
      setModel((prev) => {
        if (prev.url) URL.revokeObjectURL(prev.url);
        return prev;
      });
    };
  }, []);

  return { model, loadModel, resetModel };
}
