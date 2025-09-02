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
    time: "2:30 PM",
    type: "Crown Fit",
    template: "crown-fit",
    transcript: {
      summary: "Crown fit appointment for John Doe on tooth #30. Medical history unchanged. Temporary crown issues discussed. Local anesthetic administered. Crown tried in with good fit and appearance. Patient approved. Crown cemented with proper occlusion verified. Post-operative instructions provided.",
      content: [
        { speaker: "Dentist", text: "Today we're fitting the crown on tooth number 30. Any changes to your health history?" },
        { speaker: "Patient", text: "No changes." },
        { speaker: "Dentist", text: "Okay. How was the temporary crown?" },
        { speaker: "Patient", text: "A little rough on the edge, but fine otherwise." },
        { speaker: "Dentist", text: "Good to know. The permanent crown looks ready. We'll get you numb with articaine." },
        { speaker: "Dentist", text: "Try biting down… how does that feel?" },
        { speaker: "Patient", text: "Feels fine." },
        { speaker: "Dentist", text: "Great. Let's check the look in the mirror." },
        { speaker: "Patient", text: "Looks good to me." },
        { speaker: "Dentist", text: "Perfect. We'll cement this today. Bite down again… occlusion looks balanced. Please keep the crown clean and floss around it. Any questions?" },
        { speaker: "Patient", text: "No, I'm happy." },
        { speaker: "Dentist", text: "Excellent." }
      ]
    },
    sections: [
      {
        id: "restoration-details",
        title: "Tooth ID + Restoration Type",
        content: "Tooth #30, crown fit (zirconia).",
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
        content: "Patient reported slight roughness, otherwise fine.",
        type: "paragraph",
        editable: true
      },
      {
        id: "lab-work",
        title: "Lab Work",
        content: "Lab work back and checked on models, good fit.",
        type: "paragraph",
        editable: true
      },
      {
        id: "local-anesthetic",
        title: "Local Anesthetic",
        content: "Articaine administered.",
        type: "paragraph",
        editable: true
      },
      {
        id: "pre-cementation",
        title: "Pre-Cementation",
        content: [
          "Temporary crown removed.",
          "Tooth cleaned.",
          "Restoration tried in and adjusted as needed.",
          "Patient reviewed in mirror and approved cementation.",
          "Restoration treatment protocol completed per manufacturer."
        ],
        type: "list",
        editable: true
      },
      {
        id: "cementation",
        title: "Cementation",
        content: [
          "Tooth etched, adhesive placed.",
          "Cement applied, restoration seated.",
          "Excess cement removed, margins flossed.",
          "Occlusion checked in ICP and excursions."
        ],
        type: "list",
        editable: true
      },
      {
        id: "post-op",
        title: "Post-op",
        content: [
          "Instructions given regarding hygiene and crown care.",
          "Patient given opportunity to ask questions.",
          "Patient happy."
        ],
        type: "list",
        editable: true
      }
    ]
  },
  "2": {
    id: "2",
    patientName: "John Doe",
    pronouns: "he/him",
    date: "2024-01-08",
    time: "10:00 AM",
    type: "Crown Preparation",
    template: "crown-prep",
    transcript: {
      summary: "Crown preparation appointment for John Doe on tooth #30. Medical history unchanged, consent obtained. Local anesthetic administered with articaine. Crown preparation performed with good taper achieved. Impression/scan recorded. Temporary crown fabricated and fitted. Shade A2 chosen with patient. Post-operative instructions provided.",
      content: [
        { speaker: "Dentist", text: "Okay John, we're working on tooth number 30 for a crown today. Any changes to your health history?" },
        { speaker: "Patient", text: "No changes." },
        { speaker: "Dentist", text: "Perfect. Do I have your consent to go ahead with the preparation?" },
        { speaker: "Patient", text: "Yes." },
        { speaker: "Dentist", text: "Great. We'll numb you up with articaine." },
        { speaker: "Dentist", text: "Let's pick a shade together… looks like A2 is a good match." },
        { speaker: "Patient", text: "A2 looks good." },
        { speaker: "Dentist", text: "Okay, temporary crown is in. You'll feel numb for a few hours, so avoid chewing until the feeling comes back. Keep the temporary clean, avoid sticky foods. Any questions?" },
        { speaker: "Patient", text: "No questions." },
        { speaker: "Dentist", text: "Excellent, next time we'll fit the permanent crown." }
      ]
    },
    sections: [
      {
        id: "tooth-restoration",
        title: "Tooth ID + Restoration Type",
        content: "Tooth #30, crown preparation.",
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
        id: "consent",
        title: "Consent to Start Treatment",
        content: "Verbal consent obtained.",
        type: "paragraph",
        editable: true
      },
      {
        id: "pre-operative",
        title: "Pre-operative Assessment",
        content: "Occlusion and lateral guidance checked before preparation.",
        type: "paragraph",
        editable: true
      },
      {
        id: "local-anesthetic",
        title: "Local Anesthetic",
        content: "Articaine administered.",
        type: "paragraph",
        editable: true
      },
      {
        id: "crown-preparation",
        title: "Crown Preparation",
        content: [
          "Isolation obtained.",
          "Occlusal and axial reduction performed, good taper achieved."
        ],
        type: "list",
        editable: true
      },
      {
        id: "impressions",
        title: "Impressions/Scan",
        content: "Impression/scan recorded.",
        type: "paragraph",
        editable: true
      },
      {
        id: "temporary-crown",
        title: "Temporary Crown",
        content: "Temporary crown fabricated and fitted.",
        type: "paragraph",
        editable: true
      },
      {
        id: "shade-selection",
        title: "Shade Selection",
        content: "Shade chosen with patient: A2.",
        type: "paragraph",
        editable: true
      },
      {
        id: "post-op-instructions",
        title: "Post-operative Instructions",
        content: [
          "Post-operative instructions given regarding local anesthetic and temporary crown.",
          "Patient given opportunity to ask questions."
        ],
        type: "list",
        editable: true
      },
      {
        id: "next-visit",
        title: "Next Visit",
        content: "Crown fit appointment.",
        type: "paragraph",
        editable: true
      }
    ]
  }
}