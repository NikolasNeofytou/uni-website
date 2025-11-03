import { Metadata } from 'next';
import Navbar from '@/components/layout/Navbar';
import Footer from '@/components/layout/Footer';
import StudentDashboard from '@/components/student-portal/StudentDashboard';
import ServiceCategories from '@/components/student-portal/ServiceCategories';
import QuickActions from '@/components/student-portal/QuickActions';
import RecentAnnouncements from '@/components/student-portal/RecentAnnouncements';
import StudentPortalHero from '@/components/student-portal/StudentPortalHero';
import ClassScheduleTracker from '@/components/student-portal/ClassScheduleTracker';
import AssignmentDeadlineManager from '@/components/student-portal/AssignmentDeadlineManager';
import CourseSelectionValidator from '@/components/student-portal/CourseSelectionValidator';

export const metadata: Metadata = {
  title: 'Student Portal | University Name',
  description: 'Access all your student services in one place. Manage academics, finances, campus life, and more through your personalized student dashboard.',
  keywords: 'student portal, student services, grades, registration, billing, campus life, academic services',
};

export default function StudentPortalPage() {
  return (
    <div className="min-h-screen bg-gray-50">
      <Navbar />
      {/* Hero Section */}
      <StudentPortalHero />

      {/* Main Dashboard Content */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 space-y-8">
        {/* Welcome Message & Quick Stats */}
        <StudentDashboard />

        {/* Class Schedule Tracker - Most Important Daily Tool */}
        <ClassScheduleTracker />

        {/* Assignment Deadline Manager - Critical for Academic Success */}
        <AssignmentDeadlineManager />

        {/* Course Selection & Flow Planning - Essential Academic Guidance */}
        <CourseSelectionValidator />

        {/* Quick Actions for High-Priority Services */}
        <QuickActions />

        {/* Service Categories */}
        <ServiceCategories />

        {/* Recent Announcements */}
        <RecentAnnouncements />
      </div>

      {/* Help & Support Section */}
      <section className="bg-blue-900 text-white py-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <h2 className="text-3xl font-bold mb-4">
              Need Help?
            </h2>
            <p className="text-xl text-blue-100 max-w-2xl mx-auto">
              Our support team is here to help you navigate university services and resolve any issues.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            <div className="text-center">
              <div className="bg-white/10 w-16 h-16 rounded-full flex items-center justify-center mx-auto mb-4">
                <svg className="h-8 w-8" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M8.228 9c.549-1.165 2.03-2 3.772-2 2.21 0 4 1.343 4 3 0 1.4-1.278 2.575-3.006 2.907-.542.104-.994.54-.994 1.093m0 3h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
                </svg>
              </div>
              <h3 className="text-xl font-semibold mb-2">Help Desk</h3>
              <p className="text-blue-100 mb-4">
                Get technical support and general assistance
              </p>
              <button className="bg-white text-blue-900 px-6 py-2 rounded-lg font-medium hover:bg-gray-100 transition-colors">
                Contact Support
              </button>
            </div>

            <div className="text-center">
              <div className="bg-white/10 w-16 h-16 rounded-full flex items-center justify-center mx-auto mb-4">
                <svg className="h-8 w-8" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 6.253v13m0-13C10.832 5.477 9.246 5 7.5 5S4.168 5.477 3 6.253v13C4.168 18.477 5.754 18 7.5 18s3.332.477 4.5 1.253m0-13C13.168 5.477 14.754 5 16.5 5c1.746 0 3.332.477 4.5 1.253v13C19.832 18.477 18.246 18 16.5 18c-1.746 0-3.332.477-4.5 1.253" />
                </svg>
              </div>
              <h3 className="text-xl font-semibold mb-2">User Guide</h3>
              <p className="text-blue-100 mb-4">
                Learn how to use the student portal effectively
              </p>
              <button className="bg-white text-blue-900 px-6 py-2 rounded-lg font-medium hover:bg-gray-100 transition-colors">
                View Guide
              </button>
            </div>

            <div className="text-center">
              <div className="bg-white/10 w-16 h-16 rounded-full flex items-center justify-center mx-auto mb-4">
                <svg className="h-8 w-8" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 8h2a2 2 0 012 2v6a2 2 0 01-2 2h-2v4l-4-4H9a1.994 1.994 0 01-1.414-.586m0 0L11 14h4a2 2 0 002-2V6a2 2 0 00-2-2H5a2 2 0 00-2 2v6a2 2 0 002 2h2v4l.586-.586z" />
                </svg>
              </div>
              <h3 className="text-xl font-semibold mb-2">Live Chat</h3>
              <p className="text-blue-100 mb-4">
                Chat with a support representative in real-time
              </p>
              <button className="bg-white text-blue-900 px-6 py-2 rounded-lg font-medium hover:bg-gray-100 transition-colors">
                Start Chat
              </button>
            </div>
          </div>

          <div className="text-center mt-12 pt-8 border-t border-white/20">
            <p className="text-blue-100">
              Support Hours: Monday - Friday, 8:00 AM - 6:00 PM | Emergency Support: Available 24/7
            </p>
            <p className="text-blue-100 mt-2">
              Phone: (555) 123-HELP | Email: support@university.edu
            </p>
          </div>
        </div>
      </section>
      
      <Footer />
    </div>
  );
}
