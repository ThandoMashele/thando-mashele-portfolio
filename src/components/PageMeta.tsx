import { useEffect } from 'react';
import { profile } from '../data/profile';

interface PageMetaProps {
  title?: string;
  description?: string;
}

export function PageMeta({ title, description }: PageMetaProps) {
  useEffect(() => {
    document.title = title ?? profile.seo.defaultTitle;

    const metaDesc = document.querySelector('meta[name="description"]');
    if (metaDesc) {
      metaDesc.setAttribute(
        'content',
        description ?? profile.seo.defaultDescription
      );
    }
  }, [title, description]);

  return null;
}
