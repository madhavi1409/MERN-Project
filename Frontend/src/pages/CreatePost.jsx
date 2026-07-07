import React, {useState} from 'react';
import api from "../api/api";



function CreatePost() {
  const [form,setForm] = useState({title:"",content:""});

          const handleChange = (e) => {
                     setForm({...form, [e.target.name]: e.target.value});
          };


  const createPost = async(e) => {
    e.preventDefault();
    try{
      const res = await api.post("/posts",form);
      alert(res.data.message);
      setForm({title:"",content:""});
    }
    catch(err){
    alert(err.response?.data?.message || "post create failed");
    console.log("post create error",err);
    }
  };        
  return (
    <div className='p-6'>CreatePost
    <form onSubmit={createPost} className='bg-white p-5 rounded-xl shadow max-w-lg'>
      <input type="text" name='title' value={form.title} onChange={handleChange} placeholder="enter title" className='w-full border p-2 mb-3 rounded' />
      <textarea name="content" value={form.content} onChange={handleChange} placeholder="enter content" className='w-full border p-2 mb-3 rounded'></textarea>
      <button type='submit' className='w-full bg-black text-white py-2 rounded'>CreatePost</button>
    </form>
    </div>
  );
}

export default CreatePost;