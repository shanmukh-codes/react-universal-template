import { useQuery } from '@tanstack/react-query'
import { api } from '../services/api'

// Replace with your actual API response type
interface Post {
  id: number
  title: string
  body: string
}

// Example React Query hook — duplicate this pattern for each resource
export function useExamplePosts() {
  return useQuery({
    queryKey: ['posts'],
    queryFn: () => api.get<Post[]>('/posts'),
  })
}
