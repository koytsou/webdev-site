export interface Database {
  public: {
    Tables: {
      client_requests: {
        Row: {
          id: string
          created_at: string
          full_name: string
          email: string
          phone: string | null
          company: string | null
          website_type: string
          budget: string
          deadline: string
          description: string
          file_url: string | null
          contact_method: string
          locale: string
          status: string
          ip_hash: string | null
          user_agent: string | null
        }
        Insert: {
          id?: string
          created_at?: string
          full_name: string
          email: string
          phone?: string | null
          company?: string | null
          website_type: string
          budget: string
          deadline: string
          description: string
          file_url?: string | null
          contact_method: string
          locale?: string
          status?: string
          ip_hash?: string | null
          user_agent?: string | null
        }
        Update: Partial<Database['public']['Tables']['client_requests']['Insert']>
      }
    }
  }
}
