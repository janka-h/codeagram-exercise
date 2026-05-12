import UserInfo from "./UserInfo.jsx";
import { useState } from "react";
import { Bookmark, Heart } from "lucide-react";

export default function PostCard({ post }) {
  const [liked, setLiked] = useState(false);
  const displayedLikes = liked ? post.likes + 1 : post.likes;
  const [bookmarked, setBookmarked] = useState(false);

  function toggleLike() {
    setLiked(!liked);
  }
  function toggleBookmark() {
    setBookmarked(!bookmarked);
  }

  return (
    <div className="post-card">
      <UserInfo
        avatar={post.avatar}
        timestamp={post.timestamp}
        username={post.username}
      />
      <img className="post-image" src={post.image} alt={post.caption} />

      <div className="post-body">
        <button className="action-button" type="button" onClick={toggleLike}>
          <Heart className={liked ? "is-active" : ""} />
        </button>

        <button
          className="action-button post-bookmark"
          type="button"
          onClick={toggleBookmark}
        >
          <Bookmark className={bookmarked ? "is-active" : ""} />
        </button>

        <p className="likes">
          <strong>{displayedLikes}</strong> likes
        </p>

        <p className="caption">
          <strong>{post.username}</strong> {post.caption}
        </p>
      </div>
    </div>
  );
}
