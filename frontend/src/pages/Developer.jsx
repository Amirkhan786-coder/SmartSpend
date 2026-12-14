function Developer() {
  return (
    <div className="min-h-screen bg-slate-950 text-white">

      {/* HEADER */}
      

      <div className="flex">

        {/* SIDEBAR */}
        

        {/* MAIN */}
        <main className="flex-1 p-6 md:p-8">

          <div className="max-w-4xl">

            {/* PAGE HEADER */}
            <div className="mb-8">

              <p className="text-sm text-emerald-400 font-medium">
                SmartSpend
              </p>

              <h1 className="text-3xl md:text-4xl font-bold mt-2">
                Developer
              </h1>

              <p className="text-slate-400 mt-2">
                About the developer behind SmartSpend.
              </p>

            </div>

            {/* DEVELOPER PROFILE */}
            <div className="bg-slate-900 border border-slate-800 rounded-2xl p-6 md:p-8">

              <div className="flex flex-col sm:flex-row sm:items-center gap-6 pb-8 border-b border-slate-800">

                <div className="w-24 h-24 rounded-3xl bg-gradient-to-br from-emerald-400 to-emerald-600 flex items-center justify-center text-3xl font-bold text-slate-950 shadow-lg">
                  AK
                </div>

                <div>

                  <h2 className="text-2xl md:text-3xl font-bold">
                    Md Amir Khan
                  </h2>

                  <p className="text-emerald-400 font-medium mt-2">
                    Full Stack Developer
                  </p>

                  <p className="text-slate-400 mt-2">
                    B.Tech — Computer Science & Engineering
                  </p>

                  <p className="text-slate-500 text-sm mt-1">
                    Shobhit Deemed to be University
                  </p>

                </div>

              </div>

              {/* ABOUT */}
              <div className="mt-8">

                <h3 className="text-lg font-semibold">
                  About the Developer
                </h3>

                <p className="text-slate-400 leading-7 mt-3">
                  I am Md Amir Khan, a Computer Science &
                  Engineering student and Full Stack Developer
                  focused on building practical, modern and
                  user-friendly technology solutions.
                </p>

                <p className="text-slate-400 leading-7 mt-3">
                  SmartSpend is a personal finance management
                  platform developed to help users track
                  expenses, manage income, set budgets and
                  understand their financial activity.
                </p>

              </div>

              {/* SKILLS */}
              <div className="mt-8">

                <h3 className="text-lg font-semibold mb-4">
                  Technical Skills
                </h3>

                <div className="flex flex-wrap gap-2">

                  {[
                    "C",
                    "C++",
                    "Java",
                    "Python",
                    "JavaScript",
                    "React",
                    "Node.js",
                    "Express",
                    "MongoDB",
                    "SQL",
                    "Git",
                    "GitHub",
                    "AI / ML",
                  ].map((skill) => (
                    <span
                      key={skill}
                      className="px-3 py-2 rounded-lg bg-emerald-500/10 text-emerald-400 text-sm font-medium"
                    >
                      {skill}
                    </span>
                  ))}

                </div>

              </div>

              {/* SMARTSPEND */}
              <div className="mt-8">

                <h3 className="text-lg font-semibold mb-4">
                  SmartSpend
                </h3>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">

                  <div className="rounded-xl bg-slate-950 border border-slate-800 p-5">

                    <p className="text-xs uppercase tracking-wider text-slate-500 mb-2">
                      Project
                    </p>

                    <p className="font-semibold text-lg">
                      SmartSpend
                    </p>

                    <p className="text-sm text-slate-500 mt-2">
                      Personal Finance Management Platform
                    </p>

                  </div>

                  <div className="rounded-xl bg-slate-950 border border-slate-800 p-5">

                    <p className="text-xs uppercase tracking-wider text-slate-500 mb-2">
                      Technology
                    </p>

                    <p className="font-semibold text-lg">
                      MERN Stack
                    </p>

                    <p className="text-sm text-slate-500 mt-2">
                      React • Node.js • Express • MongoDB
                    </p>

                  </div>

                </div>

              </div>

              {/* FEATURES */}
              <div className="mt-8">

                <h3 className="text-lg font-semibold mb-4">
                  SmartSpend Features
                </h3>

                <div className="flex flex-wrap gap-2">

                  {[
                    "Expense Tracking",
                    "Income Management",
                    "Budget Management",
                    "Financial Analytics",
                    "Spending Insights",
                    "Multi-Account Data",
                  ].map((feature) => (
                    <span
                      key={feature}
                      className="px-3 py-2 rounded-lg bg-slate-950 border border-slate-800 text-slate-300 text-sm"
                    >
                      {feature}
                    </span>
                  ))}

                </div>

              </div>

              {/* LINKS */}
              <div className="mt-8 pt-8 border-t border-slate-800">

                <h3 className="text-lg font-semibold mb-4">
                  Developer Links
                </h3>

                <div className="flex flex-col sm:flex-row gap-3">

                  <a
                    href="https://github.com/Amirkhan786-coder"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex items-center justify-center px-5 py-3 rounded-xl bg-slate-950 border border-slate-700 hover:border-emerald-500 hover:text-emerald-400 transition cursor-pointer"
                  >
                    GitHub
                  </a>

                  <a
                    href="https://www.linkedin.com/in/md-amir-khan-91amir35khan/"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex items-center justify-center px-5 py-3 rounded-xl bg-slate-950 border border-slate-700 hover:border-emerald-500 hover:text-emerald-400 transition cursor-pointer"
                  >
                    LinkedIn
                  </a>

                </div>

              </div>

            </div>

          </div>

        </main>

      </div>

    </div>
  );
}

export default Developer;