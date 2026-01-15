import  { useContext} from 'react';
import { PostContext } from './context/PostContext';
import PostCard from './components/PostCard';
import Pagination from './components/Pagination'
import './App.css';


function App() {
  const { loading, currentPosts} = useContext(PostContext)
  if(loading) return <h2>Loading...</h2>
  return (
    <>
      <div className="grid">
      {currentPosts.map(post => (
          <PostCard 
            key={post.id}
            post={post}
          />
      ))}
      </div>
      <Pagination />
    </>
  );
}

export default App;
