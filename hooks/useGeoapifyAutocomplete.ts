import { useState, useEffect, useRef } from 'react'

interface AddressSuggestion {
  formatted_address: string
  house_number?: string
  street: string
  postcode: string
  city: string
  country: string
  lat: number
  lon: number
}

interface UseGeoapifyAutocompleteProps {
  apiKey: string
  onAddressSelected?: (address: AddressSuggestion) => void
  countryCode?: string
  debounceMs?: number
}

export const useGeoapifyAutocomplete = ({
  apiKey,
  onAddressSelected,
  countryCode = 'GB',
  debounceMs = 300
}: UseGeoapifyAutocompleteProps) => {
  const [suggestions, setSuggestions] = useState<AddressSuggestion[]>([])
  const [isLoading, setIsLoading] = useState(false)
  const [showSuggestions, setShowSuggestions] = useState(false)
  const debounceRef = useRef<NodeJS.Timeout>()

  const searchAddresses = async (query: string) => {
    if (!query || query.length < 3) {
      setSuggestions([])
      setShowSuggestions(false)
      return
    }

    setIsLoading(true)
    
    try {
      const response = await fetch(
        `https://api.geoapify.com/v1/geocode/autocomplete?text=${encodeURIComponent(query)}&apiKey=${apiKey}&limit=5`
      )
      
      if (response.ok) {
        const data = await response.json()
        const addressSuggestions: AddressSuggestion[] = data.features.map((feature: any) => ({
          formatted_address: feature.properties.formatted,
          house_number: feature.properties.housenumber,
          street: feature.properties.street,
          postcode: feature.properties.postcode,
          city: feature.properties.city,
          country: feature.properties.country,
          lat: feature.geometry.coordinates[1],
          lon: feature.geometry.coordinates[0]
        }))
        
        setSuggestions(addressSuggestions)
        setShowSuggestions(true)
      } else {
        console.error('Geoapify API error:', response.status)
        setSuggestions([])
      }
    } catch (error) {
      console.error('Error fetching address suggestions:', error)
      setSuggestions([])
    } finally {
      setIsLoading(false)
    }
  }

  const handleInputChange = (value: string) => {
    // Clear previous debounce
    if (debounceRef.current) {
      clearTimeout(debounceRef.current)
    }

    // Set new debounce
    debounceRef.current = setTimeout(() => {
      searchAddresses(value)
    }, debounceMs)
  }

  const selectAddress = (address: AddressSuggestion) => {
    setShowSuggestions(false)
    setSuggestions([])
    if (onAddressSelected) {
      onAddressSelected(address)
    }
  }

  const hideSuggestions = () => {
    setShowSuggestions(false)
  }

  // Cleanup debounce on unmount
  useEffect(() => {
    return () => {
      if (debounceRef.current) {
        clearTimeout(debounceRef.current)
      }
    }
  }, [])

  return {
    suggestions,
    isLoading,
    showSuggestions,
    setShowSuggestions,
    handleInputChange,
    selectAddress,
    hideSuggestions
  }
}
