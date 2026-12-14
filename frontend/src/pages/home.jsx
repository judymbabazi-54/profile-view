import { useState } from 'react';
import { useNavigate } from 'react-router-dom';

function Home() {
  const navigate = useNavigate();
  const username = localStorage.getItem('username');
  
  // Amashusho y'urugero (Utu ni tweza tuzahindura nyuma)
  const [posts, setPosts] = useState([
    { id: 1, image: 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?w=500', caption: 'Lifestyle' },
    { id: 2, image: 'https://images.unsplash.com/photo-1517841905240-472988babdf9?w=500', caption: 'Memories' },
    { id: 3, image: 'https://images.unsplash.com/photo-1524504388940-b1c1722653e1?w=500', caption: 'Fashion' },
  ]);

  const [newPostImage, setNewPostImage] = useState(null);
  const [newPostCaption, setNewPostCaption] = useState('');

  const handleLogout = () => {
    localStorage.clear();
    navigate('/login');
  };

  const handleImageChange = (e) => {
    const file = e.target.files[0];
    if (file) {
      const reader = new FileReader();
      reader.onloadend = () => setNewPostImage(reader.result);
      reader.readAsDataURL(file);
    }
  };

  const handleAddPost = (e) => {
    e.preventDefault();
    if (!newPostImage) {
      alert("Banza uhitemo ifoto!");
      return;
    }
    const newPost = {
      id: Date.now(),
      image: newPostImage,
      caption: newPostCaption || 'New Moment'
    };
    setPosts([newPost, ...posts]);
    setNewPostImage(null);
    setNewPostCaption('');
  };

  return (
    <div className="app-container">
      <div className="navbar">
        <h2>Judy.</h2>
        <button onClick={handleLogout}>Log Out</button>
      </div>

      <div className="profile-section">
        <img className="profile-pic" src="https://images.unsplash.com/photo-1534528741775-53994a69daeb?w=300" alt="Profile" />
        <div className="profile-info">
          <h2>{username} ♡</h2>
          <div className="stats">
            <span><strong>{posts.length}</strong> Posts</span>
            <span><strong>1,332</strong> Followers</span>
            <span><strong>905</strong> Following</span>
          </div>
          <div className="bio">
            <p><strong>Mbabazi Judy 💙</strong></p>
            <p>Software Engineer & Web Developer 💻</p>
            <p>Lifestyle • Memories • Fashion ✨</p>
            <p>Walking with God 🙏</p>
          </div>
        </div>
      </div>

      <div className="moments-header">
        <h3>My Beautiful Moments</h3>
      </div>

      <form className="post-form" onSubmit={handleAddPost}>
        <input type="file" accept="image/*" onChange={handleImageChange} />
        {newPostImage && (
          <img src={newPostImage} alt="Preview" style={{ maxHeight: '150px', borderRadius: '8px' }} />
        )}
        <textarea
          placeholder="Andika ibitekerezo kuri iyi foto..."
          value={newPostCaption}
          onChange={(e) => setNewPostCaption(e.target.value)}
        />
        <button type="submit" className="add-post-btn">+ Add Post</button>
      </form>

      <div className="posts-grid">
        {posts.map((post) => (
          <div key={post.id} className="post-item">
            <img src={post.image} alt="Post" />
            <div className="post-caption">{post.caption}</div>
          </div>
        ))}
      </div>
    </div>
  );
}
export default Home;