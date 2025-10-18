export const SidebarNav = () => {
  return (
    <div className="flex-1 p-6">
      <nav className="space-y-4">
        {/* Overview - Active */}
        <div className="flex items-center space-x-3 p-3 bg-amber-300 rounded-lg">
          <div className="w-6 h-6 bg-amber-400 rounded flex items-center justify-center">
            <svg className="w-4 h-4 text-gray-800" fill="currentColor" viewBox="0 0 24 24">
              <path d="M3 3h7v7H3V3zm0 11h7v7H3v-7zm11-11h7v7h-7V3zm0 11h7v7h-7v-7z"/>
            </svg>
          </div>
          <span className="font-semibold text-gray-800">Overview</span>
        </div>

        {/* Derivatives */}
        <div className="flex items-center justify-between p-3 hover:bg-amber-200 rounded-lg cursor-pointer">
          <div className="flex items-center space-x-3">
            <div className="w-6 h-6 flex items-center justify-center">
              <svg className="w-4 h-4 text-gray-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 7l5 5m0 0l-5 5m5-5H6" />
              </svg>
            </div>
            <span className="text-gray-600">Derivatives</span>
          </div>
          <svg className="w-4 h-4 text-gray-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 9l-7 7-7-7" />
          </svg>
        </div>

        {/* Bridge */}
        <div className="flex items-center space-x-3 p-3 hover:bg-amber-200 rounded-lg cursor-pointer">
          <div className="w-6 h-6 flex items-center justify-center">
            <svg className="w-4 h-4 text-gray-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13.828 10.172a4 4 0 00-5.656 0l-4 4a4 4 0 105.656 5.656l1.102-1.101m-.758-4.899a4 4 0 005.656 0l4-4a4 4 0 00-5.656-5.656l-1.1 1.1" />
            </svg>
          </div>
          <span className="text-gray-600">Bridge</span>
        </div>

        {/* Swap */}
        <div className="flex items-center space-x-3 p-3 hover:bg-amber-200 rounded-lg cursor-pointer">
          <div className="w-6 h-6 flex items-center justify-center">
            <svg className="w-4 h-4 text-gray-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M8 7h12m0 0l-4-4m4 4l-4 4m0 6H4m0 0l4 4m-4-4l4-4" />
            </svg>
          </div>
          <span className="text-gray-600">Swap</span>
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
    </div>
  );
};
