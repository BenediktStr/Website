import Info from "../components/info/Info";
import RecentPosts from "../components/blog/RecentPosts";

// Homepage Komponente
export default function HomePage() {
  return (
    <>
      <div className="fade-top"></div>
      <Info />
      <hr className="divider-subtle" />
      <RecentPosts
        section="easy-explained"
        title="Easy Explained"
        subtitle="Where I try to explain technical topics in simple terms."
        buttonLabel="View all"
        postCount={3}
      />
      <hr className="divider-subtle" />
      <RecentPosts title="View all" buttonLabel="View all" postCount={5} />
      <div className="blur-bottom"></div>
    </>
  );
}
