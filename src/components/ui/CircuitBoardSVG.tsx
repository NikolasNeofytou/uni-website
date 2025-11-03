'use client'

import React from 'react'

interface CircuitBoardSVGProps {
  className?: string
  animate?: boolean
}

const CircuitBoardSVG: React.FC<CircuitBoardSVGProps> = ({ 
  className = '', 
  animate = true 
}) => {
  return (
    <div className={`absolute inset-0 pointer-events-none opacity-10 ${className}`}>
      <svg
        width="100%"
        height="100%"
        viewBox="0 0 800 600"
        xmlns="http://www.w3.org/2000/svg"
        className="w-full h-full"
      >
        <defs>
          {/* Circuit path definitions */}
          <pattern id="circuitGrid" x="0" y="0" width="40" height="40" patternUnits="userSpaceOnUse">
            <path
              d="M 40 0 L 0 0 0 40"
              fill="none"
              stroke="currentColor"
              strokeWidth="0.5"
              opacity="0.3"
            />
          </pattern>

          {/* Animated pulse gradient */}
          <linearGradient id="pulseGradient" x1="0%" y1="0%" x2="100%" y2="0%">
            <stop offset="0%" stopColor="transparent" />
            <stop offset="30%" stopColor="#06b6d4" stopOpacity="0.6" />
            <stop offset="70%" stopColor="#8b5cf6" stopOpacity="0.6" />
            <stop offset="100%" stopColor="transparent" />
            {animate && (
              <animateTransform
                attributeName="gradientTransform"
                type="translate"
                values="-200 0; 800 0; -200 0"
                dur="4s"
                repeatCount="indefinite"
              />
            )}
          </linearGradient>

          {/* Component definitions */}
          <g id="resistor">
            <rect x="-8" y="-2" width="16" height="4" fill="none" stroke="currentColor" strokeWidth="1"/>
            <path d="M -8,0 L -6,-2 L -2,2 L 2,-2 L 6,2 L 8,0" fill="none" stroke="currentColor" strokeWidth="1"/>
          </g>

          <g id="capacitor">
            <line x1="-4" y1="-6" x2="-4" y2="6" stroke="currentColor" strokeWidth="2"/>
            <line x1="4" y1="-6" x2="4" y2="6" stroke="currentColor" strokeWidth="2"/>
          </g>

          <g id="ic">
            <rect x="-12" y="-8" width="24" height="16" fill="none" stroke="currentColor" strokeWidth="1"/>
            <circle cx="-8" cy="-4" r="1" fill="currentColor"/>
          </g>
        </defs>

        {/* Background grid */}
        <rect width="100%" height="100%" fill="url(#circuitGrid)" />

        {/* Main circuit traces */}
        <g stroke="currentColor" strokeWidth="2" fill="none" opacity="0.4">
          {/* Horizontal traces */}
          <path
            d="M 50 150 L 200 150 L 200 100 L 350 100"
            className={animate ? "animate-circuit-trace" : ""}
            strokeDasharray={animate ? "5,5" : "none"}
          />
          <path
            d="M 400 200 L 550 200 L 550 250 L 700 250"
            className={animate ? "animate-circuit-trace" : ""}
            strokeDasharray={animate ? "8,4" : "none"}
            style={{ animationDelay: '1s' }}
          />
          <path
            d="M 100 350 L 300 350 L 300 400 L 500 400"
            className={animate ? "animate-circuit-trace" : ""}
            strokeDasharray={animate ? "6,6" : "none"}
            style={{ animationDelay: '2s' }}
          />

          {/* Vertical traces */}
          <path
            d="M 250 50 L 250 200 L 300 200 L 300 300"
            className={animate ? "animate-circuit-trace" : ""}
            strokeDasharray={animate ? "4,8" : "none"}
            style={{ animationDelay: '0.5s' }}
          />
          <path
            d="M 500 80 L 500 180 L 450 180 L 450 320"
            className={animate ? "animate-circuit-trace" : ""}
            strokeDasharray={animate ? "7,3" : "none"}
            style={{ animationDelay: '1.5s' }}
          />
        </g>

        {/* Circuit components */}
        <g fill="currentColor" opacity="0.6">
          {/* Resistors */}
          <g transform="translate(150,150)">
            <use href="#resistor" />
            {animate && (
              <circle r="3" fill="url(#pulseGradient)" opacity="0.8">
                <animate attributeName="r" values="3;6;3" dur="2s" repeatCount="indefinite" />
              </circle>
            )}
          </g>
          <g transform="translate(400,250)">
            <use href="#resistor" />
          </g>
          <g transform="translate(350,400)">
            <use href="#resistor" />
          </g>

          {/* Capacitors */}
          <g transform="translate(300,100)">
            <use href="#capacitor" />
          </g>
          <g transform="translate(550,200)">
            <use href="#capacitor" />
          </g>

          {/* ICs */}
          <g transform="translate(250,250)">
            <use href="#ic" />
            {animate && (
              <g>
                <circle cx="-8" cy="-4" r="2" fill="#10b981" opacity="0.8">
                  <animate attributeName="opacity" values="0.3;1;0.3" dur="1.5s" repeatCount="indefinite" />
                </circle>
                <circle cx="8" cy="4" r="1.5" fill="#06b6d4" opacity="0.6">
                  <animate attributeName="opacity" values="0.5;1;0.5" dur="2s" repeatCount="indefinite" />
                </circle>
              </g>
            )}
          </g>
          <g transform="translate(500,350)">
            <use href="#ic" />
          </g>
        </g>

        {/* Connection points */}
        <g fill="currentColor" opacity="0.8">
          <circle cx="200" cy="100" r="3" />
          <circle cx="300" cy="200" r="3" />
          <circle cx="500" cy="180" r="3" />
          <circle cx="300" cy="350" r="3" />
          
          {animate && (
            <>
              <circle cx="200" cy="100" r="5" fill="#06b6d4" opacity="0.4">
                <animate attributeName="r" values="3;8;3" dur="3s" repeatCount="indefinite" />
                <animate attributeName="opacity" values="0.4;0.8;0.4" dur="3s" repeatCount="indefinite" />
              </circle>
              <circle cx="500" cy="180" r="4" fill="#8b5cf6" opacity="0.5">
                <animate attributeName="r" values="2;6;2" dur="2.5s" repeatCount="indefinite" />
                <animate attributeName="opacity" values="0.5;0.9;0.5" dur="2.5s" repeatCount="indefinite" />
              </circle>
            </>
          )}
        </g>

        {/* Data flow indicators */}
        {animate && (
          <g>
            {/* Signal flow particles */}
            <circle r="2" fill="#10b981">
              <animateMotion dur="4s" repeatCount="indefinite">
                <path d="M 50,150 L 200,150 L 200,100 L 350,100" />
              </animateMotion>
            </circle>
            <circle r="1.5" fill="#06b6d4">
              <animateMotion dur="5s" repeatCount="indefinite" begin="1s">
                <path d="M 400,200 L 550,200 L 550,250 L 700,250" />
              </animateMotion>
            </circle>
            <circle r="1" fill="#8b5cf6">
              <animateMotion dur="3.5s" repeatCount="indefinite" begin="0.5s">
                <path d="M 250,50 L 250,200 L 300,200 L 300,300" />
              </animateMotion>
            </circle>
          </g>
        )}
      </svg>
    </div>
  )
}

export default CircuitBoardSVG
