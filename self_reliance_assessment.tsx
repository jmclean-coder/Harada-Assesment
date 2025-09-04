import React, { useState, useEffect } from 'react';
import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, RadarChart, PolarGrid, PolarAngleAxis, PolarRadiusAxis, Radar } from 'recharts';

const SelfRelianceAssessment = () => {
  const [ratings, setRatings] = useState({});
  const [showResults, setShowResults] = useState(false);
  
  const descriptors = [
    'Accountable', 'Adaptable', 'Authentic', 'Brave', 'Capable', 'Caring',
    'Confident', 'Creative', 'Determined', 'Ethical', 'Flexible', 'Highly skilled',
    'Honest', 'Imaginative', 'Independent', 'Initiative', 'Innovative', 
    'Inspired – love to work', 'Inquisitive', 'Empowered', 'Knowledgeable',
    'Motivated', 'Organized', 'Personable', 'Prepared', 'Realistic',
    'Responsible', 'Self-managed', 'Strategic', 'Strong-willed', 'Supportive',
    'Trustworthy', 'Visionary'
  ];

  const handleRatingChange = (descriptor, rating) => {
    setRatings(prev => ({
      ...prev,
      [descriptor]: parseInt(rating)
    }));
  };

  const getCompletedCount = () => {
    return Object.keys(ratings).length;
  };

  const getAverageScore = () => {
    const values = Object.values(ratings);
    if (values.length === 0) return 0;
    return (values.reduce((sum, val) => sum + val, 0) / values.length).toFixed(1);
  };

  const getLowestRated = () => {
    if (Object.keys(ratings).length === 0) return [];
    const sortedEntries = Object.entries(ratings).sort((a, b) => a[1] - b[1]);
    return sortedEntries.slice(0, 5);
  };

  const getHighestRated = () => {
    if (Object.keys(ratings).length === 0) return [];
    const sortedEntries = Object.entries(ratings).sort((a, b) => b[1] - a[1]);
    return sortedEntries.slice(0, 5);
  };

  const getChartData = () => {
    return descriptors.map(descriptor => ({
      name: descriptor.length > 12 ? descriptor.substring(0, 12) + '...' : descriptor,
      fullName: descriptor,
      score: ratings[descriptor] || 0
    }));
  };

  const getRadarData = () => {
    // Group descriptors into 6 categories for radar chart
    const categories = {
      'Leadership': ['Accountable', 'Confident', 'Strategic', 'Visionary', 'Strong-willed'],
      'Adaptability': ['Adaptable', 'Flexible', 'Creative', 'Innovative', 'Imaginative'],
      'Character': ['Authentic', 'Honest', 'Ethical', 'Trustworthy', 'Caring'],
      'Competence': ['Capable', 'Highly skilled', 'Knowledgeable', 'Prepared', 'Organized'],
      'Drive': ['Determined', 'Motivated', 'Inspired – love to work', 'Initiative', 'Brave'],
      'Social': ['Personable', 'Supportive', 'Empowered', 'Independent', 'Self-managed']
    };

    return Object.entries(categories).map(([category, traits]) => {
      const categoryScore = traits.reduce((sum, trait) => sum + (ratings[trait] || 0), 0) / traits.length;
      return {
        category,
        score: Math.round(categoryScore * 10) / 10
      };
    });
  };

  const resetAssessment = () => {
    setRatings({});
    setShowResults(false);
  };

  const exportResults = () => {
    const results = {
      completedDate: new Date().toLocaleDateString(),
      ratings: ratings,
      averageScore: getAverageScore(),
      lowestRated: getLowestRated(),
      highestRated: getHighestRated()
    };
    
    const dataStr = JSON.stringify(results, null, 2);
    const dataBlob = new Blob([dataStr], { type: 'application/json' });
    const url = URL.createObjectURL(dataBlob);
    const link = document.createElement('a');
    link.href = url;
    link.download = `self-reliance-assessment-${new Date().toISOString().split('T')[0]}.json`;
    link.click();
  };

  return (
    <div className="max-w-6xl mx-auto p-6 bg-white">
      <div className="mb-8">
        <h1 className="text-3xl font-bold text-gray-900 mb-2">Harada Method Self-Reliance Assessment</h1>
        <p className="text-gray-600 mb-4">
          Rate yourself on each descriptor from 1 (not accurate) to 10 (most accurate). This is for self-awareness only - there's no target score to achieve.
        </p>
        <div className="bg-blue-50 p-4 rounded-lg">
          <p className="text-sm text-blue-800">
            <strong>Progress:</strong> {getCompletedCount()}/33 completed 
            {getCompletedCount() > 0 && (
              <span className="ml-4"><strong>Current Average:</strong> {getAverageScore()}/10</span>
            )}
          </p>
          <div className="w-full bg-blue-200 rounded-full h-2 mt-2">
            <div 
              className="bg-blue-600 h-2 rounded-full transition-all duration-300" 
              style={{ width: `${(getCompletedCount() / 33) * 100}%` }}
            ></div>
          </div>
        </div>
      </div>

      {!showResults ? (
        <div className="space-y-4 mb-8">
          {descriptors.map((descriptor, index) => (
            <div key={descriptor} className="bg-gray-50 p-4 rounded-lg">
              <div className="flex items-center justify-between mb-2">
                <label className="text-lg font-medium text-gray-900">
                  {index + 1}. {descriptor}
                </label>
                <span className="text-sm text-gray-500">
                  {ratings[descriptor] ? `${ratings[descriptor]}/10` : 'Not rated'}
                </span>
              </div>
              <div className="flex space-x-2">
                {[1, 2, 3, 4, 5, 6, 7, 8, 9, 10].map(num => (
                  <button
                    key={num}
                    onClick={() => handleRatingChange(descriptor, num)}
                    className={`w-10 h-10 rounded-full text-sm font-medium transition-colors ${
                      ratings[descriptor] === num
                        ? 'bg-blue-600 text-white'
                        : 'bg-white border border-gray-300 text-gray-700 hover:bg-gray-100'
                    }`}
                  >
                    {num}
                  </button>
                ))}
              </div>
            </div>
          ))}
          
          <div className="flex space-x-4 mt-8">
            <button
              onClick={() => setShowResults(true)}
              disabled={getCompletedCount() === 0}
              className="bg-blue-600 text-white px-6 py-3 rounded-lg font-medium disabled:bg-gray-300 disabled:cursor-not-allowed hover:bg-blue-700 transition-colors"
            >
              View Results & Analysis
            </button>
            <button
              onClick={resetAssessment}
              className="bg-gray-200 text-gray-700 px-6 py-3 rounded-lg font-medium hover:bg-gray-300 transition-colors"
            >
              Reset Assessment
            </button>
          </div>
        </div>
      ) : (
        <div className="space-y-8">
          <div className="bg-green-50 p-6 rounded-lg">
            <h2 className="text-2xl font-bold text-green-800 mb-4">Assessment Results</h2>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-4 text-center">
              <div>
                <p className="text-3xl font-bold text-green-700">{getCompletedCount()}/33</p>
                <p className="text-green-600">Descriptors Rated</p>
              </div>
              <div>
                <p className="text-3xl font-bold text-green-700">{getAverageScore()}</p>
                <p className="text-green-600">Average Score</p>
              </div>
              <div>
                <p className="text-3xl font-bold text-green-700">{Math.round((getAverageScore() / 10) * 100)}%</p>
                <p className="text-green-600">Self-Reliance Level</p>
              </div>
            </div>
          </div>

          {getCompletedCount() > 0 && (
            <>
              <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
                <div className="bg-red-50 p-6 rounded-lg">
                  <h3 className="text-xl font-bold text-red-800 mb-4">Focus Areas (Lowest Rated)</h3>
                  <div className="space-y-2">
                    {getLowestRated().map(([descriptor, score], index) => (
                      <div key={descriptor} className="flex justify-between items-center">
                        <span className="text-red-700">{index + 1}. {descriptor}</span>
                        <span className="font-bold text-red-800">{score}/10</span>
                      </div>
                    ))}
                  </div>
                  <p className="text-sm text-red-600 mt-4">
                    These areas represent your greatest opportunities for growth and development.
                  </p>
                </div>

                <div className="bg-green-50 p-6 rounded-lg">
                  <h3 className="text-xl font-bold text-green-800 mb-4">Strengths (Highest Rated)</h3>
                  <div className="space-y-2">
                    {getHighestRated().map(([descriptor, score], index) => (
                      <div key={descriptor} className="flex justify-between items-center">
                        <span className="text-green-700">{index + 1}. {descriptor}</span>
                        <span className="font-bold text-green-800">{score}/10</span>
                      </div>
                    ))}
                  </div>
                  <p className="text-sm text-green-600 mt-4">
                    These are your current strengths. Consider how you can leverage them to improve other areas.
                  </p>
                </div>
              </div>

              <div className="bg-white p-6 border rounded-lg">
                <h3 className="text-xl font-bold text-gray-800 mb-4">Category Breakdown</h3>
                <div className="h-80">
                  <ResponsiveContainer width="100%" height="100%">
                    <RadarChart data={getRadarData()}>
                      <PolarGrid />
                      <PolarAngleAxis dataKey="category" />
                      <PolarRadiusAxis angle={30} domain={[0, 10]} />
                      <Radar
                        name="Score"
                        dataKey="score"
                        stroke="#3B82F6"
                        fill="#3B82F6"
                        fillOpacity={0.2}
                        strokeWidth={2}
                      />
                    </RadarChart>
                  </ResponsiveContainer>
                </div>
              </div>

              <div className="bg-white p-6 border rounded-lg">
                <h3 className="text-xl font-bold text-gray-800 mb-4">Individual Scores</h3>
                <div className="h-96">
                  <ResponsiveContainer width="100%" height="100%">
                    <BarChart data={getChartData()}>
                      <CartesianGrid strokeDasharray="3 3" />
                      <XAxis 
                        dataKey="name" 
                        angle={-45}
                        textAnchor="end"
                        height={80}
                        fontSize={10}
                      />
                      <YAxis domain={[0, 10]} />
                      <Tooltip 
                        formatter={(value, name, props) => [value, 'Score']}
                        labelFormatter={(label, payload) => payload[0]?.payload?.fullName || label}
                      />
                      <Bar 
                        dataKey="score" 
                        fill="#3B82F6"
                        radius={[2, 2, 0, 0]}
                      />
                    </BarChart>
                  </ResponsiveContainer>
                </div>
              </div>
            </>
          )}

          <div className="flex space-x-4">
            <button
              onClick={() => setShowResults(false)}
              className="bg-blue-600 text-white px-6 py-3 rounded-lg font-medium hover:bg-blue-700 transition-colors"
            >
              Back to Assessment
            </button>
            <button
              onClick={exportResults}
              className="bg-green-600 text-white px-6 py-3 rounded-lg font-medium hover:bg-green-700 transition-colors"
            >
              Export Results
            </button>
            <button
              onClick={resetAssessment}
              className="bg-gray-200 text-gray-700 px-6 py-3 rounded-lg font-medium hover:bg-gray-300 transition-colors"
            >
              Start New Assessment
            </button>
          </div>
        </div>
      )}
    </div>
  );
};

export default SelfRelianceAssessment;