import React from "react";
import PostCard from "./PostCard";
import usePosts from "../../hooks/usePost";
import "./BlogList.css";

export default function BlogList({
  section = "posts",
  title = "All Posts",
  subtitle,
  countLabel = "posts",
}) {
  const { loading, getAllPosts } = usePosts(section);

  if (loading) return <div>Loading {title.toLowerCase()}...</div>;

  const allPosts = getAllPosts();

  return (
    <div className="blog-list">
      <div className="header">
        <div className="title-group">
          <h1>{title}</h1>
          {subtitle ? <p className="section-subtitle">{subtitle}</p> : null}
        </div>
        <span className="post-count">
          ({allPosts.length} {countLabel})
        </span>
      </div>

      <div className="posts-container">
        {allPosts.map((post) => (
          <PostCard key={post.id} post={post} />
        ))}
      </div>
    </div>
  );
}
