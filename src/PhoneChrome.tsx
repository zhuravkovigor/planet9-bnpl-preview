export function StatusBar() {
  return (
    <div className="shrink-0 flex items-center justify-between px-7 pt-4 pb-2 bg-white">
      <span className="text-sm font-semibold text-gray-900 tabular-nums">9:41</span>
      <div className="flex items-center gap-1.5">
        {/* Signal */}
        <svg width="17" height="11" viewBox="0 0 17 11" fill="none">
          <rect x="0" y="7" width="3" height="4" rx="0.7" fill="#111" />
          <rect x="4.5" y="5" width="3" height="6" rx="0.7" fill="#111" />
          <rect x="9" y="2.5" width="3" height="8.5" rx="0.7" fill="#111" />
          <rect x="13.5" y="0" width="3" height="11" rx="0.7" fill="#111" />
        </svg>
        {/* Wi-Fi */}
        <svg width="15" height="11" viewBox="0 0 15 11" fill="none">
          <path d="M7.5 1.5C10 1.5 12.3 2.4 14 4l-1.4 1.4C11.3 4.1 9.5 3.4 7.5 3.4S3.7 4.1 2.4 5.4L1 4C2.7 2.4 5 1.5 7.5 1.5z" fill="#111" />
          <path d="M7.5 5C9 5 10.4 5.6 11.4 6.6l-1.4 1.4C9.4 7.4 8.5 7 7.5 7s-1.9.4-2.5 1L3.6 6.6C4.6 5.6 6 5 7.5 5z" fill="#111" />
          <circle cx="7.5" cy="9.2" r="1.3" fill="#111" />
        </svg>
        {/* Battery */}
        <div className="flex items-center">
          <div className="relative w-6 h-3 rounded-[3px] border border-gray-900/40">
            <div className="absolute inset-0.5 rounded-[1.5px] bg-gray-900" style={{ width: '80%' }} />
          </div>
          <div className="w-0.5 h-1.5 bg-gray-900/40 rounded-r ml-px" />
        </div>
      </div>
    </div>
  )
}

export function HomeIndicator() {
  return (
    <div className="shrink-0 flex items-center justify-center pt-1 pb-1.5 bg-white">
      <div className="w-32 h-1 rounded-full bg-gray-900" />
    </div>
  )
}
