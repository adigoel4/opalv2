"use client"

import { useState } from "react"
import { VisitHeader } from "@/components/visit/visit-header"
import { UserPlus } from "lucide-react"

export default function NewVisitPage() {
  const [selectedPatient, setSelectedPatient] = useState("")
  const [pronouns, setPronouns] = useState("")
  const [selectedTemplate, setSelectedTemplate] = useState("")
  const [isRecording, setIsRecording] = useState(false)

  const handlePatientChange = (name: string, patientPronouns: string) => {
    setSelectedPatient(name)
    setPronouns(patientPronouns)
  }

  const handleTemplateChange = (template: string) => {
    setSelectedTemplate(template)
  }

  return (
    <div className="flex flex-col h-full">
      {/* Visit Configuration Bar */}
      <VisitHeader
        patientName={selectedPatient}
        pronouns={pronouns}
        template={selectedTemplate}
        onPatientChange={handlePatientChange}
        onTemplateChange={handleTemplateChange}
        readOnly={false}
        isRecording={isRecording}
        onRecordToggle={() => setIsRecording(!isRecording)}
      />

      {/* Main Content Area */}
      <div className="flex-1 p-8">
        <div className="max-w-4xl mx-auto">
          {selectedPatient ? (
            <div className="space-y-6">
              <div>
                <h2 className="text-2xl font-semibold">New Visit</h2>
                <p className="text-muted-foreground mt-1">
                  Patient: {selectedPatient} {pronouns && `(${pronouns})`}
                </p>
              </div>

              {isRecording && (
                <div className="bg-destructive/10 border border-destructive/20 rounded-lg p-4">
                  <div className="flex items-center gap-3">
                    <div className="relative">
                      <div className="h-3 w-3 bg-destructive rounded-full animate-pulse"></div>
                      <div className="absolute inset-0 h-3 w-3 bg-destructive rounded-full animate-ping"></div>
                    </div>
                    <p className="text-sm font-medium text-destructive">
                      Recording in progress...
                    </p>
                  </div>
                </div>
              )}

              <div className="bg-muted rounded-lg p-6 min-h-[300px] flex items-center justify-center">
                <p className="text-muted-foreground text-center">
                  {isRecording 
                    ? "Conversation transcript will appear here..."
                    : "Click 'Record Conversation' in the header to begin capturing the visit"}
                </p>
              </div>
            </div>
          ) : (
            <div className="flex items-center justify-center h-full">
              <div className="text-center space-y-4">
                <UserPlus className="h-12 w-12 text-muted-foreground mx-auto" />
                <h3 className="text-xl font-semibold">Select a Patient</h3>
                <p className="text-muted-foreground max-w-md">
                  Search for an existing patient or add a new one to begin the visit.
                </p>
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  )
}