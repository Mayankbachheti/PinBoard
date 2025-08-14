import { useContext } from "react";
import { MdDeleteOutline } from "react-icons/md";
import { Postlist } from "../store/PostlistStore";
import { BiLike } from "react-icons/bi";
import { BiDislike } from "react-icons/bi";


function Post({post}){
    const {deletePost}=useContext(Postlist);
    //console.log(post);

    return (<div className="card postcard" style={{width: "30rem"}}>
    <div className="card-body">
      <h5 className="card-title">{post.title}</h5>
      <span className="position-absolute top-0 start-100 translate-middle badge rounded-pill bg-danger"
      onClick={()=>{deletePost(post.id)}}>
      <MdDeleteOutline />
    <span className="visually-hidden">unread messages</span>
  </span>
      <p className="card-text">{post.body}</p>
      {post.tags.map((tag)=>(<span key = {tag} className="badge text-bg-primary tag">{tag}</span>))}
      <div className="alert alert-secondary boxx" role="alert">
      <BiLike /> {post.reactions.likes}   <BiDislike /> {post.reactions.dislikes}
</div>
      
    </div>
  </div>);
}

export default Post;