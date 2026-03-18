export default function Loading() {
  return (
    <div className="space-y-4">
      {[1,2,3,4].map(i => (
        <div key={i} className="bg-white rounded-lg p-4 animate-pulse">
          <div className="h-4 bg-gray-200 rounded w-3/4 mb-2" />
          <div className="h-3 bg-gray-200 rounded w-1/2" />
        </div>
      ))}
    </div>
  )
}
