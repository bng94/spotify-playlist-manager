import { useEffect, useState } from "react";

const useImageFallback = (resetKey?: string | null) => {
  const [failed, setFailed] = useState(false);

  useEffect(() => {
    setFailed(false);
  }, [resetKey]);

  return { failed, onError: () => setFailed(true) };
};

export default useImageFallback;
