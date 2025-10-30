import { useState } from 'react';
import { useNavigate } from 'react-router-dom';

const categories = [
  {
    id: 'sports',
    label: 'Sports',
    subcategories: [
      { id: 'cricket', label: 'Cricket' },
      { id: 'football', label: 'Football' },
      { id: 'basketball', label: 'Basketball' },
      { id: 'tennis', label: 'Tennis' },
      { id: 'esports', label: 'eSports' },
      { id: 'other-sports', label: 'Other Sports' }
    ]
  },
  {
    id: 'entertainment',
    label: 'Entertainment',
    subcategories: [
      { id: 'movies', label: 'Movies' },
      { id: 'music', label: 'Music' },
      { id: 'gaming', label: 'Gaming' },
      { id: 'comedy', label: 'Comedy' },
      { id: 'dance', label: 'Dance' },
      { id: 'other-entertainment', label: 'Other Entertainment' }
    ]
  },
  {
    id: 'education',
    label: 'Education',
    subcategories: [
      { id: 'programming', label: 'Programming' },
      { id: 'science', label: 'Science' },
      { id: 'mathematics', label: 'Mathematics' },
      { id: 'languages', label: 'Languages' },
      { id: 'self-development', label: 'Self Development' },
      { id: 'other-education', label: 'Other Education' }
    ]
  },
  {
    id: 'lifestyle',
    label: 'Lifestyle',
    subcategories: [
      { id: 'fashion', label: 'Fashion' },
      { id: 'fitness', label: 'Fitness' },
      { id: 'food', label: 'Food & Cooking' },
      { id: 'travel', label: 'Travel' },
      { id: 'beauty', label: 'Beauty' },
      { id: 'other-lifestyle', label: 'Other Lifestyle' }
    ]
  },
  {
    id: 'spiritual',
    label: 'Spiritual',
    subcategories: [
      { id: 'meditation', label: 'Meditation' },
      { id: 'yoga', label: 'Yoga' },
      { id: 'mindfulness', label: 'Mindfulness' },
      { id: 'philosophy', label: 'Philosophy' },
      { id: 'religious', label: 'Religious' },
      { id: 'other-spiritual', label: 'Other Spiritual' }
    ]
  }
];

export default function OnboardingSurvey() {
  const [step, setStep] = useState(1);
  const [customCategory, setCustomCategory] = useState('');
  const [customSubcategory, setCustomSubcategory] = useState('');
  const [formData, setFormData] = useState({
    category: '',
    subcategories: [],
    customCategories: [],
    customSubcategories: [],
    interests: [],
    postsPerDay: 1,
    postingTime: '12:00',
  });
  
  const selectedCategory = categories.find(c => c.id === formData.category);
  
  const toggleSubcategory = (subcategoryId) => {
    setFormData(prev => ({
      ...prev,
      subcategories: prev.subcategories.includes(subcategoryId)
        ? prev.subcategories.filter(id => id !== subcategoryId)
        : [...prev.subcategories, subcategoryId]
    }));
  };

  const handleNext = () => {
    if (step === 2 && formData.subcategories.length === 0) {
      return; // Don't proceed if no subcategories selected
    }
    setStep(prev => prev + 1);
  };

  const handleBack = () => {
    setStep(prev => prev - 1);
  };

  const handleComplete = () => {
    // Here you would typically submit the data to your backend
    console.log('Survey completed:', formData);
  };
  const navigate = useNavigate();

  return (
    <div className="min-h-screen flex items-center justify-center py-4 sm:py-6 px-4">
      <div className="bg-black/40 backdrop-blur-sm p-4 sm:p-8 rounded-xl sm:rounded-2xl shadow-lg max-w-md w-full">
        <div className="mb-6 sm:mb-8">
          <h2 className="text-xl sm:text-2xl font-bold mb-2 text-white">Personalize Your Agent</h2>
          <div className="h-2 bg-gray-200 rounded-full">
            <div 
              className="h-2 bg-gradient-to-r from-blue-500 to-blue-600 rounded-full transition-all"
              style={{ width: `${(step / 4) * 100}%` }}
            />
          </div>
          <p className="text-gray-200 mt-2">Step {step} of 4</p>
        </div>

        {step === 1 && (
          <div>
            <h3 className="text-xl mb-4 font-semibold text-white">Choose Your Main Category</h3>
            <div className="grid grid-cols-2 gap-4">
              {categories.map(category => (
                <button
                  key={category.id}
                  onClick={() => {
                    setFormData(prev => ({ ...prev, category: category.id }));
                    handleNext();
                  }}
                  className={`p-4 rounded-xl border-2 text-left transition-all bg-white/90 hover:bg-white/60
                    ${formData.category === category.id 
                      ? 'border-primary text-primary bg-primary/5' 
                      : 'border-gray-200 hover:border-primary/50'}`}
                >
                  {category.label}
                </button>
              ))}
            </div>
            <div className="mt-6">
              <p className="text-gray-400 text-sm mb-2">Don't see your category? Add your own:</p>
              <div className="flex gap-2">
                <input
                  type="text"
                  placeholder="Enter custom category..."
                  className="flex-1 p-3 rounded-lg border text-white bg-black/30 border-gray-200 focus:outline-none focus:ring-2 focus:ring-primary"
                  value={customCategory}
                  onChange={(e) => setCustomCategory(e.target.value)}
                />
                <button
                  onClick={() => {
                    if (customCategory.trim()) {
                      const customId = `custom-${customCategory.toLowerCase().replace(/\s+/g, '-')}`;
                      setFormData(prev => ({
                        ...prev,
                        category: customId,
                        customCategories: [...prev.customCategories, { id: customId, label: customCategory }]
                      }));
                      setCustomCategory('');
                      handleNext();
                    }
                  }}
                  className="bg-primary text-white px-4 py-2 rounded-lg hover:bg-opacity-90 transition-all"
                >
                  Add
                </button>
              </div>
            </div>
            <button onClick={() => navigate('/')} className="text-gray-100 mt-5 flex items-center">
              ← Back
            </button>
          </div>
        )}

        {step === 2 && (
          <div>
            <h3 className="text-xl mb-4 text-white font-semibold">
              Choose Subcategories for {selectedCategory?.label || formData.customCategories.find(c => c.id === formData.category)?.label}
            </h3>
            <p className="text-gray-400 text-sm mb-4">Select one or more subcategories that interest you</p>
            <div className="grid grid-cols-2 gap-4 mb-6">
              {(selectedCategory?.subcategories || []).map(sub => (
                <button
                  key={sub.id}
                  onClick={() => toggleSubcategory(sub.id)}
                  className={`p-4 rounded-xl border-2 text-left transition-all bg-white/90 hover:bg-white/60
                    ${formData.subcategories.includes(sub.id)
                      ? 'border-primary text-primary bg-primary/5'
                      : 'border-gray-200 hover:border-primary/50'}`}
                >
                  {sub.label}
                </button>
              ))}
              {formData.customSubcategories.map(sub => (
                <button
                  key={sub.id}
                  onClick={() => toggleSubcategory(sub.id)}
                  className={`p-4 rounded-xl border-2 text-left transition-all bg-white/90 hover:bg-white/60
                    ${formData.subcategories.includes(sub.id)
                      ? 'border-primary text-primary bg-primary/5'
                      : 'border-gray-200 hover:border-primary/50'}`}
                >
                  {sub.label}
                </button>
              ))}
            </div>
            
            <div className="mb-8">
              <p className="text-gray-400 text-sm mb-2">Add your own subcategory:</p>
              <div className="flex gap-2">
                <input
                  type="text"
                  placeholder="Enter custom subcategory..."
                  className="flex-1 p-3 rounded-lg border text-white bg-black/30 border-gray-200 focus:outline-none focus:ring-2 focus:ring-primary"
                  value={customSubcategory}
                  onChange={(e) => setCustomSubcategory(e.target.value)}
                  onKeyPress={(e) => {
                    if (e.key === 'Enter' && customSubcategory.trim()) {
                      const customId = `custom-sub-${customSubcategory.toLowerCase().replace(/\s+/g, '-')}`;
                      setFormData(prev => ({
                        ...prev,
                        subcategories: [...prev.subcategories, customId],
                        customSubcategories: [...prev.customSubcategories, { id: customId, label: customSubcategory }]
                      }));
                      setCustomSubcategory('');
                    }
                  }}
                />
                <button
                  onClick={() => {
                    if (customSubcategory.trim()) {
                      const customId = `custom-sub-${customSubcategory.toLowerCase().replace(/\s+/g, '-')}`;
                      setFormData(prev => ({
                        ...prev,
                        subcategories: [...prev.subcategories, customId],
                        customSubcategories: [...prev.customSubcategories, { id: customId, label: customSubcategory }]
                      }));
                      setCustomSubcategory('');
                    }
                  }}
                  className="bg-primary text-white px-4 py-2 rounded-lg hover:bg-opacity-90 transition-all"
                >
                  Add
                </button>
              </div>
            </div>

            <div className="mt-8 flex justify-between">
              <button onClick={handleBack} className="text-gray-200 flex items-center">
                ← Back
              </button>
              <button 
                onClick={handleNext}
                disabled={formData.subcategories.length === 0}
                className={`px-6 py-2 rounded-full ${
                  formData.subcategories.length === 0
                    ? 'bg-gray-400 cursor-not-allowed'
                    : 'bg-primary hover:bg-opacity-90'
                } text-white transition-all`}
              >
                Next →
              </button>
            </div>
          </div>
        )}

        {step === 3 && (
          <div>
            <h3 className="text-xl mb-4 text-white font-semibold ">Specific Interests (Optional)</h3>
            <p className="text-gray-400 text-sm mb-4">E.g., "Dhoni", "CodeWithHarry", "Java tutorials"</p>
            <input
              type="text"
              placeholder="Enter specific topics, creators, or interests..."
              className="w-full p-3 rounded-lg border text-white  border-gray-200 mb-8"
              value={formData.interests.join(', ')}
              onChange={(e) => setFormData(prev => ({
                ...prev,
                interests: e.target.value.split(',').map(i => i.trim())
              }))}
            />
            <div className="flex justify-between">
              <button onClick={handleBack} className="text-gray-200 flex items-center">
                ← Back
              </button>
              <button onClick={handleNext} className="bg-primary text-white px-6 py-2 rounded-full">
                Next →
              </button>
            </div>
          </div>
        )}

        {step === 4 && (
          <div>
            <h3 className="text-xl mb-4 text-white font-semibold">Posting Schedule</h3>
            <div className="space-y-6">
              <div>
                <label className="block text-gray-300 mb-2 font-semibold">Posts per day</label>
                <input
                  type="number"
                  min="1"
                  max="5"
                  value={formData.postsPerDay}
                  onChange={(e) => setFormData(prev => ({
                    ...prev,
                    postsPerDay: parseInt(e.target.value)
                  }))}
                  className="w-full p-3 rounded-lg border text-white  border-gray-200"
                />
              </div>
              <div>
                <label className="block text-gray-200 font-semibold mb-2">Preferred posting time</label>
                <input
                  type="time"
                  value={formData.postingTime}
                  onChange={(e) => setFormData(prev => ({
                    ...prev,
                    postingTime: e.target.value
                  }))}
                  className="w-full p-3 rounded-lg border border-gray-200 text-white"
                />
              </div>
            </div>
            <div className="mt-8 flex justify-between">
              <button onClick={handleBack} className="text-gray-200 flex items-center">
                ← Back
              </button>
              <button
                onClick={handleComplete}
                className="bg-gradient-to-r from-primary to-secondary text-white px-6 py-2 rounded-full flex items-center gap-2"
              >
                <span>Complete Setup</span>
                <span>✨</span>
              </button>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}