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
    PostgrestVersion: "14.17"
  }
  public: {
    Tables: {
      active_sessions: {
        Row: {
          created_at: string
          session_id: string
          user_id: string
        }
        ComputedFields: never
        Insert: {
          created_at?: string
          session_id: string
          user_id: string
        }
        Update: {
          created_at?: string
          session_id?: string
          user_id?: string
        }
        Relationships: []
      }
      ai_cache: {
        Row: {
          cache_key: string
          content: string
          created_at: string
          kind: string
        }
        ComputedFields: never
        Insert: {
          cache_key: string
          content: string
          created_at?: string
          kind: string
        }
        Update: {
          cache_key?: string
          content?: string
          created_at?: string
          kind?: string
        }
        Relationships: []
      }
      ai_usage: {
        Row: {
          amount: number
          created_at: string
          id: string
          kind: string
          user_id: string
        }
        ComputedFields: never
        Insert: {
          amount?: number
          created_at?: string
          id?: string
          kind: string
          user_id: string
        }
        Update: {
          amount?: number
          created_at?: string
          id?: string
          kind?: string
          user_id?: string
        }
        Relationships: []
      }
      assistant_attempts: {
        Row: {
          created_at: string
          id: string
          is_correct: boolean
          subject: string
          topic: string
          user_id: string
        }
        ComputedFields: never
        Insert: {
          created_at?: string
          id?: string
          is_correct: boolean
          subject?: string
          topic?: string
          user_id?: string
        }
        Update: {
          created_at?: string
          id?: string
          is_correct?: boolean
          subject?: string
          topic?: string
          user_id?: string
        }
        Relationships: []
      }
      attempts: {
        Row: {
          created_at: string
          id: string
          is_correct: boolean
          question_id: string
          selected_index: number
          user_id: string
        }
        ComputedFields: never
        Insert: {
          created_at?: string
          id?: string
          is_correct: boolean
          question_id: string
          selected_index: number
          user_id?: string
        }
        Update: {
          created_at?: string
          id?: string
          is_correct?: boolean
          question_id?: string
          selected_index?: number
          user_id?: string
        }
        Relationships: [
          {
            foreignKeyName: "attempts_question_id_fkey"
            columns: ["question_id"]
            isOneToOne: false
            referencedRelation: "questions"
            referencedColumns: ["id"]
          },
        ]
      }
      profiles: {
        Row: {
          created_at: string
          email: string
          full_name: string
          id: string
        }
        ComputedFields: never
        Insert: {
          created_at?: string
          email?: string
          full_name?: string
          id: string
        }
        Update: {
          created_at?: string
          email?: string
          full_name?: string
          id?: string
        }
        Relationships: []
      }
      provao_sessions: {
        Row: {
          answers: NonNullable<Json>
          batch_count: number
          completed_at: string | null
          created_at: string
          id: string
          questions: NonNullable<Json>
          score: number | null
          status: string
          updated_at: string
          user_id: string
        }
        ComputedFields: never
        Insert: {
          answers?: NonNullable<Json>
          batch_count?: number
          completed_at?: string | null
          created_at?: string
          id?: string
          questions?: NonNullable<Json>
          score?: number | null
          status?: string
          updated_at?: string
          user_id: string
        }
        Update: {
          answers?: NonNullable<Json>
          batch_count?: number
          completed_at?: string | null
          created_at?: string
          id?: string
          questions?: NonNullable<Json>
          score?: number | null
          status?: string
          updated_at?: string
          user_id?: string
        }
        Relationships: []
      }
      questions: {
        Row: {
          correct_index: number
          created_at: string
          created_by: string | null
          explanation: string
          id: string
          image_path: string | null
          options: NonNullable<Json>
          statement: string
          subject: string
          topic: string
        }
        ComputedFields: never
        Insert: {
          correct_index: number
          created_at?: string
          created_by?: string | null
          explanation?: string
          id?: string
          image_path?: string | null
          options: NonNullable<Json>
          statement: string
          subject: string
          topic?: string
        }
        Update: {
          correct_index?: number
          created_at?: string
          created_by?: string | null
          explanation?: string
          id?: string
          image_path?: string | null
          options?: NonNullable<Json>
          statement?: string
          subject?: string
          topic?: string
        }
        Relationships: []
      }
      study_access: {
        Row: {
          assistant_used: number
          legacy: boolean
          paid_until: string | null
          summary_used: number
          trial_answers: number
          trial_started: boolean
          trial_until: string
          user_id: string
        }
        ComputedFields: never
        Insert: {
          assistant_used?: number
          legacy?: boolean
          paid_until?: string | null
          summary_used?: number
          trial_answers?: number
          trial_started?: boolean
          trial_until?: string
          user_id: string
        }
        Update: {
          assistant_used?: number
          legacy?: boolean
          paid_until?: string | null
          summary_used?: number
          trial_answers?: number
          trial_started?: boolean
          trial_until?: string
          user_id?: string
        }
        Relationships: [
          {
            foreignKeyName: "study_access_user_id_fkey"
            columns: ["user_id"]
            isOneToOne: true
            referencedRelation: "profiles"
            referencedColumns: ["id"]
          },
        ]
      }
      study_orders: {
        Row: {
          checkout_claimed: boolean
          checkout_url: string | null
          created_at: string
          currency: string
          id: string
          months: number
          mp_payment_id: string | null
          plan: string
          preference_id: string | null
          status: string
          total_cents: number
          user_id: string
          valid_from: string | null
          valid_until: string | null
        }
        ComputedFields: never
        Insert: {
          checkout_claimed?: boolean
          checkout_url?: string | null
          created_at?: string
          currency?: string
          id?: string
          months: number
          mp_payment_id?: string | null
          plan: string
          preference_id?: string | null
          status?: string
          total_cents: number
          user_id: string
          valid_from?: string | null
          valid_until?: string | null
        }
        Update: {
          checkout_claimed?: boolean
          checkout_url?: string | null
          created_at?: string
          currency?: string
          id?: string
          months?: number
          mp_payment_id?: string | null
          plan?: string
          preference_id?: string | null
          status?: string
          total_cents?: number
          user_id?: string
          valid_from?: string | null
          valid_until?: string | null
        }
        Relationships: [
          {
            foreignKeyName: "study_orders_user_id_fkey"
            columns: ["user_id"]
            isOneToOne: false
            referencedRelation: "profiles"
            referencedColumns: ["id"]
          },
        ]
      }
      subject_materials: {
        Row: {
          content: string
          created_at: string
          id: string
          subject: string
          title: string
          topic: string
        }
        ComputedFields: never
        Insert: {
          content: string
          created_at?: string
          id?: string
          subject: string
          title?: string
          topic?: string
        }
        Update: {
          content?: string
          created_at?: string
          id?: string
          subject?: string
          title?: string
          topic?: string
        }
        Relationships: []
      }
      user_roles: {
        Row: {
          id: string
          role: Database["public"]["Enums"]["app_role"]
          user_id: string
        }
        ComputedFields: never
        Insert: {
          id?: string
          role: Database["public"]["Enums"]["app_role"]
          user_id: string
        }
        Update: {
          id?: string
          role?: Database["public"]["Enums"]["app_role"]
          user_id?: string
        }
        Relationships: []
      }
    }
    Views: {
      [_ in never]: never
    }
    Functions: {
      apply_study_payment: {
        Args: {
          _cents: number
          _currency: string
          _order: string
          _payment: string
          _status: string
        }
        Returns: boolean
      }
      can_study: { Args: { _user: string }; Returns: boolean }
      claim_study_checkout: {
        Args: { _months: number; _plan: string; _total: number; _user: string }
        Returns: Json
      }
      has_role: {
        Args: {
          _role: Database["public"]["Enums"]["app_role"]
          _user_id: string
        }
        Returns: boolean
      }
      release_trial_generation: {
        Args: { _kind: string; _user: string }
        Returns: undefined
      }
      reserve_trial_generation: {
        Args: { _kind: string; _user: string }
        Returns: boolean
      }
      start_study_trial: { Args: { _user: string }; Returns: undefined }
    }
    Enums: {
      app_role: "admin" | "user"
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
    Enums: {
      app_role: ["admin", "user"],
    },
  },
} as const
