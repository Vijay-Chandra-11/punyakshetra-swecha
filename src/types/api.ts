// src/types/api.ts

// --- Enums ---

// Based on components.schemas.RoleEnum [cite: apis.json]
export enum RoleEnum {
  Admin = "admin",
  User = "user",
  Reviewer = "reviewer",
}

// Based on components.schemas.MediaType [cite: apis.json]
export enum MediaType {
  Text = "text",
  Audio = "audio",
  Video = "video",
  Image = "image",
}

// Based on components.schemas.Language [cite: apis.json]
export enum Language {
  Assamese = "assamese",
  Bengali = "bengali",
  Bodo = "bodo",
  Dogri = "dogri",
  Gujarati = "gujarati",
  Hindi = "hindi",
  Kannada = "kannada",
  Kashmiri = "kashmiri",
  Konkani = "konkani",
  Maithili = "maithili",
  Malayalam = "malayalam",
  Marathi = "marathi",
  Meitei = "meitei",
  Nepali = "nepali",
  Odia = "odia",
  Punjabi = "punjabi",
  Sanskrit = "sanskrit",
  Santali = "santali",
  Sindhi = "sindhi",
  Tamil = "tamil",
  Telugu = "telugu",
  Urdu = "urdu",
  English = "english", // Added missing language
}

// Based on components.schemas.ReleaseRights [cite: apis.json]
export enum ReleaseRights {
  Creator = "creator",
  FamilyOrFriend = "family_or_friend",
  Downloaded = "downloaded",
  NA = "NA",
}


// --- Authentication & Authorization ---

export interface LoginRequest {
  phone: string;
  password?: string;
}

export interface Token {
  access_token: string;
  token_type: string;
}

export interface TokenResponse {
  access_token: string;
  token_type: string;
  user_id: string;
  phone_number: string;
  roles: RoleRead[];
}

export interface PasswordChangeRequest {
  current_password: string;
  new_password: string;
}

export interface PasswordResetRequest {
  phone: string;
  new_password: string;
}

export interface PasswordResetInitRequest {
  phone_number: string;
}

export interface PasswordResetConfirmRequest {
  phone_number: string;
  otp_code: string;
  new_password: string;
  confirm_password: string;
}

export interface PasswordResetResponse {
  status: string;
  message: string;
  reference_id?: string | null;
}


// --- OTP (One-Time Password) ---

export interface OTPLoginSendRequest {
  phone_number: string;
}

export interface OTPLoginVerifyRequest {
  phone_number: string;
  otp_code: string;
  has_given_consent?: boolean;
}

export interface OTPSignupSendRequest {
  phone_number: string;
}

export interface OTPSignupVerifyRequest {
  phone_number: string;
  otp_code: string;
  name: string;
  email?: string | null;
  password?: string;
  has_given_consent: boolean;
}

export interface OTPResponse {
  status: string;
  message: string;
  reference_id?: string | null;
}


// --- Users & Roles ---

export interface RoleRead {
  name: RoleEnum;
  description?: string | null;
  id: number;
}

export interface RoleCreate {
  name: RoleEnum;
  description?: string | null;
}

export interface UserRead {
  phone: string;
  name: string;
  email?: string | null;
  gender?: string | null;
  date_of_birth?: string | null;
  place?: string | null;
  id: string;
  is_active: boolean;
  has_given_consent: boolean;
  consent_given_at?: string | null;
  last_login_at?: string | null;
  created_at: string;
  updated_at: string;
}

export interface UserWithRoles extends UserRead {
  roles: RoleRead[];
}

export interface UserCreate {
  phone: string;
  name: string;
  email?: string | null;
  gender?: string | null;
  date_of_birth?: string | null;
  place?: string | null;
  password?: string;
  role_ids?: number[];
  has_given_consent: boolean;
}

export interface UserUpdate {
  name?: string | null;
  email?: string | null;
  gender?: string | null;
  date_of_birth?: string | null;
  place?: string | null;
  is_active?: boolean | null;
  has_given_consent?: boolean | null;
}


// --- Records & Categories ---

export interface Category {
  id?: string | null;
  name: string;
  title: string;
  description?: string | null;
  published?: boolean;
  rank?: number;
  created_at?: string | null;
  updated_at?: string | null;
}

export interface Coordinates {
  latitude: number;
  longitude: number;
}

export interface RecordCreate {
  title: string;
  description?: string | null;
  media_type: MediaType;
  file_url?: string | null;
  file_name?: string | null;
  file_size?: number | null;
  status?: string;
  location?: Coordinates | null;
  reviewed?: boolean;
  reviewed_by?: string | null;
  reviewed_at?: string | null;
  release_rights: ReleaseRights;
  language: Language;
  user_id: string;
  category_id: string;
}

export interface RecordRead extends RecordCreate {
  uid: string;
  created_at: string;
  updated_at: string;
  duration_seconds?: number | null;
}

export interface RecordUpdate {
  title?: string | null;
  description?: string | null;
  media_type?: MediaType | null;
  file_url?: string | null;
  file_name?: string | null;
  file_size?: number | null;
  status?: string | null;
  location?: Coordinates | null;
  reviewed?: boolean | null;
  reviewed_by?: string | null;
  reviewed_at?: string | null;
  release_rights?: ReleaseRights | null;
  language?: Language | null;
}


// --- File Uploads ---

export interface Body_upload_chunk_api_v1_records_upload_chunk_post {
  chunk: Blob;
  filename: string;
  chunk_index: number;
  total_chunks: number;
  upload_uuid: string;
}

export interface Body_upload_record_api_v1_records_upload_post {
  title: string;
  description?: string | null;
  category_id: string;
  user_id: string;
  media_type: MediaType;
  upload_uuid: string;
  filename: string;
  total_chunks: number;
  latitude?: number | null;
  longitude?: number | null;
  release_rights: ReleaseRights;
  language: Language;
  use_uid_filename?: boolean;
}


// --- Contributions ---

export interface ContributionResponse {
  id: string;
  size: number;
  category_id: string;
  reviewed: boolean;
  title: string;
  description?: string | null;
  duration?: number | null;
  timestamp?: string | null;
  location?: Coordinates | null;
  release_rights?: ReleaseRights | null;
  language?: Language | null;
  file_hash?: string | null;
  snr_frequency?: number | null;
}

export interface ContirbutionMediaCountResponse {
  text: number;
  audio: number;
  image: number;
  video: number;
}

export interface ContributionRead {
  user_id: string;
  total_contributions: number;
  contributions_by_media_type: ContirbutionMediaCountResponse;
  audio_contributions?: ContributionResponse[] | null;
  video_contributions?: ContributionResponse[] | null;
  text_contributions?: ContributionResponse[] | null;
  image_contributions?: ContributionResponse[] | null;
  audio_duration: number;
  video_duration: number;
}

export interface ContributionFilterRead {
  user_id: string;
  total_contributions: number;
  contributions?: ContributionResponse[] | null;
}


// --- Tasks ---

export interface TaskResponse {
  task_id: string;
  task_name: string;
  status: string;
  message: string;
}

export interface TaskInfo {
  task_id: string;
  task_name: string;
  worker?: string | null;
  args?: any[];
  kwargs?: Record<string, any>;
  time_start?: string | null;
  eta?: string | null;
}

export interface TaskListResponse {
  tasks: TaskInfo[];
  total_count: number;
}

export interface TaskStatusResponse {
  task_id: string;
  status: string;
  result?: any | null;
  traceback?: string | null;
  progress?: Record<string, any> | null;
}


// --- Generic & Utility ---

export interface MessageResponse {
  message: string;
}

export interface ValidationError {
  loc: (string | number)[];
  msg: string;
  type: string;
}

export interface HTTPValidationError {
  detail?: ValidationError[];
}

