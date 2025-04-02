import { ArrowLeft } from 'lucide-react'
import { Button } from '@/components/ui/button'
import Link from 'next/link'
import React from 'react'
import DetailSection from '@/components/property/detail-page/DetailSection'


// PropertyDetailsPage component is used to display the property details on the detail page
const PropertyDetailsPage = async ({
  params,
}: {
  params: Promise<{ id: string }>;
}) => {
  // Get the property id from the url
  const { id } = await params;
  return (
    <main className='max-w-[1400px] px-4 sm:px-8 py-8 mx-auto font-poppins'>
         <section className="mb-6">
          <Button variant="outline" size="sm" asChild>
            <Link href="/properties">
              <ArrowLeft className="mr-2 h-4 w-4" />
              Back to Properties
            </Link>
          </Button>
        </section>
        <DetailSection propertyId={id} />
    </main>
  )
}

export default PropertyDetailsPage