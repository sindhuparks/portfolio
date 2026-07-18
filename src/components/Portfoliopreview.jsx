function PortfolioPreview({ data, theme, back }) {
  const themes = {
    Modern: {
      bg: "bg-gradient-to-br from-blue-100 via-white to-indigo-100",
      card: "bg-white shadow-xl rounded-2xl",
      button: "bg-blue-600 hover:bg-blue-700",
      skill: "bg-blue-100 text-blue-700",
    },
    Minimalist: {
      bg: "bg-gray-100",
      card: "bg-white border rounded-xl",
      button: "bg-gray-800 hover:bg-black",
      skill: "bg-gray-200 text-gray-700",
    },
    Creative: {
      bg: "bg-gradient-to-r from-pink-100 via-purple-100 to-yellow-100",
      card: "bg-white shadow-2xl rounded-3xl",
      button: "bg-pink-600 hover:bg-pink-700",
      skill: "bg-pink-100 text-pink-700",
    },
  };

  const current = themes[theme];

  return (
    <div className={`min-h-screen ${current.bg} py-10 px-4`}>

      <div className={`max-w-6xl mx-auto ${current.card} overflow-hidden`}>

        {/* Hero Section */}
        <div className="bg-gradient-to-r from-blue-600 to-purple-600 text-white text-center p-10">

          <div className="w-32 h-32 rounded-full bg-white text-blue-600 mx-auto flex items-center justify-center text-5xl font-bold shadow-lg">

            {data.personalInfo.name
              ? data.personalInfo.name.charAt(0).toUpperCase()
              : "U"}

          </div>

          <h1 className="text-4xl md:text-5xl font-bold mt-6">
            {data.personalInfo.name}
          </h1>

          <h2 className="text-xl mt-2 text-blue-100">
            {data.personalInfo.title}
          </h2>

          <p className="max-w-3xl mx-auto mt-6 text-lg">
            {data.personalInfo.bio}
          </p>

        </div>

        <div className="p-8">

          {/* Skills */}
          <section className="mb-12">

            <h2 className="text-3xl font-bold mb-6 text-gray-700">
              Skills
            </h2>

            <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 gap-5">

              {data.skills.map((skill, index) => (

                <div
                  key={index}
                  className={`${current.skill} rounded-xl p-4 text-center font-semibold shadow`}
                >
                  {skill}
                </div>

              ))}

            </div>

          </section>

          {/* Projects */}
          <section className="mb-12">

            <h2 className="text-3xl font-bold mb-6 text-gray-700">
              Projects
            </h2>

            <div
              className={
                theme === "Modern"
                  ? "grid md:grid-cols-2 gap-8"
                  : "space-y-6"
              }
            >

              {data.projects.map((item, index) => (

                <div
                  key={index}
                  className="bg-white border rounded-2xl shadow-lg p-6 hover:shadow-2xl duration-300"
                >

                  <h3 className="text-2xl font-bold text-blue-700">
                    {item.title}
                  </h3>

                  <p className="text-gray-600 mt-3">
                    {item.description}
                  </p>

                  <a
                    href={item.url}
                    target="_blank"
                    rel="noreferrer"
                    className="inline-block mt-5 text-blue-600 font-semibold hover:underline"
                  >
                    🔗 View Project
                  </a>

                </div>

              ))}

            </div>

          </section>

          {/* Contact */}
          <section className="bg-gray-50 rounded-2xl shadow p-6">

            <h2 className="text-3xl font-bold mb-5 text-gray-700">
              Contact
            </h2>

            <div className="grid md:grid-cols-3 gap-5">

              <div className="bg-white rounded-xl shadow p-5">
                <h3 className="font-bold text-gray-700">Email</h3>
                <p>{data.personalInfo.email}</p>
              </div>

              <div className="bg-white rounded-xl shadow p-5">
                <h3 className="font-bold text-gray-700">Phone</h3>
                <p>{data.personalInfo.phone}</p>
              </div>

              <div className="bg-white rounded-xl shadow p-5">
                <h3 className="font-bold text-gray-700">Location</h3>
                <p>{data.personalInfo.location}</p>
              </div>

            </div>

          </section>

          {/* Back Button */}
          <div className="text-center mt-10">

            <button
              onClick={back}
              className={`${current.button} text-white px-10 py-4 rounded-xl text-lg font-semibold shadow-lg hover:scale-105 duration-300`}
            >
              ← Back To Form
            </button>

          </div>

        </div>

      </div>

    </div>
  );
}
export default PortfolioPreview;