import { useContext } from "react";
import { useRef } from "react";
import { Postlist } from "../store/PostlistStore";
import { useNavigate } from "react-router-dom";

const Create=()=>{

    const {addPost}=useContext(Postlist)
    const navigate = useNavigate();


    const userId_element=useRef();
    const title_element=useRef();
    const content_element=useRef();
    const likes_element=useRef();
    const dislikes_element=useRef();
    const tags_element=useRef();

    const handlesubmit=(event)=>{
        event.preventDefault();
        const userId=userId_element.current.value;
        const title=title_element.current.value;
        const content=content_element.current.value;
        const reactions={
          likes:likes_element.current.value,
          dislikes:dislikes_element.current.value,
        }
        const tags=tags_element.current.value.split(" ");
        //console.log(reactions);
        
      
        userId_element.current.value="";
        title_element.current.value="";
        content_element.current.value="";
        likes_element.current.value="";
        dislikes_element.current.value="";
        tags_element.current.value="";


        fetch('https://dummyjson.com/posts/add', {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify({
            title:title,
            body:content,
            reactions:reactions,
            userId:userId,
            tags:tags,
        })
        })
        .then(res => res.json())
        .then(post=>addPost(post));


        
      
      //addPost(userId,title,content,reactions,tags);
      navigate("/join");

    };



    return(<form className="createpost" onSubmit={handlesubmit}>
        <div className="mb-3">
          <label htmlFor="userId" className="form-label">userId</label>
          <input type="text" className="form-control" id="userId" placeholder="username" ref={userId_element}/>  
        </div>

        <div className="mb-3">
          <label htmlFor="title" className="form-label">Post title</label>
          <input type="text" className="form-control" id="title" placeholder="How are you feeling today . . ." ref={title_element}/>  
        </div>

        <div className="mb-3">
          <label htmlFor="content" className="form-label">Post Content</label>
          <textarea type="text" rows="4" className="form-control" id="content" placeholder="More about your day . . ." ref={content_element}/>
        </div>

        <div className="mb-3">
          <label htmlFor="reactions" className="form-label">likes</label>
          <input type="number" min="0" className="form-control" id="reactions1" ref={likes_element}/>  
        </div>

        <div className="mb-3">
          <label htmlFor="reactions" className="form-label">dislikes</label>
          <input type="number" min="0" className="form-control" id="reactions2" ref={dislikes_element}/>  
        </div>

        <div className="mb-3">
          <label htmlFor="tags" className="form-label">Tags</label>
          <input type="text" className="form-control" id="tags" placeholder="Enter tags" ref={tags_element}/>  
        </div>
        
        <button type="submit" className="btn btn-primary">Submit</button>
      </form>);
};

export default Create;