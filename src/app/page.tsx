import React from 'react'

const page = () => {
  return (
    <div><figure className="md:flex bg-blue-100 rounded-xl p-8 md:p-0 dark:bg-slate-800">
  <img className="w-24 h-24 md:w-48 md:h-auto md:rounded-none rounded-full mx-auto" src="2.jpg" alt="" width="384" height="512"/>
  <div className="pt-6 md:p-8 text-center md:text-left space-y-4">
    <blockquote>
      <p className="text-lg text-blue-600 font-medium">
        “An AI Developer is a technology professional who 
        specializes in creating intelligent systems and 
        applications that can perform tasks normally requiring human intelligence. 
        Their work includes developing machine learning models, 
        training neural networks, and applying natural language 
        processing or computer vision to build smart solutions. 
        AI Developers commonly use programming languages like Python, 
        Java, or C++, and rely on frameworks such as TensorFlow, 
        PyTorch, or Keras to design and deploy AI models. 
        They analyze large datasets to uncover patterns, 
        improve decision-making, and create predictive or automated systems."
      </p>
    </blockquote>
    <figcaption className="font-medium">
      <div className="text-green-500 dark:text-sky-400">
        Rizwan Hassan
      </div>
      <div className="text-slate-700 dark:text-slate-500">
        Ai Developer, Punjab Pakistan
      </div>
    </figcaption>
  </div>
</figure><figure className="md:flex bg-slate-100 rounded-xl p-8 md:p-0 dark:bg-slate-800">
  <img className="w-24 h-24 md:w-48 md:h-auto md:rounded-none rounded-full mx-auto" src="ai.jpeg" alt="" width="384" height="512"/>
  <div className="pt-6 md:p-8 text-center md:text-left space-y-4">
    <blockquote>
      <p className="text-lg text-blue-600 font-medium">
        “In addition, AI Developers collaborate with data scientists, 
        software engineers, and business teams to ensure that AI 
        applications solve practical problems effectively. 
        Their role requires strong analytical skills, problem-solving 
        abilities, and continuous learning to adapt to the 
        fast-paced world of artificial intelligence. Ultimately, 
        AI Developers are driving innovation by building 
        technologies that transform industries, from healthcare 
        and finance to robotics and everyday digital services.”
      </p>
    </blockquote>
    <figcaption className="font-medium">
      <div className="text-sky-500 dark:text-sky-400">
        
      </div>
      <div className="text-slate-700 dark:text-slate-500">
        
      </div>
    </figcaption>
  </div>
</figure></div>
  )
}

export default page