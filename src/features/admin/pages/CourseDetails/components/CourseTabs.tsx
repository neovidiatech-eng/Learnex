import { useState } from 'react';
import { Check, Star, User } from 'lucide-react';

const tabs = ['Overview', 'Curriculum', 'Students', 'Reviews'];

const whatYouWillLearn = [
  'Build responsive websites with HTML5 & CSS3',
  'Master modern JavaScript (ES6+)',
  'Build complex SPAs with React',
  'Develop backend APIs with Node.js & Express',
  'Work with MongoDB and databases',
  'Deploy applications to production'
];

const curriculumData = [
  {
    title: 'Getting Started',
    lessonsCount: '3 lessons',
    lessons: [
      'Welcome to the course',
      'Setting up your environment',
      'How this course is structured'
    ]
  },
  {
    title: 'HTML Fundamentals',
    lessonsCount: '4 lessons',
    lessons: [
      'HTML document structure',
      'Semantic HTML elements',
      'Forms and inputs',
      'Tables and lists'
    ]
  },
  {
    title: 'CSS Mastery',
    lessonsCount: '5 lessons',
    lessons: [
      'Selectors and specificity',
      'Box model deep dive',
      'Flexbox layouts',
      'CSS Grid'
    ]
  }
];

export default function CourseTabs() {
  const [activeTab, setActiveTab] = useState('Overview');

  return (
    <div className="flex flex-col gap-6 mt-4">
      {/* Tab Navigation */}
      <div className="flex items-center gap-8 border-b border-[#163f5f]/10 px-2 overflow-x-auto no-scrollbar">
        {tabs.map((tab) => (
          <button
            key={tab}
            onClick={() => setActiveTab(tab)}
            className={`pb-3 text-[14px] transition-colors whitespace-nowrap ${
              activeTab === tab
                ? 'font-bold text-[#163f5f] border-b-2 border-[#163f5f]'
                : 'font-medium text-[#8b9ab0] hover:text-[#163f5f] border-b-2 border-transparent'
            }`}
          >
            {tab}
          </button>
        ))}
      </div>

      {/* Tab Content */}
      <div className="w-full">
        {activeTab === 'Overview' && (
          <div className="bg-white rounded-2xl border border-[#163f5f]/10 shadow-[0_4px_20px_rgba(22,63,95,0.03)] p-6 min-h-62.5 animate-in fade-in duration-300">
            <h3 className="text-[18px] font-bold text-[#163f5f] mb-5">What You'll Learn</h3>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              {whatYouWillLearn.map((item, i) => (
                <div key={i} className="flex items-start gap-3">
                  <div className="mt-0.5 w-5 h-5 rounded-full bg-[#e2f5ed] text-[#1aa06d] flex items-center justify-center shrink-0">
                    <Check className="w-3.5 h-3.5" strokeWidth={3} />
                  </div>
                  <span className="text-[14px] text-[#4a6680] leading-snug">{item}</span>
                </div>
              ))}
            </div>
          </div>
        )}

        {activeTab === 'Curriculum' && (
          <div className="flex flex-col gap-4 animate-in fade-in duration-300">
            {curriculumData.map((module, index) => (
              <div key={index} className="bg-white rounded-2xl border border-[#163f5f]/10 p-5 shadow-[0_4px_20px_rgba(22,63,95,0.02)]">
                <div className="flex items-center justify-between mb-4">
                  <div className="flex items-center gap-3">
                    <div className="w-6 h-6 rounded-full bg-[#163f5f] text-white flex items-center justify-center text-[13px] font-bold">
                      {index + 1}
                    </div>
                    <h4 className="text-[#1a1a2e] font-bold text-[15px]">{module.title}</h4>
                  </div>
                  <span className="text-[#8b9ab0] text-[13px] font-medium">{module.lessonsCount}</span>
                </div>
                <div className="flex flex-col gap-3 ml-3 pl-6 border-l-0">
                  {module.lessons.map((lesson, i) => (
                    <div key={i} className="flex items-center gap-3">
                      <div className="w-4 h-4 rounded-full border-2 border-[#e2e8f0] flex items-center justify-center shrink-0">
                        <div className="w-1.5 h-1.5 bg-[#cbd5e1] rounded-full"></div>
                      </div>
                      <span className="text-[14px] text-[#4a6680]">{lesson}</span>
                    </div>
                  ))}
                </div>
              </div>
            ))}
          </div>
        )}

        {
            activeTab == 'Students' && (
                <div className="bg-white rounded-2xl border border-[#163f5f]/10 shadow-[0_4px_20px_rgba(22,63,95,0.03)] p-6 min-h-50 flex flex-col items-center justify-center animate-in fade-in duration-300">
                    <div className="w-15 h-15 rounded-2xl bg-gray-100 text-white text-[13px] font-bold flex items-center justify-center mb-5">
                        <User className="w-7 h-7 text-gray-500 " />
                    </div>
                    <p className="text-[#8b9ab0] text-[14px] font-medium ">
                      No {activeTab} yet!
                    </p>
                </div>
            )
        }

                {
            activeTab == 'Reviews' && (
                <div className="bg-white rounded-2xl border border-[#163f5f]/10 shadow-[0_4px_20px_rgba(22,63,95,0.03)] p-6 min-h-50 flex flex-col items-center justify-center animate-in fade-in duration-300">
                    <div className="w-15 h-15 rounded-2xl bg-gray-100 text-white text-[13px] font-bold flex items-center justify-center mb-5">
                        <Star className="w-7 h-7 text-gray-500 " />
                    </div>
                    <p className="text-[#8b9ab0] text-[14px] font-medium ">
                      No {activeTab} yet!
                    </p>
                </div>
            )
        }
      </div>
    </div>
  );
}
