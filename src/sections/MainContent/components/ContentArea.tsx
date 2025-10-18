export const ContentArea = () => {
  return (
    <div className="flex-1 bg-amber-100 p-8 overflow-y-auto">
      {/* Forward Contracts Section */}
      <div className="mb-12">
        <p className="text-gray-700 mb-6 text-lg">
          $ATH forward contract. Buy $ATH at a discount to the current spot price, with future delivery ensured by PINGPONG.
        </p>
        
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {/* ATH-FC-90D Card */}
          <div className="bg-amber-100 border-2 border-neutral-700 rounded-lg overflow-hidden">
            <div className="h-2 bg-gradient-to-r from-green-400 to-green-600"></div>
            <div className="p-6">
              <div className="flex items-start space-x-4">
                <div className="w-20 h-20 bg-gradient-to-br from-red-400 via-orange-400 to-yellow-400 rounded-lg flex items-center justify-center">
                  <div className="w-16 h-16 bg-yellow-300 rounded-full flex items-center justify-center">
                    <span className="text-2xl font-bold text-gray-800">A</span>
                  </div>
                </div>
                <div className="flex-1">
                  <h3 className="text-xl font-bold text-gray-800 mb-2">ATH-FC-90D</h3>
                  <div className="space-y-2">
                    <div>
                      <span className="text-sm text-gray-600">Maturity</span>
                      <div className="text-2xl font-bold text-gray-800">90 Days</div>
                    </div>
                    <div className="flex space-x-6">
                      <div>
                        <span className="text-sm text-gray-600">Est. Return</span>
                        <div className="text-xl font-bold text-green-600">11.11%</div>
                      </div>
                      <div>
                        <span className="text-sm text-gray-600">Est. APY</span>
                        <div className="text-xl font-bold text-green-600">52.42%</div>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
              <div className="mt-6 flex justify-end">
                <button className="bg-gray-300 text-gray-600 px-6 py-2 rounded-lg border border-gray-400 font-medium">
                  Sold Out
                </button>
              </div>
            </div>
          </div>

          {/* ATH-FC-180D Card */}
          <div className="bg-amber-100 border-2 border-neutral-700 rounded-lg overflow-hidden">
            <div className="h-2 bg-gradient-to-r from-green-400 to-green-600"></div>
            <div className="p-6">
              <div className="flex items-start space-x-4">
                <div className="w-20 h-20 bg-gradient-to-br from-red-400 via-orange-400 to-yellow-400 rounded-lg flex items-center justify-center">
                  <div className="w-16 h-16 bg-yellow-300 rounded-full flex items-center justify-center">
                    <span className="text-2xl font-bold text-gray-800">A</span>
                  </div>
                </div>
                <div className="flex-1">
                  <h3 className="text-xl font-bold text-gray-800 mb-2">ATH-FC-180D</h3>
                  <div className="space-y-2">
                    <div>
                      <span className="text-sm text-gray-600">Maturity</span>
                      <div className="text-2xl font-bold text-gray-800">180 Days</div>
                    </div>
                    <div className="flex space-x-6">
                      <div>
                        <span className="text-sm text-gray-600">Est. Return</span>
                        <div className="text-xl font-bold text-green-600">25.00%</div>
                      </div>
                      <div>
                        <span className="text-sm text-gray-600">Est. APY</span>
                        <div className="text-xl font-bold text-green-600">56.25%</div>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
              <div className="mt-6 flex justify-end">
                <button className="bg-gray-300 text-gray-600 px-6 py-2 rounded-lg border border-gray-400 font-medium">
                  Sold Out
                </button>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Multi-Mining Yields Section */}
      <div>
        <h2 className="text-3xl font-bold text-gray-800 mb-2">Multi-Mining Yields</h2>
        <p className="text-gray-600 mb-8">Receive multi-mining yields at a target date.</p>
        
        <div className="bg-amber-100 border-2 border-neutral-700 rounded-lg overflow-hidden">
          <div className="h-2 bg-gradient-to-r from-orange-400 to-orange-600"></div>
          <div className="p-6">
            <div className="flex items-start space-x-6">
              <div className="w-24 h-24 bg-gray-800 rounded-lg flex items-center justify-center">
                <div className="w-20 h-16 bg-yellow-400 rounded border-2 border-yellow-500 flex items-center justify-center">
                  <div className="grid grid-cols-2 gap-1">
                    <div className="w-2 h-2 bg-red-500 rounded-full"></div>
                    <div className="w-2 h-2 bg-blue-500 rounded-full"></div>
                    <div className="w-2 h-2 bg-green-500 rounded-full"></div>
                    <div className="w-2 h-2 bg-purple-500 rounded-full"></div>
                  </div>
                </div>
              </div>
              <div className="flex-1">
                <h3 className="text-2xl font-bold text-gray-800 mb-4">Multi-Mining Yields v1</h3>
                <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4">
                  {[
                    { name: "Titan3", color: "bg-green-500" },
                    { name: "Quilibrium", color: "bg-red-500" },
                    { name: "AIOZ", color: "bg-red-500" },
                    { name: "RivalZ", color: "bg-green-500" },
                    { name: "Nodepay", color: "bg-gray-600" },
                    { name: "Hyperliquid", color: "bg-green-700" },
                    { name: "DAWN", color: "bg-orange-500" }
                  ].map((project, index) => (
                    <div key={index} className="flex items-center space-x-2">
                      <div className={`w-6 h-6 ${project.color} rounded-full flex items-center justify-center`}>
                        <span className="text-white text-xs font-bold">{project.name[0]}</span>
                      </div>
                      <span className="text-gray-700 font-medium">{project.name}</span>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};
