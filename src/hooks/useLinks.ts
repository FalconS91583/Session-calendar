import { useState, useEffect } from 'react';
import type { Link } from '../types/Subject';

export const useLinks = () => {
  const [allLinks, setAllLinks] = useState<Record<string, Link[]>>({});

  const fetchLinks = async () => {
    try {
      const response = await fetch('/api/links');
      if (response.ok) {
        const data = await response.json();
        setAllLinks(data);
      }
    } catch (err) {
      console.error('Failed to fetch links:', err);
    }
  };

  useEffect(() => {
    fetchLinks();
  }, []);

  const saveLinks = async (newLinks: Record<string, Link[]>) => {
    try {
      const response = await fetch('/api/links', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({ links: newLinks }),
      });
      if (response.ok) {
        setAllLinks(newLinks);
        return true;
      }
    } catch (err) {
      console.error('Failed to save links:', err);
    }
    return false;
  };

  const updateSubjectLinks = async (subjectName: string, links: Link[]) => {
    const updated = { ...allLinks, [subjectName]: links };
    return await saveLinks(updated);
  };

  return { allLinks, updateSubjectLinks, refreshLinks: fetchLinks };
};
