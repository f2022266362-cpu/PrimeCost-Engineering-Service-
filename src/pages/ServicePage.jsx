import React, { useState } from 'react';
import QuickQuoteForm from '../components/QuickQuoteForm';
import serviceGuides from '../data/serviceGuides';
import { useParams, Link } from 'react-router-dom';
import { 
  CheckCircle, HelpCircle, ArrowRight, HardDrive, Users, 
  ChevronRight, Calendar, Info, PlayCircle, Settings
} from 'lucide-react';
import SchemaManager from '../components/SchemaManager';
import serviceSeo from '../data/serviceSeo';

export const servicesData = {
  'architectural-design': {
    name: 'Architectural Design Services',
    description: 'We provide professional architectural drawings for commercial permits and residential building permit sets, including conceptual layouts, site plans, cross-sections, and coordinate details.',
    whoNeedsIt: [
      { role: 'Developers', context: 'Need fast conceptual designs and permit-ready drawing packages to secure zoning approvals and start site prep.' },
      { role: 'Homeowners', context: 'Planning custom luxury homes, renovations, or expansions requiring compliance with local building codes.' },
      { role: 'General Contractors', context: 'Requesting construction-ready, highly coordinated details to avoid staging errors and client disputes.' },
      { role: 'Real Estate Investors', context: 'Seeking to maximize square footage yields on rehabilitation projects or building conversions.' }
    ],
    process: [
      { step: '1', title: 'Initial Consultation', desc: 'Define spatial parameters, aesthetic style, program needs, and zoning code restrictions.' },
      { step: '2', title: 'Project Analysis', desc: 'Assess topography, site constraints, solar orientation, and local municipal guidelines.' },
      { step: '3', title: 'Design Development', desc: 'Craft conceptual floor plans and elevations, iterating with client feedback.' },
      { step: '4', title: 'Coordination', desc: 'Integrate structural layouts and initial mechanical/electrical openings.' },
      { step: '5', title: 'Documentation', desc: 'Compile permit-ready construction sheets with sections, dimensions, and specifications.' },
      { step: '6', title: 'Final Delivery', desc: 'Prepare and sign off on structural coordination and transmit the finished permit set.' }
    ],
    deliverables: ['Site Plans & Site Analysis', 'Dimensional Floor Plans', 'Building Elevations', 'Transverse & Longitudinal Sections', 'Permit Set Packages', 'Construction Specifications Sheets', '3D Massing Models'],
    software: ['AutoCAD', 'Revit', 'SketchUp', 'Enscape'],
    faqs: [
      { question: 'What is included in architectural design services?', answer: 'Architectural design services typically include concept development, floor plans, elevations, sections, permit drawings, code compliance reviews, and construction documentation.' },
      { question: 'Do you prepare zoning review packages?', answer: 'Yes. We analyze local municipal rules, setbacks, and floor area ratios (FAR) to prepare complete compliance sets for city planning boards.' },
      { question: 'How do you coordinate with structural engineers?', answer: 'Our architectural teams work side-by-side with our structural engineers. Calculations are integrated natively within the model, ensuring zero layout conflicts.' }
    ]
  },
  'structural-engineering': {
    name: 'Structural Engineering Services',
    description: 'We deliver structural calculations, load schedules, foundation designs, and PE stamped structural drawings Houston and nationwide for all construction permits.',
    whoNeedsIt: [
      { role: 'Architects', context: 'Require calculations, load schedules, and structural framing coordinates to complement architectural plans.' },
      { role: 'Developers', context: 'Seeking material optimization (value engineering) for concrete, structural steel, or timber framings.' },
      { role: 'Property Managers', context: 'Demanding structural reports, load capacity calculations, and seismic or hurricane resilience checks.' },
      { role: 'General Contractors', context: 'Need foundation shoring plans and structural repair details for field construction challenges.' }
    ],
    process: [
      { step: '1', title: 'Initial Intake', desc: 'Review architectural plans, geotechnical soils reports, and local wind/seismic coefficients.' },
      { step: '2', title: 'Load Calculations', desc: 'Apply gravity, live, snow, seismic, and wind loads to formulate primary framing models.' },
      { step: '3', title: 'Foundation Design', desc: 'Analyze soil bearing capacities to design shallow slabs-on-grade, crawlspaces, or deep pile caps.' },
      { step: '4', title: 'Framing & Truss Design', desc: 'Configure columns, beams, girders, joists, and connections in steel, concrete, wood, or masonry.' },
      { step: '5', title: 'Detail Documentation', desc: 'Draft connection schedules, reinforcement steel parameters, and structural general notes.' },
      { step: '6', title: 'Engineer Stamp/Signoff', desc: 'Transmit calculations and PE-stamped drawing sheets matching jurisdiction demands.' }
    ],
    deliverables: ['Structural Calculations Booklet', 'Geotechnical Foundation Designs', 'Framing Plan Configurations', 'Reinforced Concrete Detail Sheets', 'Structural Steel Connection Details', 'Timber Post & Beam Designs', 'Engineering Assessment Reports'],
    software: ['ETABS', 'SAP2000', 'AutoCAD', 'Revit', 'RISA-3D'],
    faqs: [
      { question: 'What building codes do you follow?', answer: 'We follow the International Building Code (IBC), state-specific guidelines (e.g., Texas Building Codes), and AISC/ACI standards.' },
      { question: 'Can you provide stamped calculations for building departments?', answer: 'Yes. All calculations are stamped by a licensed Professional Engineer (PE) in the state of the project.' },
      { question: 'Do you design foundation repairs?', answer: 'Yes, we provide engineered repair plans for slab settlement, crawlspace structural failures, and framing reinforcement.' }
    ]
  },
  'mep-engineering': {
    name: 'MEP Engineering Services',
    description: 'Professional MEP design services Houston and nationwide. We coordinate mechanical, electrical, and plumbing engineering systems to ensure fast permit approvals.',
    whoNeedsIt: [
      { role: 'Real Estate Investors', context: 'Rehabilitating older commercial or residential properties requiring brand-new, energy-efficient MEP infrastructure.' },
      { role: 'Developers', context: 'Building large-scale projects requiring utility service sizing, transformer connections, and sewer taps.' },
      { role: 'Restaurant & Franchise Owners', context: 'Requiring heavy grease trap designs, specialized hood exhaust schematics, and high power inputs.' },
      { role: 'Contractors', context: 'Requiring clear isometric plumbing schematics, duct layouts, and panel load balances.' }
    ],
    process: [
      { step: '1', title: 'Utility Assessment', desc: 'Establish gas, electricity, water pressure, and municipal sewer baseline availability.' },
      { step: '2', title: 'Load Calculations', desc: 'Calculate heating/cooling loads, electrical panels, and hot water demands.' },
      { step: '3', title: 'Equipment Selection', desc: 'Select energy-efficient HVAC units, grease traps, pumps, and electrical gear.' },
      { step: '4', title: 'Schematic Layouts', desc: 'Draft single-line diagrams, duct paths, panel schedules, and sprinkler layouts.' },
      { step: '5', title: 'Spatial Coordination', desc: 'Ensure MEP utility runs fit above ceiling clearances without structural clashes.' },
      { step: '6', title: 'Permit Packaging', desc: 'Compile integrated mechanical, electrical, plumbing, and fire safety sets.' }
    ],
    deliverables: ['HVAC Equipment & Duct Layouts', 'Electrical Single-Line Diagrams', 'Lighting Plans & Title 24/ComCheck Compliance', 'Power Distribution & Load Balancing', 'Plumbing Isometrics & Sanitary Piping Plans', 'Fire Protection & Sprinkler Layouts', 'Energy Load Calculations (Manual J/S/D/N)'],
    software: ['Revit MEP', 'AutoCAD MEP', 'Trace 700', 'Elite Software', 'Dialux'],
    faqs: [
      { question: 'What is ComCheck or Title 24?', answer: 'These are calculations verifying that the envelope, lighting, and HVAC systems comply with building energy-efficiency codes.' },
      { question: 'Do you coordinate with utility providers?', answer: 'Yes, we prepare single-line diagrams and service demand load summaries required by electrical and water companies to install new meters.' },
      { question: 'Is fire sprinkler design included in MEP?', answer: 'Yes, we design comprehensive fire protection sprinkler layouts, riser schematics, and calculation reports.' }
    ]
  },
  'bim-cad': {
    name: 'BIM & CAD Services',
    description: 'High-quality 3D BIM modeling for contractors and developers, featuring Revit coordination, shop drawings, and clash detection to prevent site conflicts.',
    whoNeedsIt: [
      { role: 'General Contractors', context: 'Need to coordinate trade layouts, perform clash detection, and produce fabrication shop drawings.' },
      { role: 'Subcontractors', context: 'Need to generate precise sheet metal, mechanical, or plumbing pipe routing shop drawings from design models.' },
      { role: 'BIM Managers', context: 'Undergoing large projects requiring additional drafting capacity or clash resolution support.' },
      { role: 'Building Owners', context: 'Requesting a virtual digital twin model for long-term facilities management and maintenance.' }
    ],
    process: [
      { step: '1', title: 'CAD/BIM Setup', desc: 'Establish project coordinate base points, levels, naming standards, and template criteria.' },
      { step: '2', title: '3D Modeling', desc: 'Formulate architectural, structural, and MEP geometries from CAD drawings or scans.' },
      { step: '3', title: 'Clash Detection', desc: 'Combine models in Navisworks to identify spatial conflicts between structural steel and ducts.' },
      { step: '4', title: 'Clash Resolution', desc: 'Adjust geometries and reroute piping or framing to solve conflicts prior to build.' },
      { step: '5', title: 'Shop Drawings', desc: 'Isolate components to produce highly detailed layout fabrication sheets for fabrication shops.' },
      { step: '6', title: 'As-Built Compilation', desc: 'Update models to reflect field modifications, delivering the final digital twin.' }
    ],
    deliverables: ['Autodesk Revit 3D Models', 'Navisworks Federated Models', 'Clash Detection Conflict Reports', 'Mechanical Shop Drawings', 'As-Built Models & Documentation', 'AutoCAD Drafting Detail Collections', 'BIM Execution Plan (BEP)'],
    software: ['Revit', 'Navisworks Manage', 'AutoCAD', 'BIM 360/Construction Cloud', 'BIMcollab'],
    faqs: [
      { question: 'What is clash detection?', answer: 'It is a automated computer analysis that checks if different building components (e.g. steel columns and HVAC ducts) occupy the same 3D coordinate space, flagging conflicts.' },
      { question: 'Can you convert paper drawings to CAD/BIM?', answer: 'Yes, we specialize in converting physical blueprint scans or 2D AutoCAD files into fully coordinated, intelligent 3D Revit models.' },
      { question: 'What BIM levels do you support?', answer: 'We support LOD 100 through LOD 500 (As-Built and Facility Management models).' }
    ]
  },
  'interior-design': {
    name: 'Interior Design Services',
    description: 'Creating functional, aesthetic, and client-focused interior environments for commercial, hospitality, and residential properties.',
    whoNeedsIt: [
      { role: 'Homeowners', context: 'Seeking customized furniture layouts, lighting schemes, and premium material palettes for high-end residential.' },
      { role: 'Office Tenants', context: 'Requiring efficient space layouts, ergonomics, private offices, collaborative spaces, and break room details.' },
      { role: 'Hospitality Operators', context: 'Demanding thematic mood boards and luxury finish schedules to establish strong customer branding.' },
      { role: 'Developers', context: 'Requiring model home design fit-outs, rental office layouts, and common area finish plans.' }
    ],
    process: [
      { step: '1', title: 'Mood Boarding', desc: 'Compile color ranges, texturing samples, and visual references to establish project tone.' },
      { step: '2', title: 'Space Planning', desc: 'Draft horizontal circulation pathways, furniture blocks, and architectural features.' },
      { step: '3', title: 'Material Selection', desc: 'Select flooring, wall textures, millwork finishes, cabinetry, countertops, and tiles.' },
      { step: '4', title: 'Lighting Design', desc: 'Configure recessed ceiling grids, ambient hanging lights, task lights, and switch paths.' },
      { step: '5', title: 'FF&E Scheduling', desc: 'Catalog Furniture, Fixtures, and Equipment with specifications and supplier links.' },
      { step: '6', title: '3D Visualizations', desc: 'Compile interior perspective views showing real lighting, textiles, and materials.' }
    ],
    deliverables: ['Interior Space Floor Plans', 'FF&E Schedules (Furniture/Fixtures)', 'Material & Trim Spec Schedules', 'Reflected Ceiling Lighting Plans', 'Color Mood Boards', '3D Interior Visualizations', 'Custom Millwork Detail Layouts'],
    software: ['Revit', 'AutoCAD', 'SketchUp', 'Enscape', 'Photoshop'],
    faqs: [
      { question: 'What is FF&E?', answer: 'FF&E stands for Furniture, Fixtures, and Equipment. It represents all mobile components in a building that are not attached to the primary structure.' },
      { question: 'Do you help select specific paint colors and materials?', answer: 'Yes. We provide complete material finish schedules specifying brand name, color code, manufacturer, and application details.' },
      { question: 'Is space planning different from architectural design?', answer: 'Yes. Space planning focuses specifically on human circulation, furniture sizing, and interior ergonomics within the building shell.' }
    ]
  },
  'visualization': {
    name: 'Visualization Services',
    description: 'High-quality renderings and walkthroughs that help stakeholders visualize projects before construction begins.',
    whoNeedsIt: [
      { role: 'Real Estate Brokers', context: 'Need photorealistic visuals to pre-sell homes or pre-lease commercial spaces before ground break.' },
      { role: 'Developers', context: 'Need architectural images for public town hall zoning hearings and investment presentations.' },
      { role: 'Architects & Designers', context: 'Need to show clients real lighting conditions, glass reflections, and material options.' },
      { role: 'Marketing Agencies', context: 'Require high-resolution, thematic CGI animations for digital ads and site billboard print.' }
    ],
    process: [
      { step: '1', title: 'Model Review', desc: 'Import 3D models or sketch plans, correcting structural geometries and scales.' },
      { step: '2', title: 'Texturing', desc: 'Apply real-world material parameters, including specular gloss, displacement mapping, and roughness.' },
      { step: '3', title: 'Lighting Setup', desc: 'Configure geographical Sun coordinates, volumetric clouds, interior fixtures, and light bounce.' },
      { step: '4', title: 'Environment Detail', desc: 'Populate the scene with realistic landscaping, vehicles, contextual structures, and human scale.' },
      { step: '5', title: 'Draft Previews', desc: 'Transmit draft rendering angles for client composition and camera selection.' },
      { step: '6', title: 'Final Rendering', desc: 'Produce high-resolution 4K/8K images and 60fps walkthrough video animations.' }
    ],
    deliverables: ['4K Exterior CGI Renderings', '4K Interior CGI Renderings', '3D Architectural Animations', 'Walkthrough MP4 Video Flyovers', 'Social Media Marketing Renderings', 'VR 360-Degree Panoramic Views'],
    software: ['Lumion Pro', 'Enscape', '3ds Max', 'V-Ray', 'Adobe Photoshop', 'Premiere Pro'],
    faqs: [
      { question: 'What files do I need to provide for a rendering?', answer: 'We accept 3D models in Revit (.rvt), SketchUp (.skp), DWG, or PDF elevation/plan sheets.' },
      { question: 'How long does a 3D animation video take to make?', answer: 'Typically, a 60-second animated walkthrough takes 2 to 3 weeks to model, populate, render, and edit.' },
      { question: 'Can you integrate real surrounding photography?', answer: 'Yes. We can composite our 3D renderings onto drone photography of the actual construction site for absolute context.' }
    ]
  },
  'quantity-takeoff': {
    name: 'Quantity Takeoff Services',
    description: 'We deliver precise material takeoffs and quantity calculations for residential, commercial, and industrial construction projects to streamline bidding.',
    whoNeedsIt: [
      { role: 'General Contractors', context: 'Need to estimate material costs accurately before submitting final bids to ensure profit margins.' },
      { role: 'Subcontractors', context: 'Require precise measurements for trade packages like lumber, concrete, drywall, or steel.' },
      { role: 'Developers', context: 'Need feasibility analysis and material counts during the pre-construction phase.' }
    ],
    process: [
      { step: '1', title: 'Plan Analysis', desc: 'Verify all project drawings, details, and trade specs.' },
      { step: '2', title: 'Digital Quantification', desc: 'Perform color-coded digital plan takeoffs.' },
      { step: '3', title: 'Material Breakdown', desc: 'Quantify materials by CSI division, size, and type.' },
      { step: '4', title: 'Audit & Finalize', desc: 'Review all calculations and deliver formatted spreadsheets.' }
    ],
    deliverables: ['Detailed Bill of Materials (BOM)', 'Excel Quantity Takeoff Spreadsheets', 'Color-Coded Plan Markups', 'CSI Division Breakdowns', 'Slab and Framing Quantity Reports'],
    software: ['Planswift', 'Bluebeam', 'On-Screen Takeoff'],
    faqs: [
      { question: 'What is a quantity takeoff?', answer: 'A quantity takeoff is a detailed measurement and count of all materials required for a construction project, derived directly from architectural and engineering blueprints.' },
      { question: 'How accurate are your material takeoffs?', answer: 'We ensure 99% accuracy by utilizing digital takeoff software and employing experienced estimators.' }
    ]
  },
  'cost-estimation': {
    name: 'Project Estimation Support',
    description: 'As part of our full-service engineering process, we provide project estimation support to help clients plan budgets accurately alongside their structural design.',
    whoNeedsIt: [
      { role: 'Builders & Developers', context: 'Require budget estimates for bidding and securing bank financing.' },
      { role: 'Architects', context: 'Want to ensure their schematic designs align with the client\'s budget constraints.' },
      { role: 'Subcontractors', context: 'Need assistance preparing competitive and profitable trade bids.' }
    ],
    process: [
      { step: '1', title: 'Scope Definition', desc: 'Align on project parameters, bidding goals, and geographic location.' },
      { step: '2', title: 'Material Takeoff', desc: 'Conduct a thorough material quantity takeoff.' },
      { step: '3', title: 'Labor & Markup Costing', desc: 'Apply local labor rates, material pricing, and overhead markups.' },
      { step: '4', title: 'Report Generation', desc: 'Deliver detailed cost breakdown estimates and budget reports.' }
    ],
    deliverables: ['Detailed Cost Breakdown Estimates', 'Excel Estimating Spreadsheets', 'Preliminary Budget Summaries', 'Labor & Material Pricing Analyses', 'Bid Proposals'],
    software: ['Planswift', 'RSMeans', 'Excel'],
    faqs: [
      { question: 'How do you calculate regional pricing?', answer: 'We utilize localized market data and RSMeans databases adjusted for zip code locations to reflect realistic local costs.' },
      { question: 'Can you help with preliminary budget estimation?', answer: 'Yes, we provide preliminary estimates based on square footage and historical data to help in early-stage feasibility planning.' }
    ]
  },
  'shop-drawings': {
    name: 'Steel Shop Drawings & Detailing Services',
    description: 'Structural steel shop drawings, erection drawings, connection details and fabrication drawings for fabricators, erectors and general contractors — checked against the structural drawings, with PE-sealed calculations available when connection design is delegated.',
    whoNeedsIt: [
      { role: 'Steel Fabricators', context: 'Need accurate piece and assembly drawings, anchor bolt plans and bills of material to cut, drill, weld and ship steel.' },
      { role: 'Steel Erectors', context: 'Need clear erection drawings with piece marks, elevations and connection details to set steel safely in the field.' },
      { role: 'General Contractors', context: 'Need steel shop drawings coordinated with the architectural and structural sets so submittals get approved the first time.' },
      { role: 'Building Product Manufacturers', context: 'Need project-specific detailing and PE-sealed calculations for railings, canopies, stairs and miscellaneous steel.' }
    ],
    process: [
      { step: '1', title: 'Design Intake', desc: 'Review the structural drawings, specifications and connection requirements from the engineer of record.' },
      { step: '2', title: 'Steel Detailing', desc: 'Model and detail members, connections and assemblies, and raise RFIs early where the design is unclear.' },
      { step: '3', title: 'Checking', desc: 'Cross-check every member size, elevation, bolt and weld callout against the structural and architectural drawings.' },
      { step: '4', title: 'Submittal & Revisions', desc: 'Issue erection and shop drawings for review and track revisions against engineer and architect comments.' }
    ],
    deliverables: ['Erection Drawings with Piece Marks', 'Beam, Column & Brace Shop Details', 'Steel Connection Details', 'Anchor Bolt & Embed Plans', 'Steel Fabrication Drawings', 'Bills of Material (BOM)', 'Stairs, Rails & Miscellaneous Steel', 'PE-Sealed Connection Calculations (when delegated)'],
    software: ['AutoCAD', 'Revit', 'Tekla Structures'],
    faqs: [
      { question: 'What are steel shop drawings?', answer: 'Steel shop drawings translate the engineer of record’s design into the exact pieces a fabricator cuts, drills, welds and ships. They include erection drawings, piece and assembly details, anchor bolt plans and bills of material, all coordinated with the structural drawings.' },
      { question: 'Can you prepare and seal delegated connection design?', answer: 'Yes. When the contract delegates connection design to the fabricator, our licensed engineers can design the connections and provide PE-sealed calculations as part of the same package. Sealing is quoted per project based on scope and the state involved.' },
      { question: 'Do you provide steel erection and fabrication drawings?', answer: 'Yes. We prepare erection drawings with piece marks and elevations for the field crew, and fabrication drawings with the dimensions, holes, welds and cut lengths the shop needs. Turnaround depends on tonnage and complexity.' }
    ]
  },
  'sign-stamp-services': {
    name: 'Sign & Stamp Services',
    description: 'Professional Engineer (PE) sign and stamp services in all 49 states we serve, certifying that structural drawings and calculations comply with local building codes.',
    whoNeedsIt: [
      { role: 'Out-of-State Architects', context: 'Need a local engineer of record to review and stamp designs for municipal approval.' },
      { role: 'Developers', context: 'Require professional endorsement on structural packages to secure construction permits.' },
      { role: 'General Contractors', context: 'Need certified load capacity calculations and framing details stamped by a licensed PE.' },
      { role: 'Steel Fabricators & Detailers', context: 'Need delegated connection design, PE-stamped steel calculations and shop drawing review for submittals to the engineer of record.' },
      { role: 'Building Product Manufacturers', context: 'Need project-specific sealed calculations and anchorage design for railings, canopies, wall protection and storefront systems.' }
    ],
    process: [
      { step: '1', title: 'Plan Submission', desc: 'Submit your completed structural or architectural drawings and geotechnical report.' },
      { step: '2', title: 'Engineering Review', desc: 'Our licensed PE reviews load paths, calculations, and framing designs for code compliance.' },
      { step: '3', title: 'Revisions & Updates', desc: 'Identify and resolve any design issues or building code conflicts.' },
      { step: '4', title: 'Digital/Wet Stamp', desc: 'Apply a state-specific PE stamp and signature to the finalized drawings.' }
    ],
    deliverables: ['PE Stamped Structural Drawings', 'Certified Calculations Packages', 'Delegated Steel Connection Design Calcs', 'Shop Drawing Review & Stamping', 'Engineer of Record Letters', 'Code Compliance Certifications'],
    software: ['AutoCAD', 'Revit', 'ETABS', 'RISA-3D'],
    faqs: [
      { question: 'What is a PE stamp?', answer: 'A Professional Engineer (PE) stamp certifies that drawings and calculations were prepared under the supervision of a licensed engineer and comply with local safety codes.' },
      { question: 'Are you licensed in my state?', answer: 'Yes, we have a network of licensed Professional Engineers covering 49 U.S. states.' },
      { question: 'Do you provide delegated design and shop drawing review for steel fabricators?', answer: 'Yes. We design steel connections for the forces provided by the engineer of record, prepare PE-sealed calculations, and review the connection details on your shop drawings before submittal.' },
      { question: 'Can you stamp drawings someone else prepared?', answer: 'Only after we review them. We check the design and calculations, correct anything that does not work, and then seal the documents, as state engineering rules require.' }
    ]
  },
  'permit-correction': {
    name: 'Permit Correction Services',
    description: 'Fast plan review response packages and structural modifications to resolve city or county building department rejections and obtain building permits.',
    whoNeedsIt: [
      { role: 'Property Owners', context: 'Stuck in permitting loops with municipal plans examiners and needing fast revisions.' },
      { role: 'Developers', context: 'Encountering structural or code comments that threaten project schedules.' },
      { role: 'Contractors', context: 'Need plan review response letters and modified calculations signed by a PE.' }
    ],
    process: [
      { step: '1', title: 'Comment Review', desc: 'Analyze the building department\'s rejection comments and plan examiner notes.' },
      { step: '2', title: 'Engineering Intake', desc: 'Correlate comments with structural drawings and code guidelines.' },
      { step: '3', title: 'Plan Revisions', desc: 'Update framing layouts, connections, or foundation prints to satisfy requirements.' },
      { step: '4', title: 'Response Submission', desc: 'Provide a clean plan review response letter and stamped drawing package for resubmittal.' }
    ],
    deliverables: ['Plan Review Response Letters', 'PE-Stamped Revised Drawings', 'Updated Calculations Sheets', 'Building Code Variance Reports'],
    software: ['AutoCAD', 'Revit', 'RISA-3D'],
    faqs: [
      { question: 'How fast can you resolve permit comments?', answer: 'We specialize in rapid turnaround, typically compiling comment responses and drawing edits within 3 to 5 business days.' },
      { question: 'Do you guarantee permit approval?', answer: 'We manage the correction cycle and coordinate directly with plans examiners until your building permit is successfully issued.' }
    ]
  },
  'home-design': {
    name: 'Home Design',
    description: 'Custom residential planning and architectural home design, translating your vision into detailed permit-ready custom home plans.',
    whoNeedsIt: [
      { role: 'Homeowners', context: 'Planning custom luxury homes, secondary dwellings (ADUs), or significant home expansions.' },
      { role: 'Builders', context: 'Seeking market-optimized model home designs and permit-ready spec home packages.' },
      { role: 'Investors', context: 'Converting existing structures or designing new high-yield residential properties.' }
    ],
    process: [
      { step: '1', title: 'Conceptual Design', desc: 'Translate your vision, layout preferences, and budget into preliminary sketches.' },
      { step: '2', title: 'Floor Plans', desc: 'Design detailed floor plans, room configurations, and initial spatial flow.' },
      { step: '3', title: '3D Visualizations', desc: 'Generate exterior elevations and 3D renderings to visualize the finished home.' },
      { step: '4', title: 'Permit Drawings', desc: 'Draft full construction and permit-ready residential design documents.' }
    ],
    deliverables: ['Custom Floor Plans', 'Exterior Elevations', 'Window & Door Schedules', 'Electrical & Finish Plans', 'Permit Submittal Sheets'],
    software: ['Revit', 'AutoCAD', 'SketchUp', 'Enscape'],
    faqs: [
      { question: 'Can you design custom homes from scratch?', answer: 'Yes, we specialize in high-end custom home design, starting from initial concepts through to final PE-stamped structural prints.' },
      { question: 'Do you handle local zoning setbacks?', answer: 'Yes, our home designs are tailored to comply with municipal zoning regulations, height limits, and building setbacks.' }
    ]
  },
  'exterior-design': {
    name: 'Exterior Design',
    description: 'Transforming building envelopes, facades, and landscapes to maximize curb appeal and outdoor usability for commercial and residential properties.',
    whoNeedsIt: [
      { role: 'Property Owners', context: 'Wanting to modernize facades, add porches, or update landscaping layouts.' },
      { role: 'Developers', context: 'Need commercial strip center facades or subdivision entries designed for strong tenant attraction.' },
      { role: 'Renovators', context: 'Seeking coordinated cladding, lighting, and entry designs that increase property value.' }
    ],
    process: [
      { step: '1', title: 'Site Inspection', desc: 'Analyze existing exterior facades, topography, and property lines.' },
      { step: '2', title: 'Material Selection', desc: 'Choose cladding (stucco, siding, stone), color schemes, and siding profiles.' },
      { step: '3', title: 'Lighting & Landscaping', desc: 'Integrate architectural exterior lighting and structural landscape walls.' },
      { step: '4', title: '3D CGI Rendering', desc: 'Generate photorealistic exterior renderings to finalize materials and views.' }
    ],
    deliverables: ['Exterior Material Specifications', 'Reflected Exterior Lighting Plans', 'Facade Detail Drawings', 'Photorealistic CGI Renderings', 'Site & Landscaping Layouts'],
    software: ['SketchUp', 'Lumion', 'Photoshop', 'Revit'],
    faqs: [
      { question: 'What is included in exterior design?', answer: 'We specify exterior cladding, window configurations, paint schedules, lighting fixtures, and decorative structures (decks, pergolas, retaining walls).' },
      { question: 'Do you coordinate with HOA guidelines?', answer: 'Yes, we prepare compliance submittal packages matching your Homeowners Association (HOA) architectural requirements.' }
    ]
  },
  'construction-services': {
    name: 'General Construction Services',
    description: 'Full-service general contracting, project management, and site supervision for residential, commercial, and industrial construction builds.',
    whoNeedsIt: [
      { role: 'Developers', context: 'Seeking a single-source design-build firm to manage projects from ground break to occupancy.' },
      { role: 'Homeowners', context: 'Planning custom home builds, additions, or major structural renovations.' },
      { role: 'Business Owners', context: 'Needing commercial office tenant improvements, retail build-outs, or warehouse modifications.' }
    ],
    process: [
      { step: '1', title: 'Pre-Con Planning', desc: 'Develop schedules, finalize budgets, and coordinate subcontractor procurement.' },
      { step: '2', title: 'Permit Clearance', desc: 'Obtain all municipal building, utility, and environmental licenses.' },
      { step: '3', title: 'Site Execution', desc: 'Manage site excavation, foundation pouring, structural framing, and utility runs.' },
      { step: '4', title: 'QC Inspections', desc: 'Perform regular quality and engineering safety checks throughout the build phases.' }
    ],
    deliverables: ['Project Scheduling (Gantt)', 'Safety Plan & Compliance Audits', 'Subcontractor Contracts & Bids', 'Daily Project Progress Reports', 'Final Occupancy Certifications'],
    software: ['Procore', 'MS Project', 'Excel'],
    faqs: [
      { question: 'Do you offer design-build services?', answer: 'Yes, we combine architectural design, structural engineering, permitting, and construction under one unified roof.' },
      { question: 'Are you licensed and insured for construction?', answer: 'Yes, PRIMECOST maintains active general contracting licensing, structural safety credentials, and complete liability insurance.' }
    ]
  },
  'pre-construction-engineering': {
    name: 'Pre-Construction Engineering',
    description: 'Comprehensive engineering evaluations, design feasibility reviews, and structural consulting before ground-break to reduce construction change orders.',
    whoNeedsIt: [
      { role: 'Developers', context: 'Need value engineering to optimize concrete and steel framing costs.' },
      { role: 'Contractors', context: 'Seeking plan reviews to identify structural clashes before staging materials.' },
      { role: 'Property Managers', context: 'Require site evaluations, structural inspections, and code audits before property acquisition.' }
    ],
    process: [
      { step: '1', title: 'Drawing Audit', desc: 'Review architectural and structural sets for structural alignment.' },
      { step: '2', title: 'Value Engineering', desc: 'Identify opportunities to reduce material costs while maintaining structural safety.' },
      { step: '3', title: 'Clash Resolution', desc: 'Run coordination checks between structural frames and MEP piping.' },
      { step: '4', title: 'Final Report', desc: 'Deliver pre-construction feasibility audits and stamp corrections.' }
    ],
    deliverables: ['Value Engineering Audits', 'Clash Analysis Summaries', 'Structural Assessment Reports', 'Municipal Permitting Checklists'],
    software: ['Revit', 'Navisworks Manage', 'ETABS'],
    faqs: [
      { question: 'What is value engineering?', answer: 'Value engineering reviews design packages to optimize structural members and materials, reducing costs without compromising safety or compliance.' },
      { question: 'Why is pre-construction engineering important?', answer: 'It resolves spatial conflicts and structural errors virtually, preventing expensive field modifications during actual construction.' }
    ]
  },
  'civil-engineering': {
    name: 'Civil Engineering Services',
    description: 'Site development, grading and drainage, stormwater, paving and utility design for commercial, industrial and municipal projects, delivered as permit-ready civil plans.',
    whoNeedsIt: [
      { role: 'Developers', context: 'Need a complete site plan package (grading, drainage, utilities, parking) before a site permit can be issued.' },
      { role: 'General Contractors', context: 'Need civil drawings coordinated with the building set so sitework can be bid and built without surprises.' },
      { role: 'Municipal & Public Clients', context: 'Need road, pavement, water and sewer design that meets local standards and review requirements.' }
    ],
    process: [
      { step: '1', title: 'Site Review', desc: 'Review the survey, zoning constraints, existing utilities and local drainage requirements.' },
      { step: '2', title: 'Site Layout', desc: 'Lay out building pads, parking, access drives and earthwork balance.' },
      { step: '3', title: 'Grading & Utilities', desc: 'Design grading, drainage, stormwater management, water and sewer connections.' },
      { step: '4', title: 'Permit Set', desc: 'Issue stamped civil plans and stormwater reports for site permit submission.' }
    ],
    deliverables: ['Site Development Plans', 'Grading & Drainage Design', 'Road & Parking Layout Drawings', 'Utility Design Plans', 'Stormwater Reports'],
    software: ['AutoCAD Civil 3D', 'AutoCAD', 'Revit'],
    faqs: [
      { question: 'What does a civil engineering site package include?', answer: 'Typically site layout, grading and drainage, stormwater management, paving, and water and sewer utility plans, plus the reports the permitting authority requires.' },
      { question: 'How long does civil design take?', answer: 'Most civil design packages take about 5 to 10 business days once we have the survey and project requirements, depending on site size and complexity.' },
      { question: 'Can you coordinate civil plans with the structural and architectural drawings?', answer: 'Yes. Because structural, architectural and MEP design happen in-house, the civil set is coordinated with the building drawings from the start.' }
    ]
  },
  'geotechnical-engineering': {
    name: 'Geotechnical Engineering Services',
    description: 'Soil investigation reports, foundation recommendations, ground improvement and slope stability analysis so your foundation is designed for the soil it actually sits on.',
    whoNeedsIt: [
      { role: 'Property Owners & Builders', context: 'Need foundation recommendations before designing a slab, pier or beam foundation, especially on expansive clay soils.' },
      { role: 'Developers', context: 'Need a geotechnical report for lenders, permits or the structural engineer before design can start.' },
      { role: 'Structural Engineers & Architects', context: 'Need bearing capacity, settlement and soil parameters to size foundations correctly.' }
    ],
    process: [
      { step: '1', title: 'Project Scoping', desc: 'Review building loads, site history and local soil conditions to define the investigation scope.' },
      { step: '2', title: 'Field Investigation', desc: 'Coordinate soil borings and sampling at the locations the design requires.' },
      { step: '3', title: 'Analysis', desc: 'Evaluate bearing capacity, settlement, shrink-swell potential and slope stability.' },
      { step: '4', title: 'Recommendations', desc: 'Issue a geotechnical report with foundation type, depth and ground improvement recommendations.' }
    ],
    deliverables: ['Soil Investigation Report', 'Geotechnical Report', 'Foundation Recommendations', 'Ground Improvement Plans', 'Slope Stability Analysis'],
    software: ['AutoCAD', 'Excel Engineering Tools'],
    faqs: [
      { question: 'Do I need a geotechnical report before foundation design?', answer: 'For most new commercial buildings, and many residential ones, yes. Foundation design depends on bearing capacity and soil movement, which only a soil investigation can confirm.' },
      { question: 'How long does a geotechnical report take?', answer: 'Typically about 5 to 10 business days after the field investigation, depending on the number of borings and the analysis required.' },
      { question: 'Can the same team design the foundation?', answer: 'Yes. Our structural engineers use the geotechnical recommendations directly to design and stamp the foundation drawings.' }
    ]
  },
  'project-management': {
    name: 'Construction Project Management Services',
    description: 'Project planning, budget control, risk management, procurement support and progress monitoring that keep construction projects on schedule and on budget.',
    whoNeedsIt: [
      { role: 'Owners & Developers', context: 'Want one accountable team tracking schedule, budget and contractors on their behalf.' },
      { role: 'Investors', context: 'Need reliable progress reports and cost control on projects they are funding.' },
      { role: 'Growing Contractors', context: 'Need extra project controls and contract administration support during busy periods.' }
    ],
    process: [
      { step: '1', title: 'Project Planning', desc: 'Define scope, schedule, budget and the key risks before work starts.' },
      { step: '2', title: 'Procurement', desc: 'Support bidding, contractor selection and contract setup.' },
      { step: '3', title: 'Controls', desc: 'Track budget, schedule and change orders against the baseline.' },
      { step: '4', title: 'Reporting', desc: 'Deliver regular progress reports and manage issues through closeout.' }
    ],
    deliverables: ['Project Planning Documents', 'Risk Management Reports', 'Budget Control Sheets', 'Progress Reports', 'Contract Administration'],
    software: ['MS Project', 'Excel', 'Procore'],
    faqs: [
      { question: 'What does a construction project manager do for an owner?', answer: 'They plan the schedule and budget, help select contractors, track progress and costs, manage changes, and report to the owner so problems are caught early.' },
      { question: 'Can you manage projects outside Houston?', answer: 'Yes. We support projects across the U.S., combining remote project controls with coordination with local teams.' },
      { question: 'Is project management billed as a fixed fee?', answer: 'It depends on the project size and duration. We scope each engagement and provide a clear proposal before starting.' }
    ]
  },
  'inspection-assessment': {
    name: 'Structural Inspection & Assessment Services',
    description: 'Building condition assessments, crack investigations, safety inspections and forensic engineering reports that identify structural problems and recommend repairs.',
    whoNeedsIt: [
      { role: 'Buyers & Property Owners', context: 'Found cracks, sagging or water damage and need an engineer to say what it means and how to fix it.' },
      { role: 'Property Managers', context: 'Need periodic condition assessments and safety inspections for buildings they manage.' },
      { role: 'Attorneys & Insurers', context: 'Need an independent forensic engineering report on the cause of structural damage.' }
    ],
    process: [
      { step: '1', title: 'Intake', desc: 'Review the concern, building age, drawings and any previous reports.' },
      { step: '2', title: 'Site Inspection', desc: 'Inspect the structure and document cracks, deflection, moisture and other signs of distress.' },
      { step: '3', title: 'Evaluation', desc: 'Determine the likely cause, the severity and whether the structure is safe.' },
      { step: '4', title: 'Report', desc: 'Issue a signed report with findings and practical repair recommendations.' }
    ],
    deliverables: ['Condition Assessment Report', 'Structural Health Report', 'Crack Investigation Report', 'Safety Inspection Checklist', 'Forensic Engineering Report'],
    software: ['AutoCAD', 'RISA-3D'],
    faqs: [
      { question: 'When should I get a structural inspection?', answer: 'When you see new or widening cracks, sloping floors, sticking doors, sagging framing, or before buying or renovating an older building.' },
      { question: 'How fast can I get an inspection report?', answer: 'Most inspections and reports are completed within 1 to 3 business days of the site visit.' },
      { question: 'Will the report include repair recommendations?', answer: 'Yes. Reports explain the cause and severity of the problem and recommend repairs, and we can prepare stamped repair drawings if needed.' }
    ]
  },
  'surveying': {
    name: 'Land & Construction Surveying Services',
    description: 'Boundary, topographic and construction layout surveys plus drone mapping that give designers and builders accurate site data from day one.',
    whoNeedsIt: [
      { role: 'Developers & Owners', context: 'Need boundary and topographic surveys before site design, financing or permitting.' },
      { role: 'Civil & Structural Designers', context: 'Need accurate existing grades, utilities and site features to design against.' },
      { role: 'Contractors', context: 'Need construction layout so foundations and structures are built in the right place.' }
    ],
    process: [
      { step: '1', title: 'Scope & Records', desc: 'Define the survey type and research existing plats, deeds and records.' },
      { step: '2', title: 'Field Work', desc: 'Collect field data with ground equipment and drones where suitable.' },
      { step: '3', title: 'Processing', desc: 'Process the data into accurate CAD survey drawings.' },
      { step: '4', title: 'Delivery', desc: 'Deliver survey drawings and reports ready for design or construction.' }
    ],
    deliverables: ['Land Survey Report', 'Topographic Survey Maps', 'Boundary Survey Documents', 'Construction Layout Plans', 'Drone Survey Reports'],
    software: ['AutoCAD Civil 3D', 'AutoCAD'],
    faqs: [
      { question: 'What is the difference between a boundary and a topographic survey?', answer: 'A boundary survey establishes property lines and corners. A topographic survey maps elevations, grades and site features that designers need for grading, drainage and foundations.' },
      { question: 'How long does a survey take?', answer: 'Most surveys are delivered in about 2 to 5 business days, depending on site size and survey type.' },
      { question: 'Can survey data go straight into the design?', answer: 'Yes. Surveys are delivered in CAD, so our civil and structural teams can design directly on top of them.' }
    ]
  },
  'specialty-engineering': {
    name: 'Specialty Structural Engineering Services',
    description: 'Engineering for complex and non-standard structures: bridges, industrial plant structures, telecom towers, solar structures, modular and pre-engineered buildings.',
    whoNeedsIt: [
      { role: 'Industrial Owners', context: 'Need platforms, equipment supports and plant structures designed and stamped.' },
      { role: 'Solar & Telecom Companies', context: 'Need racking, tower and mounting structures engineered for wind and site conditions.' },
      { role: 'Modular & PEB Suppliers', context: 'Need structural design and PE stamps for modular or pre-engineered buildings in multiple states.' }
    ],
    process: [
      { step: '1', title: 'Requirements', desc: 'Define loads, codes, site conditions and fabrication constraints.' },
      { step: '2', title: 'Analysis', desc: 'Model and analyze the structure for gravity, wind, seismic and equipment loads.' },
      { step: '3', title: 'Design', desc: 'Size members and connections and prepare calculations.' },
      { step: '4', title: 'Stamped Package', desc: 'Issue PE-stamped drawings and calculations for permit and fabrication.' }
    ],
    deliverables: ['Bridge Design Drawings', 'Tower Design Calculations', 'Solar Structure Plans', 'Modular Building Designs', 'PE Stamped Drawings'],
    software: ['RISA-3D', 'SAP2000', 'Tekla', 'AutoCAD'],
    faqs: [
      { question: 'Can you stamp specialty structures in multiple states?', answer: 'Yes. PRIMECOST is licensed in 49 states, so modular, solar and tower designs can be stamped for projects across the country.' },
      { question: 'Do you work with fabricators?', answer: 'Yes. We coordinate with fabricators and suppliers so the design matches how the structure will actually be built and installed.' },
      { question: 'How is the timeline set for specialty projects?', answer: 'Specialty work is scoped per project. We give a clear schedule after reviewing loads, codes and the level of detail required.' }
    ]
  },
  'sustainability': {
    name: 'Sustainability & Green Building Consulting',
    description: 'Green building and LEED consulting, energy efficiency analysis and carbon reduction strategies that lower operating costs and support certification goals.',
    whoNeedsIt: [
      { role: 'Developers & Owners', context: 'Want LEED or green building certification, or lower energy bills over the building life.' },
      { role: 'Architects', context: 'Need energy analysis and sustainable design input during design development.' },
      { role: 'Corporate Clients', context: 'Need a carbon reduction strategy to meet company sustainability targets.' }
    ],
    process: [
      { step: '1', title: 'Goals', desc: 'Define certification targets, energy goals and budget.' },
      { step: '2', title: 'Analysis', desc: 'Analyze energy use and identify the most cost-effective improvements.' },
      { step: '3', title: 'Design Input', desc: 'Integrate sustainable strategies into the architectural and MEP design.' },
      { step: '4', title: 'Documentation', desc: 'Prepare scorecards and reports for certification and stakeholders.' }
    ],
    deliverables: ['Green Building Report', 'LEED Scorecard', 'Energy Analysis Report', 'Sustainable Design Plans', 'Carbon Reduction Strategy'],
    software: ['Revit', 'Energy Modeling Tools'],
    faqs: [
      { question: 'Is green design much more expensive?', answer: 'Not necessarily. Many efficiency measures pay for themselves through lower energy costs, and early analysis helps pick the ones with the best return.' },
      { question: 'How long does an energy or green building analysis take?', answer: 'Most analyses take about 3 to 7 business days, depending on building size and the certification path.' },
      { question: 'Can sustainability be added to a project already in design?', answer: 'Yes, although the earlier it is considered, the more options and savings are available.' }
    ]
  },
  'consultation': {
    name: 'Engineering Consultation Services',
    description: 'Engineering consultancy, feasibility studies, technical reports, expert witness and owner\'s engineer services to support decisions from concept through completion.',
    whoNeedsIt: [
      { role: 'Buyers & Investors', context: 'Need a feasibility study or technical opinion before committing to a site or building.' },
      { role: 'Owners', context: 'Need an owner\'s engineer to review designs and contractor submittals on their behalf.' },
      { role: 'Attorneys', context: 'Need expert witness support and technical reports for construction disputes.' }
    ],
    process: [
      { step: '1', title: 'Consultation Call', desc: 'Discuss the project, the question you need answered and the timeline.' },
      { step: '2', title: 'Document Review', desc: 'Review drawings, reports, contracts or site information.' },
      { step: '3', title: 'Analysis', desc: 'Evaluate options, risks and technical requirements.' },
      { step: '4', title: 'Written Findings', desc: 'Deliver a clear report or summary with recommendations.' }
    ],
    deliverables: ['Feasibility Study Report', 'Technical Engineering Report', 'Expert Witness Statement', 'Owner\'s Engineer Report', 'Consultation Summary'],
    software: ['AutoCAD', 'Revit', 'RISA-3D'],
    faqs: [
      { question: 'What is a feasibility study?', answer: 'It evaluates whether a project can be built as planned on a given site and budget, and flags technical, code or cost risks before you commit.' },
      { question: 'How quickly can I get a consultation?', answer: 'Most consultations and summary reports are delivered within 1 to 2 business days.' },
      { question: 'Do you offer expert witness services?', answer: 'Yes. We provide technical reports and expert witness support for construction and structural disputes.' }
    ]
  }
};

export default function ServicePage() {
  const { serviceId: rawServiceId } = useParams();
  // Old/alternate slugs that should show an existing page
  const SERVICE_ALIASES = { 'permits-compliance': 'permit-correction' };
  const serviceId = SERVICE_ALIASES[rawServiceId] || rawServiceId;
  const hasOwnPage = Boolean(servicesData[serviceId]);
  // Services without their own content still render (so links don't break),
  // but are kept out of Google until real content is written for them.
  const service = servicesData[serviceId] || servicesData['architectural-design'];
  const seo = (hasOwnPage && serviceSeo[serviceId]) || { title: service.name, description: service.description };

  const [activeFaq, setActiveFaq] = useState(null);

  return (
    <div style={styles.containerPage}>
      <SchemaManager 
        title={seo.title}
        description={seo.description}
        schemaType="Service"
        schemaData={{
          name: service.name,
          description: service.description
        }}
        noindex={!hasOwnPage}
      />
      
      {/* FAQ Schema for local page FAQs */}
      <SchemaManager 
        title={seo.title}
        description={seo.description}
        schemaType="FAQ"
        schemaData={{ questions: service.faqs }}
        noindex={!hasOwnPage}
      />

      {/* Hero Banner */}
      <section style={styles.banner}>
        <div style={styles.bannerOverlay} />
        <div className="container" style={styles.bannerContent}>
          <span style={styles.bannerTag}>SERVICE DETAIL PAGE</span>
          <h1 style={styles.bannerTitle}>{service.name}</h1>
          <p style={styles.bannerDesc}>{service.description}</p>
        </div>
      </section>

      {/* Main Content Layout */}
      <div className="container pc-stack-mobile" style={styles.layoutGrid}>
        {/* Left Side: Detail Sections */}
        <div style={styles.contentCol}>
          
          {/* Overview */}
          <div style={styles.sectionCard} className="glass">
            <h2 style={styles.sectionTitle}>Service Overview & Business Outcomes</h2>
            <p style={styles.paragraph}>{service.description}</p>
            <p style={styles.paragraph}>
              Our focus on pre-construction coordination ensures that designs are not just aesthetically complete but completely aligned with structural requirements, local building codes, and construction budgets. We eliminate field issues before contractors break ground.
            </p>
          </div>

          {/* Keyword-focused detail sections (only for services that have them) */}
          {(serviceGuides[serviceId]?.sections || []).map((sec, idx) => (
            <div key={idx} style={styles.sectionCard} className="glass">
              <h2 style={styles.sectionTitle}>{sec.heading}</h2>
              {sec.paragraphs.map((para, i) => <p key={i} style={styles.paragraph}>{para}</p>)}
              {sec.bullets && (
                <ul style={{ ...styles.paragraph, paddingLeft: '1.2rem', lineHeight: 1.8 }}>
                  {sec.bullets.map((b, i) => <li key={i}>{b}</li>)}
                </ul>
              )}
            </div>
          ))}

          {/* Who Needs It */}
          <div style={styles.sectionCard} className="glass">
            <h2 style={styles.sectionTitle}>Who Needs {service.name}?</h2>
            <div style={styles.whoList}>
              {service.whoNeedsIt.map((user, idx) => (
                <div key={idx} style={styles.whoItem}>
                  <div style={styles.whoIconBox}>
                    <Users size={18} style={styles.whoIcon} />
                  </div>
                  <div>
                    <h3 className="pc-h4" style={styles.whoRole}>{user.role}</h3>
                    <p style={styles.whoContext}>{user.context}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Process Timeline */}
          <div style={styles.sectionCard} className="glass">
            <h2 style={styles.sectionTitle}>Our Execution Process</h2>
            <p style={{ ...styles.paragraph, marginBottom: '2rem' }}>
              We maintain a strict 6-stage development timeline to check building codes, structure alignment, and model accuracy.
            </p>
            <div style={styles.timeline}>
              {service.process.map((p, idx) => (
                <div key={idx} style={styles.timelineItem}>
                  <div style={styles.timelineNum}>{p.step}</div>
                  <div style={styles.timelineContent}>
                    <h3 className="pc-h4" style={styles.timelineTitle}>{p.title}</h3>
                    <p style={styles.timelineDesc}>{p.desc}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Deliverables List */}
          <div style={styles.sectionCard} className="glass">
            <h2 style={styles.sectionTitle}>Complete Listing of Deliverables</h2>
            <p style={{ ...styles.paragraph, marginBottom: '1.5rem' }}>
              We compile and deliver standardized engineering files, drawings, calculations, and data sheets:
            </p>
            <div style={styles.deliverableGrid}>
              {service.deliverables.map((item, idx) => (
                <div key={idx} style={styles.deliverableItem}>
                  <CheckCircle size={16} style={styles.checkIcon} />
                  <span style={styles.deliverableText}>{item}</span>
                </div>
              ))}
            </div>
          </div>

          <QuickQuoteForm source={`Service: ${service.name}`} heading={`Get a quote for ${service.name}`} />

          {serviceGuides[serviceId]?.related && (
            <div style={styles.sectionCard} className="glass">
              <h2 style={styles.sectionTitle}>Related Guides</h2>
              <ul style={{ ...styles.paragraph, paddingLeft: '1.2rem', lineHeight: 1.9 }}>
                {serviceGuides[serviceId].related.map((g) => (
                  <li key={g.to}><Link to={g.to} style={{ color: '#1E3A55', fontWeight: 700 }}>{g.label}</Link></li>
                ))}
              </ul>
            </div>
          )}

          {/* Software Used */}
          <div style={styles.sectionCard} className="glass">
            <h2 style={styles.sectionTitle}>Industrial Software Applied</h2>
            <p style={{ ...styles.paragraph, marginBottom: '1.5rem' }}>
              Our engineering stamps and designs are drafted in industry-standard programs to enable easy contractor file sharing:
            </p>
            <div style={styles.softwareGrid}>
              {service.software.map((sw, idx) => (
                <div key={idx} style={styles.softwareBadge}>
                  <Settings size={14} style={styles.swIcon} />
                  <span>{sw}</span>
                </div>
              ))}
            </div>
          </div>

          {/* FAQs Accordion */}
          <div style={styles.sectionCard} className="glass">
            <h2 style={styles.sectionTitle}>Service Specific Q&A</h2>
            <div style={styles.faqList}>
              {service.faqs.map((faq, idx) => {
                const isOpen = activeFaq === idx;
                return (
                  <div key={idx} style={styles.faqItem}>
                    <button style={styles.faqQuestionBtn} onClick={() => setActiveFaq(isOpen ? null : idx)}>
                      <span>{faq.question}</span>
                      <ChevronRight size={16} style={{
                        transform: isOpen ? 'rotate(90deg)' : 'rotate(0)',
                        transition: 'transform 0.2s',
                        color: '#1E3A55'
                      }} />
                    </button>
                    {isOpen && (
                      <div style={styles.faqAnswer}>
                        <p>{faq.answer}</p>
                      </div>
                    )}
                  </div>
                );
              })}
            </div>
          </div>
        </div>

        {/* Right Side: Services Sidebar Menu */}
        <div style={styles.sidebar}>
          <div style={styles.sidebarCard} className="glass">
            <h3 style={styles.sidebarTitle}>Our Solutions</h3>
            <div style={styles.sidebarList}>
              {Object.keys(servicesData).map((key) => {
                const isActive = serviceId === key;
                return (
                  <Link 
                    key={key} 
                    to={`/services/${key}`}
                    style={{
                      ...styles.sidebarLink,
                      ...(isActive ? styles.sidebarLinkActive : {})
                    }}
                  >
                    <span>{servicesData[key].name.replace(' Services', '')}</span>
                    <ArrowRight size={14} />
                  </Link>
                );
              })}
            </div>
          </div>

          {/* Contact Box */}
          <div style={{ ...styles.sidebarCard, backgroundColor: '#0f172a', color: '#ffffff' }}>
            <h3 style={{ ...styles.sidebarTitle, color: '#ffffff' }}>Need a PE Stamp?</h3>
            <p style={{ fontSize: '0.85rem', color: '#cbd5e1', marginBottom: '1.5rem', lineHeight: '1.5' }}>
              We compile permit-ready drawing packs and structural calculations signed by licensed Professional Engineers.
            </p>
            <a 
              href="tel:+18322346456"
              style={styles.sidebarCta}
            >
              Call (832) 234-6456
            </a>
            <a 
              href={`mailto:Frank.moore@primecost.biz?subject=${encodeURIComponent('Quote request: ' + service.name)}`}
              style={{ ...styles.sidebarCta, backgroundColor: 'transparent', color: '#ffffff', border: '1.5px solid #FF8A5C', marginTop: '0.75rem' }}
            >
              Email Your Plans
            </a>
          </div>
        </div>
      </div>
      
    </div>
  );
}

const styles = {
  containerPage: {
    backgroundColor: '#FBF7EE',
    paddingBottom: '5rem',
  },
  banner: {
    position: 'relative',
    background: 'url("/images/photos/steel-bridge-1800.webp") no-repeat center/cover',
    padding: '9.5rem 0 4.5rem',
    color: '#ffffff',
    marginBottom: '3rem',
  },
  bannerOverlay: {
    position: 'absolute',
    top: 0,
    left: 0,
    width: '100%',
    height: '100%',
    backgroundColor: 'rgba(11, 27, 43, 0.8)',
  },
  bannerContent: {
    position: 'relative',
    zIndex: 2,
    maxWidth: '850px',
  },
  bannerTag: {
    fontSize: '0.78rem',
    fontWeight: '700',
    color: '#FF8A5C',
    letterSpacing: '1.5px',
    display: 'block',
    marginBottom: '0.5rem',
  },
  bannerTitle: {
    fontSize: '2.5rem',
    color: '#ffffff',
    marginBottom: '0.75rem',
    fontFamily: "var(--font-display)",
  },
  bannerDesc: {
    fontSize: '1rem',
    color: '#e2e8f0',
    lineHeight: '1.5',
  },
  layoutGrid: {
    display: 'flex',
    gap: '2.5rem',
  },
  contentCol: {
    flex: '3',
    display: 'flex',
    flexDirection: 'column',
    gap: '2rem',
  },
  sidebar: {
    flex: '1',
    display: 'flex',
    flexDirection: 'column',
    gap: '1.5rem',
    minWidth: '280px',
  },
  sectionCard: {
    backgroundColor: '#ffffff',
    borderRadius: '16px',
    padding: '2.5rem',
    border: '1px solid #e2e8f0',
  },
  sectionTitle: {
    fontSize: '1.5rem',
    color: '#0f172a',
    marginBottom: '1.5rem',
    fontFamily: "var(--font-display)",
    borderBottom: '2px solid #f1f5f9',
    paddingBottom: '0.75rem',
  },
  paragraph: {
    fontSize: '0.95rem',
    lineHeight: '1.6',
    color: '#475569',
    marginBottom: '1rem',
  },
  whoList: {
    display: 'flex',
    flexDirection: 'column',
    gap: '1.25rem',
  },
  whoItem: {
    display: 'flex',
    gap: '1rem',
    alignItems: 'flex-start',
  },
  whoIconBox: {
    backgroundColor: 'rgba(27, 59, 111, 0.05)',
    color: '#1E3A55',
    padding: '0.5rem',
    borderRadius: '8px',
    flexShrink: 0,
  },
  whoRole: {
    fontSize: '1.05rem',
    color: '#0f172a',
    marginBottom: '0.2rem',
  },
  whoContext: {
    fontSize: '0.88rem',
    color: '#4F5B6A',
    lineHeight: '1.5',
  },
  timeline: {
    display: 'flex',
    flexDirection: 'column',
    gap: '1.5rem',
    position: 'relative',
    paddingLeft: '1rem',
  },
  timelineItem: {
    display: 'flex',
    gap: '1.5rem',
    position: 'relative',
  },
  timelineNum: {
    width: '32px',
    height: '32px',
    borderRadius: '50%',
    backgroundColor: '#1E3A55',
    color: '#ffffff',
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'center',
    fontWeight: '700',
    fontSize: '0.9rem',
    flexShrink: 0,
    zIndex: 2,
  },
  timelineContent: {
    paddingTop: '0.2rem',
  },
  timelineTitle: {
    fontSize: '1.05rem',
    color: '#0f172a',
    marginBottom: '0.25rem',
  },
  timelineDesc: {
    fontSize: '0.88rem',
    color: '#4F5B6A',
    lineHeight: '1.5',
  },
  deliverableGrid: {
    display: 'grid',
    gridTemplateColumns: 'repeat(2, 1fr)',
    gap: '1rem',
  },
  deliverableItem: {
    display: 'flex',
    alignItems: 'center',
    gap: '0.6rem',
  },
  checkIcon: {
    color: '#10b981',
    flexShrink: 0,
  },
  deliverableText: {
    fontSize: '0.9rem',
    color: '#475569',
  },
  softwareGrid: {
    display: 'flex',
    flexWrap: 'wrap',
    gap: '0.75rem',
  },
  softwareBadge: {
    backgroundColor: '#f1f5f9',
    color: '#334155',
    border: '1px solid #cbd5e1',
    borderRadius: '6px',
    padding: '0.4rem 0.8rem',
    fontSize: '0.85rem',
    fontWeight: '600',
    display: 'flex',
    alignItems: 'center',
    gap: '0.4rem',
  },
  swIcon: {
    color: '#FF8A5C',
  },
  faqList: {
    display: 'flex',
    flexDirection: 'column',
    gap: '0.75rem',
  },
  faqItem: {
    border: '1px solid #e2e8f0',
    borderRadius: '8px',
  },
  faqQuestionBtn: {
    width: '100%',
    display: 'flex',
    justifyContent: 'space-between',
    alignItems: 'center',
    padding: '1rem 1.25rem',
    background: 'none',
    border: 'none',
    textAlign: 'left',
    fontSize: '0.95rem',
    fontWeight: '600',
    color: '#0f172a',
    cursor: 'pointer',
  },
  faqAnswer: {
    padding: '0 1.25rem 1rem 1.25rem',
    fontSize: '0.88rem',
    color: '#4F5B6A',
    lineHeight: '1.5',
    borderTop: '1px solid #f1f5f9',
  },
  sidebarCard: {
    backgroundColor: '#ffffff',
    borderRadius: '16px',
    padding: '1.75rem',
    border: '1px solid #e2e8f0',
  },
  sidebarTitle: {
    fontSize: '1.15rem',
    color: '#0f172a',
    fontFamily: "var(--font-display)",
    marginBottom: '1.25rem',
    paddingBottom: '0.5rem',
    borderBottom: '2px solid #1E3A55',
    alignSelf: 'flex-start',
  },
  sidebarList: {
    display: 'flex',
    flexDirection: 'column',
    gap: '0.6rem',
  },
  sidebarLink: {
    display: 'flex',
    justifyContent: 'space-between',
    alignItems: 'center',
    padding: '0.65rem 1rem',
    borderRadius: '8px',
    fontSize: '0.88rem',
    fontWeight: '600',
    color: '#475569',
    backgroundColor: '#FBF7EE',
    transition: 'all 0.2s',
  },
  sidebarLinkActive: {
    backgroundColor: '#1E3A55',
    color: '#ffffff',
  },
  sidebarCta: {
    display: 'block',
    width: '100%',
    textAlign: 'center',
    backgroundColor: '#FF8A5C',
    color: '#0f172a',
    padding: '0.75rem',
    borderRadius: '8px',
    fontWeight: '700',
    fontSize: '0.88rem',
  },
  visuallyHidden: {
    position: 'absolute',
    width: '1px',
    height: '1px',
    padding: '0',
    margin: '-1px',
    overflow: 'hidden',
    clip: 'rect(0, 0, 0, 0)',
    whiteSpace: 'nowrap',
    border: '0',
  }
};

// Add responsive stylesheet behavior dynamically
if (typeof document !== 'undefined') {
  const serviceMedia = `
    @media (max-width: 1024px) {
      .containerPage > div.container {
        flex-direction: column !important;
      }
      .containerPage > div.container > div:first-child {
        order: 2;
      }
      .containerPage > div.container > div:last-child {
        order: 1;
        margin-bottom: 2rem;
      }
    }
    @media (max-width: 600px) {
      .deliverableGrid-custom {
        grid-template-columns: 1fr !important;
      }
    }
    .sidebarLink-custom:hover {
      background-color: #cbd5e1;
      color: #1E3A55;
    }
  `;
  const styleSheet = document.createElement("style");
  styleSheet.innerText = serviceMedia;
  document.head.appendChild(styleSheet);
}
export { styles };
