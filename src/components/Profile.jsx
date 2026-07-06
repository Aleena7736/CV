import React from 'react';
import '../styles/Profile.css'; //. means current folder   .. means root folder
const Profile = () => {
    let name="Aleena Thomas";
  return (
    <div className='profile-card'>
        <h2 className='name-text'>Welcome {name}</h2>
    </div>
  )
}

export default Profile;