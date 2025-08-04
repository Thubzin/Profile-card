import './App.css';
import React from "react";
import ProfileCard from "./ProfileCard";
import thubeImg from './images/Thubelihle.jpeg';
import leratoImg from './images/Lerato.jpeg';


function App() {
  return (
    <div className="app">
      <h1 className="header">Meet Our Team Members</h1>

      <div className="card-container">
        <ProfileCard
          name="Thubelihle M."
          title="Backend Developer"
          image={thubeImg}
          bio="Thubelihle is passionate about databases as well as working with APIs. Email: thubelihle23@gmail.com"
        />

        <ProfileCard
          name="Lerato S."
          title="UX Designer"
          image={leratoImg}
          bio="Lerato crafts beautiful user experiences. Contact: lerato@gmail.com"
        />
      </div>
    </div>
  );
}

export default App;