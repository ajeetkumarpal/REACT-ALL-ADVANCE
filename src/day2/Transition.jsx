import React, { useState } from 'react';

const TransitionDemo = () => {
  const [isOpen, setIsOpen] = useState(false);
  const [activeTab, setActiveTab] = useState('hover');

  return (
    <div className="min-h-screen bg-gray-100 p-8">
      <div className="max-w-4xl mx-auto">
        
        {/* Title */}
        <h1 className="text-3xl font-bold text-center mb-8">
          Tailwind Transition Complete Guide
        </h1>

        {/* Tab Navigation */}
        <div className="flex gap-2 mb-8 border-b border-gray-300">
          {['hover', 'toggle', 'modal', 'dropdown', 'all'].map((tab) => (
            <button
              key={tab}
              onClick={() => setActiveTab(tab)}
              className={`px-4 py-2 capitalize transition-all duration-300 ease-in-out
                ${activeTab === tab 
                  ? 'text-blue-600 border-b-2 border-blue-600' 
                  : 'text-gray-500 hover:text-gray-700'}`}
            >
              {tab}
            </button>
          ))}
        </div>

        {/* Demo Area */}
        <div className="bg-white rounded-xl shadow-lg p-8 min-h-[500px]">

          {/* ==================== 1. HOVER EFFECTS ==================== */}
          {activeTab === 'hover' && (
            <div className="space-y-8">
              <h2 className="text-xl font-semibold mb-4">Hover Transitions</h2>
              
              <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                {/* Scale on Hover */}
                <div className="text-center">
                  <div className="w-32 h-32 bg-blue-500 rounded-lg mx-auto
                                transition-transform duration-300 ease-in-out
                                hover:scale-110 hover:bg-blue-600
                                flex items-center justify-center text-white">
                    Scale
                  </div>
                  <p className="mt-2 text-sm">transform: scale(1.1)</p>
                  <code className="text-xs">duration-300</code>
                </div>

                {/* Rotate on Hover */}
                <div className="text-center">
                  <div className="w-32 h-32 bg-green-500 rounded-lg mx-auto
                                transition-all duration-500 ease-out
                                hover:rotate-12 hover:bg-green-600
                                flex items-center justify-center text-white">
                    Rotate
                  </div>
                  <p className="mt-2 text-sm">transform: rotate(12deg)</p>
                  <code className="text-xs">duration-500</code>
                </div>

                {/* Translate on Hover */}
                <div className="text-center">
                  <div className="w-32 h-32 bg-purple-500 rounded-lg mx-auto
                                transition-transform duration-300 ease-in-out
                                hover:translate-x-4 hover:-translate-y-2
                                flex items-center justify-center text-white">
                    Translate
                  </div>
                  <p className="mt-2 text-sm">X: 1rem, Y: -0.5rem</p>
                  <code className="text-xs">ease-in-out</code>
                </div>

                {/* Multiple Effects */}
                <div className="text-center">
                  <div className="w-32 h-32 bg-red-500 rounded-lg mx-auto
                                transition-all duration-700
                                hover:scale-110 hover:rotate-6 hover:bg-red-700 hover:rounded-2xl
                                flex items-center justify-center text-white">
                    Multiple
                  </div>
                  <p className="mt-2 text-sm">Scale + Rotate + Round</p>
                  <code className="text-xs">duration-700</code>
                </div>

                {/* Shadow Hover */}
                <div className="text-center">
                  <div className="w-32 h-32 bg-yellow-500 rounded-lg mx-auto
                                transition-shadow duration-300 ease-linear
                                hover:shadow-2xl hover:bg-yellow-600
                                flex items-center justify-center text-white">
                    Shadow
                  </div>
                  <p className="mt-2 text-sm">shadow-xl → shadow-2xl</p>
                  <code className="text-xs">ease-linear</code>
                </div>

                {/* Opacity Hover */}
                <div className="text-center">
                  <div className="w-32 h-32 bg-indigo-500 rounded-lg mx-auto
                                transition-opacity duration-500
                                hover:opacity-30
                                flex items-center justify-center text-white">
                    Opacity
                  </div>
                  <p className="mt-2 text-sm">opacity: 1 → 0.3</p>
                  <code className="text-xs">duration-500</code>
                </div>
              </div>
            </div>
          )}

          {/* ==================== 2. TOGGLE EFFECTS ==================== */}
          {activeTab === 'toggle' && (
            <div className="space-y-8">
              <h2 className="text-xl font-semibold mb-4">Toggle Transitions</h2>
              
              {/* Toggle Switch */}
              <div>
                <p className="mb-4">Toggle Switch:</p>
                <button
                  onClick={() => setIsOpen(!isOpen)}
                  className={`w-16 h-8 rounded-full transition-all duration-300 ease-in-out
                    ${isOpen ? 'bg-green-500' : 'bg-gray-400'}`}
                >
                  <div className={`w-6 h-6 bg-white rounded-full shadow-md 
                    transition-transform duration-300 ease-in-out
                    ${isOpen ? 'translate-x-8' : 'translate-x-1'}`}
                  />
                </button>
                <p className="mt-2 text-sm">State: {isOpen ? 'ON' : 'OFF'}</p>
              </div>

              {/* Show/Hide Panel */}
              <div>
                <button
                  onClick={() => setIsOpen(!isOpen)}
                  className="bg-blue-500 text-white px-4 py-2 rounded-lg
                           transition-all duration-300
                           hover:bg-blue-600 mb-4"
                >
                  {isOpen ? 'Hide Panel' : 'Show Panel'}
                </button>
                
                <div className={`bg-gray-200 rounded-lg p-4 overflow-hidden
                              transition-all duration-500 ease-in-out
                              ${isOpen ? 'max-h-40 opacity-100' : 'max-h-0 opacity-0 p-0'}`}>
                  <p>This panel slides down with smooth transition!</p>
                </div>
              </div>

              {/* Height Animation */}
              <div>
                <button
                  onClick={() => setIsOpen(!isOpen)}
                  className="bg-purple-500 text-white px-4 py-2 rounded-lg
                           transition-all duration-300
                           hover:bg-purple-600 mb-4"
                >
                  Toggle Content
                </button>
                
                <div className="bg-gradient-to-r from-purple-100 to-pink-100 rounded-lg overflow-hidden">
                  <div className={`transition-all duration-700 ease-out
                                ${isOpen ? 'max-h-96 p-4' : 'max-h-0 p-0'}`}>
                    <h3 className="font-bold">Hidden Content</h3>
                    <p>This content smoothly appears when toggled!</p>
                    <p className="mt-2">Perfect for accordions and collapsible sections.</p>
                  </div>
                </div>
              </div>
            </div>
          )}

          {/* ==================== 3. MODAL EXAMPLE ==================== */}
          {activeTab === 'modal' && (
            <div className="space-y-8">
              <h2 className="text-xl font-semibold mb-4">Modal with Transitions</h2>
              
              <button
                onClick={() => setIsOpen(true)}
                className="bg-blue-500 text-white px-6 py-3 rounded-lg
                         transition-all duration-300
                         hover:bg-blue-600 hover:scale-105"
              >
                Open Modal
              </button>

              {/* Modal Overlay */}
              {isOpen && (
                <div 
                  className="fixed inset-0 flex items-center justify-center z-50"
                  onClick={() => setIsOpen(false)}
                >
                  {/* Backdrop */}
                  <div className="absolute inset-0 bg-black/50
                                transition-all duration-300"
                  />
                  
                  {/* Modal Content */}
                  <div 
                    className="bg-white rounded-xl p-6 max-w-md mx-4 relative
                              transition-all duration-500 ease-out
                              animate-in fade-in slide-in-from-bottom-4"
                    onClick={(e) => e.stopPropagation()}
                  >
                    <h3 className="text-xl font-bold mb-4">Modal Title</h3>
                    <p className="mb-4">This modal opens with smooth fade and slide animation!</p>
                    <button
                      onClick={() => setIsOpen(false)}
                      className="bg-red-500 text-white px-4 py-2 rounded-lg
                               transition-all duration-300
                               hover:bg-red-600"
                    >
                      Close
                    </button>
                  </div>
                </div>
              )}
            </div>
          )}

          {/* ==================== 4. DROPDOWN EXAMPLE ==================== */}
          {activeTab === 'dropdown' && (
            <div className="space-y-8">
              <h2 className="text-xl font-semibold mb-4">Dropdown with Transitions</h2>
              
              <div className="relative inline-block">
                <button
                  onClick={() => setIsOpen(!isOpen)}
                  className="bg-gray-800 text-white px-6 py-3 rounded-lg
                           transition-all duration-300
                           hover:bg-gray-900 flex items-center gap-2"
                >
                  Menu
                  <svg className={`w-4 h-4 transition-transform duration-300 ${isOpen ? 'rotate-180' : ''}`} 
                       fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 9l-7 7-7-7" />
                  </svg>
                </button>

                {/* Dropdown Items */}
                <div className={`absolute top-full left-0 mt-2 w-48 bg-white rounded-lg shadow-lg overflow-hidden
                              transition-all duration-300 ease-out origin-top
                              ${isOpen ? 'scale-y-100 opacity-100' : 'scale-y-0 opacity-0 pointer-events-none'}`}>
                  <a href="#" className="block px-4 py-2 hover:bg-gray-100 transition-colors duration-200">Profile</a>
                  <a href="#" className="block px-4 py-2 hover:bg-gray-100 transition-colors duration-200">Settings</a>
                  <a href="#" className="block px-4 py-2 hover:bg-gray-100 transition-colors duration-200">Logout</a>
                </div>
              </div>
            </div>
          )}

          {/* ==================== 5. ALL FEATURES TOGETHER ==================== */}
          {activeTab === 'all' && (
            <div className="space-y-8">
              <h2 className="text-xl font-semibold mb-4">All Transition Features</h2>
              
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                
                {/* Card with all transitions */}
                <div className="p-6 bg-gradient-to-br from-blue-500 to-purple-600 rounded-xl text-white
                              transition-all duration-500 ease-in-out
                              hover:scale-105 hover:rotate-1 hover:shadow-2xl
                              cursor-pointer">
                  <h3 className="text-xl font-bold mb-2">Interactive Card</h3>
                  <p className="opacity-90">This card uses multiple transition properties</p>
                  <div className="mt-4 flex gap-2">
                    <span className="text-xs bg-white/20 px-2 py-1 rounded">Scale</span>
                    <span className="text-xs bg-white/20 px-2 py-1 rounded">Rotate</span>
                    <span className="text-xs bg-white/20 px-2 py-1 rounded">Shadow</span>
                  </div>
                </div>

                {/* Button with delay */}
                <div className="text-center p-6 bg-gray-50 rounded-lg">
                  <h3 className="font-bold mb-2">Delay Example</h3>
                  <button className="bg-green-500 text-white px-4 py-2 rounded-lg
                                   transition-all duration-500 delay-300
                                   hover:scale-110 hover:bg-green-600">
                    Delay 300ms
                  </button>
                  <p className="text-xs mt-2">Animation starts after 300ms delay</p>
                </div>

                {/* Smooth Border */}
                <div className="p-6">
                  <div className="w-full h-32 bg-gray-200 rounded-lg
                                transition-all duration-700 ease-in-out
                                hover:rounded-3xl hover:bg-gradient-to-r
                                hover:from-pink-500 hover:to-orange-500">
                  </div>
                  <p className="text-center mt-2">Border radius + Background transition</p>
                </div>

                {/* Multiple Triggers */}
                <div className="p-6">
                  <div className="w-32 h-32 bg-indigo-500 rounded-full mx-auto
                                transition-all duration-300
                                hover:scale-110 hover:shadow-xl active:scale-95
                                focus:ring-4 ring-indigo-300
                                cursor-pointer">
                  </div>
                  <p className="text-center mt-2">Hover (scale) + Active (shrink)</p>
                </div>
              </div>

              {/* Group Hover Example */}
              <div className="p-6 bg-gradient-to-r from-gray-800 to-gray-900 rounded-xl">
                <div className="group cursor-pointer">
                  <h3 className="text-white text-xl font-bold text-center mb-4
                               transition-all duration-300
                               group-hover:scale-105">
                    Group Hover Effect
                  </h3>
                  <div className="w-full h-1 bg-blue-500
                                transition-all duration-500 ease-out
                                group-hover:w-3/4 group-hover:bg-pink-500">
                  </div>
                  <p className="text-gray-400 text-center mt-4
                              transition-all duration-300
                              group-hover:text-white">
                    Hover anywhere in the container
                  </p>
                </div>
              </div>
            </div>
          )}

        </div>

        {/* Quick Reference Footer */}
        <div className="mt-8 bg-gray-800 text-white rounded-lg p-4">
          <h3 className="font-bold mb-2">⚡ Quick Reference</h3>
          <div className="grid grid-cols-2 md:grid-cols-4 gap-2 text-sm">
            <div><span className="text-blue-400">transition</span> - Basic</div>
            <div><span className="text-blue-400">duration-300</span> - Length</div>
            <div><span className="text-blue-400">ease-in-out</span> - Curve</div>
            <div><span className="text-blue-400">delay-150</span> - Start delay</div>
            <div><span className="text-blue-400">hover:scale-110</span> - Hover effect</div>
            <div><span className="text-blue-400">group-hover</span> - Container hover</div>
            <div><span className="text-blue-400">active:scale-95</span> - Click effect</div>
            <div><span className="text-blue-400">focus:ring</span> - Focus effect</div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default TransitionDemo;