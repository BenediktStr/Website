import { useState, useEffect, useRef } from "react";

const SECTION_CONFIG = {
  posts: {
    indexUrl: "/data/posts/index.json",
    contentBaseUrl: "/data/posts/content",
  },
  "easy-explained": {
    indexUrl: "/data/easy-explained/index.json",
    contentBaseUrl: "/data/easy-explained/content",
  },
};

const SECTION_NAMES = Object.keys(SECTION_CONFIG);

async function loadSectionPosts(section) {
  const config = SECTION_CONFIG[section];

  if (!config) {
    return [];
  }

  const response = await fetch(config.indexUrl);
  const data = await response.json();

  return (data.posts || []).map((post) => ({
    ...post,
    section,
  }));
}

export default function usePosts(section = "posts") {
  const [posts, setPosts] = useState([]);
  const [loading, setLoading] = useState(true);
  const contentCache = useRef({}); // Cache für geladene Post-Contents

  useEffect(() => {
    const fetchPosts = async () => {
      setLoading(true);

      try {
        const sectionsToLoad =
          section === "all" ? SECTION_NAMES : [section].filter(Boolean);
        const loadedSections = await Promise.all(
          sectionsToLoad.map(loadSectionPosts),
        );

        setPosts(loadedSections.flat());
      } catch (error) {
        console.error("Error loading posts:", error);
        setPosts([]);
      } finally {
        setLoading(false);
      }
    };

    fetchPosts();
  }, [section]);

  const getPostWithContent = async (id) => {
    const post = posts.find((entry) => entry.id === id);

    if (!post) {
      return null;
    }

    const cacheKey = `${post.section}:${id}`;

    // Prüfe Cache zuerst
    if (contentCache.current[cacheKey]) {
      console.log(`✅ Post ${id} aus Cache geladen`);
      return contentCache.current[cacheKey];
    }

    console.log(`⬇️ Post ${id} wird vom Server geladen...`);

    try {
      const config = SECTION_CONFIG[post.section];

      // Try loading a .md file first
      const mdResponse = await fetch(`${config.contentBaseUrl}/${id}.md`);
      if (mdResponse.ok) {
        const mdContent = await mdResponse.text();
        const postData = {
          ...post,
          content: mdContent,
        };
        // Cache speichern
        contentCache.current[cacheKey] = postData;
        return postData;
      }

      // Fallback to JSON file
      const response = await fetch(`/data/${post.section}/${id}.json`);
      const postData = await response.json();
      // Cache speichern
      contentCache.current[cacheKey] = postData;
      return postData;
    } catch (error) {
      console.error(`Error loading post ${id}:`, error);
      return null;
    }
  };

  return {
    posts,
    loading,
    getRecentPosts: (count) =>
      [...posts]
        .sort((a, b) => new Date(b.date) - new Date(a.date))
        .slice(0, count),
    getAllPosts: () =>
      [...posts].sort((a, b) => new Date(b.date) - new Date(a.date)),
    getById: (id) => posts.find((post) => post.id === id),
    getPostWithContent,
  };
}
