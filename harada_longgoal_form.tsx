import React, { useState } from 'react';
import { Save, Download, RotateCcw, Calendar, Target, Users, User, Brain, Dumbbell, Heart, Home } from 'lucide-react';

const HaradaGoalForm = () => {
  const [formData, setFormData] = useState({
    // Goal section
    goalName: '',
    goalSetter: '',
    plannedDate: '',
    completionDate: '',
    dateTargetsSet: '',
    dateTargetsAchieved: '',
    serviceActivity: '',
    
    // Targets
    ultimateTarget: '',
    intermediateTarget: '',
    definitelyAchievableTarget: '',
    currentTarget: '',
    interimTargets: '',
    
    // Four perspectives
    tangible: '',
    societyAndOthers: '',
    myself: '',
    intangible: '',
    
    // Analysis sections
    analysisOfSuccess: {
      mental: '',
      skill: '',
      health: '',
      lifestyle: ''
    },
    analysisOfFailure: {
      mental: '',
      skill: '',
      health: '',
      lifestyle: ''
    },
    
    // Problems and Success
    possibleProblems: {
      mental: '',
      skill: '',
      health: '',
      lifestyle: ''
    },
    success: {
      mental: '',
      skill: '',
      health: '',
      lifestyle: ''
    },
    
    // Activities and deadlines
    routineActivities: [
      { activity: '', date: '' },
      { activity: '', date: '' },
      { activity: '', date: '' },
      { activity: '', date: '' },
      { activity: '', date: '' }
    ],
    keyDeadlines: [
      { deadline: '', date: '' },
      { deadline: '', date: '' },
      { deadline: '', date: '' },
      { deadline: '', date: '' },
      { deadline: '', date: '' }
    ],
    
    // Support system
    peopleHelpingMe: '',
    helpImGiving: ''
  });

  const [activeSection, setActiveSection] = useState('goal');

  const handleInputChange = (field, value) => {
    setFormData(prev => ({
      ...prev,
      [field]: value
    }));
  };

  const handleNestedChange = (section, field, value) => {
    setFormData(prev => ({
      ...prev,
      [section]: {
        ...prev[section],
        [field]: value
      }
    }));
  };

  const handleArrayChange = (arrayName, index, field, value) => {
    setFormData(prev => ({
      ...prev,
      [arrayName]: prev[arrayName].map((item, i) => 
        i === index ? { ...item, [field]: value } : item
      )
    }));
  };

  const resetForm = () => {
    if (confirm('Are you sure you want to reset the entire form? This will clear all your progress.')) {
      window.location.reload();
    }
  };

  const saveForm = () => {
    const dataStr = JSON.stringify(formData, null, 2);
    const dataBlob = new Blob([dataStr], { type: 'application/json' });
    const url = URL.createObjectURL(dataBlob);
    const link = document.createElement('a');
    link.href = url;
    link.download = `harada-goal-form-${new Date().toISOString().split('T')[0]}.json`;
    link.click();
  };

  const getCompletionPercentage = () => {
    const totalFields = 50; // Approximate total fillable fields
    let filledFields = 0;
    
    // Count basic fields
    Object.values(formData).forEach(value => {
      if (typeof value === 'string' && value.trim()) filledFields++;
      else if (typeof value === 'object' && !Array.isArray(value)) {
        Object.values(value).forEach(nestedValue => {
          if (typeof nestedValue === 'string' && nestedValue.trim()) filledFields++;
        });
      } else if (Array.isArray(value)) {
        value.forEach(item => {
          Object.values(item).forEach(itemValue => {
            if (typeof itemValue === 'string' && itemValue.trim()) filledFields++;
          });
        });
      }
    });
    
    return Math.min(Math.round((filledFields / totalFields) * 100), 100);
  };

  const sections = [
    { id: 'goal', name: 'Goal Setting', icon: Target },
    { id: 'targets', name: 'Targets', icon: Calendar },
    { id: 'perspectives', name: 'Four Perspectives', icon: Users },
    { id: 'analysis', name: 'Analysis', icon: Brain },
    { id: 'activities', name: 'Activities & Deadlines', icon: Dumbbell },
    { id: 'support', name: 'Support System', icon: Heart }
  ];

  const renderGoalSection = () => (
    <div className="space-y-6">
      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        <div>
          <label className="block text-sm font-medium text-gray-700 mb-2">Goal Name</label>
          <input
            type="text"
            value={formData.goalName}
            onChange={(e) => handleInputChange('goalName', e.target.value)}
            className="w-full p-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
            placeholder="What is your long-term goal?"
          />
        </div>
        <div>
          <label className="block text-sm font-medium text-gray-700 mb-2">Name of Goal Setter</label>
          <input
            type="text"
            value={formData.goalSetter}
            onChange={(e) => handleInputChange('goalSetter', e.target.value)}
            className="w-full p-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
            placeholder="Your name"
          />
        </div>
        <div>
          <label className="block text-sm font-medium text-gray-700 mb-2">Planned Date of Completion</label>
          <input
            type="date"
            value={formData.plannedDate}
            onChange={(e) => handleInputChange('plannedDate', e.target.value)}
            className="w-full p-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
          />
        </div>
        <div>
          <label className="block text-sm font-medium text-gray-700 mb-2">Date Targets Set</label>
          <input
            type="date"
            value={formData.dateTargetsSet}
            onChange={(e) => handleInputChange('dateTargetsSet', e.target.value)}
            className="w-full p-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
          />
        </div>
        <div>
          <label className="block text-sm font-medium text-gray-700 mb-2">Date Targets Achieved</label>
          <input
            type="date"
            value={formData.dateTargetsAchieved}
            onChange={(e) => handleInputChange('dateTargetsAchieved', e.target.value)}
            className="w-full p-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
          />
        </div>
      </div>
      <div>
        <label className="block text-sm font-medium text-gray-700 mb-2">Service Activity</label>
        <textarea
          value={formData.serviceActivity}
          onChange={(e) => handleInputChange('serviceActivity', e.target.value)}
          rows={3}
          className="w-full p-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
          placeholder="How will achieving this goal serve others or contribute to society?"
        />
      </div>
    </div>
  );

  const renderTargetsSection = () => (
    <div className="space-y-6">
      <div className="bg-blue-50 p-4 rounded-lg">
        <p className="text-blue-800 text-sm">
          Work backward from your ultimate target to create a clear progression pathway.
        </p>
      </div>
      <div className="space-y-4">
        <div>
          <label className="block text-sm font-medium text-gray-700 mb-2">Ultimate Target</label>
          <textarea
            value={formData.ultimateTarget}
            onChange={(e) => handleInputChange('ultimateTarget', e.target.value)}
            rows={2}
            className="w-full p-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
            placeholder="Your biggest, most ambitious target"
          />
        </div>
        <div>
          <label className="block text-sm font-medium text-gray-700 mb-2">Intermediate Target</label>
          <textarea
            value={formData.intermediateTarget}
            onChange={(e) => handleInputChange('intermediateTarget', e.target.value)}
            rows={2}
            className="w-full p-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
            placeholder="A significant milestone toward your ultimate target"
          />
        </div>
        <div>
          <label className="block text-sm font-medium text-gray-700 mb-2">Definitely Achievable Target</label>
          <textarea
            value={formData.definitelyAchievableTarget}
            onChange={(e) => handleInputChange('definitelyAchievableTarget', e.target.value)}
            rows={2}
            className="w-full p-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
            placeholder="A target you're confident you can achieve"
          />
        </div>
        <div>
          <label className="block text-sm font-medium text-gray-700 mb-2">Current Target</label>
          <textarea
            value={formData.currentTarget}
            onChange={(e) => handleInputChange('currentTarget', e.target.value)}
            rows={2}
            className="w-full p-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
            placeholder="Where you are right now"
          />
        </div>
        <div>
          <label className="block text-sm font-medium text-gray-700 mb-2">Interim Targets</label>
          <textarea
            value={formData.interimTargets}
            onChange={(e) => handleInputChange('interimTargets', e.target.value)}
            rows={3}
            className="w-full p-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
            placeholder="List specific milestones between your current position and ultimate target"
          />
        </div>
      </div>
    </div>
  );

  const renderPerspectivesSection = () => (
    <div className="space-y-6">
      <div className="bg-green-50 p-4 rounded-lg">
        <p className="text-green-800 text-sm">
          Examine your goal from four different perspectives to ensure holistic understanding.
        </p>
      </div>
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        <div className="space-y-4">
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2">Tangible</label>
            <textarea
              value={formData.tangible}
              onChange={(e) => handleInputChange('tangible', e.target.value)}
              rows={4}
              className="w-full p-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
              placeholder="Concrete, measurable aspects of your goal. What can be seen, touched, or counted?"
            />
          </div>
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2">Society and Others</label>
            <textarea
              value={formData.societyAndOthers}
              onChange={(e) => handleInputChange('societyAndOthers', e.target.value)}
              rows={4}
              className="w-full p-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
              placeholder="How will this goal impact others? What value will it bring to society?"
            />
          </div>
        </div>
        <div className="space-y-4">
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2">Myself</label>
            <textarea
              value={formData.myself}
              onChange={(e) => handleInputChange('myself', e.target.value)}
              rows={4}
              className="w-full p-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
              placeholder="Personal benefits and growth. How will you change as a person?"
            />
          </div>
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2">Intangible</label>
            <textarea
              value={formData.intangible}
              onChange={(e) => handleInputChange('intangible', e.target.value)}
              rows={4}
              className="w-full p-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
              placeholder="Emotional, spiritual, or psychological aspects. How will you feel?"
            />
          </div>
        </div>
      </div>
    </div>
  );

  const renderAnalysisSection = () => (
    <div className="space-y-8">
      <div className="bg-yellow-50 p-4 rounded-lg">
        <p className="text-yellow-800 text-sm">
          Analyze both success and failure scenarios across four key dimensions.
        </p>
      </div>
      
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
        <div>
          <h3 className="text-lg font-semibold text-green-700 mb-4">Analysis of Success</h3>
          <div className="space-y-4">
            {['mental', 'skill', 'health', 'lifestyle'].map(category => (
              <div key={category}>
                <label className="block text-sm font-medium text-gray-700 mb-2 capitalize">{category}</label>
                <textarea
                  value={formData.analysisOfSuccess[category]}
                  onChange={(e) => handleNestedChange('analysisOfSuccess', category, e.target.value)}
                  rows={2}
                  className="w-full p-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                  placeholder={`What ${category} factors will contribute to your success?`}
                />
              </div>
            ))}
          </div>
        </div>

        <div>
          <h3 className="text-lg font-semibold text-red-700 mb-4">Analysis of Failure</h3>
          <div className="space-y-4">
            {['mental', 'skill', 'health', 'lifestyle'].map(category => (
              <div key={category}>
                <label className="block text-sm font-medium text-gray-700 mb-2 capitalize">{category}</label>
                <textarea
                  value={formData.analysisOfFailure[category]}
                  onChange={(e) => handleNestedChange('analysisOfFailure', category, e.target.value)}
                  rows={2}
                  className="w-full p-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                  placeholder={`What ${category} factors could cause failure?`}
                />
              </div>
            ))}
          </div>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
        <div>
          <h3 className="text-lg font-semibold text-orange-700 mb-4">Possible Problems</h3>
          <div className="space-y-4">
            {['mental', 'skill', 'health', 'lifestyle'].map(category => (
              <div key={category}>
                <label className="block text-sm font-medium text-gray-700 mb-2 capitalize">{category}</label>
                <textarea
                  value={formData.possibleProblems[category]}
                  onChange={(e) => handleNestedChange('possibleProblems', category, e.target.value)}
                  rows={2}
                  className="w-full p-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                  placeholder={`What ${category} problems might you encounter?`}
                />
              </div>
            ))}
          </div>
        </div>

        <div>
          <h3 className="text-lg font-semibold text-blue-700 mb-4">Success Strategies</h3>
          <div className="space-y-4">
            {['mental', 'skill', 'health', 'lifestyle'].map(category => (
              <div key={category}>
                <label className="block text-sm font-medium text-gray-700 mb-2 capitalize">{category}</label>
                <textarea
                  value={formData.success[category]}
                  onChange={(e) => handleNestedChange('success', category, e.target.value)}
                  rows={2}
                  className="w-full p-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                  placeholder={`What ${category} strategies will ensure success?`}
                />
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );

  const renderActivitiesSection = () => (
    <div className="space-y-8">
      <div className="bg-purple-50 p-4 rounded-lg">
        <p className="text-purple-800 text-sm">
          List your routine activities in order of importance and key deadlines in order of occurrence.
        </p>
      </div>
      
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
        <div>
          <h3 className="text-lg font-semibold text-gray-800 mb-4">Routine Activities (Order of Importance)</h3>
          <div className="space-y-4">
            {formData.routineActivities.map((item, index) => (
              <div key={index} className="grid grid-cols-3 gap-2">
                <div className="col-span-2">
                  <input
                    type="text"
                    value={item.activity}
                    onChange={(e) => handleArrayChange('routineActivities', index, 'activity', e.target.value)}
                    className="w-full p-2 border border-gray-300 rounded focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                    placeholder={`Activity ${index + 1}`}
                  />
                </div>
                <div>
                  <input
                    type="date"
                    value={item.date}
                    onChange={(e) => handleArrayChange('routineActivities', index, 'date', e.target.value)}
                    className="w-full p-2 border border-gray-300 rounded focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                  />
                </div>
              </div>
            ))}
          </div>
        </div>

        <div>
          <h3 className="text-lg font-semibold text-gray-800 mb-4">Key Deadlines (Order of Occurrence)</h3>
          <div className="space-y-4">
            {formData.keyDeadlines.map((item, index) => (
              <div key={index} className="grid grid-cols-3 gap-2">
                <div className="col-span-2">
                  <input
                    type="text"
                    value={item.deadline}
                    onChange={(e) => handleArrayChange('keyDeadlines', index, 'deadline', e.target.value)}
                    className="w-full p-2 border border-gray-300 rounded focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                    placeholder={`Deadline ${index + 1}`}
                  />
                </div>
                <div>
                  <input
                    type="date"
                    value={item.date}
                    onChange={(e) => handleArrayChange('keyDeadlines', index, 'date', e.target.value)}
                    className="w-full p-2 border border-gray-300 rounded focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                  />
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );

  const renderSupportSection = () => (
    <div className="space-y-6">
      <div className="bg-pink-50 p-4 rounded-lg">
        <p className="text-pink-800 text-sm">
          Identify your support network and how you'll contribute to others' success.
        </p>
      </div>
      
      <div className="space-y-6">
        <div>
          <label className="block text-sm font-medium text-gray-700 mb-2">People Helping Me to Achieve My Targets</label>
          <textarea
            value={formData.peopleHelpingMe}
            onChange={(e) => handleInputChange('peopleHelpingMe', e.target.value)}
            rows={4}
            className="w-full p-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
            placeholder="List mentors, coaches, friends, family members, or colleagues who will support your journey. Include how they will help."
          />
        </div>
        
        <div>
          <label className="block text-sm font-medium text-gray-700 mb-2">Help That People Are Giving Me to Achieve My Targets</label>
          <textarea
            value={formData.helpImGiving}
            onChange={(e) => handleInputChange('helpImGiving', e.target.value)}
            rows={4}
            className="w-full p-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
            placeholder="Describe how you will help others achieve their goals. This creates mutual support and accountability."
          />
        </div>
      </div>
    </div>
  );

  const renderSection = () => {
    switch (activeSection) {
      case 'goal': return renderGoalSection();
      case 'targets': return renderTargetsSection();
      case 'perspectives': return renderPerspectivesSection();
      case 'analysis': return renderAnalysisSection();
      case 'activities': return renderActivitiesSection();
      case 'support': return renderSupportSection();
      default: return renderGoalSection();
    }
  };

  return (
    <div className="max-w-7xl mx-auto p-6 bg-white">
      {/* Header */}
      <div className="mb-8">
        <h1 className="text-3xl font-bold text-gray-900 mb-2">Harada Method Long-Term Goal Form</h1>
        <p className="text-gray-600 mb-4">
          Document and analyze your goals comprehensively. Work backward from your ultimate target to create a clear path forward.
        </p>
        <div className="bg-blue-50 p-4 rounded-lg">
          <div className="flex items-center justify-between">
            <span className="text-sm text-blue-800">
              <strong>Completion:</strong> {getCompletionPercentage()}% complete
            </span>
            <div className="flex space-x-2">
              <button
                onClick={saveForm}
                className="flex items-center space-x-1 bg-green-600 text-white px-3 py-1 rounded text-sm hover:bg-green-700 transition-colors"
              >
                <Download size={14} />
                <span>Save</span>
              </button>
              <button
                onClick={resetForm}
                className="flex items-center space-x-1 bg-red-600 text-white px-3 py-1 rounded text-sm hover:bg-red-700 transition-colors"
              >
                <RotateCcw size={14} />
                <span>Reset</span>
              </button>
            </div>
          </div>
          <div className="w-full bg-blue-200 rounded-full h-2 mt-2">
            <div 
              className="bg-blue-600 h-2 rounded-full transition-all duration-300" 
              style={{ width: `${getCompletionPercentage()}%` }}
            ></div>
          </div>
        </div>
      </div>

      <div className="flex flex-col lg:flex-row gap-6">
        {/* Navigation */}
        <div className="lg:w-64 flex-shrink-0">
          <nav className="space-y-2">
            {sections.map((section) => {
              const IconComponent = section.icon;
              return (
                <button
                  key={section.id}
                  onClick={() => setActiveSection(section.id)}
                  className={`w-full flex items-center space-x-3 px-4 py-3 rounded-lg text-left transition-colors ${
                    activeSection === section.id
                      ? 'bg-blue-100 text-blue-800 border-l-4 border-blue-600'
                      : 'text-gray-600 hover:bg-gray-100'
                  }`}
                >
                  <IconComponent size={18} />
                  <span className="font-medium">{section.name}</span>
                </button>
              );
            })}
          </nav>
        </div>

        {/* Main Content */}
        <div className="flex-1 bg-gray-50 p-6 rounded-lg">
          <h2 className="text-2xl font-bold text-gray-800 mb-6">
            {sections.find(s => s.id === activeSection)?.name}
          </h2>
          {renderSection()}
          
          {/* Navigation buttons */}
          <div className="flex justify-between mt-8 pt-6 border-t border-gray-200">
            <button
              onClick={() => {
                const currentIndex = sections.findIndex(s => s.id === activeSection);
                if (currentIndex > 0) {
                  setActiveSection(sections[currentIndex - 1].id);
                }
              }}
              disabled={sections.findIndex(s => s.id === activeSection) === 0}
              className="bg-gray-200 text-gray-700 px-6 py-2 rounded-lg font-medium disabled:opacity-50 disabled:cursor-not-allowed hover:bg-gray-300 transition-colors"
            >
              Previous
            </button>
            
            <button
              onClick={() => {
                const currentIndex = sections.findIndex(s => s.id === activeSection);
                if (currentIndex < sections.length - 1) {
                  setActiveSection(sections[currentIndex + 1].id);
                }
              }}
              disabled={sections.findIndex(s => s.id === activeSection) === sections.length - 1}
              className="bg-blue-600 text-white px-6 py-2 rounded-lg font-medium disabled:opacity-50 disabled:cursor-not-allowed hover:bg-blue-700 transition-colors"
            >
              Next
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};

export default HaradaGoalForm;