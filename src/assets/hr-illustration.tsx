export function HRIllustration({ className = '', ...props }) {
  return (
    <svg 
      width="400" 
      height="300" 
      viewBox="0 0 400 300" 
      fill="none" 
      xmlns="http://www.w3.org/2000/svg"
      className={className}
      {...props}
    >
      {/* Clean HR Management Illustration */}
      <defs>
        {/* Using theme's primary color */}
        <linearGradient id="primaryGradient" x1="0%" y1="0%" x2="100%" y2="100%">
          <stop offset="0%" style={{ stopColor: '#22c55e', stopOpacity: 1 }} />
          <stop offset="100%" style={{ stopColor: '#16a34a', stopOpacity: 1 }} />
        </linearGradient>
        <linearGradient id="lightGradient" x1="0%" y1="0%" x2="100%" y2="100%">
          <stop offset="0%" style={{ stopColor: '#22c55e', stopOpacity: 0.1 }} />
          <stop offset="100%" style={{ stopColor: '#16a34a', stopOpacity: 0.1 }} />
        </linearGradient>
      </defs>
      
      {/* White background */}
      <rect width="400" height="300" fill="white"/>
      
      {/* Main container */}
      <g transform="translate(50, 40)">
        
        {/* Central hub - simplified organization icon */}
        <g transform="translate(125, 80)">
          {/* Main building/hub */}
          <rect x="0" y="0" width="50" height="60" fill="url(#primaryGradient)" rx="8" opacity="0.9"/>
          {/* Windows */}
          <rect x="8" y="12" width="8" height="8" fill="white" opacity="0.8" rx="2"/>
          <rect x="22" y="12" width="8" height="8" fill="white" opacity="0.8" rx="2"/>
          <rect x="34" y="12" width="8" height="8" fill="white" opacity="0.8" rx="2"/>
          <rect x="8" y="28" width="8" height="8" fill="white" opacity="0.8" rx="2"/>
          <rect x="22" y="28" width="8" height="8" fill="white" opacity="0.8" rx="2"/>
          <rect x="34" y="28" width="8" height="8" fill="white" opacity="0.8" rx="2"/>
          {/* Door */}
          <rect x="18" y="44" width="14" height="16" fill="white" opacity="0.9" rx="2"/>
        </g>
        
        {/* People around the organization - simplified circles */}
        {/* Person 1 - Top Left */}
        <g transform="translate(50, 50)">
          <circle cx="15" cy="15" r="12" fill="url(#lightGradient)" stroke="#22c55e" strokeWidth="2"/>
          <circle cx="15" cy="12" r="4" fill="#22c55e"/>
          <path d="M8 22c0-2 1.5-3.5 3.5-3.5h7c2 0 3.5 1.5 3.5 3.5" stroke="#22c55e" strokeWidth="2" fill="none"/>
          {/* Connection line */}
          <line x1="27" y1="22" x2="70" y2="45" stroke="#22c55e" strokeWidth="1.5" strokeDasharray="8,4" opacity="0.6"/>
        </g>
        
        {/* Person 2 - Top Right */}
        <g transform="translate(200, 50)">
          <circle cx="15" cy="15" r="12" fill="url(#lightGradient)" stroke="#22c55e" strokeWidth="2"/>
          <circle cx="15" cy="12" r="4" fill="#22c55e"/>
          <path d="M8 22c0-2 1.5-3.5 3.5-3.5h7c2 0 3.5 1.5 3.5 3.5" stroke="#22c55e" strokeWidth="2" fill="none"/>
          {/* Connection line */}
          <line x1="3" y1="22" x2="-30" y2="45" stroke="#22c55e" strokeWidth="1.5" strokeDasharray="8,4" opacity="0.6"/>
        </g>
        
        {/* Person 3 - Bottom Left */}
        <g transform="translate(50, 150)">
          <circle cx="15" cy="15" r="12" fill="url(#lightGradient)" stroke="#22c55e" strokeWidth="2"/>
          <circle cx="15" cy="12" r="4" fill="#22c55e"/>
          <path d="M8 22c0-2 1.5-3.5 3.5-3.5h7c2 0 3.5 1.5 3.5 3.5" stroke="#22c55e" strokeWidth="2" fill="none"/>
          {/* Connection line */}
          <line x1="27" y1="8" x2="70" y2="-25" stroke="#22c55e" strokeWidth="1.5" strokeDasharray="8,4" opacity="0.6"/>
        </g>
        
        {/* Person 4 - Bottom Right */}
        <g transform="translate(200, 150)">
          <circle cx="15" cy="15" r="12" fill="url(#lightGradient)" stroke="#22c55e" strokeWidth="2"/>
          <circle cx="15" cy="12" r="4" fill="#22c55e"/>
          <path d="M8 22c0-2 1.5-3.5 3.5-3.5h7c2 0 3.5 1.5 3.5 3.5" stroke="#22c55e" strokeWidth="2" fill="none"/>
          {/* Connection line */}
          <line x1="3" y1="8" x2="-30" y2="-25" stroke="#22c55e" strokeWidth="1.5" strokeDasharray="8,4" opacity="0.6"/>
        </g>
        
        {/* Clean analytics icon */}
        <g transform="translate(260, 80)">
          <rect x="0" y="0" width="40" height="30" fill="white" stroke="#22c55e" strokeWidth="1.5" rx="6"/>
          {/* Chart bars */}
          <rect x="6" y="20" width="4" height="4" fill="#22c55e"/>
          <rect x="12" y="16" width="4" height="8" fill="#22c55e"/>
          <rect x="18" y="12" width="4" height="12" fill="#22c55e"/>
          <rect x="24" y="8" width="4" height="16" fill="#22c55e"/>
          <rect x="30" y="14" width="4" height="10" fill="#22c55e"/>
        </g>
        
        {/* Clean calendar icon */}
        <g transform="translate(10, 80)">
          <rect x="0" y="0" width="30" height="30" fill="white" stroke="#22c55e" strokeWidth="1.5" rx="6"/>
          {/* Calendar header */}
          <rect x="0" y="0" width="30" height="8" fill="#22c55e" rx="6"/>
          {/* Calendar rings */}
          <circle cx="8" cy="4" r="1" fill="white"/>
          <circle cx="22" cy="4" r="1" fill="white"/>
          {/* Calendar dots */}
          <circle cx="8" cy="16" r="1.5" fill="#22c55e" opacity="0.5"/>
          <circle cx="15" cy="16" r="1.5" fill="#22c55e"/>
          <circle cx="22" cy="16" r="1.5" fill="#22c55e" opacity="0.5"/>
          <circle cx="8" cy="22" r="1.5" fill="#22c55e" opacity="0.5"/>
          <circle cx="15" cy="22" r="1.5" fill="#22c55e" opacity="0.5"/>
          <circle cx="22" cy="22" r="1.5" fill="#22c55e" opacity="0.5"/>
        </g>
        
        {/* Clean document icon */}
        <g transform="translate(260, 130)">
          <rect x="0" y="0" width="24" height="32" fill="white" stroke="#22c55e" strokeWidth="1.5" rx="3"/>
          {/* Folded corner */}
          <polygon points="16,0 24,8 16,8" fill="#22c55e" opacity="0.2"/>
          {/* Text lines */}
          <rect x="4" y="12" width="12" height="1" fill="#22c55e" opacity="0.6"/>
          <rect x="4" y="16" width="10" height="1" fill="#22c55e" opacity="0.6"/>
          <rect x="4" y="20" width="14" height="1" fill="#22c55e" opacity="0.6"/>
          <rect x="4" y="24" width="8" height="1" fill="#22c55e" opacity="0.6"/>
        </g>
        
        {/* Clean team icon */}
        <g transform="translate(10, 130)">
          <rect x="0" y="0" width="30" height="30" fill="white" stroke="#22c55e" strokeWidth="1.5" rx="6"/>
          {/* Three people simplified */}
          <circle cx="9" cy="12" r="3" fill="#22c55e" opacity="0.8"/>
          <circle cx="15" cy="10" r="3" fill="#22c55e"/>
          <circle cx="21" cy="12" r="3" fill="#22c55e" opacity="0.8"/>
          {/* Bodies */}
          <rect x="6" y="18" width="6" height="6" fill="#22c55e" opacity="0.8" rx="3"/>
          <rect x="12" y="16" width="6" height="8" fill="#22c55e" rx="3"/>
          <rect x="18" y="18" width="6" height="6" fill="#22c55e" opacity="0.8" rx="3"/>
        </g>
        
      </g>
      
      {/* Clean title */}
      <text x="200" y="270" textAnchor="middle" fontFamily="system-ui, sans-serif" fontSize="18" fontWeight="600" fill="#374151">
        HR Management System
      </text>
    </svg>
  )
}

export default HRIllustration 