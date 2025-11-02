'use client'

import React from 'react'
import Navbar from '@/components/layout/Navbar'
import Footer from '@/components/layout/Footer'
import { Download, Calendar, FileText, ExternalLink } from 'lucide-react'

export default function CalendarDownloadPage() {
  const academicCalendars = [
    {
      title: '2024-2025 Academic Calendar',
      description: 'Complete academic year calendar including semester dates, holidays, and important deadlines.',
      formats: [
        { type: 'PDF', size: '2.1 MB', url: '/calendars/2024-2025-academic-calendar.pdf' },
        { type: 'iCal', size: '45 KB', url: '/calendars/2024-2025-academic-calendar.ics' },
        { type: 'Google Calendar', size: 'Link', url: 'https://calendar.google.com/calendar/u/0?cid=university.edu' },
      ]
    },
    {
      title: '2025-2026 Academic Calendar (Draft)',
      description: 'Preliminary academic year calendar. Subject to changes and updates.',
      formats: [
        { type: 'PDF', size: '2.0 MB', url: '/calendars/2025-2026-academic-calendar-draft.pdf' },
        { type: 'iCal', size: '42 KB', url: '/calendars/2025-2026-academic-calendar-draft.ics' },
      ]
    }
  ]

  const importantDates = [
    { date: '2024-08-26', event: 'Fall Semester Begins' },
    { date: '2024-09-02', event: 'Labor Day - No Classes' },
    { date: '2024-10-14', event: 'Fall Break Begins' },
    { date: '2024-10-16', event: 'Classes Resume' },
    { date: '2024-11-25', event: 'Thanksgiving Break Begins' },
    { date: '2024-12-02', event: 'Classes Resume' },
    { date: '2024-12-13', event: 'Final Exams Begin' },
    { date: '2024-12-20', event: 'Fall Semester Ends' },
    { date: '2025-01-13', event: 'Spring Semester Begins' },
    { date: '2025-01-20', event: 'MLK Day - No Classes' },
    { date: '2025-03-10', event: 'Spring Break Begins' },
    { date: '2025-03-17', event: 'Classes Resume' },
    { date: '2025-04-25', event: 'Reading Day' },
    { date: '2025-04-28', event: 'Final Exams Begin' },
    { date: '2025-05-09', event: 'Commencement' },
    { date: '2025-05-10', event: 'Spring Semester Ends' },
  ]

  const handleDownload = (url: string, filename: string) => {
    // In a real implementation, this would handle the actual file download
    console.log(`Downloading ${filename} from ${url}`)
    // For demo purposes, we'll just show an alert
    alert(`Downloading ${filename}...`)
  }

  const formatDate = (dateString: string) => {
    const date = new Date(dateString)
    return date.toLocaleDateString('en-US', { 
      weekday: 'long',
      year: 'numeric', 
      month: 'long', 
      day: 'numeric' 
    })
  }

  return (
    <main className="min-h-screen bg-white">
      <Navbar />
      
      {/* Page Header */}
      <section className="bg-gradient-to-r from-primary-600 to-primary-700 text-white py-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center">
            <Calendar className="h-16 w-16 mx-auto mb-4 text-accent-400" />
            <h1 className="text-4xl sm:text-5xl font-bold mb-4">
              Academic Calendars
            </h1>
            <p className="text-xl text-primary-100 max-w-2xl mx-auto">
              Download official academic calendars and never miss important dates. 
              Available in multiple formats for easy integration with your devices.
            </p>
          </div>
        </div>
      </section>

      {/* Calendar Downloads */}
      <section className="py-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="mb-12">
            <h2 className="text-3xl font-bold text-gray-900 mb-4">Download Calendars</h2>
            <p className="text-lg text-gray-600">
              Choose your preferred format and add our academic calendar to your personal calendar app.
            </p>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 mb-16">
            {academicCalendars.map((calendar, index) => (
              <div
                key={index}
                className="bg-white rounded-xl shadow-lg border border-gray-200 overflow-hidden"
              >
                <div className="p-6">
                  <div className="flex items-center mb-4">
                    <FileText className="h-8 w-8 text-primary-600 mr-3" />
                    <h3 className="text-xl font-semibold text-gray-900">
                      {calendar.title}
                    </h3>
                  </div>
                  
                  <p className="text-gray-600 mb-6">
                    {calendar.description}
                  </p>

                  <div className="space-y-3">
                    {calendar.formats.map((format, formatIndex) => (
                      <div
                        key={formatIndex}
                        className="flex items-center justify-between p-3 bg-gray-50 rounded-lg hover:bg-gray-100 transition-colors"
                      >
                        <div className="flex items-center">
                          <div className="flex-shrink-0 w-10 h-10 bg-primary-100 rounded-lg flex items-center justify-center mr-3">
                            {format.type === 'Google Calendar' ? (
                              <ExternalLink className="h-5 w-5 text-primary-600" />
                            ) : (
                              <Download className="h-5 w-5 text-primary-600" />
                            )}
                          </div>
                          <div>
                            <div className="font-medium text-gray-900">{format.type}</div>
                            <div className="text-sm text-gray-600">{format.size}</div>
                          </div>
                        </div>
                        
                        <button
                          onClick={() => handleDownload(format.url, `${calendar.title}.${format.type.toLowerCase()}`)}
                          className="inline-flex items-center px-4 py-2 bg-primary-600 text-white font-medium rounded-lg hover:bg-primary-700 transition-colors"
                        >
                          {format.type === 'Google Calendar' ? (
                            <>
                              <ExternalLink className="h-4 w-4 mr-2" />
                              Subscribe
                            </>
                          ) : (
                            <>
                              <Download className="h-4 w-4 mr-2" />
                              Download
                            </>
                          )}
                        </button>
                      </div>
                    ))}
                  </div>
                </div>
              </div>
            ))}
          </div>

          {/* Important Dates Quick Reference */}
          <div className="bg-gradient-to-r from-accent-50 to-accent-100 rounded-xl p-8">
            <div className="flex items-center mb-6">
              <Calendar className="h-8 w-8 text-accent-600 mr-3" />
              <h3 className="text-2xl font-bold text-accent-900">
                Important Dates 2024-2025
              </h3>
            </div>
            
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
              {importantDates.map((item, index) => (
                <div
                  key={index}
                  className="bg-white rounded-lg p-4 border border-accent-200 hover:shadow-md transition-shadow"
                >
                  <div className="text-sm font-medium text-accent-600 mb-1">
                    {formatDate(item.date)}
                  </div>
                  <div className="text-gray-900 font-medium">
                    {item.event}
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Instructions */}
          <div className="mt-16 bg-white rounded-xl shadow-lg border border-gray-200 p-8">
            <h3 className="text-2xl font-bold text-gray-900 mb-6">How to Use</h3>
            
            <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
              <div className="text-center">
                <div className="w-16 h-16 bg-blue-100 rounded-full flex items-center justify-center mx-auto mb-4">
                  <Download className="h-8 w-8 text-blue-600" />
                </div>
                <h4 className="text-lg font-semibold text-gray-900 mb-2">Download</h4>
                <p className="text-gray-600 text-sm">
                  Choose your preferred format (PDF, iCal, or Google Calendar) and download the calendar file.
                </p>
              </div>
              
              <div className="text-center">
                <div className="w-16 h-16 bg-green-100 rounded-full flex items-center justify-center mx-auto mb-4">
                  <Calendar className="h-8 w-8 text-green-600" />
                </div>
                <h4 className="text-lg font-semibold text-gray-900 mb-2">Import</h4>
                <p className="text-gray-600 text-sm">
                  Import the calendar into your favorite calendar app (Apple Calendar, Google Calendar, Outlook, etc.).
                </p>
              </div>
              
              <div className="text-center">
                <div className="w-16 h-16 bg-purple-100 rounded-full flex items-center justify-center mx-auto mb-4">
                  <ExternalLink className="h-8 w-8 text-purple-600" />
                </div>
                <h4 className="text-lg font-semibold text-gray-900 mb-2">Stay Updated</h4>
                <p className="text-gray-600 text-sm">
                  Receive automatic notifications for important academic dates and deadlines.
                </p>
              </div>
            </div>

            <div className="mt-8 p-4 bg-yellow-50 border border-yellow-200 rounded-lg">
              <div className="flex">
                <div className="flex-shrink-0">
                  <FileText className="h-5 w-5 text-yellow-600" />
                </div>
                <div className="ml-3">
                  <p className="text-sm text-yellow-800">
                    <strong>Note:</strong> Calendars are updated regularly. We recommend subscribing to the 
                    Google Calendar link for automatic updates, or periodically re-downloading the files.
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      <Footer />
    </main>
  )
}