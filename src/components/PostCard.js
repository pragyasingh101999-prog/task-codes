import {useContext} from 'react'
import { PostContext } from "../context/PostContext"

const PostCard = ({post}) => {
    const { removePost } = useContext(PostContext)
    return (
    <div className='card'>
        <span  className= "close-btn" onClick={()=>removePost(post.id)}>X</span>
        <h3 className='title'>{post.title}</h3>
        <p className='descripition'>{post.body}</p>
    </div>)
}
export default PostCard