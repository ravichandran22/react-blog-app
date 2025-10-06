import { useState, useEffect } from 'react';
import { useParams, Link } from 'react-router-dom';


export const PostDetails = () => {
  const { id } = useParams();
  const [post, setPost] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetch(`https://jsonplaceholder.typicode.com/posts/${id}`)
      .then((res) => res.json())
      .then((data) => {
        setPost(data);
        setLoading(false);
      })
      .catch((err) => {
        console.error('Error Fetching Post:', err);
        setLoading(false);
      })
  }, [id])

  if (loading) return <p className='text-center mt-6'>Loading Post....</p>
  if (!post) return <p className='text-center mt-4'>Post Not Found!!!!</p>

  return (
    <div className="flex justify-center items-center min-h-screen">
      <div className="flex max-w-lg border border-gray-200 shadow rounded p-4">

        {/* Image container */}
        <div className="w-100 h-48 bg-gray-200 rounded flex justify-center items-center mr-6">
          <span className="text-lg font-bold">Image</span>
        </div>

        {/* Content container */}
        <div className="flex flex-col justify-center">
          <h2 className="font-bold text-lg text-dark mb-2">{post.title}</h2>
          <p className="text-gray-700 mb-5">{post.body}</p>
          <Link to="/" className="text-white bg-blue-500 rounded shadow px-3 py-2 w-max">
            Back to Home
          </Link>
        </div>

      </div>
    </div>

  )
}
