import { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';

export const Home = () => {
    const [posts, setPosts] = useState([]);
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        fetch('https://jsonplaceholder.typicode.com/posts?_limit=10')
            .then((res) => res.json())
            .then((data) => {
                setPosts(data);
                setLoading(false);
            })
            .catch((err) => {
                console.error('Error Fetching Post:', err);
                setLoading(false);
            })
    }, []);
    return (
        <>
            <h1 className='text-center font-bold text-2xl my-5'>Blog Posts</h1>
            <div className='grid md:grid-cols-2 lg:grid-cols-3 gap-6 p-5 mb-6'>
                {posts.map((post) => (
                    <div key={post.id} className='border border-gray-200 rounded-lg shadow hover:shadow-lg p-4 transition'>
                        <div className='h-50 rounded bg-gray-400 mb-3 flex justify-center items-center'>
                            <span className='text-gray-500 text-2lg'>Image</span>
                        </div>

                        <h2 className='font-bold text-lg text-dark'>{post.title}</h2>
                        <p className='text-gray mb-5'>{post.body.substring(0, 80)}...</p>

                        <Link to={`/post/${post.id}`} className='text-white bg-blue-500 hover:bg-blue-700 rounded shadow px-3 py-2'>Read More</Link>
                    </div>
                ))}
            </div>
        </>
    )
}
