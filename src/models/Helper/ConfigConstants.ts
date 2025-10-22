import UploadAttachment from "../../components/Uploads/UploadAttachment";

export const Permissions = {
	All: "AllPermission",
	CRequest: "CreateRequest",
	VProfile: "ViewProfile",
	UProfile: "UpdateProfile",
	GMyComplaintSuggession: "GetUserComplaintSuggessionStatusList",
	GMyJobConsultRequests: "GetUserJobConsultRequestsStatusList",
	DropDownList: "ViewDropDownLists",
	GServiceByCategory: "GetServiceByCategory",
	PurchasePlans: "PurchasePlans",
	ViewDiscussions: "ViewDiscussions",
	UploadAttachments: "UploadAttachments",
	GetServiceDetails: "GetServiceDetails",
	ManagerPool: "ViewManagerPool"
};

export const themeColorPalette = {
	// Core Brand Colors (From your image)
	primary: '#0c416f',        // Primary A: Dynamic Blue
	secondary: '#a09765',      // Primary B: Deep Metal Gold
	tertiary: '#7F869B',       // Primary C: Lighthouse Slate (Corrected from #7FBA9B, which is a green)
	neutral: '#969594',        // Primary D: Lighthouse Gray

	// Semantic Colors (For UI feedback)
	success: '#4caf50',        // Standard green for success
	warning: '#ff9800',        // Standard orange for warning
	error: '#f44336',          // Standard red for error
	info: '#2196f3',           // Standard blue for info (can also use your primary)

	// Neutral Shades (Derived from Lighthouse Gray #969594)
	neutralDark: '#666564',    // A darker gray (e.g., for text)
	neutralMain: '#969594',    // The main gray
	neutralLight: '#c7c6c5',   // A lighter gray (e.g., for borders)
	neutralLighter: '#e8e8e8', // An even lighter gray (e.g., for backgrounds/hovers)

	// Primary Color Variations (Tints and Shades of Dynamic Blue #0c416f)
	primaryDark: '#082e4e',    // A darker shade
	primaryLight: '#3d6489',   // A lighter tint
	primaryLighter: '#6e8ba7', // An even lighter tint
	primarySubtle: '#e6ecf2',  // A very subtle, almost white tint for backgrounds

	// Secondary Color Variations (Tints and Shades of Deep Metal Gold #a09765)
	secondaryDark: '#726b46',  // A darker shade
	secondaryLight: '#b3ac86', // A lighter tint
	secondaryLighter: '#c7c2a5', // An even lighter tint
	secondarySubtle: '#f4f2e9', // A very subtle tint for backgrounds

	// Constant Colors
	white: '#ffffff',
	black: '#000000',
};


export const themeColorPalet = [
	'#0c416f',
	// '#a09765',
	'#7f869b',
	'#969594',
	'#3d6998',
	// '#bcb793',
	'#a6aab9',
	'#b6b5b4',
	'#7794bf',
	// '#d9d6c2',
	'#cccfd7',
	'#d5d5d4',
	'#c8d9e6',
	// '#f5f5f0',
	'#f2f3f5',
	'#f5f4f4',
	'#1c4e7d',
	// '#a9a174',
	'#8c92a5',
	'#a1a09f',
	'#4e77a5',
	// '#c6c1a3',
	'#b3b6c3',
	'#c0c0bf',
	'#91a7cc',
	// '#e2e0d1',
	'#d9dbe1',
	'#e0dfdf',
	'#2d5c8a',
	// '#b3ac84',
	'#999eaf',
	'#abaaa9',
	'#5e84b3',
	// '#cfccb2',
	'#bfc2cd',
	'#cbcac9',
	'#acc0d9',
	'#ecebe1',
	'#e5e7eb',
	'#eaeaea'

	// '#000000',      // Primary color (100% opacity)
	// '#A39168',      // Secondary color (100% opacity)
	// '#00000080',    // Primary with 50% opacity
	// '#A3916880',    // Secondary with 50% opacity
	// '#5c4d33',      // Darker variant of secondary
	// '#d1c7b0',      // Lighter variant of secondary
	// '#333333',      // Dark gray (from primary)
	// '#666666',      // Medium gray (from primary)
	// '#999999',      // Light gray (from primary)
	// '#cccccc'       // Very light gray
]

export const ColorsPalet = [
	"#FF6633",
	"#FFB399",
	"#FF33FF",
	"#FFFF99",
	"#00B3E6",
	"#E6B333",
	"#3366E6",
	"#999966",
	"#99FF99",
	"#B34D4D",
	"#80B300",
	"#809900",
	"#E6B3B3",
	"#6680B3",
	"#66991A",
	"#FF99E6",
	"#CCFF1A",
	"#FF1A66",
	"#E6331A",
	"#33FFCC",
	"#66994D",
	"#B366CC",
	"#4D8000",
	"#B33300",
	"#CC80CC",
	"#66664D",
	"#991AFF",
	"#E666FF",
	"#4DB3FF",
	"#1AB399",
	"#E666B3",
	"#33991A",
	"#CC9999",
	"#B3B31A",
	"#00E680",
	"#4D8066",
	"#809980",
	"#E6FF80",
	"#1AFF33",
	"#999933",
	"#FF3380",
	"#CCCC00",
	"#66E64D",
	"#4D80CC",
	"#9900B3",
	"#E64D66",
	"#4DB380",
	"#FF4D4D",
	"#99E6E6",
	"#6666FF",
];

// export const ColorsPalet = [
// 	"#1e1d5a",
// 	"#3b3a6b",
// 	"#555485",
// 	"#71729d",
// 	"#8e8eb5",
// 	"#aaabce",
// 	"#c6c7e7",
// 	"#c5e8f1",
// 	"#a0d9eb",
// 	"#59b2d4",
// 	"#369cc5",
// 	"#007bb8",
// 	"#005a99",
// 	"#003c7a",
// 	"#00255b",
// 	"#f0f0f0",// (Very Light Grey)
// 	"#d9d9d9",// (Light Grey)
// 	"#bfbfbf",// (Mid Grey)
// 	"#a6a6a6",// (Dark Grey)
// 	"#8c8c8c",// (Darker Grey)
// 	"#737373",// (Very Dark Grey)
// 	"#595959",// (Almost Black)
// 	"#404040",// (Dark Neutral)
// 	"#262626",// (Very Da
// ];

export const NeutralColorsPalet = [
	"#f0f0f0",// (Very Light Grey)
	"#d9d9d9",// (Light Grey)
	"#bfbfbf",// (Mid Grey)
	"#a6a6a6",// (Dark Grey)
	"#8c8c8c",// (Darker Grey)
	"#737373",// (Very Dark Grey)
	"#595959",// (Almost Black)
	"#404040",// (Dark Neutral)
	"#262626",// (Very Dark Neutral)
];

export const AccentColorsPalet = [
	"#ffcc00",//(Bright Yellow)
	"#ff9900",//(Bright Orange)
	"#ff6600",//(Bright Dark Orange)
	"#ff3300",//(Bright Red)
	"#cc3300",//(Dark Red)
	"#990033",//(Dark Purple-Red)
];





export const ConstPlanType = ["Training", "Procedure", "Task"];

export const ConstEmployeeStatus = [
	"Completed",
	"Unable to Complete with Reason",
];

export const ConstManagerStatus = ["Approved", "Rejected"];

export const ConstQualityStatus = ["Checked", "Information not Correct"];

export const CompetacnyCriteria = [
	"Common Skills Across Program",
	"Departmental Competency",
	"Organizational Competency",
];

export const MethodOfLearnings = [
	"Traditional Education",
	"Online Courses",
	"Books and Reading",
	"Tutorials and Guides",
	"Practice and Hands-On Experience",
	"Workshops and Seminars",
	"Online Communities and Forums",
	"Mentorship and Coaching",
	"Podcasts and Audiobooks",
	"Experimentation and Exploration",
	"Other",
];

export const GreenColorLevel: string[] = ["Proficient", "Expert"];

export const LineChartColors = {
	Planned: {
		LineColor: "rgb(255, 0, 0)",
	},

	Earned: {
		LineColor: "rgb(255, 200, 112)",
	},

	Approved: {
		LineColor: "rgb(255, 255, 0)",
	},

	Green: {
		LineColor: "rgb(25, 255, 100)",
	},

	Blue: {
		LineColor: "rgb(0, 25, 255)",
	},
};

export const SunBurstChartColors = {
	"Not Done": "#ff3300",
	Done: "#ffcc00",
	Approved: "#ff6600",
	"Not Approved": "#bfbfbf",
	Aware: "#ffff99",
	Practiced: "#ffff66",
	Competent: "#00ff00",
	Proficient: "#33cc33",
	Expert: "#009900",
	NA: "#0000ff",
};

export type ServiceStatus = 'Submitted' | 'Rescheduled' | 'Completed' | 'Cancelled' | 'Assigned' | 'Noted';

export const serviceUrl = "http://localhost:5160/api";
export const resourceUrl = 'http://localhost:5160/uploads/attachments/';
// export const resourceUrl = 'https://itcevidance.blob.core.windows.net/evidance/';
// export const resourceUrl1 = 'https://itcevidance.blob.core.windows.net/shactivities/';
