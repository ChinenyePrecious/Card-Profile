import { useState } from "react"
import { Eye, EyeOff } from "lucide-react";
import { BadgeCheck, Edit, ArrowLeft, SquareArrowUp } from "lucide-react";


const Card = (props) => {
   const [showBio,setShowBio]= useState(false);

   function toggleEye(){
    setShowBio(!showBio)
   }
    
  return (
    <div className='container'>
        <div className="card">
          <div className="profile-header">
            <ArrowLeft/>
            <h2>My Profile</h2>
            <SquareArrowUp/>
          </div>
            <div className="avater">
            <img src={props.avatar} alt="" width="100px" height="100px"/>
            <div className="verified">
            {props.verified? <BadgeCheck style={{color:"white", backgroundColor:"blue", borderRadius:"50%"} }/>: ""}
            </div>
            </div>
            
              <h1>{props.name}</h1>
           <div className="headline-btn"> 
           <p>{props.headline}</p>
           <button onClick={toggleEye}>{showBio?<Eye/>:<EyeOff/>}</button>
           </div>
           <div className="bio">
            {showBio && <p>{props.bio}</p>}
            </div>
            <div className="profile-info">
              <div className="post">
                <h3>{props.post}</h3>
                <p>Post</p>
              </div>

              <div className="followers">
                <h3>{props.followers}</h3>
                <p>Followers</p>
              </div>

              <div className="following">
                <h3>{props.following}</h3>
                <p>Following</p>
              </div>
              
              </div>
              <div className="edit">
                <Edit/>
                <p>Edit Profile</p>
            </div>
            
     
        </div>
      
    </div>
  )
}

export default Card
