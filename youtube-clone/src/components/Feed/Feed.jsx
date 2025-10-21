import React, { useEffect, useState } from 'react'
import './Feed.css'
import { Link } from 'react-router-dom'
import { API_KEY } from '../../data'

const Feed = ({category}) => {
  const [data, setData] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  const fetchData = async () => {
    try {
      setLoading(true);
      const videoList_url = `https://youtube.googleapis.com/youtube/v3/videos?part=snippet%2CcontentDetails%2Cstatistics&chart=mostPopular&maxResults=50&regionCode=US&videoCategoryId=${category}&key=${API_KEY}`;
      
      console.log("API URL:", videoList_url); 
      
      const response = await fetch(videoList_url);
      
      if (!response.ok) {
        throw new Error(`HTTP error! status: ${response.status}`);
      }
      
      const result = await response.json();
      console.log("API Response:", result); 
      
      setData(result.items || []);
      setError(null);
    } catch (error) {
      console.error("Fetch Error:", error);
      setError(error.message);
      setData([]);
    } finally {
      setLoading(false);
    }
  }

  useEffect(() => {
    fetchData();
  }, [category])

  if (loading) return <div className='feed'><p>Yükleniyor...</p></div>;
  if (error) return <div className='feed'><p>Hata: {error}</p></div>;

  return (
    <div className='feed'>
      {data && data.length > 0 ? (
        data.map((item, index) => (
          <Link 
            to={`/video/${item.snippet.categoryId}/${item.id}`} 
            className='card' 
            key={item.id}
          >
            <img 
              src={item.snippet.thumbnails.medium.url} 
              alt={item.snippet.title}
            />
            <h2>{item.snippet.title}</h2>
            <h3>{item.snippet.channelTitle}</h3>
            <p>{item.statistics.viewCount} görüntülenme</p>
          </Link>
        ))
      ) : (
        <p>Video bulunamadı</p>
      )}
    </div>
  )
}

export default Feed