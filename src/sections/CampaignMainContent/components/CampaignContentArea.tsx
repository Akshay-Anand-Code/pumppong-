export const CampaignContentArea = () => {
  return (
    <div className="flex-1 p-[30px] flex items-center justify-center">
      <div className="p-[80px_60px] max-w-[900px] w-full text-center">
        <div className="border-[4px] border-gray-700 rounded-2xl p-[30px] bg-amber-100 mx-auto mb-[40px] inline-block shadow-lg">
          <div className="w-[340px] h-[340px] bg-amber-200 border-[4px] border-amber-400 rounded-full flex items-center justify-center overflow-hidden mx-auto">
            <svg className="w-[120px] h-auto" viewBox="0 0 640 512" fill="#6b5b9e">
              <path d="M192 64C86 64 0 150 0 256S86 448 192 448H448c106 0 192-86 192-192s-86-192-192-192H192zM496 248c-22.1 0-40-17.9-40-40s17.9-40 40-40s40 17.9 40 40s-17.9 40-40 40zm-24 56c0 22.1-17.9 40-40 40s-40-17.9-40-40s17.9-40 40-40s40 17.9 40 40zM168 200c0-13.3 10.7-24 24-24s24 10.7 24 24v32h32c13.3 0 24 10.7 24 24s-10.7 24-24 24H216v32c0 13.3-10.7 24-24 24s-24-10.7-24-24V280H136c-13.3 0-24-10.7-24-24s10.7-24 24-24h32V200z"/>
            </svg>
          </div>
        </div>
        <h1 className="text-[40px] font-semibold text-gray-800 tracking-[-0.5px]">
          Stay tuned for more
        </h1>
      </div>
    </div>
  );
};
