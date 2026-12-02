export const apiRoutes = {
  auth: {
    login: "/auth/login",
    register: "/auth/register",
    logout: "/auth/logout",
    myProfile: "/auth/my-profile",
    updateMyProfile: "/auth/upsert-my-profile",
    profileInsight: "profile/user-profile-insights",
    contactUs: "/auth/contact-us",
    specialtiesPsychologists: "/auth/specialties-psychologists",
    googleLogin: "/auth/google",
    generateAccessToken: "/auth/access-token",
    forgotPassword: "/auth/forgot-password",
    resetPassword: "/auth/reset-password",
    userSuspended: "/auth/user-suspended",
  },
  users: {
    meetOurExperts: "/users/meet-our-experts",
    isUserBlockedOrMe: "/blocked-users/is-user-blocked-or-me",
    unblockedUser: "/blocked-users/unblock",
    blockedUser: "/blocked-users/block",
  },
  counsellingTypes: {
    getAllActiveCounsellingTypes:
      "/counselling-types/get-all-active-counselling-types",
  },
  availabilities: {
    getTimeSlotByDate: "/availabilities/time-slots",
  },
  services: {
    getAllActiveServices: "/psychologist-services/active",
    getServiceById: "/psychologist-services/:id",
  },
  coupon: {
    applyCoupon: "/coupons/apply",
  },
  appointment: {
    createAppointment: "/appointments",
    confirmAppointment: "/appointments/confirm-appointment",
    failedAppointmentPayment: "appointments/failed-appointment-payment",
    getAllMyAppointments: "/appointments/my-appointments",
    isHaveActiveAppointments: "/appointments/is-have-active-appointments",
  },
  eps: {
    initialize: "/eps/initialize",
    getEPSToken: "/eps/get-token",
    callback: "/eps/callback",
  },
  course: {
    getAllActiveCourses: "/courses/published",
    getCourseBySlug: "/courses/course",
    getMyEnrolledCourses: "/courses/my-enroll-courses",
    checkCourseEnroll: "/courses/check",
    enrollCourse: "/courses/enroll",
  },
  review: {
    getAllCourseReviews: "/reviews",
  },
  blog: {
    getAllPublishedBlog: "/blogs/published-blogs",
    getAllMySavedBlogs: "/blog-post-saves/my-saved-blogs",
    toggleSaveBlog: "/blog-post-saves/toggle-blog-post-save",
  },
  testAndGame: {
    getAllActiveTestAndGame: "/test-games/active",
    getTestGameQuestionByTestGameId: "/test-game-questions/test-game",
    getResultByTestGameId: "/test-game-results/test-game",
  },
  report: {
    createReport: "/reports",
  },
  message: {
    myChatList: "/messages/my-chat-list",
    getAllMessagesBetweenUsers: "/messages/receiver",
    uploadMedia: "/medias/upload-media-for-chat",
    delete: "/messages",
  },
  payments: {
    getAllMyPayments: "/payments/my-payments",
  },
  pages: {
    getPageBySlug: "/pages/slug",
  },
  quiz: {
    submitAnswer: "/quizzes/answers",
    getAllContentQuizUserAnswers: "/quizzes/answers/result",
  },
  landingPage: {
    get_landing_page_by_keys: "/landing-pages/get-page-by-keys",
    home_banner: "/landing-pages/home_banner",
    second_section: "/landing-pages/second_section",
    sixth_section: "/landing-pages/sixth_section",
    eighth_section: "/landing-pages/eighth_section",
    about: "/landing-pages",
    about_quotes: "/landing-pages/about_third_section",
    about_fourth_section: "/landing-pages/about_fourth_section",
    about_fifth_section: "/landing-pages/about_fifth_section",
    about_banner: "/landing-pages/about_banner",
    business_banner: "/landing-pages/business_banner",
    business_second_section: "/landing-pages/business_second_section",
    business_third_section: "/landing-pages/business_third_section",
    business_fourth_section: "/landing-pages/business_fourth_section",
    business_sixth_section: "/landing-pages/business_sixth_section",
    faq_section: "/landing-pages/faq_section",
  },
};

export type IRoutesKeys = (typeof apiRoutes)[keyof typeof apiRoutes];
