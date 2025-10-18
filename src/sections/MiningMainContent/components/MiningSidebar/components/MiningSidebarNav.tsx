export const MiningSidebarNav = () => {
  return (
    <div className="flex-1 p-6">
      <nav className="space-y-4">
        {/* Dashboard - Active */}
        <div className="flex items-center space-x-3 p-3 bg-orange-500 rounded-lg">
          <div className="w-6 h-6 flex items-center justify-center">
            <svg className="w-4 h-4 text-white" fill="currentColor" viewBox="0 0 24 24">
              <path d="M3 13h8V3H3v10zm0 8h8v-6H3v6zm10 0h8V11h-8v10zm0-18v6h8V3h-8z"/>
            </svg>
          </div>
          <span className="font-semibold text-white">Dashboard</span>
        </div>

        {/* Devices */}
        <div className="flex items-center space-x-3 p-3 hover:bg-amber-200 rounded-lg cursor-pointer">
          <div className="w-6 h-6 flex items-center justify-center">
            <svg className="w-4 h-4 text-gray-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M10.325 4.317c.426-1.756 2.924-1.756 3.35 0a1.724 1.724 0 002.573 1.066c1.543-.94 3.31.826 2.37 2.37a1.724 1.724 0 001.065 2.572c1.756.426 1.756 2.924 0 3.35a1.724 1.724 0 00-1.066 2.573c.94 1.543-.826 3.31-2.37 2.37a1.724 1.724 0 00-2.572 1.065c-.426 1.756-2.924 1.756-3.35 0a1.724 1.724 0 00-2.573-1.066c-1.543.94-3.31-.826-2.37-2.37a1.724 1.724 0 00-1.065-2.572c-1.756-.426-1.756-2.924 0-3.35a1.724 1.724 0 001.066-2.573c-.94-1.543.826-3.31 2.37-2.37.996.608 2.296.07 2.572-1.065z" />
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 12a3 3 0 11-6 0 3 3 0 016 0z" />
            </svg>
          </div>
          <span className="text-gray-600">Devices</span>
        </div>

        {/* Claim */}
        <div className="flex items-center space-x-3 p-3 hover:bg-amber-200 rounded-lg cursor-pointer">
          <div className="w-6 h-6 flex items-center justify-center">
            <svg className="w-4 h-4 text-gray-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 8c-1.657 0-3 .895-3 2s1.343 2 3 2 3 .895 3 2-1.343 2-3 2m0-8c1.11 0 2.08.402 2.599 1M12 8V7m0 1v8m0 0v1m0-1c-1.11 0-2.08-.402-2.599-1" />
            </svg>
          </div>
          <span className="text-gray-600">Claim</span>
        </div>

        {/* Rewards */}
        <div className="flex items-center space-x-3 p-3 hover:bg-amber-200 rounded-lg cursor-pointer">
          <div className="w-6 h-6 flex items-center justify-center">
            <svg className="w-4 h-4 text-gray-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 8v13m0-13V6a2 2 0 112 2h-2zm0 0V5.5A2.5 2.5 0 109.5 8H12zm-7 4h14M5 12a2 2 0 110-4h14a2 2 0 110 4M5 12v7a2 2 0 002 2h10a2 2 0 002-2v-7" />
            </svg>
          </div>
          <span className="text-gray-600">Rewards</span>
        </div>
      </nav>

      {/* Multi-Mining App Section */}
      <div className="mt-8">
        <button className="w-full bg-green-500 text-white py-3 px-4 rounded-lg font-semibold mb-3">
          Multi-Mining App
        </button>
        <div className="flex space-x-2">
          <button className="flex-1 bg-gray-300 text-gray-700 py-2 px-3 rounded-lg text-sm flex items-center justify-center space-x-1">
            <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 10v6m0 0l-3-3m3 3l3-3m2 8H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z" />
            </svg>
            <span>Downloads</span>
          </button>
          <button className="flex-1 bg-gray-300 text-gray-700 py-2 px-3 rounded-lg text-sm">
            More
          </button>
        </div>
      </div>
    </div>
  );
};
