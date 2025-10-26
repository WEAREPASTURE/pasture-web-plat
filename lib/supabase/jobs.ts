import { createSupabaseClient } from '@/lib/supabase'

export interface Job {
  id?: string
  title: string
  description: string
  department: string
  location: string
  type: string
  featured: boolean
  created_at?: string
  updated_at?: string
}

// Get all jobs
export async function getAllJobs(): Promise<Job[]> {
  try {
    const supabase = createSupabaseClient()
    const { data, error } = await supabase
      .from('jobs')
      .select('*')
      .order('created_at', { ascending: false })

    if (error) throw error
    return data as Job[]
  } catch (error) {
    console.error('Error getting jobs:', error)
    throw error
  }
}

// Create a new job
export async function createJob(jobData: Omit<Job, 'id' | 'created_at' | 'updated_at'>): Promise<string> {
  try {
    const supabase = createSupabaseClient()
    const { data, error } = await supabase
      .from('jobs')
      .insert(jobData)
      .select('id')
      .single()

    if (error) throw error
    return data.id
  } catch (error) {
    console.error('Error creating job:', error)
    throw error
  }
}

// Update a job
export async function updateJob(jobId: string, jobData: Partial<Job>): Promise<void> {
  try {
    const supabase = createSupabaseClient()
    const { error } = await supabase
      .from('jobs')
      .update(jobData)
      .eq('id', jobId)

    if (error) throw error
  } catch (error) {
    console.error('Error updating job:', error)
    throw error
  }
}

// Delete a job
export async function deleteJob(jobId: string): Promise<void> {
  try {
    const supabase = createSupabaseClient()
    const { error } = await supabase
      .from('jobs')
      .delete()
      .eq('id', jobId)

    if (error) throw error
  } catch (error) {
    console.error('Error deleting job:', error)
    throw error
  }
}


