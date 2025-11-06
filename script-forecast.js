// Mock Data Generator for Forecasting
class ForecastDataGenerator {
  static generateContainerFlowData(days = 7) {
    const data = {
      labels: [],
      empty: { actual: [], forecast: [] },
      export: { actual: [], forecast: [] },
      arrival: { actual: [], forecast: [] },
    };

    const today = new Date();

    for (let i = -days; i <= days; i++) {
      const date = new Date(today);
      date.setDate(date.getDate() + i);
      data.labels.push(
        date.toLocaleDateString("en-US", { month: "short", day: "numeric" })
      );

      // Generate realistic data with trends
      const baseEmpty = 2800;
      const baseExport = 3400;
      const baseArrival = 2100;

      const variance = 150;
      const trend = i * 5;

      if (i <= 0) {
        // Historical/actual data
        data.empty.actual.push(baseEmpty + Math.random() * variance + trend);
        data.export.actual.push(baseExport + Math.random() * variance + trend);
        data.arrival.actual.push(
          baseArrival + Math.random() * variance + trend
        );
        data.empty.forecast.push(null);
        data.export.forecast.push(null);
        data.arrival.forecast.push(null);
      } else {
        // Future/forecast data
        data.empty.actual.push(null);
        data.export.actual.push(null);
        data.arrival.actual.push(null);
        data.empty.forecast.push(
          baseEmpty + Math.random() * variance + trend + 50
        );
        data.export.forecast.push(
          baseExport + Math.random() * variance + trend + 50
        );
        data.arrival.forecast.push(
          baseArrival + Math.random() * variance + trend + 50
        );
      }
    }

    return data;
  }

  static generateAccuracyData() {
    return {
      labels: ["Week 1", "Week 2", "Week 3", "Week 4"],
      datasets: [
        {
          label: "Forecast Accuracy",
          data: [92.5, 94.2, 93.8, 95.1],
          backgroundColor: "rgba(168, 213, 226, 0.6)",
          borderColor: "#6FA8BF",
          borderWidth: 2,
        },
        {
          label: "Target",
          data: [90, 90, 90, 90],
          backgroundColor: "rgba(255, 229, 163, 0.6)",
          borderColor: "#FFD766",
          borderWidth: 2,
          borderDash: [5, 5],
        },
      ],
    };
  }

  static generateBerthWaitData() {
    return {
      labels: ["0-1h", "1-2h", "2-3h", "3-4h", "4-5h", "5+h"],
      datasets: [
        {
          label: "Number of Vessels",
          data: [15, 28, 22, 12, 8, 3],
          backgroundColor: [
            "rgba(126, 212, 166, 0.7)",
            "rgba(168, 213, 226, 0.7)",
            "rgba(255, 229, 163, 0.7)",
            "rgba(255, 214, 102, 0.7)",
            "rgba(255, 184, 77, 0.7)",
            "rgba(255, 123, 123, 0.7)",
          ],
          borderWidth: 0,
        },
      ],
    };
  }

  static generateForecastTable(days = 7) {
    const data = [];
    const today = new Date();

    for (let i = 0; i < days; i++) {
      const date = new Date(today);
      date.setDate(date.getDate() - (days - i - 1));

      const emptyActual = Math.floor(2800 + Math.random() * 200);
      const emptyForecast = Math.floor(
        emptyActual + (Math.random() - 0.5) * 100
      );
      const exportActual = Math.floor(3400 + Math.random() * 200);
      const exportForecast = Math.floor(
        exportActual + (Math.random() - 0.5) * 120
      );
      const arrivalActual = Math.floor(2100 + Math.random() * 150);
      const arrivalForecast = Math.floor(
        arrivalActual + (Math.random() - 0.5) * 80
      );

      const accuracy = (
        ((1 -
          Math.abs(emptyActual - emptyForecast) / emptyActual +
          1 -
          Math.abs(exportActual - exportForecast) / exportActual +
          1 -
          Math.abs(arrivalActual - arrivalForecast) / arrivalActual) /
          3) *
        100
      ).toFixed(1);

      data.push({
        date: date.toLocaleDateString("en-US", {
          month: "short",
          day: "numeric",
          year: "numeric",
        }),
        emptyActual,
        emptyForecast,
        exportActual,
        exportForecast,
        arrivalActual,
        arrivalForecast,
        accuracy,
      });
    }

    return data;
  }

  static generateHistoricalData(days = 30) {
    const data = [];
    const today = new Date();

    for (let i = 0; i < days; i++) {
      const date = new Date(today);
      date.setDate(date.getDate() - (days - i - 1));

      const empty = Math.floor(2700 + Math.random() * 300);
      const exportVal = Math.floor(3300 + Math.random() * 300);
      const arrival = Math.floor(2000 + Math.random() * 300);

      data.push({
        date: date.toLocaleDateString("en-US", {
          month: "short",
          day: "numeric",
        }),
        empty,
        export: exportVal,
        arrival,
        total: empty + exportVal + arrival,
        berthWait: (Math.random() * 2 + 1.5).toFixed(1),
      });
    }

    return data;
  }

  static generateVesselQueue() {
    const vessels = [
      {
        name: "MSC Gülsün",
        arrival: "14:30",
        berth: "B1",
        wait: "4.8",
        status: "pending",
      },
      {
        name: "Ever Ace",
        arrival: "16:45",
        berth: "B2",
        wait: "2.2",
        status: "confirmed",
      },
      {
        name: "HMM Algeciras",
        arrival: "18:20",
        berth: "B3",
        wait: "1.5",
        status: "confirmed",
      },
      {
        name: "CMA CGM",
        arrival: "20:00",
        berth: "B4",
        wait: "0.8",
        status: "confirmed",
      },
      {
        name: "COSCO Shipping",
        arrival: "22:30",
        berth: "B1",
        wait: "3.2",
        status: "pending",
      },
    ];

    return vessels;
  }
}

// Chart Configuration Helper
class ChartConfig {
  static getCommonOptions(title = "") {
    return {
      responsive: true,
      maintainAspectRatio: false,
      plugins: {
        legend: {
          display: true,
          position: "top",
          labels: {
            usePointStyle: true,
            padding: 15,
            font: {
              size: 12,
              weight: "600",
            },
          },
        },
        title: {
          display: false,
        },
        tooltip: {
          backgroundColor: "rgba(44, 62, 80, 0.9)",
          padding: 12,
          titleFont: {
            size: 14,
            weight: "600",
          },
          bodyFont: {
            size: 13,
          },
          borderColor: "#A8D5E2",
          borderWidth: 1,
          displayColors: true,
          callbacks: {
            label: function (context) {
              let label = context.dataset.label || "";
              if (label) {
                label += ": ";
              }
              if (context.parsed.y !== null) {
                label += context.parsed.y.toLocaleString();
              }
              return label;
            },
          },
        },
      },
    };
  }

  static getLineChartDefaults() {
    return {
      tension: 0.4,
      borderWidth: 3,
      pointRadius: 4,
      pointHoverRadius: 6,
      pointBackgroundColor: "#ffffff",
      pointBorderWidth: 2,
    };
  }
}

// Forecasting Dashboard Controller
class ForecastingDashboard {
  constructor() {
    this.charts = {};
    this.currentPeriod = 7;
    this.init();
  }

  init() {
    this.setupNavigation();
    this.initializeCharts();
    this.loadOverviewPage();
    this.startAutoUpdate();
    this.updateCurrentDate();
  }

  setupNavigation() {
    const navItems = document.querySelectorAll(".nav-item");
    navItems.forEach((item) => {
      item.addEventListener("click", (e) => {
        e.preventDefault();
        const page = item.dataset.page;
        this.switchPage(page);
      });
    });

    // Chart period controls
    const periodBtns = document.querySelectorAll(".btn-chip[data-period]");
    periodBtns.forEach((btn) => {
      btn.addEventListener("click", (e) => {
        document
          .querySelectorAll(".btn-chip[data-period]")
          .forEach((b) => b.classList.remove("active"));
        btn.classList.add("active");
        this.currentPeriod = parseInt(btn.dataset.period);
        this.updateContainerFlowChart();
      });
    });
  }

  switchPage(page) {
    // Update navigation
    document.querySelectorAll(".nav-item").forEach((item) => {
      item.classList.remove("active");
    });
    document.querySelector(`[data-page="${page}"]`).classList.add("active");

    // Update page content
    document.querySelectorAll(".page-content").forEach((content) => {
      content.classList.remove("active");
    });

    const pageMap = {
      overview: "overview-page",
      analytics: "analytics-page",
      historical: "historical-page",
      berth: "berth-page",
      settings: "settings-page",
    };

    document.getElementById(pageMap[page]).classList.add("active");

    // Update page title
    const titleMap = {
      overview: "Forecasting Overview Dashboard",
      analytics: "Container Flow Analytics",
      historical: "Historical Data",
      berth: "Berth Waiting Time Analysis",
      settings: "Forecast Settings",
    };

    document.getElementById("page-title").textContent = titleMap[page];

    // Load page-specific content
    if (page === "analytics") {
      this.loadAnalyticsPage();
    } else if (page === "historical") {
      this.loadHistoricalPage();
    } else if (page === "berth") {
      this.loadBerthPage();
    }
  }

  initializeCharts() {
    // Container Flow Chart
    this.createContainerFlowChart();

    // Accuracy Chart
    this.createAccuracyChart();

    // Berth Distribution Chart
    this.createBerthChart();
  }

  createContainerFlowChart() {
    const ctx = document.getElementById("container-flow-chart");
    if (!ctx) return;

    const data = ForecastDataGenerator.generateContainerFlowData(
      this.currentPeriod
    );
    const lineDefaults = ChartConfig.getLineChartDefaults();

    this.charts.containerFlow = new Chart(ctx, {
      type: "line",
      data: {
        labels: data.labels,
        datasets: [
          {
            label: "Empty (Actual)",
            data: data.empty.actual,
            borderColor: "#6FA8BF",
            backgroundColor: "rgba(111, 168, 191, 0.1)",
            ...lineDefaults,
            borderDash: [],
          },
          {
            label: "Empty (Forecast)",
            data: data.empty.forecast,
            borderColor: "#A8D5E2",
            backgroundColor: "rgba(168, 213, 226, 0.1)",
            ...lineDefaults,
            borderDash: [5, 5],
          },
          {
            label: "Export (Actual)",
            data: data.export.actual,
            borderColor: "#FFD766",
            backgroundColor: "rgba(255, 214, 102, 0.1)",
            ...lineDefaults,
            borderDash: [],
          },
          {
            label: "Export (Forecast)",
            data: data.export.forecast,
            borderColor: "#FFE5A3",
            backgroundColor: "rgba(255, 229, 163, 0.1)",
            ...lineDefaults,
            borderDash: [5, 5],
          },
          {
            label: "Arrival (Actual)",
            data: data.arrival.actual,
            borderColor: "#7ED4A6",
            backgroundColor: "rgba(126, 212, 166, 0.1)",
            ...lineDefaults,
            borderDash: [],
          },
          {
            label: "Arrival (Forecast)",
            data: data.arrival.forecast,
            borderColor: "#A8E8CA",
            backgroundColor: "rgba(168, 232, 202, 0.1)",
            ...lineDefaults,
            borderDash: [5, 5],
          },
        ],
      },
      options: {
        ...ChartConfig.getCommonOptions(),
        scales: {
          y: {
            beginAtZero: true,
            grid: {
              color: "rgba(0, 0, 0, 0.05)",
            },
            ticks: {
              callback: function (value) {
                return value.toLocaleString();
              },
            },
          },
          x: {
            grid: {
              display: false,
            },
          },
        },
        interaction: {
          intersect: false,
          mode: "index",
        },
      },
    });
  }

  createAccuracyChart() {
    const ctx = document.getElementById("accuracy-chart");
    if (!ctx) return;

    const data = ForecastDataGenerator.generateAccuracyData();

    this.charts.accuracy = new Chart(ctx, {
      type: "bar",
      data: data,
      options: {
        ...ChartConfig.getCommonOptions(),
        scales: {
          y: {
            beginAtZero: true,
            max: 100,
            grid: {
              color: "rgba(0, 0, 0, 0.05)",
            },
            ticks: {
              callback: function (value) {
                return value + "%";
              },
            },
          },
          x: {
            grid: {
              display: false,
            },
          },
        },
      },
    });
  }

  createBerthChart() {
    const ctx = document.getElementById("berth-chart");
    if (!ctx) return;

    const data = ForecastDataGenerator.generateBerthWaitData();

    this.charts.berth = new Chart(ctx, {
      type: "doughnut",
      data: data,
      options: {
        ...ChartConfig.getCommonOptions(),
        cutout: "60%",
        plugins: {
          ...ChartConfig.getCommonOptions().plugins,
          legend: {
            display: true,
            position: "right",
          },
        },
      },
    });
  }

  updateContainerFlowChart() {
    if (!this.charts.containerFlow) return;

    const data = ForecastDataGenerator.generateContainerFlowData(
      this.currentPeriod
    );
    this.charts.containerFlow.data.labels = data.labels;
    this.charts.containerFlow.data.datasets[0].data = data.empty.actual;
    this.charts.containerFlow.data.datasets[1].data = data.empty.forecast;
    this.charts.containerFlow.data.datasets[2].data = data.export.actual;
    this.charts.containerFlow.data.datasets[3].data = data.export.forecast;
    this.charts.containerFlow.data.datasets[4].data = data.arrival.actual;
    this.charts.containerFlow.data.datasets[5].data = data.arrival.forecast;
    this.charts.containerFlow.update();
  }

  loadOverviewPage() {
    this.updateKPIs();
    this.loadForecastTable();
  }

  updateKPIs() {
    // Simulate real-time updates with slight variations
    const updateValue = (elementId, baseValue, variance) => {
      const element = document.getElementById(elementId);
      if (!element) return;
      const value = baseValue + Math.floor(Math.random() * variance);
      element.textContent = value.toLocaleString();
    };

    updateValue("empty-containers", 2840, 20);
    updateValue("empty-forecast", 2915, 20);
    updateValue("export-containers", 3415, 25);
    updateValue("export-forecast", 3575, 25);
    updateValue("arrival-containers", 2160, 15);
    updateValue("arrival-forecast", 2235, 15);

    const berthWait = document.getElementById("berth-wait");
    const berthForecast = document.getElementById("berth-forecast");
    if (berthWait)
      berthWait.textContent = (Math.random() * 0.5 + 2.2).toFixed(1) + "h";
    if (berthForecast)
      berthForecast.textContent = (Math.random() * 0.3 + 2.0).toFixed(1) + "h";
  }

  loadForecastTable() {
    const tableData = ForecastDataGenerator.generateForecastTable(7);
    const tbody = document.getElementById("forecast-table");
    if (!tbody) return;

    tbody.innerHTML = tableData
      .map((row) => {
        const accuracyClass =
          row.accuracy >= 95
            ? "excellent"
            : row.accuracy >= 90
            ? "good"
            : row.accuracy >= 85
            ? "fair"
            : "poor";

        return `
                <tr>
                    <td><strong>${row.date}</strong></td>
                    <td>${row.emptyActual.toLocaleString()}</td>
                    <td><span style="color: var(--primary-blue-dark);">${row.emptyForecast.toLocaleString()}</span></td>
                    <td>${row.exportActual.toLocaleString()}</td>
                    <td><span style="color: var(--primary-blue-dark);">${row.exportForecast.toLocaleString()}</span></td>
                    <td>${row.arrivalActual.toLocaleString()}</td>
                    <td><span style="color: var(--primary-blue-dark);">${row.arrivalForecast.toLocaleString()}</span></td>
                    <td><span class="accuracy-badge ${accuracyClass}">${
          row.accuracy
        }%</span></td>
                </tr>
            `;
      })
      .join("");
  }

  loadAnalyticsPage() {
    // Create detailed flow chart
    this.createDetailedFlowChart();

    // Create type distribution chart
    this.createTypeDistributionChart();

    // Create monthly trends chart
    this.createMonthlyTrendsChart();
  }

  createDetailedFlowChart() {
    const ctx = document.getElementById("detailed-flow-chart");
    if (!ctx || this.charts.detailedFlow) return;

    const data = ForecastDataGenerator.generateContainerFlowData(30);
    const lineDefaults = ChartConfig.getLineChartDefaults();

    this.charts.detailedFlow = new Chart(ctx, {
      type: "line",
      data: {
        labels: data.labels,
        datasets: [
          {
            label: "Empty",
            data: data.empty.actual.map(
              (val, idx) => val || data.empty.forecast[idx]
            ),
            borderColor: "#6FA8BF",
            backgroundColor: "rgba(111, 168, 191, 0.1)",
            ...lineDefaults,
            fill: true,
          },
          {
            label: "Export",
            data: data.export.actual.map(
              (val, idx) => val || data.export.forecast[idx]
            ),
            borderColor: "#FFD766",
            backgroundColor: "rgba(255, 214, 102, 0.1)",
            ...lineDefaults,
            fill: true,
          },
          {
            label: "Arrival",
            data: data.arrival.actual.map(
              (val, idx) => val || data.arrival.forecast[idx]
            ),
            borderColor: "#7ED4A6",
            backgroundColor: "rgba(126, 212, 166, 0.1)",
            ...lineDefaults,
            fill: true,
          },
        ],
      },
      options: {
        ...ChartConfig.getCommonOptions(),
        scales: {
          y: {
            beginAtZero: true,
            stacked: false,
            grid: {
              color: "rgba(0, 0, 0, 0.05)",
            },
          },
          x: {
            grid: {
              display: false,
            },
          },
        },
      },
    });
  }

  createTypeDistributionChart() {
    const ctx = document.getElementById("type-distribution-chart");
    if (!ctx || this.charts.typeDistribution) return;

    this.charts.typeDistribution = new Chart(ctx, {
      type: "pie",
      data: {
        labels: ["Empty", "Export", "Arrival"],
        datasets: [
          {
            data: [2847, 3421, 2164],
            backgroundColor: [
              "rgba(111, 168, 191, 0.8)",
              "rgba(255, 214, 102, 0.8)",
              "rgba(126, 212, 166, 0.8)",
            ],
            borderWidth: 2,
            borderColor: "#ffffff",
          },
        ],
      },
      options: {
        ...ChartConfig.getCommonOptions(),
        plugins: {
          ...ChartConfig.getCommonOptions().plugins,
          legend: {
            display: true,
            position: "bottom",
          },
        },
      },
    });
  }

  createMonthlyTrendsChart() {
    const ctx = document.getElementById("monthly-trends-chart");
    if (!ctx || this.charts.monthlyTrends) return;

    this.charts.monthlyTrends = new Chart(ctx, {
      type: "bar",
      data: {
        labels: ["Oct", "Nov", "Dec", "Jan"],
        datasets: [
          {
            label: "Empty",
            data: [82450, 84320, 85600, 86200],
            backgroundColor: "rgba(111, 168, 191, 0.7)",
            borderColor: "#6FA8BF",
            borderWidth: 2,
          },
          {
            label: "Export",
            data: [98750, 102630, 105200, 107400],
            backgroundColor: "rgba(255, 214, 102, 0.7)",
            borderColor: "#FFD766",
            borderWidth: 2,
          },
          {
            label: "Arrival",
            data: [62100, 64920, 66800, 67200],
            backgroundColor: "rgba(126, 212, 166, 0.7)",
            borderColor: "#7ED4A6",
            borderWidth: 2,
          },
        ],
      },
      options: {
        ...ChartConfig.getCommonOptions(),
        scales: {
          y: {
            beginAtZero: true,
            grid: {
              color: "rgba(0, 0, 0, 0.05)",
            },
          },
          x: {
            grid: {
              display: false,
            },
          },
        },
      },
    });
  }

  loadHistoricalPage() {
    this.createHistoricalChart();
    this.loadHistoricalTable();
  }

  createHistoricalChart() {
    const ctx = document.getElementById("historical-chart");
    if (!ctx || this.charts.historical) return;

    const data = ForecastDataGenerator.generateHistoricalData(30);

    this.charts.historical = new Chart(ctx, {
      type: "line",
      data: {
        labels: data.map((d) => d.date),
        datasets: [
          {
            label: "Total Containers",
            data: data.map((d) => d.total),
            borderColor: "#6FA8BF",
            backgroundColor: "rgba(111, 168, 191, 0.1)",
            ...ChartConfig.getLineChartDefaults(),
            fill: true,
          },
        ],
      },
      options: {
        ...ChartConfig.getCommonOptions(),
        scales: {
          y: {
            beginAtZero: true,
            grid: {
              color: "rgba(0, 0, 0, 0.05)",
            },
          },
          x: {
            grid: {
              display: false,
            },
          },
        },
      },
    });
  }

  loadHistoricalTable() {
    const tableData = ForecastDataGenerator.generateHistoricalData(14);
    const tbody = document.getElementById("historical-table");
    if (!tbody) return;

    tbody.innerHTML = tableData
      .reverse()
      .map(
        (row) => `
            <tr>
                <td><strong>${row.date}</strong></td>
                <td>${row.empty.toLocaleString()}</td>
                <td>${row.export.toLocaleString()}</td>
                <td>${row.arrival.toLocaleString()}</td>
                <td><strong>${row.total.toLocaleString()}</strong></td>
                <td>${row.berthWait}h</td>
            </tr>
        `
      )
      .join("");
  }

  loadBerthPage() {
    this.createBerthTrendChart();
    this.loadBerthQueueTable();
  }

  createBerthTrendChart() {
    const ctx = document.getElementById("berth-trend-chart");
    if (!ctx || this.charts.berthTrend) return;

    const data = ForecastDataGenerator.generateHistoricalData(14);

    this.charts.berthTrend = new Chart(ctx, {
      type: "line",
      data: {
        labels: data.map((d) => d.date),
        datasets: [
          {
            label: "Average Wait Time (hours)",
            data: data.map((d) => parseFloat(d.berthWait)),
            borderColor: "#FFD766",
            backgroundColor: "rgba(255, 214, 102, 0.2)",
            ...ChartConfig.getLineChartDefaults(),
            fill: true,
          },
        ],
      },
      options: {
        ...ChartConfig.getCommonOptions(),
        scales: {
          y: {
            beginAtZero: true,
            grid: {
              color: "rgba(0, 0, 0, 0.05)",
            },
            ticks: {
              callback: function (value) {
                return value + "h";
              },
            },
          },
          x: {
            grid: {
              display: false,
            },
          },
        },
      },
    });
  }

  loadBerthQueueTable() {
    const vessels = ForecastDataGenerator.generateVesselQueue();
    const tbody = document.getElementById("berth-queue-table");
    if (!tbody) return;

    tbody.innerHTML = vessels
      .map(
        (vessel) => `
            <tr>
                <td><strong>${vessel.name}</strong></td>
                <td>${vessel.arrival}</td>
                <td>${vessel.berth}</td>
                <td>${vessel.wait}h</td>
                <td><span class="status-badge ${
                  vessel.status
                }">${vessel.status.toUpperCase()}</span></td>
            </tr>
        `
      )
      .join("");
  }

  updateCurrentDate() {
    const dateElement = document.getElementById("current-date");
    if (dateElement) {
      const options = { year: "numeric", month: "short", day: "numeric" };
      dateElement.textContent = new Date().toLocaleDateString("en-US", options);
    }
  }

  startAutoUpdate() {
    // Update KPIs every 5 seconds
    setInterval(() => {
      this.updateKPIs();
    }, 5000);

    // Update charts every 30 seconds
    setInterval(() => {
      if (this.charts.containerFlow) {
        this.updateContainerFlowChart();
      }
    }, 30000);
  }
}

// Initialize dashboard when DOM is loaded
let forecastDashboard;
document.addEventListener("DOMContentLoaded", () => {
  forecastDashboard = new ForecastingDashboard();
});
