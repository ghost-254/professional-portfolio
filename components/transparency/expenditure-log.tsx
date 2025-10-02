"use client"

import { useState } from "react"

interface Expenditure {
  id: number
  date: string
  vendor: string
  description: string
  amount: number
  category: string
}

export default function ExpenditureLog() {
  const [searchTerm, setSearchTerm] = useState("")
  const [currentPage, setCurrentPage] = useState(1)
  const itemsPerPage = 5

  const expenditures: Expenditure[] = [
    {
      id: 1,
      date: "2025-06-15",
      vendor: "Nairobi Medical Supplies Ltd",
      description: "Medical equipment for community clinic",
      amount: 85000,
      category: "Health",
    },
    {
      id: 2,
      date: "2025-06-10",
      vendor: "Kenya Water Drilling Co.",
      description: "Borehole drilling - Phase 1",
      amount: 120000,
      category: "Water",
    },
    {
      id: 3,
      date: "2025-06-05",
      vendor: "Elimu Books Distributors",
      description: "Textbooks for rural schools",
      amount: 45000,
      category: "Education",
    },
    {
      id: 4,
      date: "2025-05-28",
      vendor: "Tech Hub Kenya",
      description: "Coding bootcamp materials",
      amount: 32000,
      category: "Empowerment",
    },
    {
      id: 5,
      date: "2025-05-20",
      vendor: "Safaricom Ltd",
      description: "M-Pesa transaction fees",
      amount: 3500,
      category: "Operations",
    },
    {
      id: 6,
      date: "2025-05-15",
      vendor: "Construction Masters Ltd",
      description: "Clinic building materials",
      amount: 95000,
      category: "Health",
    },
    {
      id: 7,
      date: "2025-05-10",
      vendor: "Solar Power Kenya",
      description: "Solar panels for water pump",
      amount: 68000,
      category: "Water",
    },
  ]

  const filteredExpenditures = expenditures.filter(
    (exp) =>
      exp.vendor.toLowerCase().includes(searchTerm.toLowerCase()) ||
      exp.description.toLowerCase().includes(searchTerm.toLowerCase()) ||
      exp.category.toLowerCase().includes(searchTerm.toLowerCase()),
  )

  const totalPages = Math.ceil(filteredExpenditures.length / itemsPerPage)
  const startIndex = (currentPage - 1) * itemsPerPage
  const paginatedExpenditures = filteredExpenditures.slice(startIndex, startIndex + itemsPerPage)

  return (
    <div className="bg-white rounded-lg shadow-md border border-border overflow-hidden">
      {/* Search Bar */}
      <div className="p-6 border-b border-border">
        <div className="relative">
          <input
            type="text"
            placeholder="Search by vendor, description, or category..."
            value={searchTerm}
            onChange={(e) => {
              setSearchTerm(e.target.value)
              setCurrentPage(1)
            }}
            className="w-full px-4 py-3 pl-12 border border-border rounded-lg focus:outline-none focus:ring-2 focus:ring-secondary"
          />
          <svg
            className="w-5 h-5 text-muted-foreground absolute left-4 top-1/2 -translate-y-1/2"
            fill="none"
            stroke="currentColor"
            viewBox="0 0 24 24"
          >
            <path
              strokeLinecap="round"
              strokeLinejoin="round"
              strokeWidth={2}
              d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z"
            />
          </svg>
        </div>
      </div>

      {/* Table */}
      <div className="overflow-x-auto">
        <table className="w-full">
          <thead className="bg-muted">
            <tr>
              <th className="px-6 py-4 text-left text-sm font-semibold text-primary">Date</th>
              <th className="px-6 py-4 text-left text-sm font-semibold text-primary">Vendor</th>
              <th className="px-6 py-4 text-left text-sm font-semibold text-primary">Description</th>
              <th className="px-6 py-4 text-left text-sm font-semibold text-primary">Category</th>
              <th className="px-6 py-4 text-right text-sm font-semibold text-primary">Amount</th>
              <th className="px-6 py-4 text-center text-sm font-semibold text-primary">Receipt</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-border">
            {paginatedExpenditures.map((exp) => (
              <tr key={exp.id} className="hover:bg-muted/50 transition-colors">
                <td className="px-6 py-4 text-sm text-muted-foreground">{exp.date}</td>
                <td className="px-6 py-4 text-sm font-medium text-foreground">{exp.vendor}</td>
                <td className="px-6 py-4 text-sm text-muted-foreground">{exp.description}</td>
                <td className="px-6 py-4">
                  <span className="inline-block px-3 py-1 text-xs font-semibold rounded-full bg-secondary/10 text-secondary">
                    {exp.category}
                  </span>
                </td>
                <td className="px-6 py-4 text-sm font-semibold text-right text-foreground">
                  Ksh {exp.amount.toLocaleString()}
                </td>
                <td className="px-6 py-4 text-center">
                  <button
                    className="text-secondary hover:text-secondary/80 transition-colors"
                    aria-label="View receipt"
                  >
                    <svg className="w-5 h-5 mx-auto" fill="currentColor" viewBox="0 0 20 20">
                      <path
                        fillRule="evenodd"
                        d="M4 4a2 2 0 012-2h4.586A2 2 0 0112 2.586L15.414 6A2 2 0 0116 7.414V16a2 2 0 01-2 2H6a2 2 0 01-2-2V4z"
                        clipRule="evenodd"
                      />
                    </svg>
                  </button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      {/* Pagination */}
      <div className="px-6 py-4 border-t border-border flex items-center justify-between">
        <p className="text-sm text-muted-foreground">
          Showing {startIndex + 1} to {Math.min(startIndex + itemsPerPage, filteredExpenditures.length)} of{" "}
          {filteredExpenditures.length} entries
        </p>
        <div className="flex items-center gap-2">
          <button
            onClick={() => setCurrentPage((prev) => Math.max(1, prev - 1))}
            disabled={currentPage === 1}
            className="px-4 py-2 text-sm font-medium border border-border rounded-lg hover:bg-muted disabled:opacity-50 disabled:cursor-not-allowed transition-colors"
          >
            Previous
          </button>
          <span className="px-4 py-2 text-sm font-medium">
            Page {currentPage} of {totalPages}
          </span>
          <button
            onClick={() => setCurrentPage((prev) => Math.min(totalPages, prev + 1))}
            disabled={currentPage === totalPages}
            className="px-4 py-2 text-sm font-medium border border-border rounded-lg hover:bg-muted disabled:opacity-50 disabled:cursor-not-allowed transition-colors"
          >
            Next
          </button>
        </div>
      </div>
    </div>
  )
}
