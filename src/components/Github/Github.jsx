import React  from 'react'
import { useLoaderData } from 'react-router-dom'

const Github = () => {
    const data=useLoaderData();
    // const [data,setData]=useState([])
    // const getData=async()=>{
    //    await fetch(`https://api.github.com/users/ashwani-yadav6278`)
    //     .then(res=>res.json())
    //     .then(data=>{
    //         console.log(data)
    //         setData(data)
    //     })
    // }
    // useEffect(()=>{
    //     getData()
    // },[])
  return (
    <div className='bg-gray-600 text-white text-center m-4 p-4 rounded-md text-3xl'>
      Name: {data.name}  <br />
      Gihub followers: {data.followers} <br />
      Github following: {data.following} 

      <img src={data.avatar_url} className='mx-auto mt-5 rounded-md' alt="profile_img"  width={300}/>
    </div>
  )
}

export default Github

export  const githubInfo= async()=>{
    const res=await fetch(`https://api.github.com/users/ashwani-yadav6278`)
    return res.json()
}
