export default function App() {
  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-950 via-blue-950 to-teal-900">

      {/* Navbar */}
      <nav className="flex justify-center pt-6">
        <div className="bg-black/30 backdrop-blur-lg rounded-full px-8 py-4 flex gap-8 text-white font-medium">

          <a href="#home" className="hover:text-cyan-300">
            Home
          </a>

          <a href="#about" className="hover:text-cyan-300">
            About
          </a>

          <a href="#experience" className="hover:text-cyan-300">
            Experience
          </a>

          <a href="#projects" className="hover:text-cyan-300">
            Projects
          </a>

          <a href="#skills" className="hover:text-cyan-300">
            Skills
          </a>

          <a href="#contact" className="hover:text-cyan-300">
            Contact
          </a>

        </div>
      </nav>

      {/* Hero */}

      <section
        id="home"
        className="flex flex-col items-center justify-center text-center mt-28 px-6"
      >

        <h1 className="text-6xl md:text-8xl font-bold text-white">
          KAYALA NIHARIKA
        </h1>

        <h2 className="mt-6 text-3xl font-semibold text-cyan-300">
          AI/ML Engineer • Data Analyst • Full Stack Developer
        </h2>

        <h3 className="mt-2 text-2xl text-white">
          SOFTWARE DEVELOPER
        </h3>

        <p className="mt-8 max-w-3xl text-lg text-gray-300">
          Building intelligent AI solutions,
          scalable software, and data-driven
          applications that solve real-world problems.
        </p>

        <div className="mt-10 flex gap-6">

         <a
  href="/NIHARIKA_RESUME.pdf"
  target="_blank"
  rel="noopener noreferrer"
  className="bg-cyan-400 text-black px-8 py-3 rounded-full font-bold hover:scale-105 transition inline-block"
>
  Resume
</a>

          <a
href="#projects"
className="border border-cyan-400 text-cyan-300 px-8 py-3 rounded-full font-bold hover:bg-cyan-400 hover:text-black hover:scale-105 transition inline-block"
>
Projects
</a>

        </div>
              </section>

      {/* About Section */}

      <section
        id="about"
        className="max-w-6xl mx-auto py-24 px-6 text-white"
      >
        <h2 className="text-5xl font-bold text-center mb-12">
          About Me
        </h2>

        <div className="bg-white/10 backdrop-blur-lg rounded-3xl p-10">

          <h3 className="text-3xl font-bold mb-6">
            Kayala Niharika
          </h3>

          <p className="text-lg leading-8 text-gray-300">
            I am a B.Tech graduate 
            passionate about Artificial Intelligence, Machine Learning,
            Data Analytics, Full Stack Development, and Software Engineering.

            I have hands-on experience in AI/ML, Data Analytics,
            KPI dashboards, ETL pipelines, REST API development,
            and scalable software solutions through internships
            and academic projects.
          </p>

          <div className="grid md:grid-cols-2 gap-8 mt-10">

            <div className="bg-black/20 rounded-2xl p-6">
              <h4 className="text-2xl font-semibold text-cyan-300">
                Education
              </h4>

              <p className="mt-4">
                B.Tech - Electronics and Communication Engineering
              </p>

              <p>
                Dhanekula Institute of Engineering and Technology
              </p>

              <p>
                CGPA: 8.5 / 10
              </p>
            </div>

            <div className="bg-black/20 rounded-2xl p-6">
              <h4 className="text-2xl font-semibold text-cyan-300">
                Location
              </h4>

              <p className="mt-4">
                Visakhapatnam
              </p>

              <p>
                Andhra Pradesh
              </p>

              <p>
                India
              </p>
            </div>

          </div>

        </div>
        </section>

{/* Experience Section */}

<section
  id="experience"
  className="max-w-6xl mx-auto py-24 px-6 text-white"
>
  <h2 className="text-5xl font-bold text-center mb-12">
    Experience
  </h2>

  <div className="space-y-8">

    <div className="bg-white/10 backdrop-blur-lg rounded-3xl p-8 hover:scale-105 transition">

      <h3 className="text-3xl font-bold">
        Software Development Engineer Intern
      </h3>

      <p className="text-cyan-300 text-xl mt-2">
        Truerize IQ Strategic Solutions Pvt. Ltd.
      </p>

      <p className="text-gray-300 mt-2">
        Jan 2026 – Mar 2026
      </p>

      <ul className="list-disc ml-6 mt-4 space-y-2 text-gray-300">
        <li>Built full-stack business applications.</li>
        <li>Designed KPI dashboards.</li>
        <li>Developed ETL pipelines.</li>
        <li>Optimized REST APIs and SQL queries.</li>
      </ul>

    </div>

    <div className="bg-white/10 backdrop-blur-lg rounded-3xl p-8 hover:scale-105 transition">

      <h3 className="text-3xl font-bold">
        AI & Machine Learning Intern
      </h3>

      <p className="text-cyan-300 text-xl mt-2">
        BIST Technologies Pvt. Ltd.
      </p>

      <p className="text-gray-300 mt-2">
        May 2025 – Jul 2025
      </p>

      <ul className="list-disc ml-6 mt-4 space-y-2 text-gray-300">
        <li>Improved ML model accuracy.</li>
        <li>Built predictive analytics models.</li>
        <li>Performed EDA and preprocessing.</li>
        <li>Automated analytical pipelines.</li>
      </ul>

    </div>

    <div className="bg-white/10 backdrop-blur-lg rounded-3xl p-8 hover:scale-105 transition">

      <h3 className="text-3xl font-bold">
        IoT Systems Intern
      </h3>

      <p className="text-cyan-300 text-xl mt-2">
        BIST Technologies Pvt. Ltd.
      </p>

      <p className="text-gray-300 mt-2">
        May 2024 – Jul 2024
      </p>

      <ul className="list-disc ml-6 mt-4 space-y-2 text-gray-300">
        <li>Built IoT automation systems.</li>
        <li>Integrated Firebase and cloud sensors.</li>
        <li>Developed real-time monitoring.</li>
        <li>Improved operational efficiency.</li>
      </ul>

    </div>

  </div>
  </section>

{/* Projects Section */}

<section
  id="projects"
  className="max-w-6xl mx-auto py-24 px-6 text-white"
>
  <h2 className="text-5xl font-bold text-center mb-12">
    Projects
  </h2>

  <div className="grid md:grid-cols-2 gap-8">

    <div className="bg-white/10 backdrop-blur-lg rounded-3xl p-8 hover:scale-105 transition">
      <h3 className="text-3xl font-bold">
        🚗 Vehicle Damage Detection
      </h3>

      <p className="text-cyan-300 mt-3">
        YOLO • TensorFlow • OpenCV • Jetson Nano
      </p>

      <p className="mt-4 text-gray-300">
        Real-time AI system for detecting vehicle damages
        with edge computing deployment.
      </p>
    </div>

    <div className="bg-white/10 backdrop-blur-lg rounded-3xl p-8 hover:scale-105 transition">
      <h3 className="text-3xl font-bold">
        🏦 Banking Analytics
      </h3>

      <p className="text-cyan-300 mt-3">
        Python • SQL • Power BI • React
      </p>

      <p className="mt-4 text-gray-300">
        Financial analytics platform with predictive
        machine learning and KPI dashboards.
      </p>
    </div>

    <div className="bg-white/10 backdrop-blur-lg rounded-3xl p-8 hover:scale-105 transition">
      <h3 className="text-3xl font-bold">
        🧠 Mental Health Prediction
      </h3>

      <p className="text-cyan-300 mt-3">
        TensorFlow • Keras • Scikit-learn
      </p>

      <p className="mt-4 text-gray-300">
        Deep learning model for healthcare prediction
        using neural networks.
      </p>
    </div>

    <div className="bg-white/10 backdrop-blur-lg rounded-3xl p-8 hover:scale-105 transition">
      <h3 className="text-3xl font-bold">
        🗑 Smart Dustbin
      </h3>

      <p className="text-cyan-300 mt-3">
        Arduino • Firebase • MQTT
      </p>

      <p className="mt-4 text-gray-300">
        IoT-enabled smart waste management with
        real-time cloud monitoring.
      </p>
    </div>

    <div className="bg-white/10 backdrop-blur-lg rounded-3xl p-8 hover:scale-105 transition md:col-span-2">
      <h3 className="text-3xl font-bold">
        ❤️ Heart Rate Detection
      </h3>

      <p className="text-cyan-300 mt-3">
        Arduino • Pulse Sensor • OLED
      </p>

      <p className="mt-4 text-gray-300">
        Portable healthcare monitoring device for
        real-time heart rate tracking.
      </p>
    </div>

  </div>

</section>

{/* Skills Section */}

<section
  id="skills"
  className="max-w-6xl mx-auto py-24 px-6 text-white"
>

<h2 className="text-5xl font-bold text-center mb-12">
Technical Skills
</h2>

<div className="grid md:grid-cols-2 gap-6">
  {/* Languages */}

<div
className="
group
bg-white/10
rounded-2xl
p-6
backdrop-blur-lg
border
border-white/10

hover:bg-slate-900
hover:border-cyan-400

transition-all
duration-500
"

>

<h2 className="text-2xl font-bold">
💻 Languages & Querying
</h2>

<div
className="
opacity-0
max-h-0
overflow-hidden

group-hover:opacity-100
group-hover:max-h-96

transition-all
duration-500
"

>

<div className="flex flex-wrap gap-3 mt-5">

<span className="
bg-cyan-500/20
px-4
py-2
rounded-full

hover:bg-cyan-500/40
hover:scale-105

transition-all
duration-300
">
🐍 Python
</span>

<span className="
bg-cyan-500/20
px-4
py-2
rounded-full

hover:bg-cyan-500/40
hover:scale-105

transition-all
duration-300
">
💾 SQL
</span>

<span className="
bg-cyan-500/20
px-4
py-2
rounded-full

hover:bg-cyan-500/40
hover:scale-105

transition-all
duration-300
">
⚡ JavaScript
</span>

<span className="
bg-cyan-500/20
px-4
py-2
rounded-full

hover:bg-cyan-500/40
hover:scale-105

transition-all
duration-300
">
💻 C
</span>

<span className="
bg-cyan-500/20
px-4
py-2
rounded-full

hover:bg-cyan-500/40
hover:scale-105

transition-all
duration-300
">
📊 DAX
</span>

</div>

</div>

</div>

{/* AI / ML */}

<div
className="
group
bg-white/10
rounded-2xl
p-6
backdrop-blur-lg
border
border-white/10

hover:bg-slate-900
hover:border-cyan-400

transition-all
duration-500
"
>

<h2 className="text-2xl font-bold">
🤖 AI / ML
</h2>

<div
className="
opacity-0
max-h-0
overflow-hidden

group-hover:opacity-100
group-hover:max-h-96

transition-all
duration-500
"
>

<div className="flex flex-wrap gap-3 mt-5">

<span className="
bg-cyan-500/20
px-4
py-2
rounded-full
hover:bg-cyan-500/40
hover:scale-105
transition-all
duration-300
">
🤖 Scikit-learn
</span>

<span className="
bg-cyan-500/20
px-4
py-2
rounded-full
hover:bg-cyan-500/40
hover:scale-105
transition-all
duration-300
">
🧠 TensorFlow
</span>

<span className="
bg-cyan-500/20
px-4
py-2
rounded-full
hover:bg-cyan-500/40
hover:scale-105
transition-all
duration-300
">
🔥 Keras
</span>

<span className="
bg-cyan-500/20
px-4
py-2
rounded-full
hover:bg-cyan-500/40
hover:scale-105
transition-all
duration-300
">
🚀 PyTorch
</span>

<span className="
bg-cyan-500/20
px-4
py-2
rounded-full
hover:bg-cyan-500/40
hover:scale-105
transition-all
duration-300
">
👁️ OpenCV
</span>

<span className="
bg-cyan-500/20
px-4
py-2
rounded-full
hover:bg-cyan-500/40
hover:scale-105
transition-all
duration-300
">
🎯 YOLO
</span>

</div>

</div>

</div>



{/* Data Analytics */}

<div
className="
group
bg-white/10
rounded-2xl
p-6
backdrop-blur-lg
border
border-white/10

hover:bg-slate-900
hover:border-cyan-400

transition-all
duration-500
"
>

<h2 className="text-2xl font-bold">
📊 Data Analytics & BI
</h2>

<div
className="
opacity-0
max-h-0
overflow-hidden

group-hover:opacity-100
group-hover:max-h-96

transition-all
duration-500
"
>

<div className="flex flex-wrap gap-3 mt-5">

<span className="
bg-cyan-500/20
px-4
py-2
rounded-full
hover:bg-cyan-500/40
hover:scale-105
transition-all
duration-300
">
📈 Power BI
</span>

<span className="
bg-cyan-500/20
px-4
py-2
rounded-full
hover:bg-cyan-500/40
hover:scale-105
transition-all
duration-300
">
📉 Tableau
</span>

<span className="
bg-cyan-500/20
px-4
py-2
rounded-full
hover:bg-cyan-500/40
hover:scale-105
transition-all
duration-300
">
📋 Excel
</span>

<span className="
bg-cyan-500/20
px-4
py-2
rounded-full
hover:bg-cyan-500/40
hover:scale-105
transition-all
duration-300
">
📊 Matplotlib
</span>

<span className="
bg-cyan-500/20
px-4
py-2
rounded-full
hover:bg-cyan-500/40
hover:scale-105
transition-all
duration-300
">
🌊 Seaborn
</span>

<span className="
bg-cyan-500/20
px-4
py-2
rounded-full
hover:bg-cyan-500/40
hover:scale-105
transition-all
duration-300
">
🔍 EDA
</span>

<span className="
bg-cyan-500/20
px-4
py-2
rounded-full
hover:bg-cyan-500/40
hover:scale-105
transition-all
duration-300
">
📐 Statistical Analysis
</span>

</div>

</div>

</div>
{/* Full Stack Development */}

<div
className="
group
bg-white/10
rounded-2xl
p-6
backdrop-blur-lg
border
border-white/10

hover:bg-slate-900
hover:border-cyan-400

transition-all
duration-500
"
>

<h2 className="text-2xl font-bold">
⚛️ Full Stack Development
</h2>

<div
className="
opacity-0
max-h-0
overflow-hidden

group-hover:opacity-100
group-hover:max-h-96

transition-all
duration-500
"
>

<div className="flex flex-wrap gap-3 mt-5">

<span
className="
bg-cyan-500/20
px-4
py-2
rounded-full
hover:bg-cyan-500/40
hover:scale-105
transition-all
duration-300
">
⚛️ React.js
</span>

<span
className="
bg-cyan-500/20
px-4
py-2
rounded-full
hover:bg-cyan-500/40
hover:scale-105
transition-all
duration-300
">
🟢 Node.js
</span>

<span
className="
bg-cyan-500/20
px-4
py-2
rounded-full
hover:bg-cyan-500/40
hover:scale-105
transition-all
duration-300
">
🚀 Express.js
</span>

<span
className="
bg-cyan-500/20
px-4
py-2
rounded-full
hover:bg-cyan-500/40
hover:scale-105
transition-all
duration-300
">
🌐 HTML5
</span>

<span
className="
bg-cyan-500/20
px-4
py-2
rounded-full
hover:bg-cyan-500/40
hover:scale-105
transition-all
duration-300
">
🎨 CSS3
</span>

<span
className="
bg-cyan-500/20
px-4
py-2
rounded-full
hover:bg-cyan-500/40
hover:scale-105
transition-all
duration-300
">
🔗 REST API
</span>

<span
className="
bg-cyan-500/20
px-4
py-2
rounded-full
hover:bg-cyan-500/40
hover:scale-105
transition-all
duration-300
">
🔐 JWT Authentication
</span>

</div>

</div>

</div>

{/* Data Engineering */}

<div
className="
group
bg-white/10
rounded-2xl
p-6
backdrop-blur-lg
border
border-white/10

hover:bg-slate-900
hover:border-cyan-400

transition-all
duration-500
"
>

<h2 className="text-2xl font-bold">
⚙️ Data Engineering
</h2>

<div
className="
opacity-0
max-h-0
overflow-hidden

group-hover:opacity-100
group-hover:max-h-96

transition-all
duration-500
"
>

<div className="flex flex-wrap gap-3 mt-5">

<span
className="
bg-cyan-500/20
px-4
py-2
rounded-full
hover:bg-cyan-500/40
hover:scale-105
transition-all
duration-300
">
🐼 Pandas
</span>

<span
className="
bg-cyan-500/20
px-4
py-2
rounded-full
hover:bg-cyan-500/40
hover:scale-105
transition-all
duration-300
">
🔢 NumPy
</span>

<span
className="
bg-cyan-500/20
px-4
py-2
rounded-full
hover:bg-cyan-500/40
hover:scale-105
transition-all
duration-300
">
⚙️ Polars
</span>

<span
className="
bg-cyan-500/20
px-4
py-2
rounded-full
hover:bg-cyan-500/40
hover:scale-105
transition-all
duration-300
">
🔄 ETL Pipelines
</span>

<span
className="
bg-cyan-500/20
px-4
py-2
rounded-full
hover:bg-cyan-500/40
hover:scale-105
transition-all
duration-300
">
✨ Feature Engineering
</span>

<span
className="
bg-cyan-500/20
px-4
py-2
rounded-full
hover:bg-cyan-500/40
hover:scale-105
transition-all
duration-300
">
🧹 Data Cleaning
</span>

</div>

</div>

</div>

{/* Database & Cloud */}

<div
className="
group
bg-white/10
rounded-2xl
p-6
backdrop-blur-lg
border
border-white/10

hover:bg-slate-900
hover:border-cyan-400

transition-all
duration-500
"
>

<h2 className="text-2xl font-bold">
☁️ Database & Cloud
</h2>

<div
className="
opacity-0
max-h-0
overflow-hidden

group-hover:opacity-100
group-hover:max-h-96

transition-all
duration-500
"
>

<div className="flex flex-wrap gap-3 mt-5">

<span
className="
bg-cyan-500/20
px-4
py-2
rounded-full

hover:bg-cyan-500/40
hover:scale-105

transition-all
duration-300
">
🐬 MySQL
</span>

<span
className="
bg-cyan-500/20
px-4
py-2
rounded-full

hover:bg-cyan-500/40
hover:scale-105

transition-all
duration-300
">
🔥 Firebase
</span>

<span
className="
bg-cyan-500/20
px-4
py-2
rounded-full

hover:bg-cyan-500/40
hover:scale-105

transition-all
duration-300
">
☁️ AWS
</span>

<span
className="
bg-cyan-500/20
px-4
py-2
rounded-full

hover:bg-cyan-500/40
hover:scale-105

transition-all
duration-300
">
🌩️ Microsoft Azure
</span>

<span
className="
bg-cyan-500/20
px-4
py-2
rounded-full

hover:bg-cyan-500/40
hover:scale-105

transition-all
duration-300
">
🌍 Google Cloud Platform
</span>

</div>

</div>

</div>

{/* ML Techniques */}

<div
className="
group
bg-white/10
rounded-2xl
p-6
backdrop-blur-lg
border
border-white/10

hover:bg-slate-900
hover:border-cyan-400

transition-all
duration-500
"
>

<h2 className="text-2xl font-bold">
🧠 ML Techniques
</h2>

<div
className="
opacity-0
max-h-0
overflow-hidden

group-hover:opacity-100
group-hover:max-h-96

transition-all
duration-500
"
>

<div className="flex flex-wrap gap-3 mt-5">

<span
className="
bg-cyan-500/20
px-4
py-2
rounded-full

hover:bg-cyan-500/40
hover:scale-105

transition-all
duration-300
">
📚 Classification
</span>

<span
className="
bg-cyan-500/20
px-4
py-2
rounded-full

hover:bg-cyan-500/40
hover:scale-105

transition-all
duration-300
">
📈 Regression
</span>

<span
className="
bg-cyan-500/20
px-4
py-2
rounded-full

hover:bg-cyan-500/40
hover:scale-105

transition-all
duration-300
">
🎯 Clustering
</span>

<span
className="
bg-cyan-500/20
px-4
py-2
rounded-full

hover:bg-cyan-500/40
hover:scale-105

transition-all
duration-300
">
⚙️ Hyperparameter Tuning
</span>

<span
className="
bg-cyan-500/20
px-4
py-2
rounded-full

hover:bg-cyan-500/40
hover:scale-105

transition-all
duration-300
">
✨ Feature Engineering
</span>

<span
className="
bg-cyan-500/20
px-4
py-2
rounded-full

hover:bg-cyan-500/40
hover:scale-105

transition-all
duration-300
">
🔄 Transfer Learning
</span>

</div>

</div>

</div>

{/* Tools & Methodologies */}

<div
className="
group
bg-white/10
rounded-2xl
p-6
backdrop-blur-lg
border
border-white/10

hover:bg-slate-900
hover:border-cyan-400

transition-all
duration-500
"
>

<h2 className="text-2xl font-bold">
🛠️ Tools & Methodologies
</h2>

<div
className="
opacity-0
max-h-0
overflow-hidden

group-hover:opacity-100
group-hover:max-h-96

transition-all
duration-500
"
>

<div className="flex flex-wrap gap-3 mt-5">

<span
className="
bg-cyan-500/20
px-4
py-2
rounded-full
hover:bg-cyan-500/40
hover:scale-105
transition-all
duration-300
">
🐙 Git
</span>

<span
className="
bg-cyan-500/20
px-4
py-2
rounded-full
hover:bg-cyan-500/40
hover:scale-105
transition-all
duration-300
">
💼 GitHub
</span>

<span
className="
bg-cyan-500/20
px-4
py-2
rounded-full
hover:bg-cyan-500/40
hover:scale-105
transition-all
duration-300
">
📓 Jupyter Notebook
</span>

<span
className="
bg-cyan-500/20
px-4
py-2
rounded-full
hover:bg-cyan-500/40
hover:scale-105
transition-all
duration-300
">
💻 VS Code
</span>

<span
className="
bg-cyan-500/20
px-4
py-2
rounded-full
hover:bg-cyan-500/40
hover:scale-105
transition-all
duration-300
">
📮 Postman
</span>

<span
className="
bg-cyan-500/20
px-4
py-2
rounded-full
hover:bg-cyan-500/40
hover:scale-105
transition-all
duration-300
">
🏃 Agile
</span>

<span
className="
bg-cyan-500/20
px-4
py-2
rounded-full
hover:bg-cyan-500/40
hover:scale-105
transition-all
duration-300
">
📋 Scrum
</span>

<span
className="
bg-cyan-500/20
px-4
py-2
rounded-full
hover:bg-cyan-500/40
hover:scale-105
transition-all
duration-300
">
🏗️ SDLC
</span>

<span
className="
bg-cyan-500/20
px-4
py-2
rounded-full
hover:bg-cyan-500/40
hover:scale-105
transition-all
duration-300
">
🎯 OOP
</span>

<span
className="
bg-cyan-500/20
px-4
py-2
rounded-full
hover:bg-cyan-500/40
hover:scale-105
transition-all
duration-300
">
🏛️ MVC
</span>

</div>

</div>

</div>



{/* Soft Skills */}

<div
className="
group
bg-white/10
rounded-2xl
p-6
backdrop-blur-lg
border
border-white/10

hover:bg-slate-900
hover:border-cyan-400

transition-all
duration-500
"
>

<h2 className="text-2xl font-bold">
🤝 Soft Skills
</h2>

<div

className="
opacity-0
max-h-0
overflow-hidden

group-hover:opacity-100
group-hover:max-h-96

transition-all
duration-500
"
>

<div className="flex flex-wrap gap-3 mt-5">

<span
className="
bg-cyan-500/20
px-4
py-2
rounded-full

hover:bg-cyan-500/40
hover:scale-105

transition-all
duration-300
">
🗣️ Business Communication
</span>

<span
className="
bg-cyan-500/20
px-4
py-2
rounded-full

hover:bg-cyan-500/40
hover:scale-105

transition-all
duration-300
">
📊 Stakeholder Reporting
</span>

<span
className="
bg-cyan-500/20
px-4
py-2
rounded-full

hover:bg-cyan-500/40
hover:scale-105

transition-all
duration-300
">
👥 Team Leadership
</span>

<span
className="
bg-cyan-500/20
px-4
py-2
rounded-full

hover:bg-cyan-500/40
hover:scale-105

transition-all
duration-300
">
🧩 Problem Solving
</span>

<span
className="
bg-cyan-500/20
px-4
py-2
rounded-full

hover:bg-cyan-500/40
hover:scale-105

transition-all
duration-300
">
🎤 Presentation
</span>

</div>

</div>

</div>
</div>
</section>

{/* Contact Section */}

<section
  id="contact"
  className="max-w-6xl mx-auto py-24 px-6 text-white"
>

<h2 className="text-5xl font-bold text-center mb-12">
Contact
</h2>

<div className="grid md:grid-cols-2 gap-6">

<div className="
bg-white/10
backdrop-blur-lg
rounded-2xl
p-6

hover:bg-slate-800
hover:border-cyan-400
border
border-white/10

transition-all
duration-300
">

<h3 className="text-2xl font-bold text-cyan-300">
📧 Email
</h3>

<a
  href="mailto:niharikakayala768@gmail.com"
  className="mt-3 block hover:text-cyan-300 transition"
>
  niharikakayala768@gmail.com
</a>

</div>

<div className="
bg-white/10
backdrop-blur-lg
rounded-2xl
p-6

hover:bg-slate-800
hover:border-cyan-400
border
border-white/10

transition-all
duration-300
">

<h3 className="text-2xl font-bold text-cyan-300">
📱 Phone
</h3>

<a
  href="tel:+918074559098"
  className="mt-3 block hover:text-cyan-300 transition"
>
  +91 8074559098
</a>

</div>

<div className="
bg-white/10
backdrop-blur-lg
rounded-2xl
p-6

hover:bg-slate-800
hover:border-cyan-400
border
border-white/10

transition-all
duration-300
">

<h3 className="text-2xl font-bold text-cyan-300">
🔗 LinkedIn
</h3>

<a
  href="https://linkedin.com/in/niharika-kayala"
  target="_blank"
  rel="noopener noreferrer"
  className="mt-3 block hover:text-cyan-300 transition"
>
  linkedin.com/in/niharika-kayala
</a>

</div>

<div className="
bg-white/10
backdrop-blur-lg
rounded-2xl
p-6

hover:bg-slate-800
hover:border-cyan-400
border
border-white/10

transition-all
duration-300
">

<h3 className="text-2xl font-bold text-cyan-300">
📍 Location
</h3>

<p className="mt-3">
Visakhapatnam,
Andhra Pradesh,
India
</p>

</div>

</div>

</section>

</div>

  );
}