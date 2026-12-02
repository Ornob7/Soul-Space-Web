export type IPaginationMeta = {
  limit: number;
  page: number;
  total: number;
};

export type IAPIResponse<T = unknown> = {
  success: boolean;
  data: T | null;
  message: string;
  error?: string | null;
  meta?: IPaginationMeta;
};
export interface GetInfinitePagesInterface<T> {
  meta: {
    limit: number;
    page: number;
    total: number;
  };
  data: T;
}

export interface IInfiniteScrollAPIResponse<T> {
  pageParams: number[];
  pages: Array<IAPIResponse<T>>;
}

export type QueryKeyT = [string, object | undefined];
export enum UserType {
  CLIENT = "client",
  PSYCHOLOGIST = "psychologist",
}

export enum UserStatus {
  APPROVED = "approved",
  PENDING = "pending",
  SUSPENDED = "suspended",
}
export type MeetOurExperts = {
  id: string;
  user_type: "psychologist";
  status: "approved";
  is_online: boolean;
  createdAt: string; // ISO date string
  updatedAt: string; // ISO date string
  profile: {
    id: string;
    name: string;
    bio: string;
    experiences: Record<string, any>[] | null;
    avatar?: string;
    specialist: string;
  };
};

export type IAdmin = {
  id: string;
  email: string;
  first_name: string;
  last_name: string;
  is_active: boolean;
  avatar: string | null;
  last_login_at: string; // ISO date
  password_reset_otp: string;
  password_reset_otp_expires: string; // ISO date
  createdAt: string;
  updatedAt: string;
};

export type ICounsellingService = {
  id: string;
  slug: string;
  title: string;
  description: string;
  thumbnail: string;
  duration: number; // minutes
  price_min: number;
  price_max: number;
  is_active: boolean;
  createdAt: string;
  updatedAt: string;
  creator: IAdmin;
};

export type ITimeSlot = {
  id: string;
  start_time: string; // "HH:mm"
  end_time: string; // "HH:mm"
  is_available: boolean;
  createdAt: string; // ISO date string
  updatedAt: string; // ISO date string
};

export type ISessionType = "online" | "offline";
export type ISessionApproach = "video" | "audio";

export type IDayOfWeek =
  | "sunday"
  | "monday"
  | "tuesday"
  | "wednesday"
  | "thursday"
  | "friday"
  | "saturday";

export type IPsychologistProfile = {
  id: string;
  name: string;
  number: string | null;
  bio: string | null;
  avatar: string | null;
  cover_image: string | null;
  experiences: string | null;
  total_experience_year: number;
  specialist: string;
};

export type IPsychologist = {
  id: string;
  email: string;
  user_type: UserType;
  status: UserStatus;
  is_online: boolean;
  last_login_at: string;
  last_seen_at: string | null;
  profile: IPsychologistProfile;
  total_reviews: number;
  average_rating: number | null;
};

export type IAvailability = {
  id: string;
  day_of_week: IDayOfWeek;
  is_available: boolean;
  time_slots: ITimeSlot[];
};

export type ICounsellingSession = {
  id: string;
  session_type: ISessionType;
  session_approach: ISessionApproach;
  price: number;
  is_active: boolean;
  createdAt: string;
  updatedAt: string;
  type: ICounsellingService;
  psychologist: IPsychologist;
  availabilities: IAvailability[];
};

export type ICounsellorSearchValue = {
  specialist: string;
  service: string;
  approach: string;
  date: Date | undefined;
  formattedDate: string;
  time: string;
  searchTrigger: number;
};

export enum ReportStatus {
  PENDING = "pending",
  REJECTED = "rejected",
  APPROVED = "approved",
  RESOLVED = "resolved",
}

export enum SessionType {
  ONLINE = "online",
  OFFLINE = "offline",
}

export enum SessionApproach {
  CHAT = "chat",
  AUDIO = "audio",
  VIDEO = "video",
}

export enum Gender {
  MALE = "male",
  FEMALE = "female",
  OTHER = "other",
}

export type IPublishedCourse = {
  id: string;
  title: string;
  slug: string;
  thumbnail: string;
  price: string;
  enrollment_type: "free" | "paid";
  is_bestseller: boolean;
  discount: number;
  discount_type: "fixed" | "percentage";
  status: "published";

  instructor: IInstructorProfile;

  averageRatings: number;
  totalReviews: number;
  totalLessons: number;
};

export interface ICourseContent {
  id: string;
  title: string;
  type: "video" | "text" | "quiz";
  text_content?: string | null;
  video?: string | null;
  order: number;
  duration: number;
  is_locked: boolean;
  quizzes?: IQuiz[];
}

export interface IQuiz {
  id: string;
  question: string;
  options: string[];
  correct_answer: string;
  order: number;
}

export interface ICourseModule {
  id: string;
  title: string;
  contents: ICourseContent[];
}

export interface IUserEducationExperience {
  name: string;
  title: string;
  from: string;
  to?: string;
  is_running: boolean;
  descriptions?: string;
}

export interface IInstructorProfile {
  id: string;
  name: string;
  avatar?: string | null;
  educations?: Array<IUserEducationExperience> | null;
}

export interface ICourse {
  id: string;
  title: string;
  slug: string;
  thumbnail: string;
  price: string;
  enrollment_type: "free" | "paid";
  tags: string[];
  discount: number;
  discount_type: "fixed" | "percentage";
  status: "published" | "draft" | "archived";
  description: string;
  languages: string[];
  createdAt: string; // ISO date string
  updatedAt: string; // ISO date string
  is_bestseller: boolean;
  last_enrolled_date: string | null; // ISO date string or null
  level: string;
  about_course: string;
  instructor: IInstructorProfile;
  modules: ICourseModule[];
  totalReviews: number;
  averageRatings: number;
  totalLessons: number;
  totalQuizzes: number;
}

export interface IReview {
  id: string;
  reviewType: "course" | "psychologist"; // adjust if you have other types
  rating: number;
  comment: string;
  createdAt: string; // ISO date string
  reviewer: {
    id: string;
    user_type: string;
    status: string;
    is_online: string;
    profile: {
      id: string;
      name: string;
      bio: string;
      avatar: string;
    };
  };
  course?: {
    id: string;
    title: string;
  };
}

export interface IBlog {
  id: string;
  title: string;
  content: string;
  thumbnail: string | null;
  tags: string[];

  status: IBlogStatus;
  published_at: string | null;

  createdAt: string;
  updatedAt: string;

  shareCount: number;

  /* Relations */
  author: IAuthor;
  category: ICategory;

  /* Aggregates */
  totalComments: number;
  totalReactions: number;
  totalSaves: number;

  /* User-based flags */
  is_liked: boolean;
  is_saved: boolean;
  read_min: number;
}
export interface IAuthor {
  id: string;
  email: string;
  first_name: string;
  last_name: string;
  avatar: string | null;
}

export interface ICategory {
  id: string;
  title: string;
}

export enum IBlogStatus {
  DRAFT = "draft",
  PUBLISHED = "published",
  UNPUBLISHED = "unpublished",
}

export type IRelatedBlog = IBlog & {
  relatedBlogs: Omit<
    IBlog,
    "totalReactions" | "totalComments" | "totalSaves" | "is_liked" | "is_saved"
  >[];
};

export interface ITestGame {
  id: string;
  title: string;
  type: string;
  description: string;
  thumbnail: string | null;
  is_active: boolean;
  createdAt: string;
  updatedAt: string;
}

export interface ITestGameOption {
  mark: number;
  text: string;
}

export interface ITestGameQuestion {
  id: string;
  question: string;
  options: ITestGameOption[];
  test_game: ITestGame;
  createdAt: string; // ISO date string
  updatedAt: string; // ISO date string
}

export interface ITestGameResult {
  id: string;
  min_mark: number;
  max_mark: number;
  result_text: string;
  test_game: ITestGame;
  createdAt: string; // ISO date string
  updatedAt: string; // ISO date string
}

export interface IEnrolledCourses {
  id: string;
  status: string;
  enrolledAt: string;
  createdAt: string;
  updatedAt: string;
  course: ICourse;
}

export interface IAppointments {
  id: string;
  name: string;
  age: string;
  gender: string;
  email: string;
  phone: string;
  address: string;
  profession: string;
  issues: string[];
  corporate_coverage: boolean;
  coverage_file: string | null;
  session_type: string;
  session_approach: string;
  appointment_date: string;
  appointment_start_time: string;
  appointment_end_time: string;
  appointment_price: string;
  status: IAppointmentStatus;
  createdAt: string;
  updatedAt: string;
  patient: {
    id: string;
    user_type: string;
    status: string;
    is_online: boolean;
    profile: {
      id: string;
      name: string;
      bio: string | null;
      avatar: string | null;
      cover_image: string | null;
      specialist: string;
      experiences: IUserEducationExperience[] | null;
      educations: IUserEducationExperience[] | null;
    };
  };
  service: IService;
  counselling_type: ICounsellingType;
}

export interface IService {
  id: string;
  session_type: string;
  session_approach: string;
  price: number;
  is_active: boolean;
  createdAt: string;
  updatedAt: string;
  psychologist: IPsychologist;
}

export interface ICounsellingType {
  id: string;
  slug: string;
  title: string;
  description: string;
  thumbnail: string;
  duration: number;
  price_min: number;
  price_max: number;
  is_active: boolean;
  createdAt: string;
  updatedAt: string;
}

export enum IAppointmentStatus {
  PENDING = "pending",
  CONFIRMED = "confirmed",
  CANCELLED = "cancelled",
  REJECTED = "rejected",
  COMPLETED = "completed",
}

export interface IReport {
  id: string;
  content: string;
  media: string | null;
  status: "pending" | "approved" | "rejected" | string;
  createdAt: string; // ISO date string
  updatedAt: string; // ISO date string
  reporter: {
    id: string;
    user_type: "client" | "admin" | "therapist" | string;
    status: "approved" | "pending" | "blocked" | string;
    is_online: boolean;
    profile: {
      id: string;
      name: string;
      avatar: string | null;
      cover_image: string | null;
      specialist: string | null;
      experiences: IUserEducationExperience[] | null;
      educations: IUserEducationExperience[] | null;
    };
  };
}

export interface IChatList {
  id: string;
  name: string;
  avatar: string | null;
  email: string;
  lastMessage: string;
  lastMessageAt: string; // ISO date string
  messageType: "text" | "image" | "video" | "file"; // extend if needed
  isOnline: boolean;
  lastSeen: string; // ISO date string
  unreadCount: number;
  isBlocked: boolean;
  isBlockedMe: boolean;
  hasMyActiveAppointment: IHasActiveAppointment;
}

export interface IHasActiveAppointment {
  have_active: boolean;
  approach: string | null;
  appointment_id: string | null;
  id: string;
}
export interface IMessage {
  id: string;
  content: string;
  mediaUrl: string | null;
  mediaType: string;
  status: MessageStatus;
  createdAt: string; // ISO date string
  updatedAt: string; // ISO date string
  sender: {
    id: string;
    email: string;
    user_type: UserType;
    status: UserStatus;
    is_online: boolean;
    profile: {
      id: string;
      name: string;
      avatar: string | null;
    };
  };
  receiver: {
    id: string;
    email: string;
    user_type: UserType;
    status: UserStatus;
    is_online: boolean;
    profile: {
      id: string;
      name: string;
      avatar: string | null;
    };
  };
}

export enum MessageStatus {
  SENDING = "sending",
  SENT = "sent",
  FAILED = "failed",
  DELIVERED = "delivered",
  SEEN = "seen",
}

export interface IProfile {
  id: string;
  name: string;
  number: string | null;
  bio: string | null;
  avatar: string | null;
  cover_image: string | null;
  specialist: string | null;
  address?: string | null;
  gender: "male" | "female" | string;
  date_of_birth: string;
  experiences: IUserEducationExperience[] | null;
  educations: IUserEducationExperience[] | null;
  add_emergency_contact: string | null;
  relationship_contact: string | null;
}

export interface IUser {
  id: string;
  email: string;
  user_type: string;
  status: string;
  profile: IProfile;
  last_login_at: string | null;
  provider: string | null;
  provider_id: string | null;
  password_reset_otp: string | null;
  password_reset_otp_expires: string | null;
  last_password_changed_at: string | null;
  device_token: string | null;
  last_seen_at: string | null;
  updatedAt: string;
  createdAt: string;
}

export interface ILogin {
  accessToken: string;
  refreshToken: string;
  user: IUser;
}

export enum PaymentType {
  COURSE = "course",
  APPOINTMENT = "appointment",
}
export enum PaymentStatus {
  SUCCESS = "success",
  FAILED = "failed",
  CANCELLED = "cancelled",
  PENDING = "pending",
}

export interface IPayment {
  id: string;
  type: PaymentType;
  reference_id: string;
  amount: string;
  status: PaymentStatus;
  trx_id: string;
  merchant_trx_id: string;
  payment_method: string;
  paid_at: string; // ISO string
  created_at: string; // ISO string

  reference: IAppointmentReference | ICourseReference | null;
}
export interface IAppointmentReference {
  id: string;
  appointment_date: string;
  appointment_start_time: string;
  appointment_end_time: string;
  status: IAppointmentStatus;

  service: {
    id: string;
    is_active: boolean;

    psychologist: {
      id: string;
      status: UserStatus;
      is_online: boolean;

      profile: {
        id: string;
        name: string;
        avatar: string | null;
        specialist: string;
        bio: string | null;
      };
    };
  };
}
export interface ICourseReference {
  id: string;
  title: string;
  price: string;
  thumbnail: string | null;

  instructor: {
    id: string;
    status: UserStatus;
    is_online: boolean;

    profile: {
      id: string;
      name: string;
      avatar: string | null;
      specialist: string;
      bio: string | null;
    };
  };
}

export interface ISavedBlog {
  id: string;
  createdAt: string;
  updatedAt: string;
  blog: IBlog;
}

export interface IProfileInsight {
  total_logs: number;
  mood_percentages: {
    [key: string]: number;
  };
}

export enum ICallType {
  AUDIO = "audio",
  VIDEO = "video",
}

export interface ICallUserInfo {
  id: string;
  name: string;
  avatar: string | null;
}
export interface IPage {
  id: string; // Unique identifier (UUID)
  page_name: string; // Name of the page
  slug: string; // URL slug
  external_link: string; // External link if any
  page_type: "internal" | "external"; // Page type
  is_open_new_tab: boolean; // Should open in new tab
  content: string; // HTML or text content
  is_active: boolean; // Whether the page is active
  last_edited_at: string | null; // ISO date string or null
  createdAt: string; // ISO date string
  updatedAt: string; // ISO date string
}

export interface IQuizPreviousAnswer {
  id: string;
  is_correct: boolean;
  selected_answer: string;
  quizId: string;
}

export interface IIsUserBlockedOrMe {
  isBlocked: boolean;
  isBlockedMe: boolean;
}

//================= Landing Page Base ==========//
export interface ILandingPage {
  id: string;
  key: string;
  is_active: boolean;
  createdAt: string;
  updatedAt: string;
}


export interface ISectionData extends ILandingPage {
  value: any;
}

//================= Landing Page About ==========//

export interface IAboutImpact extends ILandingPage {
  value: {
    title: string;
    images: string;
    vision: string;
    description: string;
    Sessions_Delivered: string;
    Companies_Supported: string;
  };
}

export interface IAboutThirdSection extends ILandingPage {
  value: {
    title1: string;
    title2: string;
    quotes: {
      quote: string;
    }[];
  };
}

export interface IAboutFifthSection extends ILandingPage {
  value: {
    title: string;
    description: string;
    sessionsDelivered: string;
    companiesSupported: string;
  };
}

export interface IAboutFourthSection extends ILandingPage {
  value: {
    overlayImage: string;
    backgroundImage: string;
  };
}

export interface IAboutBanner extends ILandingPage {
  value: {
    header: string;
    description: string;
    image1: string;
    image2: string;
    image3: string;
    image4: string;
    image5: string;
  };
}

//================= Landing Page Business ==========//
export interface IBusinessBanner extends ILandingPage {
  value: {
    image: string;
    header: string;
    description: string;
  };
}

export interface IBusinessSecondSection extends ILandingPage {
  value: {
    images: string[];
    header: string;
    description: string;
    videoUrl: string;
  };
}

export interface IBusinessThirdSection extends ILandingPage {
  value: {
    title: string;
    statements: Array<{
      statement: string;
    }>;
  };
}

export interface IBusinessFourthSection extends ILandingPage {
  value: {
    header: string;
    description: string;
    cards: Array<{
      link: string;
      image: string;
      title: string;
      description: string;
      bulletPoints: Array<{
        point: string;
      }>;
    }>;
  };
}

export interface IBusinessSixthSection extends ILandingPage {
  value: {
    title: string;
    description: string;
  };
}

//================= Landing Page Home ==========//

export interface IHomeBanner extends ILandingPage {
  value: {
    title: string;
    subtitle: string;
    backgroundImage: string;
  };
}

export interface ITwoAppsOnePurpose extends ILandingPage {
  value: {
    header: string;
    description: string;
    leftImage: string;
    rightImage: string;
    leftDescription: string;
    rightDescription: string;
  };
}

export interface IYourJourneyToWellbeing extends ILandingPage {
  value: {
    header: string;
    items: Array<{
      title: string;
      description: string;
    }>;
    image: string;
  };
}

export interface IEnrichYourMentalPallete extends ILandingPage {
  value: {
    header: string;
    leftTitle: string;
    rightTopImage: string;
    rightTopTitle: string;
    leftDescription: string;
    rightBottomImage: string;
    rightBottomTitle: string;
    rightTopDescription: string;
    rightBottomDescription: string;
  };
}

export interface FooterContactInfo {
  email: string;
  address: string;
  contactNumber: string;
  facebookLink: string;
  instagramLink: string;
  linkedinLink: string;
  youtubeLink: string;
}

export interface FaqItem {
  question: string;
  answer: string;
}

export interface FaqSectionData {
  header: string;
  faqs: FaqItem[];
}
