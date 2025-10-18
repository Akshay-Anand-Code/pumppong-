export const ProfileContentArea = () => {
  return (
    <div className="flex-1 bg-amber-100 p-8 overflow-y-auto">
      {/* PINGPONG POINTS Section */}
      <div className="mb-8">
        <h1 className="text-2xl font-bold text-gray-800 mb-6">PINGPONG POINTS</h1>
        
        <div className="bg-white rounded-lg p-8 shadow-lg border border-gray-200">
          <h2 className="text-base font-normal text-gray-700 mb-4">Season Earnings</h2>
          
          <div className="flex items-center space-x-3 mb-6">
            <span className="text-3xl font-bold text-gray-800">0 PPP</span>
            <div className="w-8 h-8 bg-gradient-to-r from-orange-500 to-red-500 rounded-full flex items-center justify-center">
              <span className="text-white font-bold text-sm">P</span>
            </div>
            <svg className="w-5 h-5 text-gray-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z" />
            </svg>
          </div>
          
          <div className="border-t border-dashed border-gray-300 pt-6">
            <div className="grid grid-cols-4 gap-6 pb-3">
              <div className="text-sm font-normal text-gray-700">Season</div>
              <div className="text-sm font-normal text-gray-700">Start / End date</div>
              <div className="text-sm font-normal text-gray-700">Total uptime</div>
              <div className="text-sm font-normal text-gray-700">Season points</div>
            </div>
            {/* Empty table - no data rows */}
          </div>
        </div>
      </div>

      {/* Campaign Section */}
      <div>
        <h1 className="text-2xl font-bold text-gray-800 mb-6">Campaign</h1>
        
        <div className="bg-white rounded-lg p-8 shadow-lg border border-gray-200">
          <h2 className="text-base font-normal text-gray-700 mb-4">PINGPONG Points</h2>
          
          <div className="flex items-center space-x-3 mb-6">
            <span className="text-3xl font-bold text-gray-800">0 PPP</span>
            <div className="w-8 h-8 bg-gradient-to-r from-orange-500 to-red-500 rounded-full flex items-center justify-center">
              <span className="text-white font-bold text-sm">P</span>
            </div>
            <svg className="w-5 h-5 text-gray-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z" />
            </svg>
          </div>
          
          <div className="border-t border-dashed border-gray-300 pt-6">
            <div className="grid grid-cols-3 gap-6 pb-3">
              <div className="text-sm font-normal text-gray-700">Campaign</div>
              <div className="text-sm font-normal text-gray-700">Event Status</div>
              <div className="text-sm font-normal text-gray-700">Earning</div>
            </div>
            
            {/* Campaign Rows */}
            <div className="space-y-6 pt-4">
              {/* Halloween 2024 */}
              <div className="grid grid-cols-3 gap-6 items-center border-b border-dashed border-gray-300 pb-6">
                <div>
                  <a href="#" className="text-gray-600 underline text-lg">Halloween 2024</a>
                </div>
                <div className="flex justify-center">
                  <span className="bg-gray-200 text-gray-600 px-2 py-1 rounded text-sm">Ended</span>
                </div>
                <div className="flex space-x-3">
                  <div className="flex items-center space-x-2 bg-orange-500 text-white px-3 py-1 rounded-full text-sm">
                    <div className="w-4 h-4 bg-gradient-to-r from-orange-500 to-red-500 rounded-full"></div>
                    <span>0 PPP</span>
                  </div>
                  <div className="flex items-center space-x-2 bg-green-500 text-white px-3 py-1 rounded-full text-sm">
                    <svg className="w-4 h-4" fill="currentColor" viewBox="0 0 24 24">
                      <path d="M12 2l3.09 6.26L22 9.27l-5 4.87 1.18 6.88L12 17.77l-6.18 3.25L7 14.14 2 9.27l6.91-1.01L12 2z"/>
                    </svg>
                    <span>0 PP Candy</span>
                  </div>
                </div>
              </div>

              {/* Nesa Season */}
              <div className="grid grid-cols-3 gap-6 items-center border-b border-dashed border-gray-300 pb-6">
                <div>
                  <a href="#" className="text-gray-600 underline text-lg">Nesa Season</a>
                </div>
                <div className="flex justify-center">
                  <span className="bg-gray-200 text-gray-600 px-2 py-1 rounded text-sm">Ended</span>
                </div>
                <div className="flex space-x-3">
                  <div className="flex items-center space-x-2 bg-orange-500 text-white px-3 py-1 rounded-full text-sm">
                    <div className="w-4 h-4 bg-gradient-to-r from-orange-500 to-red-500 rounded-full"></div>
                    <span>0 PPP</span>
                  </div>
                  <div className="flex items-center space-x-2 bg-teal-500 text-white px-3 py-1 rounded-full text-sm">
                    <span className="w-4 h-4 bg-white rounded-full flex items-center justify-center">
                      <span className="text-teal-500 font-bold text-xs">U</span>
                    </span>
                    <span>0 Nesa Register Points</span>
                  </div>
                </div>
              </div>

              {/* Season 1 */}
              <div className="grid grid-cols-3 gap-6 items-center border-b border-dashed border-gray-300 pb-6">
                <div>
                  <a href="#" className="text-gray-600 underline text-lg">Season 1</a>
                </div>
                <div className="flex justify-center">
                  <span className="bg-gray-200 text-gray-600 px-2 py-1 rounded text-sm">Ended</span>
                </div>
                <div>
                  <div className="flex items-center space-x-2 bg-orange-500 text-white px-3 py-1 rounded-full text-sm">
                    <div className="w-4 h-4 bg-gradient-to-r from-orange-500 to-red-500 rounded-full"></div>
                    <span>0 PPP</span>
                  </div>
                </div>
              </div>

              {/* Genesis Season */}
              <div className="grid grid-cols-3 gap-6 items-center">
                <div>
                  <a href="#" className="text-gray-600 underline text-lg">Genesis Season</a>
                </div>
                <div className="flex justify-center">
                  <span className="bg-gray-200 text-gray-600 px-2 py-1 rounded text-sm">Ended</span>
                </div>
                <div>
                  <div className="flex items-center space-x-2 bg-orange-500 text-white px-3 py-1 rounded-full text-sm">
                    <div className="w-4 h-4 bg-gradient-to-r from-orange-500 to-red-500 rounded-full"></div>
                    <span>0 PPP</span>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};
