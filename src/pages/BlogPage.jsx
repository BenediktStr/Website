import BlogList from "../components/blog/BlogList";

// Blog Seite mit allen Posts
export default function BlogPage() {
  return (
    <>
      <div className="fade-top"></div>
      <BlogList
        section="easy-explained"
        title="Easy Explained"
        subtitle="Where I try to explain technical topics in simple terms."
        countLabel="articles"
      />
      <hr className="divider-subtle" />
      <BlogList section="posts" title="Blog Posts" countLabel="posts" />
      <div className="blur-bottom"></div>
    </>
  );
}
