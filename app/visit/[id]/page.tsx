"use client"

import { useState } from "react"
import { VisitHeader } from "@/components/visit/visit-header"
import { EditableNoteViewer } from "@/components/visit/editable-note-viewer"
import { visits } from "@/lib/visit-data"
import { useParams } from "next/navigation"
import { Calendar, Clock, ChevronDown, ChevronUp } from "lucide-react"
import {
  Tabs,
  TabsContent,
  TabsList,
  TabsTrigger,
} from "@/components/ui/tabs"
import { Button } from "@/components/ui/button"
import {
  Collapsible,
  CollapsibleContent,
  CollapsibleTrigger,
} from "@/components/ui/collapsible"

export default function VisitPage() {
  const params = useParams()
  const visitId = params.id as string
  const visit = visits[visitId]
  const [summaryOpen, setSummaryOpen] = useState(true)

  if (!visit) {
    return (
      <div className="flex h-full items-center justify-center p-8">
        <div className="text-center space-y-4">
          <h2 className="text-2xl font-semibold text-foreground/80">
            Visit Not Found
          </h2>
          <p className="text-muted-foreground">
            The visit you're looking for doesn't exist.
          </p>
        </div>
      </div>
    )
  }

  const handleSectionUpdate = (sectionId: string, content: string | string[]) => {
    // In a real app, this would update the backend
    console.log(`Updating section ${sectionId}:`, content)
  }

  return (
    <div className="flex flex-col h-full">
      {/* Visit Header */}
      <VisitHeader
        patientName={visit.patientName}
        pronouns={visit.pronouns}
        template={visit.template}
        readOnly={true}
      />

      {/* Visit Content */}
      <div className="flex-1 overflow-auto">
        <div className="max-w-4xl mx-auto p-8">
          {/* Visit Metadata */}
          <div className="mb-8">
            <h1 className="text-2xl font-semibold mb-3">{visit.type} Visit</h1>
            <div className="flex items-center gap-6 text-sm text-muted-foreground">
              <div className="flex items-center gap-2">
                <Calendar className="h-4 w-4" />
                <span>{new Date(visit.date).toLocaleDateString('en-US', { 
                  weekday: 'long',
                  year: 'numeric',
                  month: 'long',
                  day: 'numeric'
                })}</span>
              </div>
              <div className="flex items-center gap-2">
                <Clock className="h-4 w-4" />
                <span>{visit.time}</span>
              </div>
            </div>
          </div>

          {/* Tabs for Notes and Transcript */}
          <Tabs defaultValue="notes" className="space-y-6">
            <TabsList className="grid w-full grid-cols-2">
              <TabsTrigger value="notes">Clinical Notes</TabsTrigger>
              <TabsTrigger value="transcript">Transcript</TabsTrigger>
            </TabsList>

            <TabsContent value="notes" className="space-y-6">
              <div className="bg-card backdrop-blur-md rounded-lg border p-6 shadow-lg">
                <div className="mb-6">
                  <h3 className="text-lg font-semibold mb-2 text-primary">Clinical Notes</h3>
                  <p className="text-sm text-muted-foreground">
                    Generated directly from transcript. Click edit to modify sections.
                  </p>
                </div>
                <EditableNoteViewer 
                  sections={visit.sections} 
                  onSectionUpdate={handleSectionUpdate}
                />
              </div>
            </TabsContent>

            <TabsContent value="transcript" className="space-y-6">
              <div className="bg-card backdrop-blur-md rounded-lg border p-6 shadow-lg">
                {/* Summary Section */}
                <Collapsible open={summaryOpen} onOpenChange={setSummaryOpen}>
                  <CollapsibleTrigger asChild>
                    <Button
                      variant="ghost"
                      className="flex items-center justify-between w-full p-0 h-auto hover:bg-transparent"
                    >
                      <h3 className="text-lg font-semibold text-primary">Summary</h3>
                      {summaryOpen ? (
                        <ChevronUp className="h-4 w-4" />
                      ) : (
                        <ChevronDown className="h-4 w-4" />
                      )}
                    </Button>
                  </CollapsibleTrigger>
                  <CollapsibleContent className="mt-4">
                    <div className="bg-accent rounded-2xl p-4 border-l-4 border-primary shadow-sm">
                      <p className="text-sm leading-relaxed">
                        {visit.transcript.summary}
                      </p>
                    </div>
                  </CollapsibleContent>
                </Collapsible>

                {/* Transcript Content */}
                <div className="mt-6 space-y-4">
                  <h3 className="text-lg font-semibold text-primary">Transcript</h3>
                  <div className="space-y-4">
                    {visit.transcript.content.map((line, index) => (
                      <div key={index} className="flex gap-4">
                        <div className="w-20 shrink-0">
                          <span className={`text-xs font-medium px-2 py-1 rounded-full ${
                            line.speaker === 'Dentist' 
                              ? 'bg-primary text-primary-foreground'
                              : 'bg-secondary text-secondary-foreground'
                          }`}>
                            {line.speaker}
                          </span>
                        </div>
                        <div className="flex-1">
                          <p className="text-sm leading-relaxed">{line.text}</p>
                        </div>
                      </div>
                    ))}
                  </div>
                </div>
              </div>
            </TabsContent>
          </Tabs>
        </div>
      </div>
    </div>
  )
}