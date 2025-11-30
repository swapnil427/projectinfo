$(function () {
	const relevanceData = {
		edai: {
			title: "EDAI (AI Platform for Farmers)",
			badge: "Smart Agriculture",
			summary: "An intelligent agronomy layer combining AI/ML, IoT probes, and vernacular voice assistance to guide crop choices, fertilizers, and market timing.",
			metrics: [
				{ label: "Yield Uplift", value: "+18%" },
				{ label: "Voice Assist Languages", value: "6" },
				{ label: "Soil Profiles Synced", value: "4.5K" }
			],
			highlights: [
				"AI-driven crop & fertilizer recommendations tuned with TensorFlow pipelines.",
				"Weather, GPS, and disease prediction alerts pushed to mobile dashboards.",
				"Market-rate intelligence plus WhatsApp-ready summaries for cooperatives."
			]
		},
		cn: {
			title: "CN (Decentralized Medical Records)",
			badge: "Trusted Healthcare",
			summary: "Blockchain-backed medical records with role-based access, QR identity, and insurance-ready APIs to ensure tamper-proof continuity of care.",
			metrics: [
				{ label: "Hospitals Linked", value: "62" },
				{ label: "Audit Events Logged", value: "9.3K" },
				{ label: "Claim Turnaround", value: "-35%" }
			],
			highlights: [
				"Smart contracts gate doctor, patient, and insurer permissions.",
				"Encrypted payloads stored across IPFS and on-chain hashes.",
				"End-to-end traceability for every prescription, lab result, and discharge."
			]
		},
		cc: {
			title: "CC (SOAP E-Commerce Core)",
			badge: "Enterprise Commerce",
			summary: "A SOAP-based marketplace spine that keeps catalog, orders, payments, and shipping in sync across vendors, ERPs, and logistics partners.",
			metrics: [
				{ label: "Modules Integrated", value: "7" },
				{ label: "Avg. API Latency", value: "220 ms" },
				{ label: "Vendors Onboarded", value: "180+" }
			],
			highlights: [
				"WSDL-defined services for catalog, inventory, payments, and fulfillment.",
				"XML security headers plus token auth for partners and admins.",
				"Admin cockpit tracks SLA breaches, shipment states, and refunds."
			]
		}
	};

	const roadmapSteps = [
		"Blueprint: Capture user journeys, compliance needs, and partner systems for EDAI, CN, and CC.",
		"Build: Prototype AI models, smart contracts, and SOAP endpoints with iterative validations.",
		"Harden: Encrypt data paths, enforce RBAC, and stress-test integrations across stakeholders.",
		"Deploy: Roll out dashboards, mobile apps, and B2B connectors with observability baked in."
	];

	const $title = $("#trackTitle");
	const $badge = $("#trackBadge");
	const $summary = $("#trackSummary");
	const $metrics = $("#trackMetrics");
	const $highlights = $("#trackHighlights");

	function renderMetrics(items) {
		$metrics.empty();
		items.forEach((item) => {
			$metrics.append(`
				<div class="col-6 col-md-4">
					<div class="metric-card text-center">
						<p class="metric-value mb-1">${item.value}</p>
						<p class="text-muted small mb-0">${item.label}</p>
					</div>
				</div>
			`);
		});
	}

	function renderHighlights(items) {
		$highlights.empty();
		items.forEach((text) => {
			$highlights.append(`<li class="list-group-item">${text}</li>`);
		});
	}

	function updatePanel(trackKey) {
		const data = relevanceData[trackKey];
		if (!data) return;

		$title.text(data.title);
		$badge.text(data.badge);
		$summary.hide().text(data.summary).fadeIn(200);
		renderMetrics(data.metrics);
		renderHighlights(data.highlights);
	}

	function renderRoadmap() {
		const $timeline = $("#roadmapTimeline");
		$timeline.empty();
		roadmapSteps.forEach((step, idx) => {
			$timeline.append(`
				<div class="timeline-step">
					<p class="text-uppercase text-muted small mb-1">Phase ${idx + 1}</p>
					<p class="mb-0">${step}</p>
				</div>
			`);
		});
	}

	$("#relevanceTabs button").on("click", function () {
		const trackKey = $(this).data("track");
		$("#relevanceTabs button").removeClass("active");
		$(this).addClass("active");
		updatePanel(trackKey);
	});

	renderRoadmap();
	updatePanel("edai");
});
