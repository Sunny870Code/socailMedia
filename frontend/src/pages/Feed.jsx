// import React, { useEffect, useState } from "react";
// import axios from "axios";

// const Feed = () => {

//     const [posts, setPosts] = useState([
//         {
//             _id: "1",
//             image: "https://images.unsplash.com/photo-1506744038136-46273834b3fb?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxzZWFyY2h8Mnx8cG9zdHxlbnwwfHwwfHx8MA%3D%3D&auto=format&fit=crop&w=500&q=60",
//             caption: "Beautiful sunset at the beach!"
//         }
//     ]);

//     useEffect(() => {
//         axios.get("http://localhost:3000/posts")
//         .then((res) => {
//             setPosts(res.data.posts)
//             console.log(res.data);
//         })
//     },[]);

//     return (
//         <section>
//             {
//                 posts.length > 0 ? (
//                     posts.map((post) => {
//                         return (<div key={post._id} className="bg-gray-300 w-screen flex justify-center ">
//                             <div className="md:h-full md:w-2xl border-l-2 border-red-600 border-r-2 flex flex-col items-center gap-4 p-5">
//                                 <div className="flex flex-col gap-5 border-1 border-gray-400 rounded-2xl p-2 pb-4 h-sm w-sm bg-red-500">
//                                     <img src={post.image} alt={post.caption} />
//                                     <p className="font-semibold text-lg "># {post.caption}</p>
//                                 </div>
//                             </div>
//                         </div>
//                         )
//                     })
//                 ) : (<h1>No posts yet!</h1>)
//             }
//         </section>
//     )
// }

// export default Feed;    




import React, { useEffect, useState } from "react";
import axios from "axios";
import { Heart, MessageCircle, Share2, MoreHorizontal } from "lucide-react";

const Feed = () => {
  const [posts, setPosts] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchPosts = async () => {
      try {
        const res = await axios.get("http://localhost:3000/posts");
        setPosts(res.data.posts);
      } catch (err) {
        console.error("Failed to fetch posts:", err);
      } finally {
        setLoading(false);
      }
    };
    fetchPosts();
  }, []);

  if (loading) {
    return (
      <div className="min-h-screen bg-slate-950 flex flex-col items-center pt-10 gap-8">
        {[1, 2].map((n) => (
          <div key={n} className="w-full max-w-lg h-96 bg-slate-900 animate-pulse rounded-3xl border border-slate-800" />
        ))}
      </div>
    );
  }

  return (
    <main className="min-h-screen bg-slate-950 text-slate-200 py-10 px-4">
      {/* Feed Container */}
      <div className="max-w-xl mx-auto flex flex-col gap-8">
        <header className="mb-4">
          <h2 className="text-2xl font-bold text-white">Your Feed</h2>
          <div className="h-1 w-12 bg-indigo-500 rounded-full mt-2"></div>
        </header>

        {posts.length > 0 ? (
          posts.map((post) => (
            <article 
              key={post._id} 
              className="bg-slate-900 border border-slate-800 rounded-3xl overflow-hidden shadow-xl hover:border-slate-700 transition-colors"
            >
              {/* Post Header */}
              <div className="p-4 flex justify-between items-center">
                <div className="flex items-center gap-3">
                  <div className="w-10 h-10 rounded-full bg-gradient-to-tr from-indigo-500 to-purple-500 flex items-center justify-center font-bold text-white">
                    {post.caption?.charAt(0).toUpperCase() || "U"}
                  </div>
                  <span className="font-semibold text-sm">Anonymous User</span>
                </div>
                <button className="text-slate-500 hover:text-white transition-colors">
                  <MoreHorizontal size={20} />
                </button>
              </div>

              {/* Image Container */}
              <div className="relative aspect-square md:aspect-video w-full overflow-hidden bg-slate-800">
                <img 
                  src={post.image} 
                  alt={post.caption} 
                  className="w-full h-full object-cover transition-transform duration-500 hover:scale-105"
                />
              </div>

              {/* Interaction Bar */}
              <div className="p-4 space-y-3">
                <div className="flex items-center gap-4">
                  <Heart className="cursor-pointer hover:text-red-500 hover:fill-red-500 transition-all" size={24} />
                  <MessageCircle className="cursor-pointer hover:text-indigo-400 transition-all" size={24} />
                  <Share2 className="cursor-pointer hover:text-emerald-400 transition-all" size={24} />
                </div>

                {/* Caption Section */}
                <div>
                  <p className="text-sm leading-relaxed">
                    <span className="font-bold mr-2 text-white">user_101</span>
                    <span className="text-slate-300">{post.caption}</span>
                  </p>
                  <p className="text-[10px] text-slate-500 uppercase tracking-widest mt-2 font-medium">
                    2 hours ago
                  </p>
                </div>
              </div>
            </article>
          ))
        ) : (
          <div className="text-center py-20">
            <h1 className="text-2xl font-medium text-slate-500">No posts yet! 📸</h1>
            <p className="text-slate-600 mt-2">Be the first one to share something.</p>
          </div>
        )}
      </div>
    </main>
  );
};

export default Feed;