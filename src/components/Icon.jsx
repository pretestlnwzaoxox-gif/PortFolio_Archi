const paths = {
  project: 'M8 7l-5 5 5 5M16 7l5 5-5 5M14 4l-4 16',
  competition: 'M7 4h10v5a5 5 0 0 1-10 0zM7 6H4c0 3 1 4.500 3.300 4.700M17 6h3c0 3-1 4.500-3.300 4.700M12 14v4M8 20h8',
  certificate: 'M12 14a5 5 0 1 0 0-10 5 5 0 0 0 0 10zM9 13l-1.500 7 4.500-2.500 4.500 2.500L15 13',
  search: 'M11 18a7 7 0 1 0 0-14 7 7 0 0 0 0 14zM16 16l5 5',
  snow: 'M12 3v18M4.200 7.500l15.600 9M19.800 7.500l-15.600 9M9.500 4.500 12 7l2.500-2.500M9.500 19.500 12 17l2.500 2.500',
  overview: 'M4 5h6a2 2 0 0 1 2 2v13a2 2 0 0 0-2-2H4zM20 5h-6a2 2 0 0 0-2 2v13a2 2 0 0 1 2-2h6z',
}

export default function Icon({ name }) {
  return (
    <svg className="icon" viewBox="0 0 24 24" aria-hidden="true" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinejoin="round" strokeLinecap="round">
      <path d={paths[name]} />
    </svg>
  )
}
