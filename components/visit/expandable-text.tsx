"use client"

import { useState } from "react"
import { findExpandableText } from "@/lib/expansions"
import {
  Tooltip,
  TooltipContent,
  TooltipProvider,
  TooltipTrigger,
} from "@/components/ui/tooltip"
import { Button } from "@/components/ui/button"
import { Check, Sparkles } from "lucide-react"

interface ExpandableTextProps {
  content: string
  onExpand?: (original: string, expanded: string) => void
}

interface ExpansionMatch {
  original: string
  expanded: string
  start: number
  end: number
}

export function ExpandableText({ content, onExpand }: ExpandableTextProps) {
  const [appliedExpansions, setAppliedExpansions] = useState<Set<string>>(new Set())
  
  const expansionMatches = findExpandableText(content)
  
  const handleExpansion = (match: ExpansionMatch) => {
    setAppliedExpansions(prev => new Set([...prev, match.original]))
    onExpand?.(match.original, match.expanded)
  }
  
  if (expansionMatches.length === 0) {
    return <span>{content}</span>
  }
  
  const renderTextWithHighlights = () => {
    let lastIndex = 0
    const elements: React.ReactNode[] = []
    
    expansionMatches.forEach((match, index) => {
      // Add text before the match
      if (match.start > lastIndex) {
        elements.push(
          <span key={`text-${index}`}>
            {content.slice(lastIndex, match.start)}
          </span>
        )
      }
      
      const isApplied = appliedExpansions.has(match.original)
      
      // Add the expandable text
      elements.push(
        <TooltipProvider key={`match-${index}`}>
          <Tooltip>
            <TooltipTrigger asChild>
              {isApplied ? (
                <span className="bg-green-50 text-green-700 px-1 rounded-sm inline">
                  <span>{match.expanded}</span>
                  <Check className="h-3 w-3 text-green-600 inline ml-1" />
                </span>
              ) : (
                <button
                  className="h-auto p-0 font-normal text-left transition-all rounded-sm bg-[#fdf2d6] text-[#805500] px-1 hover:bg-[#fceed1] hover:text-[#704800] inline cursor-pointer"
                  onClick={() => handleExpansion(match)}
                >
                  {match.original}
                </button>
              )}
            </TooltipTrigger>
            <TooltipContent 
              side="top" 
              className="max-w-xs bg-popover text-popover-foreground border border-border shadow-md rounded-lg p-4"
              sideOffset={8}
            >
              <div className="space-y-3">
                <div className="text-xs font-medium text-muted-foreground uppercase tracking-wide">
                  {isApplied ? 'Expansion Applied' : 'Will expand to'}
                </div>
                <div className="text-sm leading-relaxed text-foreground">
                  "{match.expanded}"
                </div>
                {!isApplied && (
                  <div className="text-xs text-muted-foreground">
                    Click to apply
                  </div>
                )}
              </div>
            </TooltipContent>
          </Tooltip>
        </TooltipProvider>
      )
      
      lastIndex = match.end
    })
    
    // Add remaining text
    if (lastIndex < content.length) {
      elements.push(
        <span key="text-end">
          {content.slice(lastIndex)}
        </span>
      )
    }
    
    return elements
  }
  
  return <span>{renderTextWithHighlights()}</span>
}