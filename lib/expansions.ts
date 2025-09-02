export const expansions = {
  "anesthetic": {
    "articaine": "1 carpule (1.7 mL) 4% Articaine with 1:100,000 epinephrine, buccal infiltration",
    "lidocaine": "1 carpule (1.8 mL) 2% Lidocaine with 1:100,000 epinephrine, inferior alveolar block",
    "mepivacaine": "1 carpule (1.8 mL) 3% Mepivacaine plain, infiltration"
  },
  "impression": {
    "impression/scan recorded": "PVS putty with light body wash in stock tray; opposing alginate impression; bite with Blu-Mousse",
    "scan": "Digital intraoral scan with iTero, full arch and bite"
  },
  "temporary": {
    "temporary crown fabricated and fitted": "Bis-acryl provisional crown cemented with TempBond NE; occlusion adjusted, contacts intact"
  },
  "shade": {
    "A2": "Vita Classical A2"
  },
  "cementation": {
    "cement applied": "RelyX dual-cure resin cement. Crown seated fully",
    "RMGI": "Resin-modified glass ionomer cement (RelyX Luting Plus)"
  },
  "protocol": {
    "restoration treatment protocol completed per manufacturer": "Crown sandblasted, etched with 9% hydrofluoric acid for 20 seconds, silane applied for 60 seconds per manufacturer's instructions"
  },
  "tooth_surface": {
    "tooth etched": "37% phosphoric acid for 20 seconds, rinsed and dried",
    "adhesive placed": "Universal adhesive applied, air-thinned, light cured"
  },
  "post-op": {
    "post-operative instructions given regarding local anesthetic and temporary crown": "Avoid chewing until numbness resolves; clean around temporary; avoid sticky foods",
    "instructions given regarding hygiene and crown care": "Brush and floss around crown margins, use tepe brushes if needed, avoid sticky foods for 24 hours"
  }
}

// Flattened lookup for easy searching
export const expansionLookup: Record<string, string> = Object.values(expansions).reduce(
  (acc, category) => ({ ...acc, ...category }),
  {}
)

// Function to find expandable text in content
export function findExpandableText(text: string): Array<{ 
  original: string; 
  expanded: string; 
  start: number; 
  end: number; 
}> {
  const matches: Array<{ original: string; expanded: string; start: number; end: number }> = []
  
  Object.entries(expansionLookup).forEach(([key, expansion]) => {
    const regex = new RegExp(key.replace(/[.*+?^${}()|[\]\\]/g, '\\$&'), 'gi')
    let match
    
    while ((match = regex.exec(text)) !== null) {
      matches.push({
        original: match[0],
        expanded: expansion,
        start: match.index,
        end: match.index + match[0].length
      })
    }
  })
  
  // Sort by start position and remove overlaps
  return matches.sort((a, b) => a.start - b.start).filter((match, index, arr) => {
    if (index === 0) return true
    return match.start >= arr[index - 1].end
  })
}