"use client"

import { useState } from "react"
import { 
  Search, 
  UserPlus, 
  ChevronDown,
  FileUp,
  Copy,
  Check,
  Mic,
  MicOff
} from "lucide-react"
import { Button } from "@/components/ui/button"
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
  SelectSeparator,
} from "@/components/ui/select"
import {
  Popover,
  PopoverContent,
  PopoverTrigger,
} from "@/components/ui/popover"
import {
  Command,
  CommandEmpty,
  CommandGroup,
  CommandInput,
  CommandItem,
  CommandList,
} from "@/components/ui/command"

interface VisitHeaderProps {
  patientName?: string
  pronouns?: string
  template?: string
  onPatientChange?: (name: string, pronouns: string) => void
  onTemplateChange?: (template: string) => void
  readOnly?: boolean
  isRecording?: boolean
  onRecordToggle?: () => void
}

const existingPatients = [
  { id: "1", name: "John Doe", pronouns: "he/him" },
  { id: "2", name: "Jane Smith", pronouns: "she/her" },
  { id: "3", name: "Robert Johnson", pronouns: "they/them" },
]

const templates = [
  { id: "new", name: "New Patient", icon: "📋", category: "patient" },
  { id: "existing", name: "Existing Patient", icon: "👤", category: "patient" },
  { id: "crown-prep", name: "Crown Preparation", icon: "👑", category: "procedure" },
  { id: "crown-fit", name: "Crown Fit", icon: "✨", category: "procedure" },
  { id: "filling", name: "Filling", icon: "🦷", category: "procedure" },
  { id: "extraction", name: "Extraction", icon: "🔧", category: "procedure" },
  { id: "root-canal", name: "Root Canal", icon: "💉", category: "procedure" },
  { id: "cleaning", name: "Cleaning", icon: "🧽", category: "procedure" },
  { id: "exam", name: "Exam & X-rays", icon: "🔍", category: "procedure" },
  { id: "implant", name: "Implant", icon: "⚙️", category: "procedure" },
  { id: "bridge", name: "Bridge", icon: "🌉", category: "procedure" },
]

export function VisitHeader({ 
  patientName = "",
  pronouns = "",
  template = "",
  onPatientChange,
  onTemplateChange,
  readOnly = false,
  isRecording = false,
  onRecordToggle
}: VisitHeaderProps) {
  const [open, setOpen] = useState(false)
  const [searchValue, setSearchValue] = useState("")
  const [selectedPatient, setSelectedPatient] = useState(patientName)
  const [selectedPronouns, setSelectedPronouns] = useState(pronouns)
  const [selectedTemplate, setSelectedTemplate] = useState(template)
  const [copied, setCopied] = useState(false)

  const filteredPatients = existingPatients.filter(patient =>
    patient.name.toLowerCase().includes(searchValue.toLowerCase())
  )

  const showAddNew = searchValue && filteredPatients.length === 0

  const handlePatientSelect = (name: string, patientPronouns: string) => {
    setSelectedPatient(name)
    setSelectedPronouns(patientPronouns)
    onPatientChange?.(name, patientPronouns)
  }

  const handleCopy = () => {
    // Copy transcript to clipboard
    setCopied(true)
    setTimeout(() => setCopied(false), 2000)
  }

  return (
    <div className="border-b bg-background">
      <div className="flex items-center justify-between gap-4 p-4">
        {/* Left Side - Patient Selection */}
        <div className="flex items-center gap-3 flex-1">
          {/* Patient Search/Select */}
          {readOnly ? (
            <div className="flex items-center gap-2 text-sm">
              <span className="font-medium">{selectedPatient}</span>
              {selectedPronouns && (
                <span className="text-muted-foreground">({selectedPronouns})</span>
              )}
            </div>
          ) : (
            <>
              <Popover open={open} onOpenChange={setOpen}>
                <PopoverTrigger asChild>
                  <Button
                    variant="outline"
                    role="combobox"
                    aria-expanded={open}
                    className="w-[280px] justify-between font-normal"
                  >
                    <div className="flex items-center gap-2">
                      <Search className="h-4 w-4 text-muted-foreground" />
                      <span className={selectedPatient ? "" : "text-muted-foreground"}>
                        {selectedPatient || "Search or add patient..."}
                      </span>
                    </div>
                    <ChevronDown className="ml-2 h-4 w-4 shrink-0 opacity-50" />
                  </Button>
                </PopoverTrigger>
                <PopoverContent className="w-[280px] p-0" align="start">
                  <Command shouldFilter={false}>
                    <CommandInput 
                      placeholder="Search patients..." 
                      value={searchValue}
                      onValueChange={setSearchValue}
                    />
                    <CommandList>
                      {showAddNew ? (
                        <CommandEmpty>
                          <button
                            className="flex w-full items-center gap-2 px-2 py-2 text-sm hover:bg-accent rounded-sm transition-colors"
                            onClick={() => {
                              handlePatientSelect(searchValue, "")
                              setSearchValue("")
                              setOpen(false)
                            }}
                          >
                            <UserPlus className="h-4 w-4 text-primary" />
                            <span>Add "{searchValue}" as new patient</span>
                          </button>
                        </CommandEmpty>
                      ) : filteredPatients.length === 0 ? (
                        <CommandEmpty>Start typing to search patients</CommandEmpty>
                      ) : (
                        <CommandGroup>
                          {filteredPatients.map((patient) => (
                            <CommandItem
                              key={patient.id}
                              value={patient.name}
                              onSelect={() => {
                                handlePatientSelect(patient.name, patient.pronouns)
                                setSearchValue("")
                                setOpen(false)
                              }}
                              className="cursor-pointer"
                            >
                              <Check
                                className={`mr-2 h-4 w-4 ${
                                  selectedPatient === patient.name
                                    ? "opacity-100"
                                    : "opacity-0"
                                }`}
                              />
                              <div className="flex flex-col">
                                <span>{patient.name}</span>
                                <span className="text-xs text-muted-foreground">
                                  {patient.pronouns}
                                </span>
                              </div>
                            </CommandItem>
                          ))}
                        </CommandGroup>
                      )}
                    </CommandList>
                  </Command>
                </PopoverContent>
              </Popover>

              {/* Pronouns Select */}
              <Select 
                value={selectedPronouns} 
                onValueChange={(value) => {
                  setSelectedPronouns(value)
                  onPatientChange?.(selectedPatient, value)
                }}
              >
                <SelectTrigger className="w-[140px]">
                  <SelectValue placeholder="Pronouns" />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="he/him">he/him</SelectItem>
                  <SelectItem value="she/her">she/her</SelectItem>
                  <SelectItem value="they/them">they/them</SelectItem>
                  <SelectItem value="other">other</SelectItem>
                </SelectContent>
              </Select>
            </>
          )}
        </div>

        {/* Right Side - Templates and Actions */}
        <div className="flex items-center gap-2">
          {/* Template Select */}
          <Select 
            value={selectedTemplate} 
            onValueChange={(value) => {
              setSelectedTemplate(value)
              onTemplateChange?.(value)
            }}
            disabled={readOnly}
          >
            <SelectTrigger className="w-[180px]">
              <SelectValue placeholder="Select template">
                {templates.find(t => t.id === selectedTemplate) && (
                  <div className="flex items-center gap-2">
                    <span>{templates.find(t => t.id === selectedTemplate)?.icon}</span>
                    <span>{templates.find(t => t.id === selectedTemplate)?.name}</span>
                  </div>
                )}
              </SelectValue>
            </SelectTrigger>
            <SelectContent>
              {/* Patient Templates */}
              {templates.filter(t => t.category === "patient").map((template) => (
                <SelectItem key={template.id} value={template.id}>
                  <div className="flex items-center gap-2">
                    <span>{template.icon}</span>
                    <span>{template.name}</span>
                  </div>
                </SelectItem>
              ))}
              
              <SelectSeparator />
              
              {/* Procedure Templates */}
              {templates.filter(t => t.category === "procedure").map((template) => (
                <SelectItem key={template.id} value={template.id}>
                  <div className="flex items-center gap-2">
                    <span>{template.icon}</span>
                    <span>{template.name}</span>
                  </div>
                </SelectItem>
              ))}
            </SelectContent>
          </Select>

          {readOnly ? (
            <Button 
              variant="outline" 
              size="default"
              onClick={handleCopy}
              className="gap-2"
            >
              {copied ? (
                <>
                  <Check className="h-4 w-4" />
                  Copied
                </>
              ) : (
                <>
                  <Copy className="h-4 w-4" />
                  Copy
                </>
              )}
            </Button>
          ) : (
            <>
              <Button variant="outline" size="icon" className="relative">
                <FileUp className="h-4 w-4" />
                <input
                  type="file"
                  className="absolute inset-0 w-full h-full opacity-0 cursor-pointer"
                  accept=".pdf,.doc,.docx,.txt,image/*"
                  onChange={(e) => {
                    console.log("File selected:", e.target.files?.[0])
                  }}
                />
              </Button>
              
              <Button 
                variant={isRecording ? "destructive" : "default"}
                size="default"
                onClick={onRecordToggle}
                className="gap-2"
              >
                {isRecording ? (
                  <>
                    <MicOff className="h-4 w-4" />
                    Stop Recording
                  </>
                ) : (
                  <>
                    <Mic className="h-4 w-4" />
                    Record Conversation
                  </>
                )}
              </Button>
            </>
          )}
        </div>
      </div>
    </div>
  )
}