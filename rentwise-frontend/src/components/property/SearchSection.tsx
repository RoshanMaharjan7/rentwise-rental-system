import React, { useEffect, useState } from 'react'
import { Filters } from './SearchFilters'
import { Input } from '../ui/input';
import { Button } from '../ui/button';
import { Search } from 'lucide-react';

const popularSearches = [
    {
        id: 1,
        name: "1 BHK",
    },
    {
        id: 2,
        name: "2 BHK",
    },
    {
        id: 3,
        name: "3 BHK",
    },
    {
        id: 4,
        name: "4 BHK",
    },
    
]

// SearchSection component
const SearchSection = ({
    setFilters,
    filters,
}:{
    setFilters: (filters: Filters) => void;
    filters: Filters;
}) => {
    // State for input value
    const [inputValue, setInputValue] = useState<string>("");

    // Handle input change
    const handleInputChange = (e: React.ChangeEvent<HTMLInputElement>) => {
        setInputValue(e.target.value);
    }

    // Handle search
    const handleSearch = () => {
        setFilters({
            ...filters,
            searchTerm: inputValue,
        });
    }

    useEffect(() => {
        setInputValue(filters.searchTerm);
    }, [filters.searchTerm]);   
    
    
  return (
    <section className='bg-[#457B9D33] rounded-md shadow-md p-4 font-poppins'>
        <div className='flex gap-2 md:gap-6 items-center'>
            <span className='w-full relative'>
                <Search className='w-5 h-5 text-gray-400 absolute left-3 md:left-5 top-1/2 -translate-y-1/2' />
                <Input
                    placeholder='Search for properties...'
                    value={inputValue}
                    onChange={handleInputChange}
                    className='w-full pl-10 md:pl-16 bg-white py-5 rounded-lg  placeholder:text-gray-400'
            />
            </span>
           
            <Button
                onClick={handleSearch}
                className=' py-5 px-8  rounded-lg'
            >
                Search
            </Button>
        </div>

        <div className='flex flex-col md:flex-row gap-x-4 gap-y-2 items-center mt-4'>
            <p className='text-sm sm:text-lg font-semibold'>Popular Searches: </p>
            <div className='flex gap-2'>
                {popularSearches.map((search) => (
                    <Button key={search.id} 
                        onClick={() => setFilters({
                            ...filters,
                            searchTerm: search.name,
                        })}
                        variant='outline' className='text-sm sm:text-base rounded-full px-3 py-1 h-fit'>
                        {search.name}
                    </Button>
                ))}
            </div>
        </div>
    </section>
  )
}

export default SearchSection