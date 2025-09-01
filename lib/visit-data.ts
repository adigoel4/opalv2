export interface Visit {
  id: string
  patientName: string
  pronouns: string
  date: string
  time: string
  type: string
  template: string
  transcript: {
    summary: string
    content: Array<{ speaker: string; text: string }>
  }
  sections: {
    id: string
    title: string
    content: string | string[]
    type?: "paragraph" | "list" | "objective"
    editable?: boolean
  }[]
}

export const visits: Record<string, Visit> = {
  "1": {
    id: "1",
    patientName: "John Doe",
    pronouns: "he/him",
    date: "2024-01-15",
    time: "10:00 AM",
    type: "Crown Fit",
    template: "crown",
    transcript: {
      summary: "Crown fit appointment for John Doe. Patient reported temporary crown felt rough on edges but no pain. Final crown tried in successfully with patient approval. Good fit confirmed, cementation completed with balanced occlusion. Post-op hygiene instructions provided.",
      content: [
        { speaker: "Dentist", text: "Hi John, how have you been since we placed the temporary crown?" },
        { speaker: "Patient", text: "Pretty good, no pain, but the temp felt a little rough on the edges." },
        { speaker: "Dentist", text: "Okay, thanks for letting me know. Any changes in your medical history since last visit?" },
        { speaker: "Patient", text: "No changes." },
        { speaker: "Dentist", text: "Great. The lab crown is back, I checked it on the model — looks like a good fit. Do you want to use articaine again like last time?" },
        { speaker: "Patient", text: "Yes, that worked well." },
        { speaker: "Dentist", text: "Perfect. We'll use that." },
        { speaker: "Dentist", text: "I'm taking the temporary off now… cleaning the tooth… trying in the final restoration. How does that look?" },
        { speaker: "Patient", text: "Looks good to me, feels smooth." },
        { speaker: "Dentist", text: "Okay, let's go ahead and cement it." },
        { speaker: "Dentist", text: "Bite down for me… good. Everything looks balanced. Keep the area clean — floss and tepe brushes will help prevent buildup and food trapping." },
        { speaker: "Patient", text: "Okay, will do." },
        { speaker: "Dentist", text: "Any questions?" },
        { speaker: "Patient", text: "No, I'm happy." },
        { speaker: "Dentist", text: "Great, you're all set." }
      ]
    },
    sections: [
      {
        id: "indirect-restoration",
        title: "Indirect Restoration Material",
        content: "",
        type: "paragraph",
        editable: true
      },
      {
        id: "medical-history",
        title: "Medical History",
        content: "Checked, no changes.",
        type: "paragraph",
        editable: true
      },
      {
        id: "temp-issues",
        title: "Issues with Temporary",
        content: "Patient reported temporary crown felt rough on edges.",
        type: "paragraph",
        editable: true
      },
      {
        id: "lab-work",
        title: "Lab Work",
        content: "Lab crown back and checked on model; dentist confirmed good fit.",
        type: "paragraph",
        editable: true
      },
      {
        id: "local-anesthetic",
        title: "Local Anesthetic",
        content: "Patient preferred articaine again, as used previously. Dentist confirmed use.",
        type: "paragraph",
        editable: true
      },
      {
        id: "pre-cementation",
        title: "Pre-Cementation",
        content: [
          "Temporary crown removed.",
          "Tooth cleaned.",
          "Final restoration tried in; patient reported it \"looks good\" and \"feels smooth.\"",
          "Patient viewed and agreed to proceed with cementation."
        ],
        type: "list",
        editable: true
      },
      {
        id: "cementation",
        title: "Cementation",
        content: [
          "Cementation performed (steps not verbalized in detail, only described as \"cement it\").",
          "Occlusion checked by asking patient to \"bite down,\" dentist confirmed balance.",
          "Patient advised to keep clean with floss and tepe brushes to prevent buildup and food trapping."
        ],
        type: "list",
        editable: true
      },
      {
        id: "post-op",
        title: "Post-op Instructions",
        content: [
          "Post-op hygiene advice given (floss, tepe).",
          "Patient given opportunity to ask questions.",
          "Patient reported being happy."
        ],
        type: "list",
        editable: true
      }
    ]
  }
}