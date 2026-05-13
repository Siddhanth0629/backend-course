import { useEffect, useState } from "react";
import "./Feed.css";
import axios from "axios";

const Feed = () => {
  const [posts, setPosts] = useState([]);

  useEffect(()=>{
    axios.get("http://localhost:3000/posts").then((res)=> setPosts(res.data.posts)
    )
  },[]);
  

  return (
    <div className="feed">
      {posts.length > 0 && posts.map((post) => (
        <div className="post-card" key={post._id}>
          <img src={post.image} alt="post" className="post-image" />

          <div className="post-content">
            <p className="post-caption">{post.caption}</p>
          </div>
        </div>
      ))}
    </div>
  );
};

export default Feed;
