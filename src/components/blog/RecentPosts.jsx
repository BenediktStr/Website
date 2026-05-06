import React from "react";
import { Link } from "react-router-dom";
import PostCard from "./PostCard";
import usePosts from "../../hooks/usePost";
import "./RecentPost.css";

export default function RecentPosts({
  section = "posts",
  title = "New posts",
  subtitle,
  buttonLabel = "All posts",
  postCount = 5,
}) {
  const { loading, getRecentPosts } = usePosts(section);

  if (loading) return <div>Loading posts...</div>;

  const recentPosts = getRecentPosts(postCount);

  return (
    <div className="recent-posts">
      <div className="header">
        <div className="title-group">
          <h2>{title}</h2>
          {subtitle ? <p className="section-subtitle">{subtitle}</p> : null}
        </div>
        <Link to="/blog" className="button">
          {buttonLabel}
          <span className="arrow">→</span>
        </Link>
      </div>
      {recentPosts.map((post) => (
        <PostCard key={post.id} post={post} />
      ))}
    </div>
  );
}
