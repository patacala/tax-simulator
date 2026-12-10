const config = {
	metadata: {
		title: "W-2 Tax Simulator",
		description: "See exactly what your tax return will look like before you file. Built for W-2 employees and job changers.",
		keywords: ["tax simulator", "W-2 tax calculator", "tax refund estimator", "federal tax calculator", "pre-filing tax tool"],
	},
	theme: {
		colors: {
			primary: '#5059FE',
			primaryHover: '#4048ed',
			border: '#E5E7EB',  // Standard border color
			borderHover: '#D1D5DB'  // Border hover color
		}
	},
	// 加入 stripe plan 的   name 和 description
	stripe: {
		free: {
			monthPrice: 0,
			yearPrice: 0,
			monthPriceId: '',
			yearPriceId: '',
			productId: '',
			name: 'Free Preview',
			description: 'Perfect for simple W-2 situations',
		},
		basic: {
			monthPrice: 0,
			yearPrice: 0, // One-time payment, no yearly difference
			monthPriceId: '',
			yearPriceId: '',
			productId: '',
			name: 'Complete Simulation',
			description: 'Everything you need for complex W-2 scenarios',
		},
		pro: {
			monthPrice: 29.9,
			yearPrice: 50,
			monthPriceId: '',
			yearPriceId: '',
			productId: '',
			name: 'Free Preview',
			description: 'Pro plan',
		},
	},
	appName: "W-2 Tax Simulator",
	socialLinks: {
		github: "https://github.com",
		twitter: "https://twitter.com",
		linkedin: "https://linkedin.com"
	},
	emailProvider: "nodemailer",
};


export default config;