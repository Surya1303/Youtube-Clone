import React, { useEffect } from 'react'
import './Recommended.css'
import thumbnail1 from '../../assets/thumbnail1.png'
import thumbnail2 from '../../assets/thumbnail2.png'
import thumbnail3 from '../../assets/thumbnail3.png'
import thumbnail4 from '../../assets/thumbnail4.png'
import thumbnail5 from '../../assets/thumbnail5.png'
import thumbnail6 from '../../assets/thumbnail6.png'
import thumbnail7 from '../../assets/thumbnail7.png'
import thumbnail8 from '../../assets/thumbnail8.png'
import { API_KEY } from '../../data'

const Recommended = ({categoryId}) => {

  const [apiData,setApiData] = React.useState([]);
  
  const fetchData =async ()=>{

  const relatedVideo_url = `https://youtube.googleapis.com/youtube/v3/videos?part=snippet%2CcontentDetails%2Cstatistics&chart=mostPopular&regionCode=US&videoCategoryId=${categoryId}&key=${API_KEY}`; 
  await fetch(relatedVideo_url).then(res=>res.json()).then(data=>setApiData(data.items))


  }

  useEffect(()=>{
     fetchData();
  },[])

  return (
    <div className='recommended'>
        <div className='side-video-list'>
            <img src={thumbnail1} alt='' />
            <div className='vid-info'>
                <h4>Nature Relaxation Film 4K - Peaceful Relaxing Music - Nature 4k Video UltraHD</h4>
                <p>NatureHub</p>
                <p>78k views</p>
             </div>
        </div>
         <div className='side-video-list'>
            <img src={thumbnail2} alt='' />
            <div className='vid-info'>
                <h4>Florida Man waves American Flag during Hurricane</h4>
                <p>Relaxation Film</p>
                <p>226k views</p>
             </div>
        </div>
         <div className='side-video-list'>
            <img src={thumbnail3} alt='' />
            <div className='vid-info'>
                <h4>Cinematic clothing brand video shoot </h4>
                <p>Fashion Gala</p>
                <p>316k views</p>
             </div>
        </div>
         <div className='side-video-list'>
            <img src={thumbnail4} alt='' />
            <div className='vid-info'>
                <h4>Norway AMAZING Nature 4K - The First 4K Ultra HD Relaxation Film from Norway</h4>
                <p>Relaxation Film</p>
                <p>923k views</p>
             </div>
        </div>
         <div className='side-video-list'>
            <img src={thumbnail5} alt='' />
            <div className='vid-info'>
                <h4>The Ones with the Whole Gang from Season 4 | Friends</h4>
                <p>Mr bros</p>
                <p>76k views</p>
             </div>
        </div>
         <div className='side-video-list'>
            <img src={thumbnail6} alt='' />
            <div className='vid-info'>
                <h4>Car Prices Slashed in India | Full Brand Wise List!</h4>
                <p>Carholic</p>
                <p>720k views</p>
             </div>
        </div>
         <div className='side-video-list'>
            <img src={thumbnail7} alt='' />
            <div className='vid-info'>
                <h4>Top 10 Companies by Market Cap USA vs India</h4>
                <p>Officia</p>
                <p>89k views</p>
             </div>
        </div>
         <div className='side-video-list'>
            <img src={thumbnail8} alt='' />
            <div className='vid-info'>
                <h4>Best Cars Under 5 Lakh After GST 2.0 | Cheapest Cars 2025</h4>
                <p>Carholic</p>
                <p>1.2M views</p>
             </div>
        </div>
    </div>
  )
}

export default Recommended