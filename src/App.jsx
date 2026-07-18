import { useState } from "react";
import PortfolioPreview from "./components/Portfoliopreview";
import "./App.css";

function App() {

const [userData,setUserData]=useState({

personalInfo:{
name:"",
title:"",
bio:"",
email:"",
phone:"",
location:""
},

skills:[],

projects:[]

});

const [skill,setSkill]=useState("");

const [project,setProject]=useState({

title:"",
description:"",
url:""

});

const [selectedTheme,setSelectedTheme]=useState("Modern");

const [isEditing,setIsEditing]=useState(true);

const handlePersonal=(e)=>{

const {name,value}=e.target;

setUserData({

...userData,

personalInfo:{

...userData.personalInfo,

[name]:value

}

})

}

const addSkill=()=>{

if(skill==="") return;

setUserData({

...userData,

skills:[...userData.skills,skill]

})

setSkill("");

}

const removeSkill=(index)=>{

setUserData({

...userData,

skills:userData.skills.filter((_,i)=>i!==index)

})

}

const addProject=()=>{

if(project.title==="") return;

setUserData({

...userData,

projects:[...userData.projects,project]

})

setProject({

title:"",
description:"",
url:""

})

}

const removeProject=(index)=>{

setUserData({

...userData,

projects:userData.projects.filter((_,i)=>i!==index)

})

}

if(!isEditing){

return(

<PortfolioPreview

data={userData}

theme={selectedTheme}

back={()=>setIsEditing(true)}

/>

)

}

return (
  <div className="min-h-screen bg-gradient-to-br from-blue-100 via-white to-purple-100 py-10 px-4">
    <div className="max-w-6xl mx-auto bg-white rounded-3xl shadow-2xl overflow-hidden">

      {/* Header */}
      <div className="bg-gradient-to-r from-blue-600 to-purple-600 text-white p-8 text-center">
        <h1 className="text-4xl font-bold">AI Portfolio Builder</h1>
        <p className="mt-2 text-blue-100">
          Create your professional portfolio in minutes
        </p>
      </div>

      <div className="p-8 space-y-10">

        {/* Personal Information */}
        <div className="bg-gray-50 rounded-2xl shadow p-6">
          <h2 className="text-2xl font-bold mb-6 text-gray-700">
            Personal Information
          </h2>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-5">

            <input
              type="text"
              name="name"
              placeholder="Full Name"
              value={userData.personalInfo.name}
              onChange={handlePersonal}
              className="border rounded-xl p-3 focus:ring-2 focus:ring-blue-500 outline-none"
            />

            <input
              type="text"
              name="title"
              placeholder="Software Engineer"
              value={userData.personalInfo.title}
              onChange={handlePersonal}
              className="border rounded-xl p-3 focus:ring-2 focus:ring-blue-500 outline-none"
            />

            <input
              type="email"
              name="email"
              placeholder="Email"
              value={userData.personalInfo.email}
              onChange={handlePersonal}
              className="border rounded-xl p-3 focus:ring-2 focus:ring-blue-500 outline-none"
            />

            <input
              type="text"
              name="phone"
              placeholder="Phone"
              value={userData.personalInfo.phone}
              onChange={handlePersonal}
              className="border rounded-xl p-3 focus:ring-2 focus:ring-blue-500 outline-none"
            />

            <input
              type="text"
              name="location"
              placeholder="Location"
              value={userData.personalInfo.location}
              onChange={handlePersonal}
              className="border rounded-xl p-3 md:col-span-2 focus:ring-2 focus:ring-blue-500 outline-none"
            />

            <textarea
              rows="4"
              name="bio"
              placeholder="Write about yourself..."
              value={userData.personalInfo.bio}
              onChange={handlePersonal}
              className="border rounded-xl p-3 md:col-span-2 focus:ring-2 focus:ring-blue-500 outline-none"
            />
          </div>
        </div>

        {/* Skills */}
        <div className="bg-gray-50 rounded-2xl shadow p-6">

          <h2 className="text-2xl font-bold mb-5 text-gray-700">
            Skills
          </h2>

          <div className="flex flex-col md:flex-row gap-4">

            <input
              value={skill}
              onChange={(e) => setSkill(e.target.value)}
              placeholder="React"
              className="flex-1 border rounded-xl p-3 focus:ring-2 focus:ring-blue-500 outline-none"
            />

            <button
              onClick={addSkill}
              className="bg-blue-600 hover:bg-blue-700 text-white rounded-xl px-8 py-3"
            >
              Add Skill
            </button>

          </div>

          <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 gap-4 mt-6">

            {userData.skills.map((item, index) => (

              <div
                key={index}
                className="bg-blue-100 rounded-xl p-4 shadow flex justify-between items-center"
              >

                <span className="font-medium">{item}</span>

                <button
                  onClick={() => removeSkill(index)}
                  className="bg-red-500 hover:bg-red-600 text-white px-3 py-1 rounded-lg text-sm"
                >
                  ✕
                </button>

              </div>

            ))}

          </div>

        </div>

        {/* Projects */}
        <div className="bg-gray-50 rounded-2xl shadow p-6">

          <h2 className="text-2xl font-bold mb-6 text-gray-700">
            Projects
          </h2>

          <div className="grid grid-cols-1 gap-4">

            <input
              placeholder="Project Title"
              value={project.title}
              onChange={(e) =>
                setProject({ ...project, title: e.target.value })
              }
              className="border rounded-xl p-3 focus:ring-2 focus:ring-blue-500 outline-none"
            />

            <textarea
              rows="3"
              placeholder="Project Description"
              value={project.description}
              onChange={(e) =>
                setProject({ ...project, description: e.target.value })
              }
              className="border rounded-xl p-3 focus:ring-2 focus:ring-blue-500 outline-none"
            />

            <input
              placeholder="Project URL"
              value={project.url}
              onChange={(e) =>
                setProject({ ...project, url: e.target.value })
              }
              className="border rounded-xl p-3 focus:ring-2 focus:ring-blue-500 outline-none"
            />

            <button
              onClick={addProject}
              className="bg-green-600 hover:bg-green-700 text-white rounded-xl py-3"
            >
              Add Project
            </button>

          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mt-8">

            {userData.projects.map((item, index) => (

              <div
                key={index}
                className="bg-white rounded-2xl shadow-lg border p-5"
              >

                <h3 className="text-xl font-bold text-blue-700">
                  {item.title}
                </h3>

                <p className="text-gray-600 mt-2">
                  {item.description}
                </p>

                <a
                  href={item.url}
                  target="_blank"
                  rel="noreferrer"
                  className="text-blue-600 underline mt-3 inline-block"
                >
                  Visit Project
                </a>

                <button
                  onClick={() => removeProject(index)}
                  className="mt-5 w-full bg-red-500 hover:bg-red-600 text-white py-2 rounded-xl"
                >
                  Remove
                </button>

              </div>

            ))}

          </div>

        </div>

        {/* Theme */}
        <div className="bg-gray-50 rounded-2xl shadow p-6">

          <h2 className="text-2xl font-bold mb-5 text-gray-700">
            Choose Theme
          </h2>

          <select
            value={selectedTheme}
            onChange={(e) => setSelectedTheme(e.target.value)}
            className="w-full border rounded-xl p-3 focus:ring-2 focus:ring-blue-500"
          >
            <option>Modern</option>
            <option>Minimalist</option>
            <option>Creative</option>
          </select>

        </div>

        {/* Generate Button */}
        <button
          onClick={() => setIsEditing(false)}
          className="w-full bg-gradient-to-r from-blue-600 to-purple-600 text-white text-xl font-semibold py-4 rounded-2xl hover:scale-105 duration-300 shadow-lg"
        >
          🚀 Generate Portfolio
        </button>

      </div>

    </div>
  </div>
);
}
export default App;