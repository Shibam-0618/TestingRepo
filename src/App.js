₹import React, { useEffect, useRef } from "react";
import { createChart } from "lightweight-charts";

export default function StockDashboard() {
  const chartContainerRef = useRef(null);

  useEffect(() => {
    const chart = createChart(chartContainerRef.current, {
      width: chartContainerRef.current.clientWidth,
      height: 400,
      layout: {
        background: { color: "#000000" },
        textColor: "#ffffff"
      },
      grid: {
        vertLines: { color: "#444" },
        horzLines: { color: "#444" }
      }
    });
    
// Fallback to bar series if candlestick is not supported

    const series = chart.addBarSeries();
    series.setData([
      { time: "2024-06-10", open: 100, high: 110, low: 90, close: 105 },
      { time: "2024-06-11", open: 105, high: 115, low: 100, close: 112 },
      { time: "2024-06-12", open: 112, high: 118, low: 107, close: 114 },
      { time: "2024-06-13", open: 114, high: 120, low: 110, close: 117 },
      { time: "2024-06-14", open: 117, high: 125, low: 115, close: 122 }
    ]);

    return () => chart.remove();
  }, []);

  return (
    <div className="min-h-screen bg-white p-6 font-sans">
      <div className="max-w-5xl mx-auto border rounded-xl shadow-md overflow-hidden">
        {/* Top Search Bar */}
        <div className="p-4 border-b flex justify-between items-center bg-gray-100">
          <input
            type="text"
            placeholder="SEARCH ANY COMPANY"
            className="w-full p-2 rounded border text-gray-800"
          />
          <button className="ml-2 p-2 bg-gray-200 rounded hover:bg-gray-300">
            🔍
          </button>
        </div>

        {/* Main Content */}
        <div className="grid grid-cols-4 gap-4 p-4">
          {/* Chart Section */}
          <div className="col-span-3 bg-black p-2 rounded-lg relative">
            <div ref={chartContainerRef} className="w-full" />
          </div>

          {/* Right Sidebar */}
          <div className="space-y-4 text-gray-800">
            <div className="text-sm font-bold border-b pb-2">Company <span className="float-right">Market price</span></div>
            <div className="text-sm">
              Samvardhana Motherson <span className="float-right">---</span>
            </div>
            <div className="text-sm">
              PNB <span className="float-right">---</span>
            </div>
            <div className="text-sm">
              Canara Bank <span className="float-right">---</span>
            </div>
            <div className="pt-4 border-t text-sm font-semibold">AI CHATBOT</div>
          </div>
        </div>
      </div>

      {/* Footer */}
      <div className="text-center text-xs text-gray-400 mt-8">
        Shot on moto g34 5G | Ashwin Yadav ⬆️
      </div>
    </div>
  );
}
