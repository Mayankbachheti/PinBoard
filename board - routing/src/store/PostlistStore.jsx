import { createContext, useReducer,useState,useEffect} from "react";




export const Postlist=createContext({
    postlist:[],
    fetching:false,
    addPost:()=>{},
    deletePost:()=>{},
    /*addinitialPost:()=>{},*/

});

const postlistReducer=(currPostlist,action)=>{
    let newpostlist=currPostlist;
    if (action.type==="Delete_Post"){
        //console.log("delete post");
        newpostlist=currPostlist.filter(post => post.id !== action.payload)
    }
    else if (action.type==="add_initialpost") {
        newpostlist=action.payload.posts;
    }
    else if (action.type==="add_post") {
        newpostlist=[action.payload,...currPostlist]
        
    }
    return newpostlist;
};




const PostlistProvider=({children})=>{
    const [fetching,setfetching]=useState(false);
    const [postlist,dispatchPostlist]=useReducer(postlistReducer,[]);
    //console.log(postlist);

    const addPost=(post)=>{
            //console.log(`${userId} ${title} ${content} ${reactions} ${tags}`)
            dispatchPostlist(
                {
                    type:"add_post",
                    payload:post
                }
            );
    };


    
    
    
    

    const addinitialPost=(posts)=>{
        //console.log(`${userId} ${title} ${content} ${reactions} ${tags}`)
        dispatchPostlist(
            {
                type:"add_initialpost",
                payload:{
                    posts,
                }
            }
        );
};

    const deletePost=(postID)=>{
       //console.log("delete post",{postID}) ;
       dispatchPostlist(
        {
            type: "Delete_Post",
            payload:postID,
        }
       );
    };


    
    useEffect(()=>{
        setfetching(true);
        const controller= new AbortController();
        const signal=controller.signal;
        fetch('https://dummyjson.com/posts',{signal})
        .then(res => res.json())
        .then((data)=>{
            addinitialPost(data.posts);
                setfetching(false);
            
        });
        return()=>{
            //console.log("cleanup use effect");
            controller.abort();
        };
    },[])

    return <Postlist.Provider value={{
        postlist:postlist,
        fetching:fetching,
        addPost:addPost,
        deletePost:deletePost,
        
    }}>{children}</Postlist.Provider>;

};
//addinitialPost:addinitialPost,
export default PostlistProvider;