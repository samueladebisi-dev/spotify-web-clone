import React from 'react'
import { ChevronLeft, ChevronRight, Bell, User } from 'lucide-react'
import '../styles/TopBar.css'

export default function TopBar({ title, gradient }) {
  return (
    <div className="topbar" style={gradient ? { background: gradient } : {}}>
      <div className="topbar-nav">
        <button className="topbar-nav-btn"><ChevronLeft size={20} /></button>
        <button className="topbar-nav-btn"><ChevronRight size={20} /></button>
      </div>
      {title && <h1 className="topbar-title">{title}</h1>}
      <div className="topbar-user">
        <button className="topbar-icon-btn"><Bell size={18} /></button>
        <button className="topbar-avatar">
          <User size={16} />
        </button>
      </div>
    </div>
  )
}
