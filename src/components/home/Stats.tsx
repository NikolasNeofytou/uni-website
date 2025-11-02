import React from 'react'
import { TrendingUp, Users, Award, Globe } from 'lucide-react'

const Stats = () => {
  const stats = [
    {
      number: '95%',
      label: 'Graduate Employment Rate',
      description: 'within 6 months of graduation',
      icon: TrendingUp,
      color: 'text-green-600'
    },
    {
      number: '120+',
      label: 'Countries Represented',
      description: 'in our diverse student body',
      icon: Globe,
      color: 'text-blue-600'
    },
    {
      number: '15:1',
      label: 'Student to Faculty Ratio',
      description: 'ensuring personalized attention',
      icon: Users,
      color: 'text-purple-600'
    },
    {
      number: '500+',
      label: 'Research Projects',
      description: 'advancing knowledge annually',
      icon: Award,
      color: 'text-orange-600'
    }
  ]

  return (
    <section className="py-16 bg-neutral-900 text-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-12">
          <h2 className="text-3xl sm:text-4xl font-bold mb-4">
            University by the Numbers
          </h2>
          <p className="text-lg text-neutral-300 max-w-2xl mx-auto">
            Our commitment to excellence is reflected in our achievements and 
            the success of our community.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
          {stats.map((stat, index) => {
            const Icon = stat.icon
            return (
              <div
                key={index}
                className="text-center group hover:transform hover:scale-105 transition-all duration-300"
              >
                <div className="mb-4 flex justify-center">
                  <div className="p-4 bg-neutral-800 rounded-full group-hover:bg-neutral-700 transition-colors duration-300">
                    <Icon className={`h-8 w-8 ${stat.color}`} />
                  </div>
                </div>
                <div className="text-4xl lg:text-5xl font-bold mb-2 text-accent-400">
                  {stat.number}
                </div>
                <div className="text-lg font-semibold mb-2">
                  {stat.label}
                </div>
                <div className="text-sm text-neutral-400">
                  {stat.description}
                </div>
              </div>
            )
          })}
        </div>

        {/* Achievement Highlight */}
        <div className="mt-16 text-center">
          <div className="inline-flex items-center bg-accent-500/10 border border-accent-500/20 rounded-full px-6 py-3">
            <Award className="h-5 w-5 text-accent-400 mr-2" />
            <span className="text-accent-400 font-medium">
              Ranked #1 in Student Satisfaction for 5 consecutive years
            </span>
          </div>
        </div>
      </div>
    </section>
  )
}

export default Stats