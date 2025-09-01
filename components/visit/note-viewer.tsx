"use client"

import { useState } from "react"
import { ChevronDown, ChevronRight } from "lucide-react"
import { cn } from "@/lib/utils"

interface Section {
  id: string
  title: string
  content: string | string[]
  type?: "paragraph" | "list" | "objective"
}

interface NoteViewerProps {
  sections: Section[]
  className?: string
}

export function NoteViewer({ sections, className }: NoteViewerProps) {
  const [collapsedSections, setCollapsedSections] = useState<Set<string>>(new Set())

  const toggleSection = (sectionId: string) => {
    const newCollapsed = new Set(collapsedSections)
    if (newCollapsed.has(sectionId)) {
      newCollapsed.delete(sectionId)
    } else {
      newCollapsed.add(sectionId)
    }
    setCollapsedSections(newCollapsed)
  }

  const renderContent = (section: Section) => {
    if (Array.isArray(section.content)) {
      return (
        <ul className="space-y-2 ml-4">
          {section.content.map((item, index) => (
            <li key={index} className="flex">
              <span className="text-muted-foreground mr-2">•</span>
              <span className="flex-1">{item}</span>
            </li>
          ))}
        </ul>
      )
    }

    if (section.type === "objective") {
      return (
        <div className="bg-muted rounded-lg p-4 border-l-4 border-primary">
          <p className="text-sm leading-relaxed">{section.content}</p>
        </div>
      )
    }

    return (
      <p className="text-sm leading-relaxed text-foreground/90 whitespace-pre-wrap">
        {section.content}
      </p>
    )
  }

  return (
    <div className={cn("space-y-6", className)}>
      {sections.map((section) => {
        const isCollapsed = collapsedSections.has(section.id)
        
        return (
          <div key={section.id} className="group">
            <button
              onClick={() => toggleSection(section.id)}
              className="flex items-center gap-2 w-full text-left mb-3 hover:text-primary transition-colors"
            >
              {isCollapsed ? (
                <ChevronRight className="h-4 w-4 text-muted-foreground" />
              ) : (
                <ChevronDown className="h-4 w-4 text-muted-foreground" />
              )}
              <h3 className="font-semibold text-sm uppercase tracking-wide text-muted-foreground group-hover:text-foreground transition-colors">
                {section.title}
              </h3>
            </button>
            
            {!isCollapsed && (
              <div className="ml-6 animate-in slide-in-from-top-1 duration-200">
                {renderContent(section)}
              </div>
            )}
          </div>
        )
      })}
    </div>
  )
}