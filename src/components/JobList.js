import React, { useState } from 'react';
import "../styles/JobList.css";

const jobs = [
  {
    title: "Full-stack Developer",
    company: "RNR",
    description: "Optimised dashboard data loading by 40%, redesigned the business UI/UX, worked on WhatsApp (Meta) integrations, managed the RNR Assist App project, and provided technical support.",
    duration: "AUGUST 2025 - PRESENT"
  },
  {
    title: "Junior Software Developer",
    company: "OOGI LABS",
    description: "Developed and enhanced a fleet management system, automated testing through Azure, added geofence push notifications, and built machine-learning features for driver and vehicle identification.",
    duration: "2023 - JULY 2025"
  },
  {
    title: "Front-end Developer & Database Administrator",
    company: "SKYETOP",
    description: "Developed an offline-capable system that reduced paperwork by 70% for more than 200 teachers, with seamless data storage and retrieval for areas without internet access.",
    duration: "JANUARY 2022 - DECEMBER 2022"
  }
];

const JobList = () => {
  const [activeTab, setActiveTab] = useState(0);

  return (
    <div className="job-list-container">
      <div className="job-tabs">
        {jobs.map((job, index) => (
          <button
            key={index}
            className={`job-tab ${activeTab === index ? 'active' : ''}`}
            onClick={() => setActiveTab(index)}
          >
            {job.company}
          </button>
        ))}
      </div>
      <div className="job-description">
        <h2>{jobs[activeTab].title}</h2>
        <h3>{jobs[activeTab].company}</h3>
        <p>{jobs[activeTab].description}</p>
        <p><em>{jobs[activeTab].duration}</em></p>
      </div>
    </div>
  );
};

export default JobList;
