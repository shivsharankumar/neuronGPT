import React from 'react';
import Plot from 'react-plotly.js';

const AdminCharts = () => {
    // Data for User Growth (Mock)
    const userGrowthData = [
        {
            type: 'scatter',
            mode: 'lines',
            x: ['Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat', 'Sun'],
            y: [3420, 3680, 3950, 4120, 4580, 4820, 5240],
            line: { color: '#c9b037', width: 3 },
            fill: 'tozeroy',
            fillcolor: 'rgba(201, 176, 55, 0.1)',
        }
    ];

    const userGrowthLayout = {
        autosize: true,
        margin: { t: 20, r: 20, b: 40, l: 40 },
        xaxis: { showgrid: false },
        yaxis: { showgrid: true, gridcolor: '#f0f0f5' },
        plot_bgcolor: '#ffffff',
        paper_bgcolor: '#ffffff',
        showlegend: false,
        height: 280,
    };

    // Data for Conversation Distribution (Mock)
    const conversationPieData = [{
        type: 'pie',
        labels: ['Chat Mode', 'Code Mode', 'Research Mode', 'Image Mode'],
        values: [45, 30, 18, 7],
        marker: {
            colors: ['#c9b037', '#22d3ee', '#a78bfa', '#f472b6']
        },
        textinfo: 'label+percent',
        textposition: 'inside',
        hoverinfo: 'label+value+percent'
    }];

    const conversationPieLayout = {
        autosize: true,
        margin: { t: 20, r: 20, b: 20, l: 20 },
        plot_bgcolor: '#ffffff',
        paper_bgcolor: '#ffffff',
        showlegend: true,
        legend: { orientation: 'v', x: 1, y: 0.5 },
        height: 280,
    };

    return (
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 mb-8">
            <div className="bg-white rounded-xl p-6 border border-gray-200 shadow-sm overflow-hidden">
                <div className="flex items-center justify-between mb-6">
                    <h3 className="text-lg font-semibold text-text-primary">User Growth</h3>
                    <select className="h-9 px-3 bg-bg-tertiary border border-gray-200 rounded-lg text-sm text-text-primary focus:outline-none focus:border-gold-primary">
                        <option>Last 7 days</option>
                        <option>Last 30 days</option>
                        <option>Last 90 days</option>
                    </select>
                </div>
                <div className="w-full">
                    <Plot
                        data={userGrowthData}
                        layout={userGrowthLayout}
                        config={{ responsive: true, displayModeBar: false }}
                        style={{ width: '100%', height: '100%' }}
                        useResizeHandler={true}
                    />
                </div>
            </div>

            <div className="bg-white rounded-xl p-6 border border-gray-200 shadow-sm overflow-hidden">
                <div className="flex items-center justify-between mb-6">
                    <h3 className="text-lg font-semibold text-text-primary">Conversation Distribution</h3>
                    <button className="text-sm text-text-tertiary hover:text-text-primary transition-colors">View All</button>
                </div>
                <div className="w-full">
                    <Plot
                        data={conversationPieData}
                        layout={conversationPieLayout}
                        config={{ responsive: true, displayModeBar: false }}
                        style={{ width: '100%', height: '100%' }}
                        useResizeHandler={true}
                    />
                </div>
            </div>
        </div>
    );
};

export default AdminCharts;
