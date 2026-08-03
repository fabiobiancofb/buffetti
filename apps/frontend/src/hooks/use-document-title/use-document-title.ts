import { useLayoutEffect } from 'react';

export default function useDocumentTitle(title: string) {
  useLayoutEffect(() => {
    if (title.trim().length > 0) {
      document.title = title.trim();
    }
  }, [title]);
}
