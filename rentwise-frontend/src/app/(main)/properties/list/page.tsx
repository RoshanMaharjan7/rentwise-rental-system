'use client'

import { Button } from '@/components/ui/button'
import { ArrowLeft } from 'lucide-react'
import React from 'react'
import Link from 'next/link'
import dynamic from 'next/dynamic';

const PropertyForm = dynamic(() => import('@/components/property/property-form'), {
  ssr: false,
});
const ListNewProperty = () => {
  return (
    <>
        <div className="flex items-center gap-2">
          <Button variant="outline" size="icon" asChild>
            <Link href="/properties">
              <ArrowLeft className="h-4 w-4" />
              <span className="sr-only">Back to Dashboard</span>
            </Link>
          </Button>
          <h1 className="text-2xl font-bold text-text-theme">Add New Property</h1>
        </div>
        <PropertyForm className='mt-8' />
    </>
  )
}

export default ListNewProperty