export default function Loader() {
  return (
    <div className="flex items-center justify-center h-screen bg-gray-100">
      <div className="flex flex-col items-center gap-4">
        
        {/* Spinner */}
        <div className="w-14 h-14 border-4 border-gray-300 border-t-gray-900 rounded-full animate-spin"></div>
        <div className="w-14 h-14 border-4 border-gray-200 border-t-blue-600 rounded-full animate-spin shadow-lg"></div>
        <div className="w-14 h-14 border-4 border-gray-100 border-t-black rounded-full animate-spin"></div>
        <div className="w-14 h-14 border-4 border-white/20 border-t-purple-500 rounded-full animate-spin shadow-[0_0_20px_rgba(168,85,247,0.5)]"></div>
                <div className="w-14 h-14  border-4 shadow-[0_0_10px_rgba(117,111,110,0.5)] border-gray-100/20  border-t-gray-800 animate-spin rounded-full "></div>

        {/* Text */}
        <p className="text-sm text-gray-600 tracking-wide">
          Loading, please wait...
        </p>

      </div>
    </div>
  );
}