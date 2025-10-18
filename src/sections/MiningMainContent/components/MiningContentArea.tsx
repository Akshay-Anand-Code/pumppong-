export const MiningContentArea = () => {
  return (
    <div className="flex-1 bg-amber-100 p-8 overflow-y-auto">
      {/* Dashboard Title */}
      <div className="mb-8">
        <h1 className="text-4xl font-bold text-orange-500 bg-orange-500 text-white px-6 py-3 inline-block">
          DASHBOARD
        </h1>
      </div>

      {/* Main Content Layout - Left Panel (Earnings) + Right Column (Devices + Statistics) */}
      <div className="flex gap-6">
        {/* Left Panel - Earnings Section */}
        <div className="flex-1">
        <div className="bg-white rounded-lg p-6 relative shadow-lg border border-gray-200">
          <button className="absolute top-4 right-4 bg-amber-100 text-orange-500 px-4 py-2 font-semibold rounded-lg border border-gray-300">
            CLAIM
          </button>
            
            <h2 className="text-2xl font-bold text-gray-800 mb-6">Earnings</h2>
            
            {/* Table Structure */}
            <div>
              {/* Table Headers */}
              <div className="grid grid-cols-3 gap-4 pb-2 border-b-2 border-gray-300">
                <div className="font-semibold text-gray-800">Decentralized network ▼</div>
                <div className="font-semibold text-gray-800">Total earnings</div>
                <div className="font-semibold text-gray-800">Today's earnings ⓘ</div>
              </div>
              
              {/* PINGPONG Row */}
              <div className="bg-orange-500 p-4 border border-gray-300">
                <div className="grid grid-cols-3 gap-4 items-center">
                  <div className="flex items-center space-x-3">
                    <div className="w-8 h-8 bg-white border border-gray-300 flex items-center justify-center">
                      <span className="text-orange-500 font-bold text-sm">P</span>
                    </div>
                    <div>
                      <div className="text-white font-semibold">PINGPONG</div>
                    </div>
                  </div>
                  <div>
                    <div className="text-white font-semibold">PPP</div>
                    <div className="text-white text-sm">Uptime:</div>
                  </div>
                  <div>
                    <div className="text-white font-semibold">PPP</div>
                    <div className="text-white text-sm">Uptime:</div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Right Column - Devices and Statistics */}
        <div className="w-80 space-y-6">
          {/* Devices Section */}
        <div className="bg-white rounded-lg p-6 relative shadow-lg border border-gray-200">
          <button className="absolute top-4 right-4 bg-gray-200 text-gray-700 px-3 py-1 text-sm font-semibold rounded-lg border border-gray-300">
            Details
          </button>
            
            <h2 className="text-xl font-bold text-gray-800 mb-4">Devices</h2>
            
            <div className="grid grid-cols-2 gap-4">
              <div className="bg-amber-100 rounded-lg border border-gray-300 p-4 text-center">
                <div className="text-2xl font-bold text-gray-800 mb-1">0</div>
                <div className="text-gray-600 text-sm">Total devices</div>
              </div>
              <div className="bg-amber-100 rounded-lg border border-gray-300 p-4 text-center">
                <div className="text-2xl font-bold text-gray-800 mb-1">0</div>
                <div className="text-gray-600 text-sm">Current online devices</div>
              </div>
              <div className="bg-amber-100 rounded-lg border border-gray-300 p-4 text-center">
                <div className="text-2xl font-bold text-gray-800 mb-1">0m</div>
                <div className="text-gray-600 text-sm">Devices total uptime ⓘ</div>
              </div>
              <div className="bg-amber-100 rounded-lg border border-gray-300 p-4 text-center">
                <div className="text-2xl font-bold text-gray-800 mb-1">0m</div>
                <div className="text-gray-600 text-sm">Networks total uptime ⓘ</div>
              </div>
            </div>
          </div>

          {/* Total Earning Statistics Section */}
          <div className="bg-white rounded-lg p-6 shadow-lg border border-gray-200">
            <div className="flex justify-between items-center mb-4">
              <h2 className="text-xl font-bold text-gray-800">Total earning statistics</h2>
              <div className="flex space-x-1">
                <button className="bg-red-500 text-white px-3 py-1 text-sm font-semibold border border-gray-300">
                  7 d
                </button>
                <button className="bg-amber-100 text-gray-700 px-3 py-1 text-sm font-semibold border border-gray-300">
                  30 d
                </button>
              </div>
            </div>
            
            <div className="grid grid-cols-1 gap-2">
              {[
                { name: "Titan", color: "bg-red-500" },
                { name: "Titan2", color: "bg-red-500" },
                { name: "Titan3", color: "bg-red-500" },
                { name: "Aioz", color: "bg-orange-500" },
                { name: "Hemi", color: "bg-orange-500" },
                { name: "Masq", color: "bg-yellow-500" },
                { name: "Soneium", color: "bg-yellow-500" },
                { name: "Golem", color: "bg-teal-500" },
                { name: "OG", color: "bg-teal-500" },
                { name: "DAWN", color: "bg-teal-500" },
                { name: "Nesa", color: "bg-teal-500" },
                { name: "PINGPONG Edge AI", color: "bg-teal-500" },
                { name: "Raptoreum", color: "bg-green-500" },
                { name: "Gradient", color: "bg-green-500" },
                { name: "RivalZ", color: "bg-green-500" },
                { name: "Grass", color: "bg-purple-500" },
                { name: "Filecoin Station", color: "bg-purple-500" },
                { name: "Witness Chain", color: "bg-purple-500" },
                { name: "Teneo", color: "bg-purple-500" },
                { name: "Voltix", color: "bg-indigo-500" },
                { name: "Nexus", color: "bg-black" }
              ].map((project, index) => (
                <div key={index} className="flex items-center space-x-2">
                  <div className={`w-3 h-3 ${project.color} border border-gray-300`}></div>
                  <span className="text-gray-700 text-sm">{project.name}</span>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};
