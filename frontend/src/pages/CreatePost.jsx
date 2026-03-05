// import React from "react";
// import axios from "axios";

// const handelSubmit = async (e) => {
//     e.preventDefault();
//     try{
//     const formData = new FormData(e.target)

//     const res = await axios.post("http://localhost:3000/create-post", formData);

//     alert("Post successfully created")
//     console.log(res.data);

//     } catch (err) {
//         console.log(err);
//         alert("Error creating post")
//     }   


// }

// const CreatePost = () => {
//     return (
//         <div className="h-screen w-screen flex justify-center items-center bg-gray-600 ">
//             <section className="md:h-[70%] w-2xl h-full bg-gray-300 text-blue-500 flex flex-col items-center justify-center gap-5 border-1 rounded-2xl">
//                 <h1 className="text-2xl font-bold">Create Post</h1>
//                 <form onSubmit={handelSubmit} className="flex flex-col justify-center items-center gap-5 border-2 border-gray-500 p-5 rounded-2xl">
//                     <input className="border-1 p-2 rounded text-gray-600" type="file" name="image" accept="image/*" />
//                     <input className="border-1 p-2 rounded text-gray-600" type="text" name="caption" placeholder="Enter the caption..." required />
//                     <button className="bg-green-400 px-3 py-2 rounded-2xl font-semibold text-gray-500 active:scale-95 cursor-pointer active:text-green-400 active:bg-gray-500" type="submit"
//                         >Submit</button>
//                 </form>
//             </section>

//         </div>

//     )
// }

// export default CreatePost;



import React, { useState } from "react";
import axios from "axios";
import { Send, CloudUpload, LayoutGrid, ArrowRight } from "lucide-react";
import { useNavigate } from "react-router-dom"; // Assuming you use react-router-dom

const CreatePost = () => {
  const [loading, setLoading] = useState(false);
  const navigate = useNavigate(); // Hook for navigation

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);
    try {
      const formData = new FormData(e.target);
      const res = await axios.post("http://localhost:3000/create-post", formData);
      alert("Post successfully created! 🎉");
      e.target.reset();
      navigate("/feed"); // Automatically redirect after success
    } catch (err) {
      console.error(err);
      alert("Error creating post.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen w-full flex justify-center items-center bg-slate-950 font-sans relative overflow-hidden">
      
      {/* --- Navigation Button (Top Right) --- */}
      <button 
        onClick={() => navigate("/feed")}
        className="absolute top-6 right-6 flex items-center gap-2 px-5 py-2.5 bg-slate-800 hover:bg-slate-700 text-slate-200 rounded-full border border-slate-700 transition-all group z-10"
      >
        <LayoutGrid size={18} className="text-indigo-400" />
        <span className="font-medium">View Feed</span>
        <ArrowRight size={16} className="ml-1 group-hover:translate-x-1 transition-transform" />
      </button>

      {/* Background Decoration */}
      <div className="absolute top-0 -z-10 h-full w-full bg-slate-950">
        <div className="absolute bottom-auto left-auto right-0 top-0 h-[500px] w-[500px] -translate-x-[30%] translate-y-[20%] rounded-full bg-indigo-500/10 blur-[120px]"></div>
      </div>

      <section className="w-full max-w-md mx-4 bg-slate-900/50 border border-slate-800 shadow-2xl rounded-3xl overflow-hidden backdrop-blur-xl">
        <div className="p-8">
          <header className="mb-8 text-center">
            <h1 className="text-3xl font-extrabold text-white tracking-tight italic">New Post</h1>
            <p className="text-slate-500 mt-2 text-sm uppercase tracking-widest font-semibold">Ready to share?</p>
          </header>

          <form onSubmit={handleSubmit} className="space-y-6">
            {/* Custom File Upload */}
            <div className="relative group">
              <label className="flex flex-col items-center justify-center w-full h-48 border-2 border-dashed border-slate-800 rounded-2xl cursor-pointer bg-slate-950/50 hover:bg-slate-800/50 hover:border-indigo-500/50 transition-all duration-300">
                <div className="flex flex-col items-center justify-center pt-5 pb-6 text-center px-4">
                  <div className="p-3 bg-indigo-500/10 rounded-full mb-3 group-hover:bg-indigo-500/20 transition-colors">
                    <CloudUpload className="w-8 h-8 text-indigo-400" />
                  </div>
                  <p className="text-sm text-slate-400 font-medium">Drop your image here</p>
                  <p className="text-xs text-slate-600 mt-1">High quality photos preferred</p>
                </div>
                <input type="file" name="image" accept="image/*" className="hidden" required />
              </label>
            </div>

            {/* Caption */}
            <div className="space-y-2">
              <textarea
                name="caption"
                rows="3"
                placeholder="Write a catchy caption..."
                className="w-full bg-slate-950/50 border border-slate-800 text-white rounded-xl p-4 focus:ring-2 focus:ring-indigo-500/40 focus:border-transparent outline-none transition-all placeholder:text-slate-600 resize-none"
                required
              ></textarea>
            </div>

            {/* Submit */}
            <button
              disabled={loading}
              type="submit"
              className="w-full bg-indigo-600 hover:bg-indigo-500 text-white font-bold py-4 rounded-xl shadow-[0_0_20px_rgba(79,70,229,0.3)] flex items-center justify-center gap-2 transform active:scale-[0.98] transition-all disabled:opacity-50"
            >
              {loading ? (
                <div className="h-5 w-5 border-2 border-white/30 border-t-white rounded-full animate-spin" />
              ) : (
                <>
                  <Send size={18} />
                  <span>Post to Feed</span>
                </>
              )}
            </button>
          </form>
        </div>
      </section>
    </div>
  );
};

export default CreatePost;