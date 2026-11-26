export type Json =
  | string
  | number
  | boolean
  | null
  | { [key: string]: Json | undefined }
  | Json[]

export type Database = {
  // Allows to automatically instantiate createClient with right options
  // instead of createClient<Database, { PostgrestVersion: 'XX' }>(URL, KEY)
  __InternalSupabase: {
    PostgrestVersion: "14.1"
  }
  public: {
    Tables: {
      brand_applications: {
        Row: {
          brand_name: string
          brand_slug: string
          category: string | null
          contact_name: string
          country: string | null
          created_at: string
          email: string
          id: string
          markets: string | null
          notes: string | null
          phone: string | null
          portal_token: string
          product_count: number | null
          status: string
        }
        Insert: {
          brand_name: string
          brand_slug: string
          category?: string | null
          contact_name: string
          country?: string | null
          created_at?: string
          email: string
          id?: string
          markets?: string | null
          notes?: string | null
          phone?: string | null
          portal_token?: string
          product_count?: number | null
          status?: string
        }
        Update: {
          brand_name?: string
          brand_slug?: string
          category?: string | null
          contact_name?: string
          country?: string | null
          created_at?: string
          email?: string
          id?: string
          markets?: string | null
          notes?: string | null
          phone?: string | null
          portal_token?: string
          product_count?: number | null
          status?: string
        }
        Relationships: []
      }
      brand_slugs: {
        Row: {
          created_at: string
          slug: string
        }
        Insert: {
          created_at?: string
          slug: string
        }
        Update: {
          created_at?: string
          slug?: string
        }
        Relationships: []
      }
      custom_order_requests: {
        Row: {
          category: string
          created_at: string
          description: string
          email: string
          id: string
          name: string
          phone: string | null
          quantity: number | null
          reference_notes: string | null
        }
        Insert: {
          category: string
          created_at?: string
          description: string
          email: string
          id?: string
          name: string
          phone?: string | null
          quantity?: number | null
          reference_notes?: string | null
        }
        Update: {
          category?: string
          created_at?: string
          description?: string
          email?: string
          id?: string
          name?: string
          phone?: string | null
          quantity?: number | null
          reference_notes?: string | null
        }
        Relationships: []
      }
      intake_step_events: {
        Row: {
          action: string
          created_at: string
          id: string
          metadata: Json
          session_id: string
          step: number
          step_label: string | null
          wizard: string
        }
        Insert: {
          action: string
          created_at?: string
          id?: string
          metadata?: Json
          session_id: string
          step: number
          step_label?: string | null
          wizard: string
        }
        Update: {
          action?: string
          created_at?: string
          id?: string
          metadata?: Json
          session_id?: string
          step?: number
          step_label?: string | null
          wizard?: string
        }
        Relationships: []
      }
      manufacturer_leads: {
        Row: {
          category: string | null
          company: string
          created_at: string
          email: string
          id: string
          message: string | null
          name: string
          phone: string | null
        }
        Insert: {
          category?: string | null
          company: string
          created_at?: string
          email: string
          id?: string
          message?: string | null
          name: string
          phone?: string | null
        }
        Update: {
          category?: string | null
          company?: string
          created_at?: string
          email?: string
          id?: string
          message?: string | null
          name?: string
          phone?: string | null
        }
        Relationships: []
      }
      page_events: {
        Row: {
          created_at: string
          event_type: string
          id: string
          metadata: Json | null
          page: string
          session_id: string
        }
        Insert: {
          created_at?: string
          event_type: string
          id?: string
          metadata?: Json | null
          page: string
          session_id: string
        }
        Update: {
          created_at?: string
          event_type?: string
          id?: string
          metadata?: Json | null
          page?: string
          session_id?: string
        }
        Relationships: []
      }
      pipeline_leads: {
        Row: {
          assets: string[]
          budget_band: string | null
          company_name: string
          contact_name: string
          country: string | null
          created_at: string
          email: string
          id: string
          monthly_capacity: string | null
          notes: string | null
          owner_note: string | null
          phone: string | null
          pipeline_sources: string[]
          price_point: string | null
          product_category: string | null
          readiness_score: number
          readiness_tier: string
          source_path: string | null
          stage: string
          target_markets: string[]
          timeline: string | null
          updated_at: string
        }
        Insert: {
          assets?: string[]
          budget_band?: string | null
          company_name: string
          contact_name: string
          country?: string | null
          created_at?: string
          email: string
          id?: string
          monthly_capacity?: string | null
          notes?: string | null
          owner_note?: string | null
          phone?: string | null
          pipeline_sources?: string[]
          price_point?: string | null
          product_category?: string | null
          readiness_score?: number
          readiness_tier?: string
          source_path?: string | null
          stage?: string
          target_markets?: string[]
          timeline?: string | null
          updated_at?: string
        }
        Update: {
          assets?: string[]
          budget_band?: string | null
          company_name?: string
          contact_name?: string
          country?: string | null
          created_at?: string
          email?: string
          id?: string
          monthly_capacity?: string | null
          notes?: string | null
          owner_note?: string | null
          phone?: string | null
          pipeline_sources?: string[]
          price_point?: string | null
          product_category?: string | null
          readiness_score?: number
          readiness_tier?: string
          source_path?: string | null
          stage?: string
          target_markets?: string[]
          timeline?: string | null
          updated_at?: string
        }
        Relationships: []
      }
      product_templates: {
        Row: {
          brand: string
          brand_slug: string | null
          brand_story: string
          brand_values: string[]
          category: string
          created_at: string
          espr_durability: number
          espr_durability_detail: string
          espr_energy_efficiency: number
          espr_energy_efficiency_detail: string
          espr_overall_score: number
          espr_recyclability: number
          espr_recyclability_detail: string
          espr_repairability: number
          espr_repairability_detail: string
          hero_image: string
          id: string
          materials: Json
          name: string
          origin: string
          shopify_product_id: string | null
          sku: string
        }
        Insert: {
          brand: string
          brand_slug?: string | null
          brand_story: string
          brand_values?: string[]
          category: string
          created_at?: string
          espr_durability?: number
          espr_durability_detail?: string
          espr_energy_efficiency?: number
          espr_energy_efficiency_detail?: string
          espr_overall_score?: number
          espr_recyclability?: number
          espr_recyclability_detail?: string
          espr_repairability?: number
          espr_repairability_detail?: string
          hero_image: string
          id: string
          materials?: Json
          name: string
          origin: string
          shopify_product_id?: string | null
          sku: string
        }
        Update: {
          brand?: string
          brand_slug?: string | null
          brand_story?: string
          brand_values?: string[]
          category?: string
          created_at?: string
          espr_durability?: number
          espr_durability_detail?: string
          espr_energy_efficiency?: number
          espr_energy_efficiency_detail?: string
          espr_overall_score?: number
          espr_recyclability?: number
          espr_recyclability_detail?: string
          espr_repairability?: number
          espr_repairability_detail?: string
          hero_image?: string
          id?: string
          materials?: Json
          name?: string
          origin?: string
          shopify_product_id?: string | null
          sku?: string
        }
        Relationships: []
      }
      product_units: {
        Row: {
          created_at: string
          first_owner: string | null
          id: string
          manufactured_date: string
          notes: string | null
          origin: string | null
          serial_number: string
          tag_id: string
          template_id: string
          verified: boolean
        }
        Insert: {
          created_at?: string
          first_owner?: string | null
          id?: string
          manufactured_date?: string
          notes?: string | null
          origin?: string | null
          serial_number: string
          tag_id: string
          template_id: string
          verified?: boolean
        }
        Update: {
          created_at?: string
          first_owner?: string | null
          id?: string
          manufactured_date?: string
          notes?: string | null
          origin?: string | null
          serial_number?: string
          tag_id?: string
          template_id?: string
          verified?: boolean
        }
        Relationships: [
          {
            foreignKeyName: "product_units_template_id_fkey"
            columns: ["template_id"]
            isOneToOne: false
            referencedRelation: "product_templates"
            referencedColumns: ["id"]
          },
        ]
      }
      prospectus_leads: {
        Row: {
          created_at: string
          email: string
          id: string
          name: string | null
          owner_note: string | null
          path_slugs: string[]
          question: string
          role: string
          stage: string
        }
        Insert: {
          created_at?: string
          email: string
          id?: string
          name?: string | null
          owner_note?: string | null
          path_slugs?: string[]
          question: string
          role: string
          stage?: string
        }
        Update: {
          created_at?: string
          email?: string
          id?: string
          name?: string | null
          owner_note?: string | null
          path_slugs?: string[]
          question?: string
          role?: string
          stage?: string
        }
        Relationships: []
      }
      venture_applications: {
        Row: {
          company: string
          created_at: string
          current_export_channels: string | null
          email: string
          id: string
          monthly_capacity_usd: number | null
          name: string
          product_category: string | null
          why: string | null
        }
        Insert: {
          company: string
          created_at?: string
          current_export_channels?: string | null
          email: string
          id?: string
          monthly_capacity_usd?: number | null
          name: string
          product_category?: string | null
          why?: string | null
        }
        Update: {
          company?: string
          created_at?: string
          current_export_channels?: string | null
          email?: string
          id?: string
          monthly_capacity_usd?: number | null
          name?: string
          product_category?: string | null
          why?: string | null
        }
        Relationships: []
      }
      waitlist_signups: {
        Row: {
          contact_type: string
          contact_value: string
          created_at: string
          id: string
          source: string
        }
        Insert: {
          contact_type: string
          contact_value: string
          created_at?: string
          id?: string
          source?: string
        }
        Update: {
          contact_type?: string
          contact_value?: string
          created_at?: string
          id?: string
          source?: string
        }
        Relationships: []
      }
    }
    Views: {
      [_ in never]: never
    }
    Functions: {
      [_ in never]: never
    }
    Enums: {
      [_ in never]: never
    }
    CompositeTypes: {
      [_ in never]: never
    }
  }
}

type DatabaseWithoutInternals = Omit<Database, "__InternalSupabase">

type DefaultSchema = DatabaseWithoutInternals[Extract<keyof Database, "public">]

export type Tables<
  DefaultSchemaTableNameOrOptions extends
    | keyof (DefaultSchema["Tables"] & DefaultSchema["Views"])
    | { schema: keyof DatabaseWithoutInternals },
  TableName extends (DefaultSchemaTableNameOrOptions extends {
    schema: keyof DatabaseWithoutInternals
  }
    ? keyof (DatabaseWithoutInternals[DefaultSchemaTableNameOrOptions["schema"]]["Tables"] &
        DatabaseWithoutInternals[DefaultSchemaTableNameOrOptions["schema"]]["Views"])
    : never) = never,
> = DefaultSchemaTableNameOrOptions extends {
  schema: keyof DatabaseWithoutInternals
}
  ? (DatabaseWithoutInternals[DefaultSchemaTableNameOrOptions["schema"]]["Tables"] &
      DatabaseWithoutInternals[DefaultSchemaTableNameOrOptions["schema"]]["Views"])[TableName] extends {
      Row: infer R
    }
    ? R
    : never
  : DefaultSchemaTableNameOrOptions extends keyof (DefaultSchema["Tables"] &
        DefaultSchema["Views"])
    ? (DefaultSchema["Tables"] &
        DefaultSchema["Views"])[DefaultSchemaTableNameOrOptions] extends {
        Row: infer R
      }
      ? R
      : never
    : never

export type TablesInsert<
  DefaultSchemaTableNameOrOptions extends
    | keyof DefaultSchema["Tables"]
    | { schema: keyof DatabaseWithoutInternals },
  TableName extends (DefaultSchemaTableNameOrOptions extends {
    schema: keyof DatabaseWithoutInternals
  }
    ? keyof DatabaseWithoutInternals[DefaultSchemaTableNameOrOptions["schema"]]["Tables"]
    : never) = never,
> = DefaultSchemaTableNameOrOptions extends {
  schema: keyof DatabaseWithoutInternals
}
  ? DatabaseWithoutInternals[DefaultSchemaTableNameOrOptions["schema"]]["Tables"][TableName] extends {
      Insert: infer I
    }
    ? I
    : never
  : DefaultSchemaTableNameOrOptions extends keyof DefaultSchema["Tables"]
    ? DefaultSchema["Tables"][DefaultSchemaTableNameOrOptions] extends {
        Insert: infer I
      }
      ? I
      : never
    : never

export type TablesUpdate<
  DefaultSchemaTableNameOrOptions extends
    | keyof DefaultSchema["Tables"]
    | { schema: keyof DatabaseWithoutInternals },
  TableName extends (DefaultSchemaTableNameOrOptions extends {
    schema: keyof DatabaseWithoutInternals
  }
    ? keyof DatabaseWithoutInternals[DefaultSchemaTableNameOrOptions["schema"]]["Tables"]
    : never) = never,
> = DefaultSchemaTableNameOrOptions extends {
  schema: keyof DatabaseWithoutInternals
}
  ? DatabaseWithoutInternals[DefaultSchemaTableNameOrOptions["schema"]]["Tables"][TableName] extends {
      Update: infer U
    }
    ? U
    : never
  : DefaultSchemaTableNameOrOptions extends keyof DefaultSchema["Tables"]
    ? DefaultSchema["Tables"][DefaultSchemaTableNameOrOptions] extends {
        Update: infer U
      }
      ? U
      : never
    : never

export type Enums<
  DefaultSchemaEnumNameOrOptions extends
    | keyof DefaultSchema["Enums"]
    | { schema: keyof DatabaseWithoutInternals },
  EnumName extends (DefaultSchemaEnumNameOrOptions extends {
    schema: keyof DatabaseWithoutInternals
  }
    ? keyof DatabaseWithoutInternals[DefaultSchemaEnumNameOrOptions["schema"]]["Enums"]
    : never) = never,
> = DefaultSchemaEnumNameOrOptions extends {
  schema: keyof DatabaseWithoutInternals
}
  ? DatabaseWithoutInternals[DefaultSchemaEnumNameOrOptions["schema"]]["Enums"][EnumName]
  : DefaultSchemaEnumNameOrOptions extends keyof DefaultSchema["Enums"]
    ? DefaultSchema["Enums"][DefaultSchemaEnumNameOrOptions]
    : never

export type CompositeTypes<
  PublicCompositeTypeNameOrOptions extends
    | keyof DefaultSchema["CompositeTypes"]
    | { schema: keyof DatabaseWithoutInternals },
  CompositeTypeName extends (PublicCompositeTypeNameOrOptions extends {
    schema: keyof DatabaseWithoutInternals
  }
    ? keyof DatabaseWithoutInternals[PublicCompositeTypeNameOrOptions["schema"]]["CompositeTypes"]
    : never) = never,
> = PublicCompositeTypeNameOrOptions extends {
  schema: keyof DatabaseWithoutInternals
}
  ? DatabaseWithoutInternals[PublicCompositeTypeNameOrOptions["schema"]]["CompositeTypes"][CompositeTypeName]
  : PublicCompositeTypeNameOrOptions extends keyof DefaultSchema["CompositeTypes"]
    ? DefaultSchema["CompositeTypes"][PublicCompositeTypeNameOrOptions]
    : never

export const Constants = {
  public: {
    Enums: {},
  },
} as const
