import { useParams } from "react-router-dom"

export default function PostDetail(){
    const {postId} = useParams ();

    return (
         <div className="mt-8 border rounded bg-gray-100">
            <h1 className="text-2xl font-semibold mb-2">post Detail</h1>
            <p className="text-orange-500">showing details for post ID: <span className="font-mono text-black">{postId}</span></p>
        </div>
    )
}