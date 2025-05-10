import { LoaderCircle } from 'lucide-react'
import React from 'react'

const LoadingPage = () => {
  return (
    <div className="flex items-center justify-center w-full h-[80vh]">
    <LoaderCircle className="h-20 w-20 animate-spin text-muted-foreground" />
  </div>
  )
}

export default LoadingPage