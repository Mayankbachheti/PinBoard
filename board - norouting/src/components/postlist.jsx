import { useContext} from "react";
import Post from "./post";
import { Postlist as postlistdata } from "../store/PostlistStore";
import Welcome from "./Welcome";
import Loading from "./loading";

const Postlist=()=>{
    const {postlist,fetching}=useContext(postlistdata);
    //console.log(postlistdata);
    //const [fetching,setfetching]=useState(false);

    

    
    return(<>
    {fetching && <Loading></Loading>}
    {!fetching && postlist.length===0 && (<Welcome /*onGetpost={handleGetpostclick}*//>)}
    {!fetching && postlist.map((post)=>(<Post key={post.id} post={post} />))}

    </>);
}

export default Postlist;