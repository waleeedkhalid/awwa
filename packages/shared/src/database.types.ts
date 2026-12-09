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
    PostgrestVersion: "17.1"
  }
  graphql_public: {
    Tables: {
      [_ in never]: never
    }
    Views: {
      [_ in never]: never
    }
    Functions: {
      graphql: {
        Args: {
          extensions?: Json
          operationName?: string
          query?: string
          variables?: Json
        }
        Returns: Json
      }
    }
    Enums: {
      [_ in never]: never
    }
    CompositeTypes: {
      [_ in never]: never
    }
  }
  public: {
    Tables: {
      goal_validations: {
        Row: {
          alternatives: Json | null
          created_at: string
          engine_version: string
          feasibility: Database["public"]["Enums"]["feasibility_status"]
          goal_id: string
          id: string
          reasons: Json | null
          recommended_weeks: number | null
          user_id: string
        }
        ComputedFields: never
        Insert: {
          alternatives?: Json | null
          created_at?: string
          engine_version: string
          feasibility: Database["public"]["Enums"]["feasibility_status"]
          goal_id: string
          id?: string
          reasons?: Json | null
          recommended_weeks?: number | null
          user_id: string
        }
        Update: {
          alternatives?: Json | null
          created_at?: string
          engine_version?: string
          feasibility?: Database["public"]["Enums"]["feasibility_status"]
          goal_id?: string
          id?: string
          reasons?: Json | null
          recommended_weeks?: number | null
          user_id?: string
        }
        Relationships: [
          {
            foreignKeyName: "goal_validations_goal_id_user_id_fkey"
            columns: ["goal_id", "user_id"]
            isOneToOne: false
            referencedRelation: "goals"
            referencedColumns: ["id", "user_id"]
          },
        ]
      }
      goals: {
        Row: {
          created_at: string
          goal_mode: Database["public"]["Enums"]["goal_mode"]
          goal_type: Database["public"]["Enums"]["goal_type"]
          id: string
          race_date: string | null
          status: Database["public"]["Enums"]["goal_status"]
          target_time_s: number | null
          updated_at: string
          user_id: string
        }
        ComputedFields: never
        Insert: {
          created_at?: string
          goal_mode?: Database["public"]["Enums"]["goal_mode"]
          goal_type: Database["public"]["Enums"]["goal_type"]
          id?: string
          race_date?: string | null
          status?: Database["public"]["Enums"]["goal_status"]
          target_time_s?: number | null
          updated_at?: string
          user_id: string
        }
        Update: {
          created_at?: string
          goal_mode?: Database["public"]["Enums"]["goal_mode"]
          goal_type?: Database["public"]["Enums"]["goal_type"]
          id?: string
          race_date?: string | null
          status?: Database["public"]["Enums"]["goal_status"]
          target_time_s?: number | null
          updated_at?: string
          user_id?: string
        }
        Relationships: []
      }
      notifications: {
        Row: {
          created_at: string
          id: string
          payload: NonNullable<Json>
          read_at: string | null
          related_id: string | null
          type: Database["public"]["Enums"]["notification_type"]
          user_id: string
        }
        ComputedFields: never
        Insert: {
          created_at?: string
          id?: string
          payload?: NonNullable<Json>
          read_at?: string | null
          related_id?: string | null
          type: Database["public"]["Enums"]["notification_type"]
          user_id: string
        }
        Update: {
          created_at?: string
          id?: string
          payload?: NonNullable<Json>
          read_at?: string | null
          related_id?: string | null
          type?: Database["public"]["Enums"]["notification_type"]
          user_id?: string
        }
        Relationships: []
      }
      performance_results: {
        Row: {
          created_at: string
          distance_m: number
          duration_s: number
          effort: string | null
          id: string
          result_date: string
          user_id: string
          validation_status: string
        }
        ComputedFields: never
        Insert: {
          created_at?: string
          distance_m: number
          duration_s: number
          effort?: string | null
          id?: string
          result_date: string
          user_id: string
          validation_status?: string
        }
        Update: {
          created_at?: string
          distance_m?: number
          duration_s?: number
          effort?: string | null
          id?: string
          result_date?: string
          user_id?: string
          validation_status?: string
        }
        Relationships: []
      }
      plan_adjustments: {
        Row: {
          created_at: string
          decided_at: string | null
          explanation_key: string | null
          id: string
          is_mandatory_safety: boolean
          plan_id: string
          proposed_changes: NonNullable<Json>
          resulting_revision_id: string | null
          scope: Database["public"]["Enums"]["adjustment_scope"]
          status: Database["public"]["Enums"]["adjustment_status"]
          updated_at: string
          user_id: string
          weekly_review_id: string | null
        }
        ComputedFields: never
        Insert: {
          created_at?: string
          decided_at?: string | null
          explanation_key?: string | null
          id?: string
          is_mandatory_safety?: boolean
          plan_id: string
          proposed_changes: NonNullable<Json>
          resulting_revision_id?: string | null
          scope: Database["public"]["Enums"]["adjustment_scope"]
          status?: Database["public"]["Enums"]["adjustment_status"]
          updated_at?: string
          user_id: string
          weekly_review_id?: string | null
        }
        Update: {
          created_at?: string
          decided_at?: string | null
          explanation_key?: string | null
          id?: string
          is_mandatory_safety?: boolean
          plan_id?: string
          proposed_changes?: NonNullable<Json>
          resulting_revision_id?: string | null
          scope?: Database["public"]["Enums"]["adjustment_scope"]
          status?: Database["public"]["Enums"]["adjustment_status"]
          updated_at?: string
          user_id?: string
          weekly_review_id?: string | null
        }
        Relationships: [
          {
            foreignKeyName: "plan_adjustments_plan_id_user_id_fkey"
            columns: ["plan_id", "user_id"]
            isOneToOne: false
            referencedRelation: "training_plans"
            referencedColumns: ["id", "user_id"]
          },
          {
            foreignKeyName: "plan_adjustments_resulting_revision_id_plan_id_fkey"
            columns: ["resulting_revision_id", "plan_id"]
            isOneToOne: false
            referencedRelation: "plan_revisions"
            referencedColumns: ["id", "plan_id"]
          },
          {
            foreignKeyName: "plan_adjustments_weekly_review_id_user_id_fkey"
            columns: ["weekly_review_id", "user_id"]
            isOneToOne: false
            referencedRelation: "weekly_reviews"
            referencedColumns: ["id", "user_id"]
          },
        ]
      }
      plan_revisions: {
        Row: {
          created_at: string
          engine_version: string
          id: string
          phases: Json | null
          plan_id: string
          reason: Database["public"]["Enums"]["plan_revision_reason"]
          revision_no: number
          rules_version: string
          user_id: string
        }
        ComputedFields: never
        Insert: {
          created_at?: string
          engine_version: string
          id?: string
          phases?: Json | null
          plan_id: string
          reason: Database["public"]["Enums"]["plan_revision_reason"]
          revision_no: number
          rules_version: string
          user_id: string
        }
        Update: {
          created_at?: string
          engine_version?: string
          id?: string
          phases?: Json | null
          plan_id?: string
          reason?: Database["public"]["Enums"]["plan_revision_reason"]
          revision_no?: number
          rules_version?: string
          user_id?: string
        }
        Relationships: [
          {
            foreignKeyName: "plan_revisions_plan_id_user_id_fkey"
            columns: ["plan_id", "user_id"]
            isOneToOne: false
            referencedRelation: "training_plans"
            referencedColumns: ["id", "user_id"]
          },
        ]
      }
      planned_workouts: {
        Row: {
          created_at: string
          explanation_key: string | null
          id: string
          phase: Database["public"]["Enums"]["training_phase"] | null
          plan_id: string
          rescheduled_from: string | null
          revision_id: string
          scheduled_date: string
          status: Database["public"]["Enums"]["planned_workout_status"]
          structure: Json | null
          target_distance_m: number | null
          target_duration_s: number | null
          target_pace_max_s_per_km: number | null
          target_pace_min_s_per_km: number | null
          target_rpe_max: number | null
          target_rpe_min: number | null
          updated_at: string
          user_id: string
          week_no: number
          workout_type: Database["public"]["Enums"]["workout_type"]
        }
        ComputedFields: never
        Insert: {
          created_at?: string
          explanation_key?: string | null
          id?: string
          phase?: Database["public"]["Enums"]["training_phase"] | null
          plan_id: string
          rescheduled_from?: string | null
          revision_id: string
          scheduled_date: string
          status?: Database["public"]["Enums"]["planned_workout_status"]
          structure?: Json | null
          target_distance_m?: number | null
          target_duration_s?: number | null
          target_pace_max_s_per_km?: number | null
          target_pace_min_s_per_km?: number | null
          target_rpe_max?: number | null
          target_rpe_min?: number | null
          updated_at?: string
          user_id: string
          week_no: number
          workout_type: Database["public"]["Enums"]["workout_type"]
        }
        Update: {
          created_at?: string
          explanation_key?: string | null
          id?: string
          phase?: Database["public"]["Enums"]["training_phase"] | null
          plan_id?: string
          rescheduled_from?: string | null
          revision_id?: string
          scheduled_date?: string
          status?: Database["public"]["Enums"]["planned_workout_status"]
          structure?: Json | null
          target_distance_m?: number | null
          target_duration_s?: number | null
          target_pace_max_s_per_km?: number | null
          target_pace_min_s_per_km?: number | null
          target_rpe_max?: number | null
          target_rpe_min?: number | null
          updated_at?: string
          user_id?: string
          week_no?: number
          workout_type?: Database["public"]["Enums"]["workout_type"]
        }
        Relationships: [
          {
            foreignKeyName: "planned_workouts_plan_id_user_id_fkey"
            columns: ["plan_id", "user_id"]
            isOneToOne: false
            referencedRelation: "training_plans"
            referencedColumns: ["id", "user_id"]
          },
          {
            foreignKeyName: "planned_workouts_revision_id_plan_id_fkey"
            columns: ["revision_id", "plan_id"]
            isOneToOne: false
            referencedRelation: "plan_revisions"
            referencedColumns: ["id", "plan_id"]
          },
        ]
      }
      profiles: {
        Row: {
          birth_year: number | null
          created_at: string
          display_name: string | null
          gender: string | null
          height_cm: number | null
          id: string
          locale: Database["public"]["Enums"]["locale_code"]
          onboarding_completed_at: string | null
          updated_at: string
          weight_kg: number | null
        }
        ComputedFields: never
        Insert: {
          birth_year?: number | null
          created_at?: string
          display_name?: string | null
          gender?: string | null
          height_cm?: number | null
          id: string
          locale?: Database["public"]["Enums"]["locale_code"]
          onboarding_completed_at?: string | null
          updated_at?: string
          weight_kg?: number | null
        }
        Update: {
          birth_year?: number | null
          created_at?: string
          display_name?: string | null
          gender?: string | null
          height_cm?: number | null
          id?: string
          locale?: Database["public"]["Enums"]["locale_code"]
          onboarding_completed_at?: string | null
          updated_at?: string
          weight_kg?: number | null
        }
        Relationships: []
      }
      runner_classifications: {
        Row: {
          capacity_confidence:
            | Database["public"]["Enums"]["confidence_level"]
            | null
          created_at: string
          engine_version: string
          id: string
          inputs_snapshot: Json | null
          overall_level: number | null
          performance_confidence:
            | Database["public"]["Enums"]["confidence_level"]
            | null
          performance_level: number | null
          reason: string | null
          status: Database["public"]["Enums"]["classification_status"]
          training_capacity: number | null
          user_id: string
        }
        ComputedFields: never
        Insert: {
          capacity_confidence?:
            | Database["public"]["Enums"]["confidence_level"]
            | null
          created_at?: string
          engine_version: string
          id?: string
          inputs_snapshot?: Json | null
          overall_level?: number | null
          performance_confidence?:
            | Database["public"]["Enums"]["confidence_level"]
            | null
          performance_level?: number | null
          reason?: string | null
          status: Database["public"]["Enums"]["classification_status"]
          training_capacity?: number | null
          user_id: string
        }
        Update: {
          capacity_confidence?:
            | Database["public"]["Enums"]["confidence_level"]
            | null
          created_at?: string
          engine_version?: string
          id?: string
          inputs_snapshot?: Json | null
          overall_level?: number | null
          performance_confidence?:
            | Database["public"]["Enums"]["confidence_level"]
            | null
          performance_level?: number | null
          reason?: string | null
          status?: Database["public"]["Enums"]["classification_status"]
          training_capacity?: number | null
          user_id?: string
        }
        Relationships: []
      }
      runner_profiles: {
        Row: {
          created_at: string
          injuries_limitations: string | null
          longest_recent_run_m: number | null
          running_experience: string | null
          running_experience_months: number | null
          updated_at: string
          user_id: string
          weekly_distance_m: number | null
        }
        ComputedFields: never
        Insert: {
          created_at?: string
          injuries_limitations?: string | null
          longest_recent_run_m?: number | null
          running_experience?: string | null
          running_experience_months?: number | null
          updated_at?: string
          user_id: string
          weekly_distance_m?: number | null
        }
        Update: {
          created_at?: string
          injuries_limitations?: string | null
          longest_recent_run_m?: number | null
          running_experience?: string | null
          running_experience_months?: number | null
          updated_at?: string
          user_id?: string
          weekly_distance_m?: number | null
        }
        Relationships: []
      }
      safety_events: {
        Row: {
          action: Database["public"]["Enums"]["safety_action"]
          category: Database["public"]["Enums"]["safety_category"]
          created_at: string
          id: string
          referral_key: string | null
          resolution: string | null
          resolved_at: string | null
          rules_version: string
          safety_screening_id: string | null
          source: Database["public"]["Enums"]["safety_source"]
          user_id: string
          workout_log_id: string | null
        }
        ComputedFields: never
        Insert: {
          action: Database["public"]["Enums"]["safety_action"]
          category: Database["public"]["Enums"]["safety_category"]
          created_at?: string
          id?: string
          referral_key?: string | null
          resolution?: string | null
          resolved_at?: string | null
          rules_version: string
          safety_screening_id?: string | null
          source: Database["public"]["Enums"]["safety_source"]
          user_id: string
          workout_log_id?: string | null
        }
        Update: {
          action?: Database["public"]["Enums"]["safety_action"]
          category?: Database["public"]["Enums"]["safety_category"]
          created_at?: string
          id?: string
          referral_key?: string | null
          resolution?: string | null
          resolved_at?: string | null
          rules_version?: string
          safety_screening_id?: string | null
          source?: Database["public"]["Enums"]["safety_source"]
          user_id?: string
          workout_log_id?: string | null
        }
        Relationships: [
          {
            foreignKeyName: "safety_events_safety_screening_id_fkey"
            columns: ["safety_screening_id"]
            isOneToOne: false
            referencedRelation: "safety_screenings"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "safety_events_workout_log_id_fkey"
            columns: ["workout_log_id"]
            isOneToOne: false
            referencedRelation: "workout_logs"
            referencedColumns: ["id"]
          },
        ]
      }
      safety_screenings: {
        Row: {
          answers: NonNullable<Json>
          context: Database["public"]["Enums"]["screening_context"]
          created_at: string
          evaluated_at: string | null
          id: string
          outcome: Database["public"]["Enums"]["screening_outcome"] | null
          rules_version: string | null
          user_id: string
        }
        ComputedFields: never
        Insert: {
          answers: NonNullable<Json>
          context: Database["public"]["Enums"]["screening_context"]
          created_at?: string
          evaluated_at?: string | null
          id?: string
          outcome?: Database["public"]["Enums"]["screening_outcome"] | null
          rules_version?: string | null
          user_id: string
        }
        Update: {
          answers?: NonNullable<Json>
          context?: Database["public"]["Enums"]["screening_context"]
          created_at?: string
          evaluated_at?: string | null
          id?: string
          outcome?: Database["public"]["Enums"]["screening_outcome"] | null
          rules_version?: string | null
          user_id?: string
        }
        Relationships: []
      }
      training_availability: {
        Row: {
          available_days: number[]
          created_at: string
          max_session_minutes: number | null
          preferred_long_run_day: number | null
          updated_at: string
          user_id: string
        }
        ComputedFields: never
        Insert: {
          available_days?: number[]
          created_at?: string
          max_session_minutes?: number | null
          preferred_long_run_day?: number | null
          updated_at?: string
          user_id: string
        }
        Update: {
          available_days?: number[]
          created_at?: string
          max_session_minutes?: number | null
          preferred_long_run_day?: number | null
          updated_at?: string
          user_id?: string
        }
        Relationships: []
      }
      training_plans: {
        Row: {
          created_at: string
          current_revision_id: string | null
          end_date: string | null
          goal_id: string
          id: string
          paused_at: string | null
          start_date: string
          status: Database["public"]["Enums"]["plan_status"]
          suspended_at: string | null
          updated_at: string
          user_id: string
        }
        ComputedFields: never
        Insert: {
          created_at?: string
          current_revision_id?: string | null
          end_date?: string | null
          goal_id: string
          id?: string
          paused_at?: string | null
          start_date: string
          status?: Database["public"]["Enums"]["plan_status"]
          suspended_at?: string | null
          updated_at?: string
          user_id: string
        }
        Update: {
          created_at?: string
          current_revision_id?: string | null
          end_date?: string | null
          goal_id?: string
          id?: string
          paused_at?: string | null
          start_date?: string
          status?: Database["public"]["Enums"]["plan_status"]
          suspended_at?: string | null
          updated_at?: string
          user_id?: string
        }
        Relationships: [
          {
            foreignKeyName: "training_plans_current_revision_fk"
            columns: ["current_revision_id", "id"]
            isOneToOne: false
            referencedRelation: "plan_revisions"
            referencedColumns: ["id", "plan_id"]
          },
          {
            foreignKeyName: "training_plans_goal_id_user_id_fkey"
            columns: ["goal_id", "user_id"]
            isOneToOne: false
            referencedRelation: "goals"
            referencedColumns: ["id", "user_id"]
          },
        ]
      }
      user_consents: {
        Row: {
          consent_type: Database["public"]["Enums"]["consent_type"]
          created_at: string
          document_version: string
          granted_at: string
          id: string
          revoked_at: string | null
          user_id: string
        }
        ComputedFields: never
        Insert: {
          consent_type: Database["public"]["Enums"]["consent_type"]
          created_at?: string
          document_version: string
          granted_at?: string
          id?: string
          revoked_at?: string | null
          user_id: string
        }
        Update: {
          consent_type?: Database["public"]["Enums"]["consent_type"]
          created_at?: string
          document_version?: string
          granted_at?: string
          id?: string
          revoked_at?: string | null
          user_id?: string
        }
        Relationships: []
      }
      weekly_reviews: {
        Row: {
          actual_distance_m: number | null
          completed_count: number
          completion_rate: number | null
          created_at: string
          difficulty_summary: Json | null
          engine_version: string
          id: string
          outcome: string | null
          plan_id: string
          planned_count: number
          planned_distance_m: number | null
          user_id: string
          week_start: string
          weekly_load: number | null
        }
        ComputedFields: never
        Insert: {
          actual_distance_m?: number | null
          completed_count: number
          completion_rate?: number | null
          created_at?: string
          difficulty_summary?: Json | null
          engine_version: string
          id?: string
          outcome?: string | null
          plan_id: string
          planned_count: number
          planned_distance_m?: number | null
          user_id: string
          week_start: string
          weekly_load?: number | null
        }
        Update: {
          actual_distance_m?: number | null
          completed_count?: number
          completion_rate?: number | null
          created_at?: string
          difficulty_summary?: Json | null
          engine_version?: string
          id?: string
          outcome?: string | null
          plan_id?: string
          planned_count?: number
          planned_distance_m?: number | null
          user_id?: string
          week_start?: string
          weekly_load?: number | null
        }
        Relationships: [
          {
            foreignKeyName: "weekly_reviews_plan_id_user_id_fkey"
            columns: ["plan_id", "user_id"]
            isOneToOne: false
            referencedRelation: "training_plans"
            referencedColumns: ["id", "user_id"]
          },
        ]
      }
      workout_logs: {
        Row: {
          avg_pace_s_per_km: number | null
          completion_status: Database["public"]["Enums"]["completion_status"]
          created_at: string
          distance_m: number | null
          duration_s: number | null
          id: string
          pain_details: string | null
          pain_reported: boolean
          planned_workout_id: string | null
          rpe: number | null
          session_load: number | null
          user_id: string
          workout_date: string
        }
        ComputedFields: never
        Insert: {
          avg_pace_s_per_km?: never
          completion_status: Database["public"]["Enums"]["completion_status"]
          created_at?: string
          distance_m?: number | null
          duration_s?: number | null
          id?: string
          pain_details?: string | null
          pain_reported?: boolean
          planned_workout_id?: string | null
          rpe?: number | null
          session_load?: never
          user_id: string
          workout_date: string
        }
        Update: {
          avg_pace_s_per_km?: never
          completion_status?: Database["public"]["Enums"]["completion_status"]
          created_at?: string
          distance_m?: number | null
          duration_s?: number | null
          id?: string
          pain_details?: string | null
          pain_reported?: boolean
          planned_workout_id?: string | null
          rpe?: number | null
          session_load?: never
          user_id?: string
          workout_date?: string
        }
        Relationships: [
          {
            foreignKeyName: "workout_logs_planned_workout_id_user_id_fkey"
            columns: ["planned_workout_id", "user_id"]
            isOneToOne: false
            referencedRelation: "planned_workouts"
            referencedColumns: ["id", "user_id"]
          },
        ]
      }
    }
    Views: {
      [_ in never]: never
    }
    Functions: {
      _uid: { Args: Record<PropertyKey, never>; Returns: string }
      activate_goal: { Args: { p_goal_id: string }; Returns: undefined }
      cancel_plan: { Args: { p_plan_id: string }; Returns: undefined }
      complete_onboarding: { Args: { p: Json }; Returns: undefined }
      pause_plan: { Args: { p_plan_id: string }; Returns: undefined }
      reschedule_workout: {
        Args: { p_new_date: string; p_workout_id: string }
        Returns: undefined
      }
      respond_to_adjustment: {
        Args: {
          p_adjustment_id: string
          p_decision: Database["public"]["Enums"]["adjustment_status"]
        }
        Returns: undefined
      }
      resume_plan: { Args: { p_plan_id: string }; Returns: undefined }
    }
    Enums: {
      adjustment_scope:
        | "individual_workout"
        | "weekly_schedule"
        | "multi_week"
        | "training_phase"
        | "full_plan"
        | "running_goal"
      adjustment_status:
        | "pending"
        | "accepted"
        | "rejected"
        | "modified"
        | "deferred"
        | "expired"
        | "superseded"
      classification_status: "assessed" | "provisional" | "not_assessed"
      completion_status: "completed" | "partial" | "missed"
      confidence_level: "low" | "medium" | "high"
      consent_type: "privacy_policy" | "terms_of_use" | "health_data"
      feasibility_status:
        | "achievable"
        | "challenging"
        | "unrealistic"
        | "unsafe"
        | "insufficient_data"
      goal_mode: "completion" | "time"
      goal_status: "draft" | "active" | "achieved" | "replaced" | "cancelled"
      goal_type:
        | "start_running"
        | "general_fitness"
        | "race_5k"
        | "race_10k"
        | "half_marathon"
        | "marathon"
      locale_code: "ar" | "en"
      notification_type:
        | "safety_alert"
        | "plan_changed"
        | "workout_upcoming"
        | "workout_missed"
        | "weekly_review_due"
      plan_revision_reason:
        | "initial"
        | "availability_change"
        | "goal_change"
        | "weekly_adaptation"
        | "safety_intervention"
        | "resumption"
        | "reschedule"
      plan_status: "active" | "paused" | "suspended" | "completed" | "cancelled"
      planned_workout_status: "scheduled" | "rescheduled" | "cancelled"
      safety_action: "monitor" | "restrict" | "suspend" | "refer_medical"
      safety_category:
        | "normal_soreness"
        | "mild_discomfort"
        | "persistent_pain"
        | "serious_warning"
        | "load_restriction"
      safety_source:
        | "screening"
        | "workout_log"
        | "weekly_review"
        | "user_report"
      screening_context: "onboarding" | "resumption" | "goal_change"
      screening_outcome:
        | "eligible"
        | "requires_modification"
        | "not_eligible"
        | "medical_evaluation_required"
      training_phase:
        | "base"
        | "build"
        | "specific_preparation"
        | "peak"
        | "taper"
        | "recovery"
      workout_type:
        | "easy_run"
        | "long_run"
        | "recovery_run"
        | "tempo_run"
        | "interval_training"
        | "threshold_run"
        | "fartlek"
        | "hill_repeats"
        | "strides"
        | "run_walk"
        | "progression_run"
        | "rest_day"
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
  graphql_public: {
    Enums: {},
  },
  public: {
    Enums: {
      adjustment_scope: [
        "individual_workout",
        "weekly_schedule",
        "multi_week",
        "training_phase",
        "full_plan",
        "running_goal",
      ],
      adjustment_status: [
        "pending",
        "accepted",
        "rejected",
        "modified",
        "deferred",
        "expired",
        "superseded",
      ],
      classification_status: ["assessed", "provisional", "not_assessed"],
      completion_status: ["completed", "partial", "missed"],
      confidence_level: ["low", "medium", "high"],
      consent_type: ["privacy_policy", "terms_of_use", "health_data"],
      feasibility_status: [
        "achievable",
        "challenging",
        "unrealistic",
        "unsafe",
        "insufficient_data",
      ],
      goal_mode: ["completion", "time"],
      goal_status: ["draft", "active", "achieved", "replaced", "cancelled"],
      goal_type: [
        "start_running",
        "general_fitness",
        "race_5k",
        "race_10k",
        "half_marathon",
        "marathon",
      ],
      locale_code: ["ar", "en"],
      notification_type: [
        "safety_alert",
        "plan_changed",
        "workout_upcoming",
        "workout_missed",
        "weekly_review_due",
      ],
      plan_revision_reason: [
        "initial",
        "availability_change",
        "goal_change",
        "weekly_adaptation",
        "safety_intervention",
        "resumption",
        "reschedule",
      ],
      plan_status: ["active", "paused", "suspended", "completed", "cancelled"],
      planned_workout_status: ["scheduled", "rescheduled", "cancelled"],
      safety_action: ["monitor", "restrict", "suspend", "refer_medical"],
      safety_category: [
        "normal_soreness",
        "mild_discomfort",
        "persistent_pain",
        "serious_warning",
        "load_restriction",
      ],
      safety_source: [
        "screening",
        "workout_log",
        "weekly_review",
        "user_report",
      ],
      screening_context: ["onboarding", "resumption", "goal_change"],
      screening_outcome: [
        "eligible",
        "requires_modification",
        "not_eligible",
        "medical_evaluation_required",
      ],
      training_phase: [
        "base",
        "build",
        "specific_preparation",
        "peak",
        "taper",
        "recovery",
      ],
      workout_type: [
        "easy_run",
        "long_run",
        "recovery_run",
        "tempo_run",
        "interval_training",
        "threshold_run",
        "fartlek",
        "hill_repeats",
        "strides",
        "run_walk",
        "progression_run",
        "rest_day",
      ],
    },
  },
} as const
