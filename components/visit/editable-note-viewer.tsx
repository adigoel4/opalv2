"use client"

import { useState } from "react"
import { ChevronDown, ChevronRight, Edit3, Check, X, Plus, Trash2 } from "lucide-react"
import { Button } from "@/components/ui/button"
import { Textarea } from "@/components/ui/textarea"
import { Input } from "@/components/ui/input"
import { cn } from "@/lib/utils"
import { ExpandableText } from "./expandable-text"

interface Section {
  id: string
  title: string
  content: string | string[]
  type?: "paragraph" | "list" | "objective"
  editable?: boolean
}

interface EditableNoteViewerProps {
  sections: Section[]
  className?: string
  onSectionUpdate?: (sectionId: string, content: string | string[]) => void
}

export function EditableNoteViewer({ sections, className, onSectionUpdate }: EditableNoteViewerProps) {
  const [collapsedSections, setCollapsedSections] = useState<Set<string>>(new Set())
  const [editingSections, setEditingSections] = useState<Set<string>>(new Set())
  const [editingContent, setEditingContent] = useState<Record<string, string | string[]>>({})

  const toggleSection = (sectionId: string) => {
    const newCollapsed = new Set(collapsedSections)
    if (newCollapsed.has(sectionId)) {
      newCollapsed.delete(sectionId)
    } else {
      newCollapsed.add(sectionId)
    }
    setCollapsedSections(newCollapsed)
  }

  const startEditing = (section: Section) => {
    setEditingSections(prev => new Set([...prev, section.id]))
    setEditingContent(prev => ({
      ...prev,
      [section.id]: section.content
    }))
  }

  const cancelEditing = (sectionId: string) => {
    setEditingSections(prev => {
      const newSet = new Set(prev)
      newSet.delete(sectionId)
      return newSet
    })
    setEditingContent(prev => {
      const newContent = { ...prev }
      delete newContent[sectionId]
      return newContent
    })
  }

  const saveEditing = (sectionId: string) => {
    const content = editingContent[sectionId]
    if (content !== undefined) {
      onSectionUpdate?.(sectionId, content)
      setEditingSections(prev => {
        const newSet = new Set(prev)
        newSet.delete(sectionId)
        return newSet
      })
      setEditingContent(prev => {
        const newContent = { ...prev }
        delete newContent[sectionId]
        return newContent
      })
    }
  }

  const updateListItem = (sectionId: string, index: number, value: string) => {
    const currentContent = editingContent[sectionId] as string[]
    const newContent = [...currentContent]
    newContent[index] = value
    setEditingContent(prev => ({
      ...prev,
      [sectionId]: newContent
    }))
  }

  const addListItem = (sectionId: string) => {
    const currentContent = editingContent[sectionId] as string[]
    setEditingContent(prev => ({
      ...prev,
      [sectionId]: [...currentContent, ""]
    }))
  }

  const removeListItem = (sectionId: string, index: number) => {
    const currentContent = editingContent[sectionId] as string[]
    const newContent = currentContent.filter((_, i) => i !== index)
    setEditingContent(prev => ({
      ...prev,
      [sectionId]: newContent
    }))
  }

  const renderContent = (section: Section) => {
    const isEditing = editingSections.has(section.id)
    const editContent = editingContent[section.id] || section.content

    if (isEditing) {
      if (Array.isArray(editContent)) {
        return (
          <div className="space-y-3">
            {editContent.map((item, index) => (
              <div key={index} className="flex items-center gap-2">
                <span className="text-muted-foreground text-sm">•</span>
                <Input
                  value={item}
                  onChange={(e) => updateListItem(section.id, index, e.target.value)}
                  className="flex-1"
                />
                {editContent.length > 1 && (
                  <Button
                    variant="ghost"
                    size="sm"
                    onClick={() => removeListItem(section.id, index)}
                  >
                    <Trash2 className="h-3 w-3" />
                  </Button>
                )}
              </div>
            ))}
            <Button
              variant="ghost"
              size="sm"
              onClick={() => addListItem(section.id)}
              className="gap-2"
            >
              <Plus className="h-3 w-3" />
              Add item
            </Button>
          </div>
        )
      } else {
        return (
          <Textarea
            value={editContent as string}
            onChange={(e) => setEditingContent(prev => ({
              ...prev,
              [section.id]: e.target.value
            }))}
            className="min-h-[100px] resize-none"
          />
        )
      }
    }

    // Display mode
    if (Array.isArray(section.content)) {
      return (
        <ul className="space-y-2 ml-4">
          {section.content.map((item, index) => (
            <li key={index} className="flex">
              <span className="text-primary/60 mr-3 text-sm">•</span>
              <span className="flex-1 text-sm leading-relaxed">
                <ExpandableText content={item} />
              </span>
            </li>
          ))}
        </ul>
      )
    }

    if (section.type === "objective") {
      return (
        <div className="bg-background p-4 border">
          <p className="text-sm leading-relaxed whitespace-pre-wrap">
            <ExpandableText content={section.content as string} />
          </p>
        </div>
      )
    }

    return (
      <p className="text-sm leading-relaxed text-foreground/90 whitespace-pre-wrap">
        <ExpandableText content={section.content as string} />
      </p>
    )
  }

  const getSectionTitleColor = () => {
    return "font-semibold text-sm uppercase tracking-wide"
  }

  return (
    <div className={cn("space-y-6", className)}>
      {sections.map((section) => {
        const isCollapsed = collapsedSections.has(section.id)
        const isEditing = editingSections.has(section.id)
        
        return (
          <div key={section.id} className="group">
            <div className="flex items-center justify-between mb-3">
              <button
                onClick={() => toggleSection(section.id)}
                className="flex items-center gap-2 hover:text-primary transition-colors group/header"
              >
                {isCollapsed ? (
                  <ChevronRight className="h-4 w-4 text-muted-foreground" />
                ) : (
                  <ChevronDown className="h-4 w-4 text-muted-foreground" />
                )}
                <h3 className={cn(
                  getSectionTitleColor(section),
                  "px-2 py-1 rounded-md transition-all duration-200",
                  "text-muted-foreground",
                  "group-hover/header:bg-muted/30 group-hover/header:text-foreground"
                )}>
                  {section.title}
                </h3>
              </button>
              
              {!isCollapsed && section.editable && (
                <div className="flex items-center gap-2">
                  {isEditing ? (
                    <>
                      <Button
                        variant="ghost"
                        size="sm"
                        onClick={() => saveEditing(section.id)}
                        className="gap-1"
                      >
                        <Check className="h-3 w-3" />
                        Save
                      </Button>
                      <Button
                        variant="ghost"
                        size="sm"
                        onClick={() => cancelEditing(section.id)}
                        className="gap-1"
                      >
                        <X className="h-3 w-3" />
                        Cancel
                      </Button>
                    </>
                  ) : (
                    <Button
                      variant="ghost"
                      size="sm"
                      onClick={() => startEditing(section)}
                      className="opacity-0 group-hover:opacity-100 transition-opacity gap-1"
                    >
                      <Edit3 className="h-3 w-3" />
                      Edit
                    </Button>
                  )}
                </div>
              )}
            </div>
            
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