"use client"

import { useEffect, useRef } from "react"
import { Chart, registerables } from "chart.js"

Chart.register(...registerables)

export default function TransparencyCharts() {
  const pieChartRef = useRef<HTMLCanvasElement>(null)
  const barChartRef = useRef<HTMLCanvasElement>(null)
  const lineChartRef = useRef<HTMLCanvasElement>(null)

  useEffect(() => {
    let pieChart: Chart | null = null
    let barChart: Chart | null = null
    let lineChart: Chart | null = null

    // Pie Chart - Funds Allocation
    if (pieChartRef.current) {
      const pieCtx = pieChartRef.current.getContext("2d")
      if (pieCtx) {
        pieChart = new Chart(pieCtx, {
          type: "pie",
          data: {
            labels: ["Health (Afya Yetu)", "Education (Elimu Yetu)", "Water & Sanitation", "Empowerment", "Operations"],
            datasets: [
              {
                data: [45, 25, 15, 10, 5],
                backgroundColor: ["#008000", "#001F3F", "#FF4136", "#64748b", "#f8fafc"],
                borderWidth: 2,
                borderColor: "#ffffff",
              },
            ],
          },
          options: {
            responsive: true,
            maintainAspectRatio: false,
            plugins: {
              legend: {
                position: "bottom",
                labels: {
                  padding: 15,
                  font: {
                    size: 12,
                  },
                },
              },
              title: {
                display: true,
                text: "Funds Allocation by Pillar",
                font: {
                  size: 16,
                  weight: "bold",
                },
                padding: 20,
              },
            },
          },
        })
      }
    }

    // Bar Chart - Monthly Raised vs Spent
    if (barChartRef.current) {
      const barCtx = barChartRef.current.getContext("2d")
      if (barCtx) {
        barChart = new Chart(barCtx, {
          type: "bar",
          data: {
            labels: ["Jan", "Feb", "Mar", "Apr", "May", "Jun"],
            datasets: [
              {
                label: "Raised (Ksh)",
                data: [180000, 220000, 195000, 240000, 210000, 195000],
                backgroundColor: "#008000",
                borderRadius: 4,
              },
              {
                label: "Spent (Ksh)",
                data: [150000, 180000, 170000, 200000, 190000, 180000],
                backgroundColor: "#001F3F",
                borderRadius: 4,
              },
            ],
          },
          options: {
            responsive: true,
            maintainAspectRatio: false,
            plugins: {
              legend: {
                position: "bottom",
                labels: {
                  padding: 15,
                  font: {
                    size: 12,
                  },
                },
              },
              title: {
                display: true,
                text: "Monthly Raised vs Spent (2025)",
                font: {
                  size: 16,
                  weight: "bold",
                },
                padding: 20,
              },
            },
            scales: {
              y: {
                beginAtZero: true,
                ticks: {
                  callback: (value) => "Ksh " + value.toLocaleString(),
                },
              },
            },
          },
        })
      }
    }

    // Line Chart - Funds Trajectory
    if (lineChartRef.current) {
      const lineCtx = lineChartRef.current.getContext("2d")
      if (lineCtx) {
        lineChart = new Chart(lineCtx, {
          type: "line",
          data: {
            labels: ["Jan", "Feb", "Mar", "Apr", "May", "Jun"],
            datasets: [
              {
                label: "Total Funds (Ksh)",
                data: [180000, 400000, 595000, 835000, 1045000, 1240000],
                borderColor: "#008000",
                backgroundColor: "rgba(0, 128, 0, 0.1)",
                tension: 0.4,
                fill: true,
                pointRadius: 5,
                pointHoverRadius: 7,
              },
            ],
          },
          options: {
            responsive: true,
            maintainAspectRatio: false,
            plugins: {
              legend: {
                position: "bottom",
                labels: {
                  padding: 15,
                  font: {
                    size: 12,
                  },
                },
              },
              title: {
                display: true,
                text: "Cumulative Funds Trajectory (2025)",
                font: {
                  size: 16,
                  weight: "bold",
                },
                padding: 20,
              },
            },
            scales: {
              y: {
                beginAtZero: true,
                ticks: {
                  callback: (value) => "Ksh " + value.toLocaleString(),
                },
              },
            },
          },
        })
      }
    }

    // Cleanup
    return () => {
      pieChart?.destroy()
      barChart?.destroy()
      lineChart?.destroy()
    }
  }, [])

  return (
    <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
      {/* Pie Chart */}
      <div className="bg-white rounded-lg shadow-md p-6 border border-border">
        <div className="h-80">
          <canvas ref={pieChartRef}></canvas>
        </div>
      </div>

      {/* Bar Chart */}
      <div className="bg-white rounded-lg shadow-md p-6 border border-border">
        <div className="h-80">
          <canvas ref={barChartRef}></canvas>
        </div>
      </div>

      {/* Line Chart - Full Width */}
      <div className="bg-white rounded-lg shadow-md p-6 border border-border lg:col-span-2">
        <div className="h-80">
          <canvas ref={lineChartRef}></canvas>
        </div>
      </div>
    </div>
  )
}
