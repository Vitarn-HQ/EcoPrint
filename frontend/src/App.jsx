import React, { useState, useEffect } from 'react'
import { motion } from 'framer-motion'
import { Printer, Recycle, Droplets, Zap, Leaf, TrendingUp, Settings, Play, Pause, AlertCircle } from 'lucide-react'
import { LineChart, Line, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, AreaChart, Area, BarChart, Bar } from 'recharts'
import axios from 'axios'

const API_URL = 'http://localhost:8006'

function App() {
  const [printJobs, setPrintJobs] = useState([])
  const [materialData, setMaterialData] = useState(null)
  const [isPrinting, setIsPrinting] = useState(false)
  const [optimizationScore, setOptimizationScore] = useState(0)

  useEffect(() => {
    fetchPrintJobs()
    fetchMaterialData()
  }, [])

  const fetchPrintJobs = async () => {
    try {
      const response = await axios.get(`${API_URL}/jobs`)
      setPrintJobs(response.data)
    } catch (error) {
      console.error('Failed to fetch print jobs:', error)
    }
  }

  const fetchMaterialData = async () => {
    try {
      const response = await axios.get(`${API_URL}/materials`)
      setMaterialData(response.data)
    } catch (error) {
      console.error('Failed to fetch material data:', error)
    }
  }

  const optimizePrint = async (jobId) => {
    try {
      const response = await axios.post(`${API_URL}/optimize`, { job_id: jobId })
      setOptimizationScore(response.data.score)
    } catch (error) {
      console.error('Optimization failed:', error)
    }
  }

  const materialUsageData = [
    { month: 'Jan', recycled: 45, virgin: 55 },
    { month: 'Feb', recycled: 52, virgin: 48 },
    { month: 'Mar', recycled: 58, virgin: 42 },
    { month: 'Apr', recycled: 65, virgin: 35 },
    { month: 'May', recycled: 72, virgin: 28 },
    { month: 'Jun', recycled: 78, virgin: 22 }
  ]

  return (
    <div className="min-h-screen bg-gradient-to-br from-[#0a0a0f] via-[#0d1117] to-[#0a0a0f]">
      {/* Header */}
      <motion.header
        initial={{ y: -100, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        className="border-b border-teal-500/20 bg-[#0a0a0f]/80 backdrop-blur-xl"
      >
        <div className="max-w-7xl mx-auto px-6 py-4 flex items-center justify-between">
          <div className="flex items-center gap-3">
            <Printer className="w-8 h-8 text-teal-400" />
            <h1 className="text-2xl font-bold bg-gradient-to-r from-teal-400 to-emerald-500 bg-clip-text text-transparent">
              EcoPrint
            </h1>
          </div>
          <div className="flex items-center gap-2 text-sm text-gray-400">
            <Recycle className="w-4 h-4 text-teal-400" />
            <span>Sustainable Manufacturing</span>
          </div>
        </div>
      </motion.header>

      <main className="max-w-7xl mx-auto px-6 py-12">
        {/* Stats Section */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="grid grid-cols-1 md:grid-cols-4 gap-4 mb-12"
        >
          <div className="bg-gradient-to-br from-teal-500/10 to-teal-500/5 border border-teal-500/20 rounded-xl p-6">
            <div className="flex items-center gap-3 mb-2">
              <Recycle className="w-5 h-5 text-teal-400" />
              <span className="text-gray-400 text-sm">Recycled Material</span>
            </div>
            <p className="text-3xl font-bold text-teal-400">{materialData?.recycled_percent || 0}%</p>
          </div>
          <div className="bg-gradient-to-br from-emerald-500/10 to-emerald-500/5 border border-emerald-500/20 rounded-xl p-6">
            <div className="flex items-center gap-3 mb-2">
              <Droplets className="w-5 h-5 text-emerald-400" />
              <span className="text-gray-400 text-sm">Water Saved</span>
            </div>
            <p className="text-3xl font-bold text-emerald-400">{materialData?.water_saved || 0}L</p>
          </div>
          <div className="bg-gradient-to-br from-green-500/10 to-green-500/5 border border-green-500/20 rounded-xl p-6">
            <div className="flex items-center gap-3 mb-2">
              <Zap className="w-5 h-5 text-green-400" />
              <span className="text-gray-400 text-sm">Energy Saved</span>
            </div>
            <p className="text-3xl font-bold text-green-400">{materialData?.energy_saved || 0}kWh</p>
          </div>
          <div className="bg-gradient-to-br from-lime-500/10 to-lime-500/5 border border-lime-500/20 rounded-xl p-6">
            <div className="flex items-center gap-3 mb-2">
              <Leaf className="w-5 h-5 text-lime-400" />
              <span className="text-gray-400 text-sm">CO2 Reduced</span>
            </div>
            <p className="text-3xl font-bold text-lime-400">{materialData?.co2_reduced || 0}kg</p>
          </div>
        </motion.div>

        {/* Print Jobs */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.1 }}
          className="bg-gradient-to-br from-[#0d1117] to-[#0a0a0f] border border-teal-500/20 rounded-2xl p-8 mb-8"
        >
          <div className="flex items-center justify-between mb-6">
            <h2 className="text-xl font-semibold text-teal-400">Active Print Jobs</h2>
            <button
              onClick={() => setIsPrinting(!isPrinting)}
              className={`flex items-center gap-2 px-6 py-3 rounded-lg font-semibold transition-all ${
                isPrinting
                  ? 'bg-red-500/20 border border-red-500/40 text-red-400'
                  : 'bg-teal-500/20 border border-teal-500/40 text-teal-400'
              }`}
            >
              {isPrinting ? <Pause className="w-5 h-5" /> : <Play className="w-5 h-5" />}
              {isPrinting ? 'Pause All' : 'Resume All'}
            </button>
          </div>
          <div className="space-y-4">
            {printJobs.map((job) => (
              <motion.div
                key={job.id}
                whileHover={{ scale: 1.01 }}
                className="bg-[#0a0a0f]/50 border border-teal-500/20 rounded-xl p-6"
              >
                <div className="flex items-start justify-between mb-4">
                  <div className="flex-1">
                    <h3 className="text-lg font-semibold mb-2">{job.name}</h3>
                    <p className="text-gray-400 text-sm mb-2">{job.material} - {job.weight}g</p>
                    <div className="flex items-center gap-4 text-sm text-gray-400">
                      <span>Recycled: {job.recycled_percent}%</span>
                      <span>Quality: {job.quality_score}</span>
                    </div>
                  </div>
                  <div className="text-right ml-4">
                    <p className="text-2xl font-bold text-teal-400">{job.progress}%</p>
                    <p className="text-sm text-gray-400">{job.time_remaining}</p>
                  </div>
                </div>
                <div className="flex items-center gap-4">
                  <div className="flex-1 bg-gray-800 rounded-full h-2">
                    <div 
                      className="bg-gradient-to-r from-teal-500 to-emerald-500 h-2 rounded-full transition-all"
                      style={{ width: `${job.progress}%` }}
                    ></div>
                  </div>
                  <button
                    onClick={() => optimizePrint(job.id)}
                    className="px-4 py-2 bg-teal-500/20 border border-teal-500/40 rounded-lg text-teal-400 text-sm hover:bg-teal-500/30 transition-colors"
                  >
                    Optimize
                  </button>
                </div>
              </motion.div>
            ))}
          </div>
        </motion.div>

        {/* Material Usage Chart */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.2 }}
          className="bg-gradient-to-br from-[#0d1117] to-[#0a0a0f] border border-teal-500/20 rounded-2xl p-8 mb-8"
        >
          <h2 className="text-xl font-semibold mb-6 text-teal-400">Material Usage Trend</h2>
          <ResponsiveContainer width="100%" height={300}>
            <AreaChart data={materialUsageData}>
              <CartesianGrid strokeDasharray="3 3" stroke="#1a1a2e" />
              <XAxis dataKey="month" stroke="#4a5568" />
              <YAxis stroke="#4a5568" />
              <Tooltip 
                contentStyle={{ backgroundColor: '#0a0a0f', border: '1px solid #14b8a6' }}
                itemStyle={{ color: '#e0e0e0' }}
              />
              <Area type="monotone" dataKey="recycled" stroke="#14b8a6" fill="#14b8a6" fillOpacity={0.3} name="Recycled %" />
              <Area type="monotone" dataKey="virgin" stroke="#64748b" fill="#64748b" fillOpacity={0.3} name="Virgin %" />
            </AreaChart>
          </ResponsiveContainer>
        </motion.div>

        {/* Optimization Alerts */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.3 }}
          className="bg-gradient-to-br from-[#0d1117] to-[#0a0a0f] border border-teal-500/20 rounded-2xl p-8"
        >
          <h2 className="text-xl font-semibold mb-6 text-teal-400">Optimization Insights</h2>
          <div className="space-y-4">
            <div className="flex items-center gap-4 bg-[#0a0a0f]/50 rounded-lg p-4">
              <AlertCircle className="w-5 h-5 text-yellow-400" />
              <div className="flex-1">
                <p className="font-semibold">Infill Optimization Opportunity</p>
                <p className="text-sm text-gray-400">Job #3 could reduce material usage by 15% with adaptive infill</p>
              </div>
            </div>
            <div className="flex items-center gap-4 bg-[#0a0a0f]/50 rounded-lg p-4">
              <Leaf className="w-5 h-5 text-green-400" />
              <div className="flex-1">
                <p className="font-semibold">Material Suggestion</p>
                <p className="text-sm text-gray-400">Consider switching to 100% recycled PLA for Job #5</p>
              </div>
            </div>
            <div className="flex items-center gap-4 bg-[#0a0a0f]/50 rounded-lg p-4">
              <TrendingUp className="w-5 h-5 text-teal-400" />
              <div className="flex-1">
                <p className="font-semibold">Efficiency Improvement</p>
                <p className="text-sm text-gray-400">Overall efficiency increased by 23% this month</p>
              </div>
            </div>
          </div>
        </motion.div>
      </main>
    </div>
  )
}

export default App
