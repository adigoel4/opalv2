"use client"

import { useState } from "react"
import { usePathname } from "next/navigation"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { ScrollArea } from "@/components/ui/scroll-area"
import { Card } from "@/components/ui/card"
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar"
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuLabel,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu"
import { Plus, Search, Calendar, Clock, User, Settings, LogOut } from "lucide-react"
import Link from "next/link"

interface Visit {
  id: string
  patientName: string
  date: string
  time: string
  type: string
}

// Mock data for demonstration
const mockVisits: Visit[] = [
  {
    id: "2",
    patientName: "John Doe",
    date: "2024-01-08", 
    time: "10:00 AM",
    type: "Crown Preparation"
  },
  {
    id: "1",
    patientName: "John Doe",
    date: "2024-01-15",
    time: "2:30 PM", 
    type: "Crown Fit"
  },
]

export function Sidebar() {
  const [searchTerm, setSearchTerm] = useState("")
  const [visits] = useState<Visit[]>(mockVisits)
  const pathname = usePathname()

  const filteredVisits = visits.filter(visit =>
    visit.patientName.toLowerCase().includes(searchTerm.toLowerCase()) ||
    visit.type.toLowerCase().includes(searchTerm.toLowerCase())
  )

  return (
    <div className="flex flex-col h-full bg-background">
      {/* App Header */}
      <div className="p-4">
        <div className="mb-4">
          <h1 className="text-xl font-semibold tracking-tight">Opal</h1>
        </div>
        
        {/* Start Visit Button */}
        <Link href="/visit/new">
          <Button className="w-full" size="lg">
            <Plus className="mr-2 h-4 w-4" />
            Start Visit
          </Button>
        </Link>
      </div>

      {/* Search Bar */}
      <div className="px-4 pb-4 border-b">
        <div className="relative">
          <Search className="absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-muted-foreground" />
          <Input
            type="text"
            placeholder="Search by name..."
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
            className="pl-9"
          />
        </div>
      </div>

      {/* Visits List */}
      <div className="flex-1 overflow-hidden">
        <ScrollArea className="h-full">
          <div className="p-2">
            {filteredVisits.map((visit, index) => {
              const isSelected = pathname === `/visit/${visit.id}`
              return (
                <div key={visit.id} className={index > 0 ? "mt-2" : ""}>
                  <Link href={`/visit/${visit.id}`}>
                    <Card className={`p-3 cursor-pointer transition-all shadow-none ${
                      isSelected 
                        ? 'bg-muted border-accent' 
                        : 'hover:bg-accent hover:text-accent-foreground hover:border-accent'
                    }`}>
                      <div className="space-y-2">
                        <div className="flex items-center justify-between">
                          <div className="flex items-center gap-2">
                            <User className="h-4 w-4 text-muted-foreground" />
                            <h3 className="font-medium text-sm">{visit.patientName}</h3>
                          </div>
                        </div>
                        
                        <div className="text-xs text-muted-foreground">
                          <div className="flex items-center gap-4">
                            <div className="flex items-center gap-1">
                              <Calendar className="h-3 w-3" />
                              <span>{new Date(visit.date).toLocaleDateString()}</span>
                            </div>
                            <div className="flex items-center gap-1">
                              <Clock className="h-3 w-3" />
                              <span>{visit.time}</span>
                            </div>
                          </div>
                        </div>
                        
                        <div className="pt-1">
                          <span className="inline-block px-2 py-1 text-xs font-medium rounded bg-background text-foreground border">
                            {visit.type}
                          </span>
                        </div>
                      </div>
                    </Card>
                  </Link>
                </div>
              )
            })}
          </div>
        </ScrollArea>
      </div>

      {/* Profile Section at Bottom of Sidebar */}
      <div className="border-t bg-background">
        <DropdownMenu>
          <DropdownMenuTrigger asChild>
            <button className="flex items-center gap-3 w-full p-4 hover:bg-muted transition-colors">
              <Avatar className="h-8 w-8">
                <AvatarImage src="" alt="User" />
                <AvatarFallback className="bg-muted">
                  <User className="h-4 w-4 text-muted-foreground" />
                </AvatarFallback>
              </Avatar>
              <div className="flex flex-col items-start text-left">
                <span className="text-sm font-medium">shadcn</span>
                <span className="text-xs text-muted-foreground">m@example.com</span>
              </div>
            </button>
          </DropdownMenuTrigger>
          <DropdownMenuContent align="start" className="w-56 mb-2">
            <DropdownMenuLabel>My Account</DropdownMenuLabel>
            <DropdownMenuSeparator />
            <DropdownMenuItem>
              <User className="mr-2 h-4 w-4" />
              <span>Profile</span>
            </DropdownMenuItem>
            <DropdownMenuItem>
              <Settings className="mr-2 h-4 w-4" />
              <span>Settings</span>
            </DropdownMenuItem>
            <DropdownMenuSeparator />
            <DropdownMenuItem className="text-destructive">
              <LogOut className="mr-2 h-4 w-4" />
              <span>Log out</span>
            </DropdownMenuItem>
          </DropdownMenuContent>
        </DropdownMenu>
      </div>
    </div>
  )
}