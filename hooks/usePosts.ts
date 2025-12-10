import api from "@/lib/axios";
import { useQuery } from "@tanstack/react-query";


const fetchPost = async () =>{
    const res = await api.get("/posts")
    return res.data
}

export const usePost = () => {
    return useQuery({
        queryKey:["posts"],
        queryFn:fetchPost,
        staleTime: 1000*60
    })
}


