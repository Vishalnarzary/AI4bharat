import React, { useState } from 'react';
import { Camera, Upload, FileText, Search, AlertCircle, CheckCircle, TrendingUp, Building2, MapPin, Star, Send, ChevronRight, ArrowLeft, Download, Shield, Bell } from 'lucide-react';

export default function HareAIWireframe() {
  const [currentScreen, setCurrentScreen] = useState('home');
  const [selectedItem, setSelectedItem] = useState(null);

  // Sample data
  const analysisResults = [
    { id: 1, name: 'OT Charges - General Surgery', billed: 18500, fair: 12000, variance: 6500, confidence: 92, status: 'overcharge' },
    { id: 2, name: 'ICU Room Rent (2 days)', billed: 15000, fair: 14800, variance: 200, confidence: 45, status: 'verify' },
    { id: 3, name: 'Consultation - Surgeon', billed: 1500, fair: 1500, variance: 0, confidence: 98, status: 'fair' },
    { id: 4, name: 'X-Ray Chest PA View', billed: 800, fair: 350, variance: 450, confidence: 88, status: 'overcharge' },
    { id: 5, name: 'Complete Blood Count', billed: 600, fair: 180, variance: 420, confidence: 94, status: 'overcharge' },
    { id: 6, name: 'IV Fluids & Injections', billed: 3200, fair: 3100, variance: 100, confidence: 52, status: 'verify' },
  ];

  const hospitals = [
    { id: 1, name: 'Apollo Hospital Delhi', rating: 4.2, billingAccuracy: 3.8, priceScore: 3.5, overchargeFreq: '22%', location: 'Sarita Vihar, Delhi' },
    { id: 2, name: 'Max Super Speciality', rating: 4.5, billingAccuracy: 4.2, priceScore: 4.0, overchargeFreq: '15%', location: 'Saket, Delhi' },
    { id: 3, name: 'Fortis Hospital', rating: 4.1, billingAccuracy: 3.9, priceScore: 3.7, overchargeFreq: '18%', location: 'Vasant Kunj, Delhi' },
  ];

  const totalBilled = analysisResults.reduce((sum, item) => sum + item.billed, 0);
  const totalFair = analysisResults.reduce((sum, item) => sum + item.fair, 0);
  const totalOvercharge = totalBilled - totalFair;

  // Screen Components
  const HomeScreen = () => (
    <div className="flex flex-col h-full bg-gradient-to-br from-blue-50 to-cyan-50">
      {/* Header */}
      <div className="bg-white shadow-sm px-6 py-4 flex items-center justify-between">
        <div className="flex items-center gap-2">
          <Shield className="w-8 h-8 text-cyan-600" />
          <h1 className="text-2xl font-bold text-gray-800">HareAI</h1>
        </div>
        <div className="flex items-center gap-4">
          <Bell className="w-6 h-6 text-gray-600" />
          <div className="w-10 h-10 bg-cyan-100 rounded-full flex items-center justify-center">
            <span className="text-cyan-700 font-semibold">VN</span>
          </div>
        </div>
      </div>

      <div className="flex-1 overflow-auto px-6 py-8">
        {/* Welcome Section */}
        <div className="mb-8">
          <h2 className="text-3xl font-bold text-gray-800 mb-2">Welcome back, Vishal!</h2>
          <p className="text-gray-600">Upload your medical bill to detect overcharges instantly</p>
        </div>

        {/* Quick Stats */}
        <div className="grid grid-cols-3 gap-4 mb-8">
          <div className="bg-white rounded-xl p-4 shadow-sm border border-gray-100">
            <div className="text-2xl font-bold text-cyan-600">₹12,840</div>
            <div className="text-sm text-gray-600 mt-1">Total Saved</div>
          </div>
          <div className="bg-white rounded-xl p-4 shadow-sm border border-gray-100">
            <div className="text-2xl font-bold text-gray-800">8</div>
            <div className="text-sm text-gray-600 mt-1">Bills Analyzed</div>
          </div>
          <div className="bg-white rounded-xl p-4 shadow-sm border border-gray-100">
            <div className="text-2xl font-bold text-orange-600">3</div>
            <div className="text-sm text-gray-600 mt-1">Active Disputes</div>
          </div>
        </div>

        {/* Upload Button */}
        <div className="bg-gradient-to-r from-cyan-500 to-blue-500 rounded-2xl p-8 text-white mb-6 shadow-lg">
          <h3 className="text-xl font-bold mb-4">Upload Your Bill</h3>
          <div className="flex gap-3">
            <button 
              onClick={() => setCurrentScreen('results')}
              className="flex-1 bg-white text-cyan-600 rounded-xl py-4 px-6 font-semibold hover:bg-cyan-50 transition flex items-center justify-center gap-2 shadow-md"
            >
              <Camera className="w-5 h-5" />
              Take Photo
            </button>
            <button 
              onClick={() => setCurrentScreen('results')}
              className="flex-1 bg-white text-cyan-600 rounded-xl py-4 px-6 font-semibold hover:bg-cyan-50 transition flex items-center justify-center gap-2 shadow-md"
            >
              <Upload className="w-5 h-5" />
              Upload PDF
            </button>
          </div>
          <div className="mt-4 text-sm text-cyan-100 flex items-center gap-2">
            <Shield className="w-4 h-4" />
            <span>Your data is encrypted end-to-end</span>
          </div>
        </div>

        {/* Recent Bills */}
        <div className="mb-6">
          <div className="flex items-center justify-between mb-4">
            <h3 className="text-lg font-bold text-gray-800">Recent Bills</h3>
            <button className="text-cyan-600 text-sm font-semibold">View All</button>
          </div>
          <div className="space-y-3">
            <div className="bg-white rounded-xl p-4 shadow-sm border border-gray-100 flex items-center justify-between">
              <div className="flex items-center gap-3">
                <div className="w-12 h-12 bg-red-50 rounded-lg flex items-center justify-center">
                  <FileText className="w-6 h-6 text-red-600" />
                </div>
                <div>
                  <div className="font-semibold text-gray-800">Apollo Hospital - Surgery</div>
                  <div className="text-sm text-gray-500">Dec 15, 2024 • Saved ₹7,570</div>
                </div>
              </div>
              <ChevronRight className="w-5 h-5 text-gray-400" />
            </div>
            <div className="bg-white rounded-xl p-4 shadow-sm border border-gray-100 flex items-center justify-between">
              <div className="flex items-center gap-3">
                <div className="w-12 h-12 bg-green-50 rounded-lg flex items-center justify-center">
                  <FileText className="w-6 h-6 text-green-600" />
                </div>
                <div>
                  <div className="font-semibold text-gray-800">Max Hospital - Consultation</div>
                  <div className="text-sm text-gray-500">Nov 28, 2024 • Fair pricing ✓</div>
                </div>
              </div>
              <ChevronRight className="w-5 h-5 text-gray-400" />
            </div>
          </div>
        </div>

        {/* Hospital Search */}
        <div className="bg-white rounded-xl p-6 shadow-sm border border-gray-100">
          <h3 className="text-lg font-bold text-gray-800 mb-4">Find Trusted Hospitals</h3>
          <button 
            onClick={() => setCurrentScreen('hospitals')}
            className="w-full bg-gray-50 rounded-lg py-3 px-4 text-left text-gray-500 flex items-center gap-3 hover:bg-gray-100 transition"
          >
            <Search className="w-5 h-5" />
            <span>Search by condition, location, or hospital name...</span>
          </button>
        </div>
      </div>

      {/* Bottom Navigation */}
      <div className="bg-white border-t border-gray-200 px-6 py-3 flex justify-around">
        <button className="flex flex-col items-center gap-1 text-cyan-600">
          <Upload className="w-6 h-6" />
          <span className="text-xs font-medium">Home</span>
        </button>
        <button onClick={() => setCurrentScreen('hospitals')} className="flex flex-col items-center gap-1 text-gray-400">
          <Building2 className="w-6 h-6" />
          <span className="text-xs">Hospitals</span>
        </button>
        <button className="flex flex-col items-center gap-1 text-gray-400">
          <TrendingUp className="w-6 h-6" />
          <span className="text-xs">Activity</span>
        </button>
      </div>
    </div>
  );

  const ResultsScreen = () => (
    <div className="flex flex-col h-full bg-gray-50">
      {/* Header */}
      <div className="bg-white shadow-sm px-6 py-4 flex items-center gap-4">
        <button onClick={() => setCurrentScreen('home')}>
          <ArrowLeft className="w-6 h-6 text-gray-700" />
        </button>
        <div>
          <h1 className="text-xl font-bold text-gray-800">Bill Analysis</h1>
          <p className="text-sm text-gray-500">Apollo Hospital • Dec 15, 2024</p>
        </div>
      </div>

      <div className="flex-1 overflow-auto px-6 py-6">
        {/* Summary Card */}
        <div className="bg-gradient-to-br from-red-500 to-orange-500 rounded-2xl p-6 text-white mb-6 shadow-lg">
          <div className="flex items-start justify-between mb-4">
            <div>
              <div className="text-sm opacity-90 mb-1">Total Overcharge Detected</div>
              <div className="text-4xl font-bold">₹7,570</div>
            </div>
            <AlertCircle className="w-8 h-8 opacity-90" />
          </div>
          <div className="grid grid-cols-2 gap-4 pt-4 border-t border-white/30">
            <div>
              <div className="text-sm opacity-75">Billed Amount</div>
              <div className="text-xl font-bold">₹{totalBilled.toLocaleString()}</div>
            </div>
            <div>
              <div className="text-sm opacity-75">Fair Amount</div>
              <div className="text-xl font-bold">₹{totalFair.toLocaleString()}</div>
            </div>
          </div>
        </div>

        {/* Confidence Badge */}
        <div className="bg-amber-50 border border-amber-200 rounded-xl p-4 mb-6 flex items-start gap-3">
          <AlertCircle className="w-5 h-5 text-amber-600 flex-shrink-0 mt-0.5" />
          <div className="flex-1">
            <div className="font-semibold text-amber-900 mb-1">91% Confidence Score</div>
            <div className="text-sm text-amber-700">High probability of overcharging detected. We recommend disputing these charges.</div>
          </div>
        </div>

        {/* Line Items */}
        <div className="mb-6">
          <h3 className="text-lg font-bold text-gray-800 mb-4">Itemized Charges</h3>
          <div className="space-y-3">
            {analysisResults.map(item => (
              <button
                key={item.id}
                onClick={() => { setSelectedItem(item); setCurrentScreen('detail'); }}
                className={`w-full bg-white rounded-xl p-4 shadow-sm border-2 text-left transition hover:shadow-md ${
                  item.status === 'overcharge' ? 'border-red-200' :
                  item.status === 'verify' ? 'border-yellow-200' : 'border-green-200'
                }`}
              >
                <div className="flex items-start justify-between mb-2">
                  <div className="flex-1">
                    <div className="font-semibold text-gray-800 mb-1">{item.name}</div>
                    <div className="flex items-center gap-4 text-sm">
                      <span className="text-gray-600">Billed: ₹{item.billed.toLocaleString()}</span>
                      <span className="text-cyan-600">Fair: ₹{item.fair.toLocaleString()}</span>
                    </div>
                  </div>
                  <ChevronRight className="w-5 h-5 text-gray-400 flex-shrink-0" />
                </div>
                <div className="flex items-center justify-between">
                  {item.status === 'overcharge' && (
                    <>
                      <span className="text-sm font-semibold text-red-600">
                        Overcharged by ₹{item.variance.toLocaleString()}
                      </span>
                      <span className="text-xs bg-red-100 text-red-700 px-2 py-1 rounded-full font-medium">
                        {item.confidence}% confidence
                      </span>
                    </>
                  )}
                  {item.status === 'verify' && (
                    <>
                      <span className="text-sm font-semibold text-yellow-600">
                        Verify manually • ₹{item.variance.toLocaleString()} variance
                      </span>
                      <span className="text-xs bg-yellow-100 text-yellow-700 px-2 py-1 rounded-full font-medium">
                        {item.confidence}% confidence
                      </span>
                    </>
                  )}
                  {item.status === 'fair' && (
                    <>
                      <span className="text-sm font-semibold text-green-600">Fair pricing ✓</span>
                      <span className="text-xs bg-green-100 text-green-700 px-2 py-1 rounded-full font-medium">
                        {item.confidence}% confidence
                      </span>
                    </>
                  )}
                </div>
              </button>
            ))}
          </div>
        </div>

        {/* Action Buttons */}
        <div className="sticky bottom-0 bg-gray-50 pt-4 pb-6 space-y-3">
          <button 
            onClick={() => setCurrentScreen('dispute')}
            className="w-full bg-gradient-to-r from-cyan-500 to-blue-500 text-white rounded-xl py-4 font-semibold shadow-lg hover:shadow-xl transition flex items-center justify-center gap-2"
          >
            <Send className="w-5 h-5" />
            Generate Dispute Letter
          </button>
          <button className="w-full bg-white text-gray-700 rounded-xl py-4 font-semibold border-2 border-gray-200 hover:bg-gray-50 transition flex items-center justify-center gap-2">
            <Download className="w-5 h-5" />
            Download Full Report
          </button>
        </div>
      </div>
    </div>
  );

  const DetailScreen = () => (
    <div className="flex flex-col h-full bg-gray-50">
      {/* Header */}
      <div className="bg-white shadow-sm px-6 py-4 flex items-center gap-4">
        <button onClick={() => setCurrentScreen('results')}>
          <ArrowLeft className="w-6 h-6 text-gray-700" />
        </button>
        <h1 className="text-xl font-bold text-gray-800">Charge Details</h1>
      </div>

      <div className="flex-1 overflow-auto px-6 py-6">
        {selectedItem && (
          <>
            {/* Charge Summary */}
            <div className="bg-white rounded-2xl p-6 shadow-sm border border-gray-200 mb-6">
              <h2 className="text-xl font-bold text-gray-800 mb-4">{selectedItem.name}</h2>
              
              <div className="grid grid-cols-2 gap-4 mb-6">
                <div>
                  <div className="text-sm text-gray-600 mb-1">You Were Billed</div>
                  <div className="text-2xl font-bold text-gray-800">₹{selectedItem.billed.toLocaleString()}</div>
                </div>
                <div>
                  <div className="text-sm text-gray-600 mb-1">Fair CGHS Rate</div>
                  <div className="text-2xl font-bold text-cyan-600">₹{selectedItem.fair.toLocaleString()}</div>
                </div>
              </div>

              {selectedItem.status === 'overcharge' && (
                <div className="bg-red-50 border border-red-200 rounded-xl p-4 flex items-center gap-3">
                  <AlertCircle className="w-6 h-6 text-red-600 flex-shrink-0" />
                  <div>
                    <div className="font-bold text-red-900">Overcharged by ₹{selectedItem.variance.toLocaleString()}</div>
                    <div className="text-sm text-red-700">{selectedItem.confidence}% confidence this is an overcharge</div>
                  </div>
                </div>
              )}
            </div>

            {/* Plain English Explanation */}
            <div className="bg-white rounded-2xl p-6 shadow-sm border border-gray-200 mb-6">
              <h3 className="font-bold text-gray-800 mb-3 flex items-center gap-2">
                <FileText className="w-5 h-5 text-cyan-600" />
                What This Charge Means
              </h3>
              <div className="text-gray-700 leading-relaxed">
                {selectedItem.id === 1 ? (
                  <p><strong>OT Charges (Operation Theatre):</strong> This covers the cost of using the surgical operating room, including equipment, staff, and sterile environment during your surgery. Standard duration for general surgery is typically 2-3 hours. CGHS rate for Delhi NCR is ₹12,000 for this procedure.</p>
                ) : selectedItem.id === 4 ? (
                  <p><strong>X-Ray Chest PA View:</strong> A standard chest X-ray taken from the back (posterior-anterior view). This is one of the most common diagnostic tests. CGHS approved rate is ₹350. The hospital charged ₹800, which is 128% above the government benchmark.</p>
                ) : selectedItem.id === 5 ? (
                  <p><strong>Complete Blood Count (CBC):</strong> A basic blood test that measures red blood cells, white blood cells, hemoglobin, and platelets. This is a routine diagnostic test. CGHS rate is ₹180 for empanelled labs. The hospital charged ₹600, which is 233% markup.</p>
                ) : (
                  <p>Standard hospital charge as per medical procedure code. Click below for more details on CGHS benchmarking.</p>
                )}
              </div>
            </div>

            {/* CGHS Reference */}
            <div className="bg-white rounded-2xl p-6 shadow-sm border border-gray-200 mb-6">
              <h3 className="font-bold text-gray-800 mb-3 flex items-center gap-2">
                <Shield className="w-5 h-5 text-cyan-600" />
                CGHS Rate Reference
              </h3>
              <div className="space-y-3">
                <div className="flex justify-between py-2 border-b border-gray-100">
                  <span className="text-gray-600">Procedure Code</span>
                  <span className="font-semibold text-gray-800">CPT-{selectedItem.id}0234</span>
                </div>
                <div className="flex justify-between py-2 border-b border-gray-100">
                  <span className="text-gray-600">CGHS Rate (Delhi)</span>
                  <span className="font-semibold text-gray-800">₹{selectedItem.fair.toLocaleString()}</span>
                </div>
                <div className="flex justify-between py-2 border-b border-gray-100">
                  <span className="text-gray-600">Hospital Charged</span>
                  <span className="font-semibold text-red-600">₹{selectedItem.billed.toLocaleString()}</span>
                </div>
                <div className="flex justify-between py-2">
                  <span className="text-gray-600">Markup Percentage</span>
                  <span className="font-bold text-red-600">
                    {Math.round((selectedItem.variance / selectedItem.fair) * 100)}% above CGHS
                  </span>
                </div>
              </div>
            </div>

            {/* Confidence Breakdown */}
            <div className="bg-white rounded-2xl p-6 shadow-sm border border-gray-200 mb-6">
              <h3 className="font-bold text-gray-800 mb-3">Confidence Score Breakdown</h3>
              <div className="space-y-3">
                <div>
                  <div className="flex justify-between text-sm mb-1">
                    <span className="text-gray-600">Price vs CGHS Benchmark</span>
                    <span className="font-semibold text-gray-800">95%</span>
                  </div>
                  <div className="h-2 bg-gray-100 rounded-full overflow-hidden">
                    <div className="h-full bg-cyan-500" style={{ width: '95%' }}></div>
                  </div>
                </div>
                <div>
                  <div className="flex justify-between text-sm mb-1">
                    <span className="text-gray-600">Similar Hospital Comparison</span>
                    <span className="font-semibold text-gray-800">88%</span>
                  </div>
                  <div className="h-2 bg-gray-100 rounded-full overflow-hidden">
                    <div className="h-full bg-cyan-500" style={{ width: '88%' }}></div>
                  </div>
                </div>
                <div>
                  <div className="flex justify-between text-sm mb-1">
                    <span className="text-gray-600">Historical Pattern Match</span>
                    <span className="font-semibold text-gray-800">92%</span>
                  </div>
                  <div className="h-2 bg-gray-100 rounded-full overflow-hidden">
                    <div className="h-full bg-cyan-500" style={{ width: '92%' }}></div>
                  </div>
                </div>
              </div>
              <div className="mt-4 p-3 bg-cyan-50 rounded-lg">
                <div className="text-sm text-cyan-800">
                  <strong>Overall Confidence: {selectedItem.confidence}%</strong> - High probability this charge is above fair market rates.
                </div>
              </div>
            </div>

            {/* Action Button */}
            <button 
              onClick={() => setCurrentScreen('dispute')}
              className="w-full bg-gradient-to-r from-cyan-500 to-blue-500 text-white rounded-xl py-4 font-semibold shadow-lg hover:shadow-xl transition flex items-center justify-center gap-2 mb-6"
            >
              <Send className="w-5 h-5" />
              Dispute This Charge
            </button>
          </>
        )}
      </div>
    </div>
  );

  const HospitalsScreen = () => (
    <div className="flex flex-col h-full bg-gray-50">
      {/* Header */}
      <div className="bg-white shadow-sm px-6 py-4">
        <div className="flex items-center gap-4 mb-4">
          <button onClick={() => setCurrentScreen('home')}>
            <ArrowLeft className="w-6 h-6 text-gray-700" />
          </button>
          <h1 className="text-xl font-bold text-gray-800">Hospital Intelligence</h1>
        </div>
        <div className="relative">
          <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-5 h-5 text-gray-400" />
          <input 
            type="text" 
            placeholder="Search hospitals, conditions, or treatments..."
            className="w-full pl-10 pr-4 py-3 bg-gray-50 rounded-xl border border-gray-200 focus:outline-none focus:ring-2 focus:ring-cyan-500"
          />
        </div>
      </div>

      <div className="flex-1 overflow-auto px-6 py-6">
        {/* Filters */}
        <div className="flex gap-2 mb-6 overflow-x-auto pb-2">
          <button className="px-4 py-2 bg-cyan-500 text-white rounded-full text-sm font-medium whitespace-nowrap">
            All Hospitals
          </button>
          <button className="px-4 py-2 bg-white text-gray-700 rounded-full text-sm font-medium border border-gray-200 whitespace-nowrap">
            Near Me
          </button>
          <button className="px-4 py-2 bg-white text-gray-700 rounded-full text-sm font-medium border border-gray-200 whitespace-nowrap">
            Top Rated
          </button>
          <button className="px-4 py-2 bg-white text-gray-700 rounded-full text-sm font-medium border border-gray-200 whitespace-nowrap">
            Budget Friendly
          </button>
        </div>

        {/* Hospital Cards */}
        <div className="space-y-4">
          {hospitals.map(hospital => (
            <div key={hospital.id} className="bg-white rounded-2xl p-5 shadow-sm border border-gray-200">
              <div className="flex items-start justify-between mb-3">
                <div className="flex-1">
                  <h3 className="font-bold text-gray-800 text-lg mb-1">{hospital.name}</h3>
                  <div className="flex items-center gap-2 text-sm text-gray-600">
                    <MapPin className="w-4 h-4" />
                    <span>{hospital.location}</span>
                  </div>
                </div>
                <div className="flex items-center gap-1 bg-amber-50 px-3 py-1 rounded-full">
                  <Star className="w-4 h-4 text-amber-500 fill-current" />
                  <span className="font-bold text-amber-700">{hospital.rating}</span>
                </div>
              </div>

              {/* Rating Bars */}
              <div className="space-y-3 mb-4">
                <div>
                  <div className="flex justify-between text-sm mb-1">
                    <span className="text-gray-600">Billing Accuracy</span>
                    <span className="font-semibold text-gray-800">{hospital.billingAccuracy}/5</span>
                  </div>
                  <div className="h-2 bg-gray-100 rounded-full overflow-hidden">
                    <div className="h-full bg-green-500" style={{ width: `${hospital.billingAccuracy * 20}%` }}></div>
                  </div>
                </div>
                <div>
                  <div className="flex justify-between text-sm mb-1">
                    <span className="text-gray-600">Price Fairness</span>
                    <span className="font-semibold text-gray-800">{hospital.priceScore}/5</span>
                  </div>
                  <div className="h-2 bg-gray-100 rounded-full overflow-hidden">
                    <div className="h-full bg-cyan-500" style={{ width: `${hospital.priceScore * 20}%` }}></div>
                  </div>
                </div>
              </div>

              {/* Stats */}
              <div className="flex items-center justify-between pt-3 border-t border-gray-100">
                <div className="text-center flex-1">
                  <div className="text-sm text-gray-600">Overcharge Freq.</div>
                  <div className={`font-bold ${hospital.overchargeFreq === '15%' ? 'text-green-600' : 'text-orange-600'}`}>
                    {hospital.overchargeFreq}
                  </div>
                </div>
                <div className="h-8 w-px bg-gray-200"></div>
                <div className="text-center flex-1">
                  <div className="text-sm text-gray-600">Bills Analyzed</div>
                  <div className="font-bold text-gray-800">1,247</div>
                </div>
                <div className="h-8 w-px bg-gray-200"></div>
                <div className="text-center flex-1">
                  <div className="text-sm text-gray-600">Avg. Savings</div>
                  <div className="font-bold text-cyan-600">₹3,200</div>
                </div>
              </div>

              <button className="w-full mt-4 bg-cyan-50 text-cyan-700 rounded-xl py-2.5 font-semibold hover:bg-cyan-100 transition">
                View Details
              </button>
            </div>
          ))}
        </div>

        {/* Info Box */}
        <div className="mt-6 bg-blue-50 border border-blue-200 rounded-xl p-4 flex gap-3">
          <AlertCircle className="w-5 h-5 text-blue-600 flex-shrink-0 mt-0.5" />
          <div className="text-sm text-blue-800">
            <strong>Hospital ratings are based on real user bills.</strong> The more bills analyzed, the more accurate the rating. Data is anonymized and DPDP Act 2023 compliant.
          </div>
        </div>
      </div>
    </div>
  );

  const DisputeScreen = () => (
    <div className="flex flex-col h-full bg-gray-50">
      {/* Header */}
      <div className="bg-white shadow-sm px-6 py-4 flex items-center gap-4">
        <button onClick={() => setCurrentScreen('results')}>
          <ArrowLeft className="w-6 h-6 text-gray-700" />
        </button>
        <h1 className="text-xl font-bold text-gray-800">Dispute Letter Generator</h1>
      </div>

      <div className="flex-1 overflow-auto px-6 py-6">
        {/* Preview Card */}
        <div className="bg-gradient-to-br from-cyan-500 to-blue-500 rounded-2xl p-6 text-white mb-6 shadow-lg">
          <div className="flex items-start justify-between mb-4">
            <div>
              <div className="text-sm opacity-90 mb-1">Total Dispute Amount</div>
              <div className="text-4xl font-bold">₹7,570</div>
            </div>
            <Send className="w-8 h-8 opacity-90" />
          </div>
          <div className="text-sm opacity-90">
            Auto-generated formal letter with CGHS evidence citations ready to send
          </div>
        </div>

        {/* Letter Preview */}
        <div className="bg-white rounded-2xl p-6 shadow-sm border border-gray-200 mb-6">
          <h3 className="font-bold text-gray-800 mb-4 flex items-center justify-between">
            <span>Letter Preview</span>
            <span className="text-sm font-normal text-gray-500">4 charges flagged</span>
          </h3>
          <div className="bg-gray-50 rounded-xl p-5 text-sm text-gray-700 leading-relaxed font-mono">
            <p className="mb-3"><strong>To: Billing Department</strong><br/>Apollo Hospital, Sarita Vihar, Delhi</p>
            <p className="mb-3"><strong>Subject:</strong> Formal Dispute of Medical Bill Charges</p>
            <p className="mb-3">Dear Sir/Madam,</p>
            <p className="mb-3">I am writing to formally dispute certain charges on my medical bill dated December 15, 2024 (Bill No: APL-2024-15782). After reviewing the bill against CGHS approved rates for Delhi NCR, I have identified the following discrepancies:</p>
            
            <div className="bg-white rounded-lg p-4 mb-3 border border-gray-200">
              <p className="mb-2"><strong>1. OT Charges - General Surgery</strong></p>
              <p className="mb-1">Billed: ₹18,500 | CGHS Rate: ₹12,000</p>
              <p className="text-xs text-gray-600">Overcharge: ₹6,500 (54.2% above approved rate)</p>
              <p className="text-xs mt-2">Reference: CGHS Rate List 2014, Section 4.2.1</p>
            </div>

            <div className="bg-white rounded-lg p-4 mb-3 border border-gray-200">
              <p className="mb-2"><strong>2. X-Ray Chest PA View</strong></p>
              <p className="mb-1">Billed: ₹800 | CGHS Rate: ₹350</p>
              <p className="text-xs text-gray-600">Overcharge: ₹450 (128.6% markup)</p>
              <p className="text-xs mt-2">Reference: CGHS Diagnostic Rates, Delhi 2024</p>
            </div>

            <p className="mb-3">Total disputed amount: <strong>₹7,570</strong></p>
            <p className="mb-3">I request a revised bill reflecting the CGHS approved rates. As per consumer protection laws, I am entitled to transparent and fair billing practices.</p>
            <p className="mb-3">Please respond within 15 working days with either a revised bill or a detailed justification for the charges.</p>
            <p>Sincerely,<br/>Vishal Narzary<br/>Patient ID: 123456</p>
          </div>
        </div>

        {/* Attachments */}
        <div className="bg-white rounded-2xl p-6 shadow-sm border border-gray-200 mb-6">
          <h3 className="font-bold text-gray-800 mb-4">Attachments</h3>
          <div className="space-y-2">
            <div className="flex items-center gap-3 p-3 bg-gray-50 rounded-lg">
              <FileText className="w-5 h-5 text-cyan-600" />
              <div className="flex-1">
                <div className="font-medium text-gray-800">Original Bill (PDF)</div>
                <div className="text-sm text-gray-500">248 KB</div>
              </div>
              <CheckCircle className="w-5 h-5 text-green-600" />
            </div>
            <div className="flex items-center gap-3 p-3 bg-gray-50 rounded-lg">
              <FileText className="w-5 h-5 text-cyan-600" />
              <div className="flex-1">
                <div className="font-medium text-gray-800">CGHS Rate Evidence</div>
                <div className="text-sm text-gray-500">82 KB</div>
              </div>
              <CheckCircle className="w-5 h-5 text-green-600" />
            </div>
            <div className="flex items-center gap-3 p-3 bg-gray-50 rounded-lg">
              <FileText className="w-5 h-5 text-cyan-600" />
              <div className="flex-1">
                <div className="font-medium text-gray-800">Analysis Report</div>
                <div className="text-sm text-gray-500">156 KB</div>
              </div>
              <CheckCircle className="w-5 h-5 text-green-600" />
            </div>
          </div>
        </div>

        {/* Action Buttons */}
        <div className="space-y-3 pb-6">
          <button className="w-full bg-gradient-to-r from-cyan-500 to-blue-500 text-white rounded-xl py-4 font-semibold shadow-lg hover:shadow-xl transition flex items-center justify-center gap-2">
            <Send className="w-5 h-5" />
            Send via Email
          </button>
          <button className="w-full bg-white text-gray-700 rounded-xl py-4 font-semibold border-2 border-gray-200 hover:bg-gray-50 transition flex items-center justify-center gap-2">
            <Download className="w-5 h-5" />
            Download as PDF
          </button>
          <div className="text-center text-sm text-gray-500 pt-2">
            Email will be sent to billing@apollohospital.com
          </div>
        </div>
      </div>
    </div>
  );

  // Main render
  return (
    <div className="w-full h-screen bg-white flex items-center justify-center">
      <div className="w-full max-w-md h-full border-x border-gray-200 relative">
        {currentScreen === 'home' && <HomeScreen />}
        {currentScreen === 'results' && <ResultsScreen />}
        {currentScreen === 'detail' && <DetailScreen />}
        {currentScreen === 'hospitals' && <HospitalsScreen />}
        {currentScreen === 'dispute' && <DisputeScreen />}
        
        {/* Screen Indicator */}
        <div className="absolute top-4 right-4 bg-black/70 text-white text-xs px-3 py-1.5 rounded-full font-mono z-50">
          Screen: {currentScreen}
        </div>
      </div>
    </div>
  );
}
