import React from "react";

import Card from "./components/Card";

export default function App() {
  const jobs = [
    {
      companyLogo: "https://logo.clearbit.com/google.com",
      companyName: "Google",
      datePosted: "5 days ago",
      designation: "Frontend Developer",
      tag1: "Full Time",
      tag2: "Senior Level",
      salaryPerHour: "$60/hr",
      location: "Mumbai, India",
    },
    {
      companyLogo: "https://logo.clearbit.com/microsoft.com",
      companyName: "Microsoft",
      datePosted: "2 days ago",
      designation: "Backend Developer",
      tag1: "Full Time",
      tag2: "Junior Level",
      salaryPerHour: "$45/hr",
      location: "Bangalore, India",
    },
    {
      companyLogo: "https://logo.clearbit.com/amazon.com",
      companyName: "Amazon",
      datePosted: "7 days ago",
      designation: "Software Engineer",
      tag1: "Full Time",
      tag2: "Senior Level",
      salaryPerHour: "$55/hr",
      location: "Hyderabad, India",
    },
    {
      companyLogo: "https://logo.clearbit.com/meta.com",
      companyName: "Meta",
      datePosted: "10 days ago",
      designation: "React Developer",
      tag1: "Part Time",
      tag2: "Junior Level",
      salaryPerHour: "$40/hr",
      location: "Pune, India",
    },
    {
      companyLogo: "https://logo.clearbit.com/netflix.com",
      companyName: "Netflix",
      datePosted: "3 days ago",
      designation: "UI/UX Designer",
      tag1: "Full Time",
      tag2: "Senior Level",
      salaryPerHour: "$65/hr",
      location: "Mumbai, India",
    },
    {
      companyLogo: "https://logo.clearbit.com/adobe.com",
      companyName: "Adobe",
      datePosted: "6 days ago",
      designation: "Product Designer",
      tag1: "Part Time",
      tag2: "Senior Level",
      salaryPerHour: "$50/hr",
      location: "Delhi, India",
    },
    {
      companyLogo: "https://logo.clearbit.com/uber.com",
      companyName: "Uber",
      datePosted: "4 days ago",
      designation: "Mobile App Developer",
      tag1: "Full Time",
      tag2: "Junior Level",
      salaryPerHour: "$42/hr",
      location: "Mumbai, India",
    },
    {
      companyLogo: "https://logo.clearbit.com/airbnb.com",
      companyName: "Airbnb",
      datePosted: "8 days ago",
      designation: "Full Stack Developer",
      tag1: "Full Time",
      tag2: "Senior Level",
      salaryPerHour: "$58/hr",
      location: "Bangalore, India",
    },
    {
      companyLogo: "https://logo.clearbit.com/spotify.com",
      companyName: "Spotify",
      datePosted: "1 day ago",
      designation: "Data Analyst",
      tag1: "Part Time",
      tag2: "Junior Level",
      salaryPerHour: "$38/hr",
      location: "Chennai, India",
    },
    {
      companyLogo: "https://logo.clearbit.com/tesla.com",
      companyName: "Tesla",
      datePosted: "9 days ago",
      designation: "DevOps Engineer",
      tag1: "Full Time",
      tag2: "Senior Level",
      salaryPerHour: "$70/hr",
      location: "Mumbai, India",
    },
  ];

  return (
    <div className="parent">
      {jobs.map((el, index) => (
        <Card
          key={index}
          brand={el.companyName}
          logo={el.companyLogo}
          post={el.designation}
          date={el.datePosted}
          pay={el.salaryPerHour}
          location={el.location}
          tag1={el.tag1}
          tag2={el.tag2}
        />
      ))}
    </div>
  );
}
