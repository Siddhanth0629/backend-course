import { useEffect, useState } from "react";
import "./CreatePost.css";
import axios from "axios";
import { useNavigate } from "react-router-dom";

const CreatePost = () => {
  const [caption, setCaption] = useState("");
  const [image, setImage] = useState(null);
  const [preview, setPreview] = useState("");

  const navigate = useNavigate();

  const handleImageChange = (e) => {
    const file = e.target.files[0];

    if (file) {
      setImage(file);
      setPreview(URL.createObjectURL(file));
    }
  };

  const handleSubmit = (e) => {
    e.preventDefault();

    const formData = new FormData(e.target);
    
    axios.post("http://localhost:3000/create-post", formData).then((res)=>console.log(res)
    ).catch((err)=> console.error("Error creating post:", err));

    navigate("/feed");
  };

  return (
    <div className="create-post-container">
      <form
        className="create-post-form"
        onSubmit={handleSubmit}
      >
        <h2>Create New Post</h2>

        <div className="image-upload-box">
          {preview ? (
            <img
              src={preview}
              alt="preview"
              className="image-preview"
            />
          ) : (
            <div className="upload-placeholder">
              <p>Upload an Image</p>
            </div>
          )}

          <input
            type="file"
            accept="image/*"
            onChange={handleImageChange}
            name="image"
          />
        </div>

        <textarea
          placeholder="Write a caption..."
          value={caption}
          onChange={(e) =>
            setCaption(e.target.value)
          }
          name="caption"
        />

        <button type="submit">
          Create Post
        </button>
      </form>
    </div>
  );
};

export default CreatePost;