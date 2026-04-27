interface Planet9LogoProps {
  small?: boolean
}

export default function Planet9Logo({ small }: Planet9LogoProps) {
  if (small) {
    return (
      <span className="font-bold text-xs tracking-tight" style={{ color: '#232A36' }}>
        planet9
      </span>
    )
  }

  return (
    <div
      className="px-2.5 py-1.5 rounded-lg"
      style={{ backgroundColor: '#232A36' }}
    >
      <span className="text-white text-xs font-bold tracking-tight">planet9</span>
    </div>
  )
}
