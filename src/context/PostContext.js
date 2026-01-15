import { createContext, useState, useEffect } from "react";

export const PostContext = createContext();

const POST_PER_PAGE = 6


export const PostProvider = ({children}) => {
  const [posts, setPosts] = useState([]);
  const [loading, setLoading] = useState(true);
  const [currentPage, setCurrentPage] = useState(1);

    useEffect(() => {
      setTimeout(() =>{
        fetch("https://jsonplaceholder.typicode.com/posts").then(res => res.json()).then(data => {
        setPosts(data)
        console.log(data)
        setLoading(false)
        })
      }, 5000)
  
    },[])

  const startIndex = (currentPage - 1)* POST_PER_PAGE;
  const currentPosts = posts.slice(startIndex, startIndex + POST_PER_PAGE );
  const totalPages = Math.ceil(posts.length / POST_PER_PAGE)
 
  const  removePost = (id) => {
    setPosts(pre => pre.filter(post => post.id !== id))
  }

  return (
    <PostContext.Provider value={{
        posts,
        setPosts,
        loading, 
        currentPage, 
        setCurrentPage,
        currentPosts,
        totalPages,
        removePost
    }}>
        {children}
    </PostContext.Provider>
  )
}