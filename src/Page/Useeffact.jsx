import axios from "axios";
import { useState, useEffect } from "react";

const Useeffact = () => {
  const [user, setuser] = useState([]); // ✅ array রাখা হয়েছে

  useEffect(() => {
    axios
      .get("https://jsonplaceholder.typicode.com/users")
      .then((res) => {
        if (res.status === 200) {
          alert("✅ Data fetched successfully!");
          setuser(res.data);
        } else {
          alert("❌ Something went wrong!");
        }
      })
      .catch((error) => {
        console.error("Error fetching data:", error);
      });
  }, []); // ✅ খালি dependency মানে একবারই চলবে

  return (
    <div className="min-h-screen bg-gray-100 p-10">
      <h1 className="text-3xl font-bold mb-8 text-center text-blue-600">
        👥 Users List
      </h1>

      <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-6">
        {user.map((u) => (
          <div
            key={u.id}
            className="bg-white shadow-md rounded-xl p-5 hover:shadow-xl transition-all duration-300"
          >
            <h1 className="text-xl font-semibold text-gray-800">{u.name}</h1>
            <p className="text-gray-600">
              <strong>Username:</strong> {u.username}
            </p>
            <p className="text-gray-600">
              <strong>Email:</strong> {u.email}
            </p>
            <p className="text-gray-600">
              <strong>Phone:</strong> {u.phone}
            </p>
            <p className="text-gray-600">
              <strong>Website:</strong> {u.website}
            </p>
            <p className="text-gray-600">
              <strong>Company:</strong> {u.company?.name}
            </p>
            <p className="text-gray-600">
              <strong>City:</strong> {u.address?.city}
            </p>
          </div>
        ))}
      </div>
    </div>
  );
};

export default Useeffact;


// import axios from 'axios';
// import React, { useEffect, useState } from 'react'
// import { useLocation, useNavigate } from 'react-router';



// const UserDescreption = () => {
// const [user, setUser] = useState(0);
// const [userBasicInfo, setuserBasicInfo] = useState(null)
// const [isLoading, setisLoading] = useState(null)
// const navigate = useNavigate()
// const location = useLocation()


// useEffect(()=>{
//     console.log("first use effect")
//     setisLoading(true)
//     axios.get("https://jsonplaceholder.typicode.com/users").then((res)=>{
//         if(res.status === 200){

//             if(location.pathname === "/"){
//               const slicedUser = res?.data?.slice(0,5)
//               setUser(slicedUser)

//             }
//              else if(location.pathname === "/about"){
//                  setUser(res?.data)
//              }
//         }
//         else {
//         }
//     }).catch((err)=>{
//         console.log(err);
        
//     }).finally(()=>{
        
//         setisLoading(false) 
//     })

// }, [location.pathname] )


// const handleRedirect = ()=>{
//     if(location.pathname === "/"){
//         navigate("/about")
//     } else if(location.pathname === "/about"){
//         navigate("/")
//     }
// }

// useEffect(()=>{    
//     console.log("second use effect");
//  if( isLoading === false ){
//     const sanitiziedUser = user?.map((item,idx)=>{
//         let singleUser
//         return singleUser = {
//             id:item?.id,
//             name:item?.name,
//             phone:item?.phone,
//             username:item?.username
//         }
//     })

//     setuserBasicInfo(sanitiziedUser)
//  }
// } ,[user.length, user])


//   return (
//     <div className=' h-[80vh] w-full px-20' >
//      <button className=' h-auto w-auto px-5 py-3 cursor-pointer bg-red-500 rounded-xl text-white  ' onClick={handleRedirect} > navigate to another page </button>
 
//     <div className='py-20 flex flex-col gap-y-10  ' >
//         {userBasicInfo?.map((item,idx)=>{
//             return(
//                 <div key={item?.id} className=' bg-white shadow-lg rounded-xl h-auto w-auto px-5 py-3 flex flex-col gap-y-5    ' >
//                   <p> {item?.id} </p>
//                   <h2 className='text-lg' > {item?.name} </h2>
//                   <h4 className='text-base' > {item?.username} </h4>
//                   <span> {item.phone} </span>
//                 </div>
//             )
//         })}
//     </div>
//     </div>
//   )
// }

// export default UserDescreption